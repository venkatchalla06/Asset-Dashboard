'use strict';

const crypto = require('crypto');
const axios = require('axios');
const Razorpay = require('razorpay');
const paymentDao = require('../dao/payment.dao');
const visepdclDao = require('../dao/visepdcl.dao');
const paymentService = require('../services/payment.service');
const { EncryptPayment } = require('../utils/custom.encryption');
const aes256bit = require('../utils/aes256bit.util');
const logger = require('../utils/logger');

class PaymentController {

  /**
   * 6A. POST /api/payment/payu-request
   */
  static async payuRequest(req, res) {
    try {
      let { totalBillAmount, ltScnoBillFetch, ltRcAmt, ltccAmt, ltacdAmt, ltTempAmt } = req.body;
      const scno = ltScnoBillFetch;

      let totalAmt = parseFloat(totalBillAmount) || 0;
      let rcAmt = parseFloat(ltRcAmt) || 0;
      let ccAmt = parseFloat(ltccAmt) || 0;
      let acdAmt = parseFloat(ltacdAmt) || 0;
      let tempAmt = parseFloat(ltTempAmt) || 0;

      const txnid = await paymentDao.getBillPaySeq();
      const billData = await paymentDao.getLTOnlinePayData(scno);

      if (!billData) {
        return res.send("0");
      }

      // Pre-validation mapping equivalent to Java's checkPreValidationForTrns
      const arrStatus = billData.STATUS;
      if (arrStatus === 'U' || arrStatus === 'UNDER DISCONNECTION') {
        const arrAmt = parseFloat(billData.DISCONN_ARR) || 0;
        if (arrAmt + rcAmt > totalAmt) {
          return res.send("0");
        }
      }

      if (ccAmt <= 0) {
        ccAmt = totalAmt;
      }

      // Helper for amount formatting
      const df = (n) => parseFloat(n).toFixed(2);

      // FIX 1: Amount formatting
      const transltccAmt = df(totalAmt - rcAmt - acdAmt);

      const payuKey = process.env.PAYU_KEY || 'payukey';
      const payuSalt = process.env.PAYU_SALT || 'payusalt';

      const masterid = billData.MASTERID;
      const consName = billData.NAME.replace(/[^a-zA-Z0-9 ]/g, ''); // Ensure safe chars
      const circle = billData.CIRCLE;
      const ero = billData.ERO;
      const section = billData.SECTION;

      // FIX 2: PayU request hash string
      const hashString = `${payuKey}|${txnid}|${df(totalAmt)}|LT|${consName}||${scno}|${section}|${ero}|${circle}|${masterid}||||||${payuSalt}`;
      
      const hash = crypto.createHash('sha512').update(hashString).digest('hex');

      // Verify Master ID from CMTCONSUMER_M
      const masterObj = await visepdclDao.getCmtConsMasterId(scno);
      let isValidMasterId = false;
      if (masterObj && masterObj.ID == masterid) {
        isValidMasterId = true;
      }

      const clientIp = paymentService.getIpAddress(req);

      if (isValidMasterId) {
        // Insert into ONLINE_BILL_TRANS
        await paymentDao.insertIntoOnlineBillTrans({
          ID: crypto.randomUUID(),
          TRXID: txnid,
          SCNO: scno,
          CLIENTID: 'WEBSITE',
          CHECK_TRANS: 'N',
          SCMASTERID: masterid,
          PAYOPTION: 'PAYU',
          OUSERID: clientIp,
          RC_AMT: rcAmt,
          CC_AMT: transltccAmt,
          ACD_AMOUNT: acdAmt,
          TEMP_AMT: tempAmt
        });

        billData.txnid = txnid;
        billData.hash = hash;
        billData.key = payuKey;
        // The frontend will render the form and submit to PayU
        return res.status(200).json({ success: true, data: billData });
      } else {
        await paymentDao.saveWebsiteOnlinePaidException({
          ID: crypto.randomUUID(),
          STATUS: '33',
          TXNID: txnid
        });
        return res.send("2"); // Error mapping in legacy 
      }
    } catch (err) {
      logger.error(`[PaymentCtrl] payuRequest error: ${err.message}`);
      return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  /**
   * 6B. POST /api/payment/payu-response
   */
  static async payuResponse(req, res) {
    try {
      const { 
        status, txnid, amount, hash, udf1, udf2, udf3, udf4, udf5, 
        email, firstname, productinfo, additionalCharges, key 
      } = req.body;

      // Helper for amount formatting
      const df = (n) => parseFloat(n).toFixed(2);
      
      const payuSalt = process.env.PAYU_SALT || 'payusalt';
      const consName = firstname || ''; // Assuming firstname was consName in request

      // FIX 3: PayU response hash verification
      const acStr = (additionalCharges != null) ? String(additionalCharges) : '';
      const expectedHashStr = acStr + '|' + payuSalt + '|' + status + '||||||' + udf5 + '|' + udf4 + '|' + udf3 + '|' + udf2 + '|' + udf1 + '|' + consName + '||' + df(amount) + '|' + txnid + '|' + key;

      const expectedHash = crypto.createHash('sha512').update(expectedHashStr).digest('hex');

      if (status !== 'success') {
        await paymentDao.saveWebsiteOnlinePaidException({
          ID: crypto.randomUUID(), STATUS: '11', TXNID: txnid
        });
        return res.status(400).json({ success: false, message: 'Payment Failed by Gateway' });
      }

      if (hash !== expectedHash) {
        await paymentDao.saveWebsiteOnlinePaidException({
          ID: crypto.randomUUID(), STATUS: '22', TXNID: txnid
        });
        return res.status(400).json({ success: false, message: 'Hash Verification Failed' });
      }

      const transCheck = await paymentDao.getOnlineBillTransCheck(txnid);
      if (!transCheck) {
        return res.status(400).json({ success: false, message: 'Transaction not found in local records' });
      }

      const masterObj = await visepdclDao.getCmtConsMasterId(udf1); // scno is usually mapped in udf1
      if (!masterObj || masterObj.ID != transCheck.SCMASTERID) {
        return res.status(400).json({ success: false, message: 'Consumer Master Identity mismatch' });
      }

      const transCcAmt = df(transCheck.CC_AMT) || "0.00";
      const transRcAmt = df(transCheck.RC_AMT) || "0.00";
      const transAcdAmt = df(transCheck.ACD_AMOUNT) || "0.00";
      
      const paidAmt = df(amount) || "0.00";

      // Verify amounts using 2-decimal strings
      if (df(parseFloat(transCcAmt) + parseFloat(transRcAmt) + parseFloat(transAcdAmt)) !== paidAmt) {
        return res.status(400).json({ success: false, message: 'Amount mismatch' });
      }

      // Save Paid
      await paymentDao.saveOnlineBillPaid({
        MERCHANTID: 'PAYU',
        CUSTOMERID: udf1,
        TXNREFERENCENO: txnid,
        TXNAMOUNT: paidAmt,
        TRXID: txnid,
        RCAMT: transRcAmt,
        CCAMT: transCcAmt,
        ACDAMOUNT: transAcdAmt,
        MASTERID: transCheck.SCMASTERID
      });

      const sysdt = new Date().toISOString().split('T')[0];
      const receiptData = EncryptPayment(`${txnid}@${paidAmt}#${sysdt}`);

      return res.status(200).json({ success: true, data: { receipt: receiptData } });
    } catch (err) {
      logger.error(`[PaymentCtrl] payuResponse error: ${err.message}`);
      return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  /**
   * 7A. POST /api/payment/sbi-request
   */
  static async sbiRequest(req, res) {
    try {
      const { totalBillAmount, ltScnoBillFetch, ltRcAmt, ltccAmt, ltacdAmt, ltTempAmt } = req.body;
      const scno = ltScnoBillFetch;
      const df = (n) => parseFloat(n).toFixed(2);

      const txnid = await paymentDao.getBillPaySeq();
      const billData = await paymentDao.getLTOnlinePayData(scno);

      if (!billData) return res.send("0");

      const totalAmt = parseFloat(totalBillAmount);
      const rcAmt = parseFloat(ltRcAmt) || 0;
      const acdAmt = parseFloat(ltacdAmt) || 0;
      const tempAmt = parseFloat(ltTempAmt) || 0;
      const transltccAmt = df(totalAmt - rcAmt - acdAmt - tempAmt);

      const txnid_sbi = "SBIE" + txnid;
      const sbiMerchantId = process.env.SBI_MERCHANT_ID || '12345';
      const sbiKey = process.env.SBI_KEY || 'sbikey1234567890'; // Must be >= 16 bytes

      // Build Extended Info (udf chain from legacy)
      const extendedInfo = `${billData.MASTERID}^${transltccAmt}^${df(rcAmt)}^${billData.NAME.replace(/\^/g, '')}^${billData.SECTION}^${billData.ERO}^${billData.CIRCLE}`;

      // Request Message format: merchantId|operatingMode|country|currency|amount|extendedInfo|returnUrl|cancelUrl|aggregatorId|txnRefNo|scno|payMode|accessMedium|txnSource
      const reqMsg = [
        sbiMerchantId, 'DOM', 'IND', 'INR', df(totalAmt), extendedInfo,
        process.env.SBI_RETURN_URL, process.env.SBI_RETURN_URL, 'SBI',
        txnid_sbi, scno, 'NB', 'ONLINE', 'APEPDCL_WEB'
      ].join('|');

      // Hash: SHA-256 of merchantCode|txnRefNo|amount|currency as per user request
      const hashStr = `${sbiMerchantId}|${txnid_sbi}|${df(totalAmt)}|INR`;
      const hash = crypto.createHash('sha256').update(hashStr).digest('hex');

      // Legacy used AES-256 of the whole reqMsg for the token
      const encryptTrans = aes256bit.encrypt(reqMsg, sbiKey);

      await paymentDao.insertIntoOnlineBillTrans({
        ID: crypto.randomUUID(), TRXID: txnid_sbi, SCNO: scno, CLIENTID: 'WEBSITE',
        CHECK_TRANS: 'N', SCMASTERID: billData.MASTERID, PAYOPTION: 'SBI',
        OUSERID: paymentService.getIpAddress(req), RC_AMT: rcAmt,
        CC_AMT: transltccAmt, ACD_AMOUNT: acdAmt, TEMP_AMT: tempAmt
      });

      return res.status(200).json({
        success: true,
        data: {
          sbiRedirectUrl: process.env.SBI_URL,
          EncryptTrans: encryptTrans,
          merchIdVal: sbiMerchantId,
          hash: hash // Including according to prompt requirements
        }
      });
    } catch (err) {
      logger.error(`[PaymentCtrl] sbiRequest error: ${err.message}`);
      return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  /**
   * 7B. POST /api/payment/sbi-response
   */
  static async sbiResponse(req, res) {
    try {
      const { encData } = req.body;
      const sbiKey = process.env.SBI_KEY || 'sbikey1234567890';
      
      const decrypted = aes256bit.decrypt(encData, sbiKey);
      const parts = decrypted.split('|');
      // Order: Merchant Order Number|SBIePayRefID|Status|Amount|Currency|PayMode|OtherDetails|Reason|BankCode|BankRefNo|TxnDate|...
      const [orderId, sbiRefId, status, amount, currency] = parts;

      if (status !== 'SUCCESS') {
        await paymentDao.saveWebsiteOnlinePaidException({
          ID: crypto.randomUUID(), STATUS: '11', TXNID: orderId
        });
        return res.status(400).json({ success: false, message: 'SBI Payment Failed' });
      }

      const transCheck = await paymentDao.getOnlineBillTransCheck(orderId);
      if (!transCheck) return res.status(400).json({ success: false, message: 'Transaction not found' });

      const df = (n) => parseFloat(n).toFixed(2);
      await paymentDao.saveOnlineBillPaid({
        MERCHANTID: 'SBI',
        CUSTOMERID: transCheck.SCNO,
        TXNREFERENCENO: orderId,
        BANKREFERENCENO: parts[9] || sbiRefId,
        TXNAMOUNT: df(amount),
        TRXID: orderId,
        RCAMT: transCheck.RC_AMT,
        CCAMT: transCheck.CC_AMT,
        ACDAMOUNT: transCheck.ACD_AMOUNT,
        MASTERID: transCheck.SCMASTERID
      });

      const sysdt = new Date().toISOString().split('T')[0];
      const receiptData = EncryptPayment(`${orderId}@${df(amount)}#${sysdt}`);
      return res.status(200).json({ success: true, data: { receipt: receiptData } });
    } catch (err) {
      logger.error(`[PaymentCtrl] sbiResponse error: ${err.message}`);
      return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  /**
   * 8A. POST /api/payment/federal-request
   */
  static async federalRequest(req, res) {
    try {
      const { totalBillAmount, ltScnoBillFetch, ltRcAmt, ltccAmt, ltacdAmt, ltTempAmt } = req.body;
      const scno = ltScnoBillFetch;
      const df = (n) => parseFloat(n).toFixed(2);

      const txnid = await paymentDao.getBillPaySeq();
      const billData = await paymentDao.getLTOnlinePayData(scno);
      if (!billData) return res.send("0");

      const txnid_fed = "FBNK" + txnid;
      const merchantId = process.env.FEDERAL_MERCHANT_CODE;
      const fedKey = process.env.FEDERAL_KEY;

      // Checksum: HMAC-SHA256 of transactionId|amount|merchantId using FEDERAL_KEY
      const checksumStr = `${txnid_fed}|${df(totalBillAmount)}|${merchantId}`;
      const checksum = crypto.createHmac('sha256', fedKey).update(checksumStr).digest('hex');

      await paymentDao.insertIntoOnlineBillTrans({
        ID: crypto.randomUUID(), TRXID: txnid_fed, SCNO: scno, CLIENTID: 'FEDERAL',
        CHECK_TRANS: 'N', SCMASTERID: billData.MASTERID, PAYOPTION: 'FEDERAL',
        OUSERID: paymentService.getIpAddress(req), RC_AMT: ltRcAmt,
        CC_AMT: df(parseFloat(totalBillAmount) - parseFloat(ltRcAmt || 0)),
        ACD_AMOUNT: ltacdAmt, TEMP_AMT: ltTempAmt
      });

      return res.status(200).json({
        success: true,
        data: {
          url: process.env.FEDERAL_BANK_URL,
          transactionId: txnid_fed,
          amount: df(totalBillAmount),
          merchantId: merchantId,
          checksum: checksum
        }
      });
    } catch (err) {
      logger.error(`[PaymentCtrl] federalRequest error: ${err.message}`);
      return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  /**
   * 8B. POST /api/payment/federal-response
   */
  static async federalResponse(req, res) {
    try {
      const { transactionId, amount, status, checksum, bankRef } = req.body;
      const fedKey = process.env.FEDERAL_KEY;
      const df = (n) => parseFloat(n).toFixed(2);

      // Verify Checksum: transactionId|amount|status
      const expectedChecksum = crypto.createHmac('sha256', fedKey).update(`${transactionId}|${df(amount)}|${status}`).digest('hex');

      if (checksum !== expectedChecksum) {
        return res.status(400).json({ success: false, message: 'Checksum Mismatch' });
      }

      if (status !== 'SUCCESS') {
        return res.status(400).json({ success: false, message: 'Payment Failed' });
      }

      const transCheck = await paymentDao.getOnlineBillTransCheck(transactionId);
      if (!transCheck) return res.status(400).json({ success: false, message: 'Transaction not found' });

      await paymentDao.saveOnlineBillPaid({
        MERCHANTID: 'FEDERAL',
        CUSTOMERID: transCheck.SCNO,
        TXNREFERENCENO: transactionId,
        BANKREFERENCENO: bankRef || '',
        TXNAMOUNT: df(amount),
        TRXID: transactionId,
        RCAMT: transCheck.RC_AMT,
        CCAMT: transCheck.CC_AMT,
        ACDAMOUNT: transCheck.ACD_AMOUNT,
        MASTERID: transCheck.SCMASTERID
      });

      const sysdt = new Date().toISOString().split('T')[0];
      return res.status(200).json({ success: true, receipt: EncryptPayment(`${transactionId}@${df(amount)}#${sysdt}`) });
    } catch (err) {
      logger.error(`[PaymentCtrl] federalResponse error: ${err.message}`);
      return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  /**
   * 9A. POST /api/payment/phi-request
   */
  static async phiRequest(req, res) {
    try {
      const { totalBillAmount, ltScnoBillFetch, ltRcAmt, ltccAmt, ltacdAmt, ltTempAmt } = req.body;
      const scno = ltScnoBillFetch;
      const df = (n) => parseFloat(n).toFixed(2);

      const txnid = "PHIC" + await paymentDao.getBillPaySeq();
      const billData = await paymentDao.getLTOnlinePayData(scno);
      if (!billData) return res.send("0");

      const phiMid = process.env.PHI_MID;
      const phiKey = process.env.PHI_SEC_KEY;

      const body = {
        merchantId: phiMid,
        merchantTxnNo: txnid,
        amount: df(totalBillAmount),
        currencyCode: 'INR',
        customerID: billData.MASTERID,
        customerName: `${scno}/${billData.CIRCLE}/${billData.ERO}/${billData.SECTION}`,
        returnURL: process.env.PHI_RETURN_URL,
        txnDate: new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14)
      };

      // Hash sorting: Alphabetical key order
      const sortedKeys = Object.keys(body).sort();
      const hashStr = sortedKeys.map(k => body[k]).join('');
      const secureHash = crypto.createHmac('sha256', phiKey).update(hashStr).digest('hex').toLowerCase();
      body.secureHash = secureHash;

      // PHI usually requires an S2S initiation call
      const initiateResponse = await axios.post(process.env.PHI_REQ_URL, body);
      const { responseCode, tranCtx, redirectURI } = initiateResponse.data;

      if (responseCode === 'R1000') {
        await paymentDao.insertIntoOnlineBillTrans({
          ID: crypto.randomUUID(), TRXID: txnid, SCNO: scno, CLIENTID: 'PHI',
          CHECK_TRANS: 'N', SCMASTERID: billData.MASTERID, PAYOPTION: 'PHI',
          OUSERID: paymentService.getIpAddress(req), RC_AMT: ltRcAmt,
          CC_AMT: df(parseFloat(totalBillAmount) - parseFloat(ltRcAmt || 0)),
          ACD_AMOUNT: ltacdAmt, TEMP_AMT: ltTempAmt
        });

        return res.status(200).json({ success: true, redirectUrl: `${redirectURI}?tranCtx=${tranCtx}` });
      }

      return res.status(400).json({ success: false, message: 'PHI Initiation Failed' });
    } catch (err) {
      logger.error(`[PaymentCtrl] phiRequest error: ${err.message}`);
      return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  /**
   * 9B. POST /api/payment/phi-response
   */
  static async phiResponse(req, res) {
    try {
      const body = req.body;
      const phiKey = process.env.PHI_SEC_KEY;
      const receivedHash = body.secureHash;
      const df = (n) => parseFloat(n).toFixed(2);

      // Verify PHI Hash: alphabetical order of all fields except secureHash
      const payload = { ...body };
      delete payload.secureHash;
      const sortedKeys = Object.keys(payload).sort();
      const hashStr = sortedKeys.map(k => payload[k]).join('');
      const expectedHash = crypto.createHmac('sha256', phiKey).update(hashStr).digest('hex').toLowerCase();

      if (receivedHash !== expectedHash) {
        return res.status(400).json({ success: false, message: 'Hash Mismatch' });
      }

      if (body.responseCode !== 'R1000') {
        return res.status(400).json({ success: false, message: 'Payment Failed: ' + body.responseMessage });
      }

      const transCheck = await paymentDao.getOnlineBillTransCheck(body.merchantTxnNo);
      if (!transCheck) return res.status(400).json({ success: false, message: 'Transaction not found' });

      await paymentDao.saveOnlineBillPaid({
        MERCHANTID: 'PHI',
        CUSTOMERID: transCheck.SCNO,
        TXNREFERENCENO: body.merchantTxnNo,
        BANKREFERENCENO: body.phiTxnNo || '',
        TXNAMOUNT: df(body.amount),
        TRXID: body.merchantTxnNo,
        RCAMT: transCheck.RC_AMT,
        CCAMT: transCheck.CC_AMT,
        ACDAMOUNT: transCheck.ACD_AMOUNT,
        MASTERID: transCheck.SCMASTERID
      });

      const sysdt = new Date().toISOString().split('T')[0];
      return res.status(200).json({ success: true, receipt: EncryptPayment(`${body.merchantTxnNo}@${df(body.amount)}#${sysdt}`) });
    } catch (err) {
      logger.error(`[PaymentCtrl] phiResponse error: ${err.message}`);
      return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  /**
   * 10A. POST /api/payment/bob-request (Razorpay)
   */
  static async bobRequest(req, res) {
    try {
      const { totalBillAmount, ltScnoBillFetch, ltRcAmt, ltccAmt, ltacdAmt, ltTempAmt } = req.body;
      const scno = ltScnoBillFetch;
      const df = (n) => parseFloat(n).toFixed(2);

      const billData = await paymentDao.getLTOnlinePayData(scno);
      if (!billData) return res.send("0");

      const razorpay = new Razorpay({
        key_id: process.env.BOB_KEY_ID,
        key_secret: process.env.BOB_SECRET_KEY,
      });

      const options = {
        amount: Math.round(parseFloat(totalBillAmount) * 100), // paise
        currency: 'INR',
        receipt: `BOB_${Date.now()}`,
        notes: { scno, masterid: billData.MASTERID }
      };

      const order = await razorpay.orders.create(options);

      await paymentDao.insertIntoOnlineBillTrans({
        ID: crypto.randomUUID(), TRXID: order.id, SCNO: scno, CLIENTID: 'BOB',
        CHECK_TRANS: 'N', SCMASTERID: billData.MASTERID, PAYOPTION: 'RAZORPAY',
        OUSERID: paymentService.getIpAddress(req), RC_AMT: ltRcAmt,
        CC_AMT: df(parseFloat(totalBillAmount) - parseFloat(ltRcAmt || 0)),
        ACD_AMOUNT: ltacdAmt, TEMP_AMT: ltTempAmt
      });

      return res.status(200).json({ success: true, data: order });
    } catch (err) {
      logger.error(`[PaymentCtrl] bobRequest error: ${err.message}`);
      return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  /**
   * 10B. POST /api/payment/bob-response (Razorpay Verification)
   */
  static async bobResponse(req, res) {
    try {
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
      const secret = process.env.BOB_SECRET_KEY;

      const generated_signature = crypto.createHmac('sha256', secret)
        .update(razorpay_order_id + "|" + razorpay_payment_id)
        .digest('hex');

      if (generated_signature !== razorpay_signature) {
        return res.status(400).json({ success: false, message: 'Invalid Signature' });
      }

      const transCheck = await paymentDao.getOnlineBillTransCheck(razorpay_order_id);
      if (!transCheck) return res.status(400).json({ success: false, message: 'Order not found' });

      const df = (n) => parseFloat(n).toFixed(2);
      await paymentDao.saveOnlineBillPaid({
        MERCHANTID: 'BOB_RAZORPAY',
        CUSTOMERID: transCheck.SCNO,
        TXNREFERENCENO: razorpay_order_id,
        BANKREFERENCENO: razorpay_payment_id,
        TXNAMOUNT: df(parseFloat(transCheck.CC_AMT) + parseFloat(transCheck.RC_AMT)),
        TRXID: razorpay_order_id,
        RCAMT: transCheck.RC_AMT,
        CCAMT: transCheck.CC_AMT,
        ACDAMOUNT: transCheck.ACD_AMOUNT,
        MASTERID: transCheck.SCMASTERID
      });

      const sysdt = new Date().toISOString().split('T')[0];
      return res.status(200).json({ success: true, receipt: EncryptPayment(`${razorpay_order_id}@${df(parseFloat(transCheck.CC_AMT) + parseFloat(transCheck.RC_AMT))}#${sysdt}`) });
    } catch (err) {
      logger.error(`[PaymentCtrl] bobResponse error: ${err.message}`);
      return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  // PayTM Gateway
  static async paytmRequest(req, res) {
    try {
      let { totalBillAmount, ltScnoBillFetch, ltRcAmt, ltccAmt, ltacdAmt, ltTempAmt } = req.body;
      const scno = ltScnoBillFetch;

      let totalAmt = parseFloat(totalBillAmount) || 0;
      let rcAmt = parseFloat(ltRcAmt) || 0;
      let acdAmt = parseFloat(ltacdAmt) || 0;
      let tempAmt = parseFloat(ltTempAmt) || 0;

      if (totalAmt <= 0) {
        return res.status(400).json({ success: false, message: 'Invalid amount' });
      }

      const txnid = await paymentDao.getBillPaySeq();
      const billData = await paymentDao.getLTOnlinePayData(scno);

      if (!billData) {
        return res.status(404).json({ success: false, message: 'Bill data not found' });
      }

      const df = (n) => parseFloat(n).toFixed(2);
      const transltccAmt = df(totalAmt - rcAmt - acdAmt);
      const masterObj = await visepdclDao.getCmtConsMasterId(scno);

      if (!masterObj) {
        return res.status(400).json({ success: false, message: 'Consumer master ID verification failed' });
      }

      const clientIp = paymentService.getIpAddress(req);

      // Insert transaction record
      await paymentDao.insertIntoOnlineBillTrans({
        ID: crypto.randomUUID(),
        TRXID: txnid,
        SCNO: scno,
        CLIENTID: 'WEBSITE',
        CHECK_TRANS: 'N',
        SCMASTERID: masterObj.ID,
        PAYOPTION: 'PAYTM',
        OUSERID: clientIp,
        RC_AMT: rcAmt,
        CC_AMT: transltccAmt,
        ACD_AMOUNT: acdAmt,
        TEMP_AMT: tempAmt,
      });

      // Build Paytm checksum — HMAC-SHA256
      const paytmMerchantKey = process.env.PAYTM_MERCHANT_KEY || '';
      const paytmMid = process.env.PAYTM_MID || '';
      const orderId = txnid;

      const paytmParams = {
        MID: paytmMid,
        ORDER_ID: orderId,
        TXN_AMOUNT: totalAmt.toFixed(2),
        CUST_ID: scno,
        CHANNEL_ID: 'WEB',
        INDUSTRY_TYPE_ID: 'Retail',
        WEBSITE: 'DEFAULT',
        CALLBACK_URL: process.env.LT_PAYMENTS_RETURN_URI || '',
      };

      const sortedKeys = Object.keys(paytmParams).sort();
      const checksumStr = sortedKeys.map(k => `${k}=${paytmParams[k]}`).join('|');
      const checksum = crypto.createHmac('sha256', paytmMerchantKey).update(checksumStr).digest('hex');

      paytmParams.CHECKSUMHASH = checksum;
      paytmParams.txnid = txnid;

      res.status(200).json({ success: true, data: paytmParams });
    } catch (err) {
      logger.error(`[PaymentCtrl] paytmRequest error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  static async paytmResponse(req, res) {
    try {
      const { STATUS, ORDERID, TXNAMOUNT, CHECKSUMHASH, TXNID, BANKTXNID } = req.body;

      if (STATUS !== 'TXN_SUCCESS') {
        await paymentDao.saveWebsiteOnlinePaidException({
          ID: crypto.randomUUID(), STATUS: '11', TXNID: ORDERID || TXNID,
        });
        return res.status(400).json({ success: false, message: 'Payment failed at gateway' });
      }

      const transCheck = await paymentDao.getOnlineBillTransCheck(ORDERID || TXNID);
      if (!transCheck) {
        return res.status(400).json({ success: false, message: 'Transaction not found' });
      }

      const df = (n) => parseFloat(n).toFixed(2);
      const transCcAmt = df(transCheck.CC_AMT) || "0.00";
      const transRcAmt = df(transCheck.RC_AMT) || "0.00";
      const transAcdAmt = df(transCheck.ACD_AMOUNT) || "0.00";
      
      const paidAmt = df(TXNAMOUNT) || "0.00";

      await paymentDao.saveOnlineBillPaid({
        MERCHANTID: 'PAYTM',
        CUSTOMERID: transCheck.SCNO,
        TXNREFERENCENO: ORDERID || TXNID,
        BANKREFERENCENO: BANKTXNID || '',
        TXNAMOUNT: paidAmt,
        TRXID: ORDERID || TXNID,
        RCAMT: transRcAmt,
        CCAMT: transCcAmt,
        ACDAMOUNT: transAcdAmt,
        MASTERID: transCheck.SCMASTERID
      });

      const sysdt = new Date().toISOString().split('T')[0];
      const receiptData = EncryptPayment(`${ORDERID || TXNID}@${paidAmt}#${sysdt}`);

      res.status(200).json({ success: true, data: { receipt: receiptData } });
    } catch (err) {
      logger.error(`[PaymentCtrl] paytmResponse error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  // BillDesk Gateway
  static async billdeskRequest(req, res) {
    try {
      let { totalBillAmount, ltScnoBillFetch, ltRcAmt, ltccAmt, ltacdAmt, ltTempAmt } = req.body;
      const scno = ltScnoBillFetch;

      let totalAmt = parseFloat(totalBillAmount) || 0;
      let rcAmt = parseFloat(ltRcAmt) || 0;
      let acdAmt = parseFloat(ltacdAmt) || 0;
      let tempAmt = parseFloat(ltTempAmt) || 0;

      if (totalAmt <= 0) {
        return res.status(400).json({ success: false, message: 'Invalid amount' });
      }

      const txnid = await paymentDao.getBillPaySeq();
      const billData = await paymentDao.getLTOnlinePayData(scno);

      if (!billData) {
        return res.status(404).json({ success: false, message: 'Bill data not found' });
      }

      const df = (n) => parseFloat(n).toFixed(2);
      const transltccAmt = df(totalAmt - rcAmt - acdAmt);
      const masterObj = await visepdclDao.getCmtConsMasterId(scno);

      if (!masterObj) {
        return res.status(400).json({ success: false, message: 'Master ID validation failed' });
      }

      const clientIp = paymentService.getIpAddress(req);

      await paymentDao.insertIntoOnlineBillTrans({
        ID: crypto.randomUUID(),
        TRXID: txnid,
        SCNO: scno,
        CLIENTID: 'WEBSITE',
        CHECK_TRANS: 'N',
        SCMASTERID: masterObj.ID,
        PAYOPTION: 'BILLDESK',
        OUSERID: clientIp,
        RC_AMT: rcAmt,
        CC_AMT: transltccAmt,
        ACD_AMOUNT: acdAmt,
        TEMP_AMT: tempAmt,
      });

      // Build pipe-delimited checksum string
      const merchantId = process.env.BILLDESK_MERCHANT_ID || '';
      const securityId = process.env.BILLDESK_SECURITY_ID || '';
      const checksumKey = process.env.BILLDESK_CHECKSUM_KEY || '';
      const returnUrl = process.env.LT_PAYMENTS_RETURN_URI || '';
      const txnDate = new Date().toISOString().split('T')[0].replace(/-/g, '');

      const msg = `${merchantId}|${txnid}|NA|${totalAmt.toFixed(2)}|NA|NA|NA|INR|NA|R|${securityId}|NA|NA|F|${scno}|${billData.NAME || ''}|NA|${billData.EMAIL || 'NA'}|${billData.MOBILE_NUM || 'NA'}|NA|NA|${returnUrl}`;

      const checksum = crypto.createHash('sha512').update(`${msg}|${checksumKey}`).digest('hex').toUpperCase();

      const bdMsg = `${msg}|${checksum}`;

      res.status(200).json({
        success: true,
        data: {
          msg: bdMsg,
          txnid,
          merchantId,
          bdUrl: process.env.BILLDESK_URL || 'https://pgi.billdesk.com/pgidsk/PGIMerchantPayment',
        },
      });
    } catch (err) {
      logger.error(`[PaymentCtrl] billdeskRequest error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  static async billdeskResponse(req, res) {
    try {
      const { msg } = req.body;
      if (!msg) {
        return res.status(400).json({ success: false, message: 'Response message is required' });
      }

      const parts = msg.split('|');
      const checksumKey = process.env.BILLDESK_CHECKSUM_KEY || '';

      // Last field is checksum, second-to-last is the status
      const receivedChecksum = parts[parts.length - 1];
      const msgWithoutChecksum = parts.slice(0, -1).join('|');
      const expectedChecksum = crypto.createHash('sha512').update(`${msgWithoutChecksum}|${checksumKey}`).digest('hex').toUpperCase();

      if (receivedChecksum !== expectedChecksum) {
        await paymentDao.saveWebsiteOnlinePaidException({
          ID: crypto.randomUUID(), STATUS: '22', TXNID: parts[1] || '',
        });
        return res.status(400).json({ success: false, message: 'Checksum verification failed' });
      }

      const txnid = parts[1];
      const authStatus = parts[14];

      if (authStatus !== '0300') {
        await paymentDao.saveWebsiteOnlinePaidException({
          ID: crypto.randomUUID(), STATUS: '11', TXNID: txnid,
        });
        return res.status(400).json({ success: false, message: 'Payment not successful at BillDesk' });
      }

      const transCheck = await paymentDao.getOnlineBillTransCheck(txnid);
      if (!transCheck) {
        return res.status(400).json({ success: false, message: 'Transaction record not found' });
      }

      const df = (n) => parseFloat(n).toFixed(2);
      const transCcAmt = df(transCheck.CC_AMT) || "0.00";
      const transRcAmt = df(transCheck.RC_AMT) || "0.00";
      const transAcdAmt = df(transCheck.ACD_AMOUNT) || "0.00";

      const paidAmt = df(parts[4]) || "0.00";

      await paymentDao.saveOnlineBillPaid({
        MERCHANTID: 'BILLDESK',
        CUSTOMERID: transCheck.SCNO,
        TXNREFERENCENO: txnid,
        BANKREFERENCENO: parts[2] || '',
        TXNAMOUNT: paidAmt,
        TRXID: txnid,
        RCAMT: transRcAmt,
        CCAMT: transCcAmt,
        ACDAMOUNT: transAcdAmt,
        MASTERID: transCheck.SCMASTERID
      });

      const sysdt = new Date().toISOString().split('T')[0];
      const receiptData = EncryptPayment(`${txnid}@${paidAmt}#${sysdt}`);

      res.status(200).json({ success: true, data: { receipt: receiptData } });
    } catch (err) {
      logger.error(`[PaymentCtrl] billdeskResponse error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  // BillDesk Group Payment
  static async billdeskGrpRequest(req, res) {
    try {
      let { totalBillAmount, scnoList, ltRcAmt, ltacdAmt, ltTempAmt } = req.body;
      const totalAmt = parseFloat(totalBillAmount) || 0;
      const rcAmt = parseFloat(ltRcAmt) || 0;
      const acdAmt = parseFloat(ltacdAmt) || 0;
      const tempAmt = parseFloat(ltTempAmt) || 0;

      if (totalAmt <= 0 || !scnoList) {
        return res.status(400).json({ success: false, message: 'Invalid amount or SCNO list' });
      }

      const txnid = await paymentDao.getBillPaySeq();
      const clientIp = paymentService.getIpAddress(req);

      const df = (n) => parseFloat(n).toFixed(2);
      await paymentDao.insertIntoOnlineBillTrans({
        ID: crypto.randomUUID(),
        TRXID: txnid,
        SCNO: Array.isArray(scnoList) ? scnoList.join(',') : scnoList,
        CLIENTID: 'WEBSITE',
        CHECK_TRANS: 'N',
        SCMASTERID: 'GRP',
        PAYOPTION: 'BILLDESK_GRP',
        OUSERID: clientIp,
        RC_AMT: rcAmt,
        CC_AMT: df(totalAmt - rcAmt - acdAmt),
        ACD_AMOUNT: acdAmt,
        TEMP_AMT: tempAmt,
      });

      const merchantId = process.env.BILLDESK_MERCHANT_ID || '';
      const securityId = process.env.BILLDESK_SECURITY_ID || '';
      const checksumKey = process.env.BILLDESK_CHECKSUM_KEY || '';
      const returnUrl = process.env.LT_PAYMENTS_RETURN_GRP_URI || '';

      const msg = `${merchantId}|${txnid}|NA|${totalAmt.toFixed(2)}|NA|NA|NA|INR|NA|R|${securityId}|NA|NA|F|GRP|GRP|NA|NA|NA|NA|NA|${returnUrl}`;
      const checksum = crypto.createHash('sha512').update(`${msg}|${checksumKey}`).digest('hex').toUpperCase();

      res.status(200).json({
        success: true,
        data: {
          msg: `${msg}|${checksum}`,
          txnid,
          merchantId,
          bdUrl: process.env.BILLDESK_URL || 'https://pgi.billdesk.com/pgidsk/PGIMerchantPayment',
        },
      });
    } catch (err) {
      logger.error(`[PaymentCtrl] billdeskGrpRequest error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  static async billdeskGrpResponse(req, res) {
    try {
      const { msg } = req.body;
      if (!msg) {
        return res.status(400).json({ success: false, message: 'Response message is required' });
      }

      const parts = msg.split('|');
      const checksumKey = process.env.BILLDESK_CHECKSUM_KEY || '';
      const receivedChecksum = parts[parts.length - 1];
      const msgWithoutChecksum = parts.slice(0, -1).join('|');
      const expectedChecksum = crypto.createHash('sha512').update(`${msgWithoutChecksum}|${checksumKey}`).digest('hex').toUpperCase();

      if (receivedChecksum !== expectedChecksum) {
        await paymentDao.saveWebsiteOnlinePaidException({
          ID: crypto.randomUUID(), STATUS: '22', TXNID: parts[1] || '',
        });
        return res.status(400).json({ success: false, message: 'Checksum verification failed' });
      }

      const txnid = parts[1];
      const authStatus = parts[14];

      if (authStatus !== '0300') {
        await paymentDao.saveWebsiteOnlinePaidException({
          ID: crypto.randomUUID(), STATUS: '11', TXNID: txnid,
        });
        return res.status(400).json({ success: false, message: 'Group payment not successful' });
      }

      const transCheck = await paymentDao.getOnlineBillTransCheck(txnid);
      if (!transCheck) {
        return res.status(400).json({ success: false, message: 'Transaction record not found' });
      }

      const df = (n) => parseFloat(n).toFixed(2);
      const transCcAmt = df(transCheck.CC_AMT) || "0.00";
      const transRcAmt = df(transCheck.RC_AMT) || "0.00";
      const transAcdAmt = df(transCheck.ACD_AMOUNT) || "0.00";

      const paidAmt = df(parts[4]) || "0.00";

      await paymentDao.saveOnlineBillPaid({
        MERCHANTID: 'BILLDESK_GRP',
        CUSTOMERID: transCheck.SCNO, // Contains scno list string
        TXNREFERENCENO: txnid,
        BANKREFERENCENO: parts[2] || '',
        TXNAMOUNT: paidAmt,
        TRXID: txnid,
        RCAMT: transRcAmt,
        CCAMT: transCcAmt,
        ACDAMOUNT: transAcdAmt,
        MASTERID: transCheck.SCMASTERID
      });

      const sysdt = new Date().toISOString().split('T')[0];
      const receiptData = EncryptPayment(`${txnid}@${paidAmt}#${sysdt}`);

      res.status(200).json({ success: true, data: { receipt: receiptData } });
    } catch (err) {
      logger.error(`[PaymentCtrl] billdeskGrpResponse error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }
  /**
   * POST /api/payment/initiate
   * Unified gateway initiation for new frontend.
   * Validates amounts server-side then delegates to the correct gateway handler.
   * body: { scno, gateway, totalAmt, rcAmt, acdAmt, tempAmt }
   */
  static async initiatePayment(req, res) {
    try {
      const { scno, gateway, totalAmt, rcAmt = 0, acdAmt = 0, tempAmt = 0 } = req.body;

      if (!scno || !gateway) {
        return res.status(400).json({ success: false, message: 'SCNO and gateway are required' });
      }

      const SUPPORTED = ['payu', 'sbi', 'paytm', 'billdesk', 'federal', 'phi', 'bob'];
      if (!SUPPORTED.includes(gateway)) {
        return res.status(400).json({ success: false, message: 'Unsupported payment gateway' });
      }

      // Server-side pre-validation
      const isValid = await paymentService.checkPreValidationForTrns(
        gateway, scno,
        parseFloat(totalAmt), parseFloat(rcAmt), 0,
        parseFloat(acdAmt), parseFloat(tempAmt)
      );
      if (!isValid) {
        return res.status(400).json({ success: false, message: 'Payment validation failed. Amounts may have changed — please refresh and try again.' });
      }

      // Map to existing request body shape and delegate
      req.body = {
        ltScnoBillFetch:  scno,
        totalBillAmount:  totalAmt,
        ltRcAmt:          rcAmt,
        ltccAmt:          parseFloat(totalAmt) - parseFloat(rcAmt) - parseFloat(acdAmt) - parseFloat(tempAmt),
        ltacdAmt:         acdAmt,
        ltTempAmt:        tempAmt,
      };

      const handlerMap = {
        payu:     'payuRequest',
        sbi:      'sbiRequest',
        paytm:    'paytmRequest',
        billdesk: 'billdeskRequest',
        federal:  'federalRequest',
        phi:      'phiRequest',
        bob:      'bobRequest',
      };

      const handler = handlerMap[gateway];
      if (typeof PaymentController[handler] === 'function') {
        return PaymentController[handler](req, res);
      }

      return res.status(501).json({ success: false, message: `Gateway ${gateway} handler not yet implemented` });
    } catch (err) {
      logger.error(`[PaymentCtrl] initiatePayment error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  /**
   * GET /api/payment/receipt?txnid=...
   * Returns a normalized receipt payload for a completed transaction.
   * Looks up ONLINE_BILL_TRANS by TRXID and shapes the response for the
   * frontend receipt page. Returns 404 if the txn is unknown so the UI
   * can fall back to URL-derived data.
   */
  static async getReceipt(req, res) {
    try {
      const txnid = (req.query.txnid || '').toString().trim();
      if (!txnid) {
        return res.status(400).json({ success: false, message: 'txnid is required' });
      }

      const row = await paymentDao.getOnlineBillTransCheck(txnid);
      if (!row) {
        return res.status(404).json({ success: false, message: 'Transaction not found' });
      }

      const amount = parseFloat(row.TOTAL_AMT || row.TXNAMOUNT || row.AMOUNT || 0) || 0;
      const scno = row.SCNO || row.CUSTOMERID || '';
      const gateway = row.MERCHANTID || row.GATEWAY || '';
      const rawDate = row.TRANS_DATE || row.UPDATE_DATE || row.INSERT_DATE || null;
      const date = rawDate ? new Date(rawDate).toLocaleDateString('en-IN') : new Date().toLocaleDateString('en-IN');

      res.status(200).json({
        success: true,
        data: {
          txnid,
          amount,
          scno,
          gateway,
          date,
          consumerName: row.CONSUMER_NAME || row.NAME || '',
          receiptNo: row.RECEIPT_NO || `RCP-${txnid.slice(-8).toUpperCase()}`,
          status: row.FINAL_STATUS || 'SUCCESS',
        },
      });
    } catch (err) {
      const statusCode = err.status || 500;
      logger.error(`[PaymentCtrl] getReceipt error (${statusCode}): ${err.message}`);
      const msg = statusCode === 503
        ? 'Payment data service temporarily unavailable. Please try again shortly.'
        : 'Internal Server Error';
      res.status(statusCode).json({ success: false, message: msg });
    }
  }
}

module.exports = PaymentController;
