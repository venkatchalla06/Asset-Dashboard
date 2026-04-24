'use strict';

const axios = require('axios');
const db = require('../config/db');
const QUERIES = require('../queries/sql.queries');
const logger = require('../utils/logger');
const smsUtil = require('../utils/sms.util');

// TPP pool used for transactions/payments mapping to Java's timsmimsSessionFactory
const POOL_NAME = 'tpp'; 

class PaymentDao {
  /**
   * FIX 1: Retrieves the transaction identifier via sequence
   * Updated to use TRANSNEW_SEQ and tpp pool
   */
  static async getBillPaySeq() {
    const sql = `SELECT '9' || TO_CHAR(SYSDATE, 'DDDYY') || LPAD(TRANSNEW_SEQ.nextval, 6, '0') AS TRANSID FROM DUAL`;
    try {
      const result = await db.executeQuery(POOL_NAME, sql);
      if (result.rows && result.rows.length > 0) {
        return result.rows[0].TRANSID;
      }
    } catch (err) {
      logger.error(`[PaymentDao] Error in getBillPaySeq: ${err.message}`);
    }
    return `TXN${Date.now()}`;
  }

  /**
   * FIX 4: Resolve SCNO from UKSCNO or SCNO before lookups
   * Pool: epccb
   */
  static async getScnoFromUkscno(scnoInput) {
    const sql = `
      SELECT DISTINCT SCNO, UKSCNO 
      FROM CMTCONSUMER_M 
      WHERE RECORD_STATUS='ACTIVE' 
        AND (UKSCNO = :SCNO OR SCNO = :SCNO)
    `;
    try {
      const result = await db.executeQuery('epccb', sql, { SCNO: scnoInput });
      if (result.rows && result.rows.length > 0) {
        const row = result.rows[0];
        return `${row.SCNO}~${row.UKSCNO}`;
      }
    } catch (err) {
      logger.error(`[PaymentDao] Error in getScnoFromUkscno: ${err.message}`);
    }
    return null;
  }

  /**
   * Main insertion of payment intent
   */
  static async insertIntoOnlineBillTrans(billTrans) {
    // Bug fix: table is ONLINEBILL_TRANS (not ONLINE_BILL_TRANS)
    // Columns RC_AMT/CC_AMT renamed to RC_AMOUNT/CC_AMOUNT in real schema
    const sql = `
      INSERT INTO ONLINEBILL_TRANS (
        ID, TRANS_ID, SCNO, CREATE_DATE, CLIENTID, CHECK_TRANS, 
        SCMASTERID, PAYOPTION, OUSERID, RC_AMOUNT, CC_AMOUNT, ACD_AMOUNT, TEMP_AMT
      ) VALUES (
        :id, :trxid, :scno, SYSDATE, :clientid, :checkTrans, 
        :scmasterid, :payoption, :ouserid, :rcAmt, :ccAmt, :acdAmt, :tempAmt
      )
    `;
    await db.executeDML(POOL_NAME, sql, {
      id: billTrans.ID,
      trxid: billTrans.TRXID,
      scno: billTrans.SCNO,
      clientid: billTrans.CLIENTID || '',
      checkTrans: billTrans.CHECK_TRANS || 'N',
      scmasterid: billTrans.SCMASTERID,
      payoption: billTrans.PAYOPTION || '',
      ouserid: billTrans.OUSERID || 'WEBSITE',
      rcAmt: billTrans.RC_AMT || 0,
      ccAmt: billTrans.CC_AMT || 0,
      acdAmt: billTrans.ACD_AMOUNT || 0,
      tempAmt: billTrans.TEMP_AMT || 0,
    });
    return true;
  }

  /**
   * FIX 3: Handles successful payment callback payload recording
   * Updated with correct Oracle schema column names
   */
  static async saveOnlineBillPaid(paidObj) {
    const sql = `
      INSERT INTO ONLINE_BILL_PAID (
        MERCHANTID, CUSTOMERID, TXNREFERENCENO, BANKREFERENCENO, TXNAMOUNT,
        BANKID, BANKMERCHANTID, TXNTYPE, CURRENCYNAME, TXNDATE,
        AUTHSTATUS, ADDITIONALINFO1, ADDITIONALINFO2, ADDITIONALINFO3,
        CCAMT, RCAMT, ACDAMOUNT, SYSDT, PAYTYPE, MASTERID
      ) VALUES (
        :merchantId, :customerId, :txnReferenceNo, :bankReferenceNo, :txnAmount,
        :bankId, 'NA', :txnType, 'INR', :txnDate,
        :authStatus, :txnidInfo, :nameInfo, :phoneInfo,
        :ccAmt, :rcAmt, :acdAmt, SYSDATE, 'WEB', :masterId
      )
    `;
    await db.executeDML(POOL_NAME, sql, {
      merchantId: paidObj.MERCHANTID || '',
      customerId: paidObj.CUSTOMERID,
      txnReferenceNo: paidObj.TXNREFERENCENO,
      bankReferenceNo: paidObj.BANKREFERENCENO || '',
      txnAmount: paidObj.TXNAMOUNT || 0,
      bankId: paidObj.BANKID || '',
      txnType: paidObj.TXNTYPE || '',
      txnDate: paidObj.TXNDATE || '',
      authStatus: paidObj.AUTHSTATUS || '0300',
      txnidInfo: paidObj.TRXID,
      nameInfo: paidObj.NAME || '',
      phoneInfo: paidObj.PHONE || '',
      ccAmt: paidObj.CCAMT || 0,
      rcAmt: paidObj.RCAMT || 0,
      acdAmt: paidObj.ACDAMOUNT || 0,
      masterId: paidObj.MASTERID || '',
    });
    return true;
  }

  /**
   * Logs an exception when hash mismatch occurs
   */
  static async saveWebsiteOnlinePaidException(exception) {
    const sql = `
      INSERT INTO ONLINE_BILL_PAID_EXCEPTIONS (
        ID, CHANNEL, REQUEST, STATUS, TXNID, CREATE_DATE
      ) VALUES (
        :id, :channel, :request, :status, :txnid, SYSDATE
      )
    `;
    await db.executeDML(POOL_NAME, sql, {
      id: exception.ID,
      channel: exception.CHANNEL || 'WEBSITE',
      request: exception.REQUEST || '',
      status: exception.STATUS,
      txnid: exception.TXNID,
    });
    return true;
  }

  /**
   * FIX 2: Checks for Transaction existence to prevent replay
   * Removed RECORD_STATUS as it does not exist in table
   */
  static async getOnlineBillTransCheck(trxid) {
    // Bug fix: table is ONLINEBILL_TRANS (not ONLINE_BILL_TRANS).
    // ONLINEBILL_PAID is the settled-payment table; ONLINEBILL_TRANS is the
    // pending-transaction table.  Both are searched to cover gateway callbacks
    // that may have already settled.
    //
    // Note: CHECK_TRANS may not be indexed.  We use a 8-second call timeout so
    // a full-table scan doesn't hang the request indefinitely; callers should
    // treat timeout errors as 503 (service unavailable).
    const sql = `
      SELECT ID, TRANS_ID AS TRXID, CHECK_TRANS, SCNO, SCMASTERID,
             RC_AMOUNT AS RC_AMT, CC_AMOUNT AS CC_AMT, ACD_AMOUNT, TEMP_AMT,
             PAYOPTION, CLIENTID, FINAL_STATUS, CREATE_DATE
        FROM ONLINEBILL_TRANS
       WHERE CHECK_TRANS = :trxid
         AND ROWNUM <= 1
    `;
    try {
      // callTimeout aborts the Oracle call after 8 000 ms to avoid hanging
      // callTimeout: 3 s — production ONLINEBILL_TRANS is indexed so queries return
      // in milliseconds.  On dev/preprod without a CHECK_TRANS index, 3 s ensures
      // the 503 response arrives well inside Playwright's 10 s actionTimeout.
      const result = await db.executeQuery(POOL_NAME, sql, { trxid }, { callTimeout: 3000 });
      return result.rows?.[0] || null;
    } catch (err) {
      if (err.errorNum === 1013 || (err.message && (
        err.message.includes('NJS-123') || err.message.includes('NJS-076') ||
        err.message.includes('callTimeout') || err.message.includes('DPI-1067')))) {
        const te = new Error('Payment DB query timed out — try again shortly');
        te.status = 503;
        throw te;
      }
      throw err;
    }
  }

  /**
   * Updates an existing transaction record (e.g. with Gateway Request/Response JSON)
   */
  static async updateOnlineBillTrans(trxid, updates, type) {
    let column = '';
    let value = '';
    if (type === 'IREQJ') {
      column = 'REQ_INT_TRANS_JSON';   // Bug fix: real column name
      value = updates.intreqjson;
    } else if (type === 'IRESJ') {
      column = 'RES_INT_TRANS_JSON';   // Bug fix: real column name
      value = updates.intresjson;
    } else if (type === 'FS') {
      column = 'FINAL_STATUS';
      value = updates.finalStatus;
    }

    if (!column) return false;

    // Bug fix: table ONLINEBILL_TRANS; UPDATE_DATE column doesn't exist → use SYSDATE in CREATE_DATE or omit
    const sql = `UPDATE ONLINEBILL_TRANS SET ${column} = :val WHERE CHECK_TRANS = :trxid OR TRANS_ID = :trxid`;
    await db.executeDML(POOL_NAME, sql, { val: value, trxid });
    return true;
  }

  /**
   * FIX 5: Fetches the LT Bill Fetch Data with Prepaid Support
   * Checks PREPAID_SERVICES first, then falls back to regular bill fetch
   */
  static async getLTOnlinePayData(scno) {
    // 1. Check if the consumer is a PREPAID user
    const checkPrepaidSql = `SELECT SCNO FROM PREPAID_SERVICES WHERE SCNO = :SCNO AND RECORD_STATUS = 'ACTIVE'`;
    const prepaidCheck = await db.executeQuery('epccb', checkPrepaidSql, { SCNO: scno });

    if (prepaidCheck.rows && prepaidCheck.rows.length > 0) {
      // 2. Fetch using Prepaid Query (BILL_FETCH_PREPAID)
      // Extracting the distilled prepaid query for EWALLET, TOT_DEM, ECRTP_AMT
      const prepaidSql = `
        SELECT DISTINCT A.UKSCNO AS EWALLET,
          ROUND(NVL((NVL(E.CUSTOMER_CHG, 0) + NVL(E.FIXED_CHG, 0) + NVL(E.RENTAL_CHG, 0) + NVL(E.FPPCA1, 0) + NVL(E.FPPCA2, 0) + NVL(E.FPCCA3, 0) + NVL(E.FPPCA4, 0) + NVL(E.PREV_ARREAR, 0) + NVL(E.DAILY_ARR_INST, 0) + NVL(E.MONTHLY_RECONCILE_AMT,0)),0) + NVL(ECRTP.ECRTP_AMT,0)) AS TOT_DEM,
          NVL(ECRTP.ECRTP_AMT, 0) AS ECRTP_AMT
        FROM CMTCONSUMER_M A, PREPAID_SERVICES MAS,
        (SELECT EWALLET, SUM(TOPUP_AMT) ECRTP_AMT FROM PREPAID_TOPUP_MASTER WHERE RECORD_STATUS='ACTIVE' AND PAYMENT_TYPE='ECR' GROUP BY EWALLET) ECRTP,
        (SELECT CONS_ID, CUSTOMER_CHG, FIXED_CHG, RENTAL_CHG, FPPCA1, FPPCA2, FPCCA3, FPPCA4, PREV_ARREAR, DAILY_ARR_INST, MONTHLY_RECONCILE_AMT FROM PREPAID_MONTHLY_MIN_AMOUNT WHERE RECORD_STATUS = 'ACTIVE' AND LPAD(MONTH, 2, 0) || '/' || YEAR = TO_CHAR(SYSDATE, 'MM/YYYY')) E
        WHERE A.ID = MAS.CONS_ID 
          AND A.ID = E.CONS_ID(+) 
          AND ECRTP.EWALLET(+)=MAS.EWALLET 
          AND MAS.RECORD_STATUS = 'ACTIVE' 
          AND MAS.SCNO = :SCNO
      `;
      const result = await db.executeQuery('epccb', prepaidSql, { SCNO: scno });
      return result.rows?.[0] || null;
    }

    // 3. If not prepaid, fall back to existing BILL_FETCH_SINGLE
    const result = await db.executeQuery('epccb', QUERIES.BILL_FETCH_SINGLE, { SCNO: scno });
    return result.rows?.[0] || null;
  }

  /**
   * METHOD 1: Critical transactional chain for Prepaid Top-Up
   * Handles Master update, Balance update, and external triggers
   */
  static async savePrepaidTopupMasterAndBal(scno, topupAmt, masterid, userId) {
    let connection = null;
    try {
      connection = await db.getConnection('epccb');

      // 1. Check Temp Table status
      const tempSql = `SELECT * FROM PREPAID_TOPUP_MASTER_TEMP WHERE SCNO = :scno AND FLAG2 = 'N'`;
      const tempResult = await connection.execute(tempSql, { scno });
      if (!tempResult.rows || tempResult.rows.length === 0) {
        throw new Error('No pending prepaid top-up request found or already processed (FLAG2=Y)');
      }

      // 2. Step 2 & 3: Live total demand validation
      // Re-using logic from getLTOnlinePayData within this transaction
      const prepaidDataSql = `
        SELECT ROUND(NVL((NVL(E.CUSTOMER_CHG, 0) + NVL(E.FIXED_CHG, 0) + NVL(E.RENTAL_CHG, 0) + NVL(E.FPPCA1, 0) + NVL(E.FPPCA2, 0) + NVL(E.FPCCA3, 0) + NVL(E.FPPCA4, 0) + NVL(E.PREV_ARREAR, 0) + NVL(E.DAILY_ARR_INST, 0) + NVL(E.MONTHLY_RECONCILE_AMT,0)),0) + NVL(ECRTP.ECRTP_AMT,0)) AS TOT_DEM,
               NVL(ECRTP.ECRTP_AMT, 0) AS ECR_AMT
        FROM CMTCONSUMER_M A, PREPAID_SERVICES MAS,
        (SELECT EWALLET, SUM(TOPUP_AMT) ECRTP_AMT FROM PREPAID_TOPUP_MASTER WHERE RECORD_STATUS='ACTIVE' AND PAYMENT_TYPE='ECR' GROUP BY EWALLET) ECRTP,
        (SELECT CONS_ID, CUSTOMER_CHG, FIXED_CHG, RENTAL_CHG, FPPCA1, FPPCA2, FPCCA3, FPPCA4, PREV_ARREAR, DAILY_ARR_INST, MONTHLY_RECONCILE_AMT FROM PREPAID_MONTHLY_MIN_AMOUNT WHERE RECORD_STATUS = 'ACTIVE' AND LPAD(MONTH, 2, 0) || '/' || YEAR = TO_CHAR(SYSDATE, 'MM/YYYY')) E
        WHERE A.ID = MAS.CONS_ID AND A.ID = E.CONS_ID(+) AND ECRTP.EWALLET(+)=MAS.EWALLET AND MAS.RECORD_STATUS = 'ACTIVE' AND MAS.SCNO = :scno
      `;
      const demandResult = await connection.execute(prepaidDataSql, { scno });
      const row = demandResult.rows?.[0];
      const totDemand = row ? parseFloat(row.TOT_DEM) : 0;
      const totEcr = row ? parseFloat(row.ECR_AMT) : 0;

      if (parseFloat(topupAmt) < (totDemand + totEcr)) {
        throw new Error(`Insufficient Top-Up amount. Required: ${totDemand + totEcr}, Provided: ${topupAmt}`);
      }

      // 4. Update Min Amount Status
      await connection.execute(
        `UPDATE PREPAID_MONTHLY_MIN_AMOUNT SET STATUS = 'PAID' WHERE CONS_ID = :masterid AND LPAD(MONTH, 2, 0) || '/' || YEAR = TO_CHAR(SYSDATE, 'MM/YYYY')`,
        { masterid }
      );

      // 5. Insert into Master
      await connection.execute(
        `INSERT INTO PREPAID_TOPUP_MASTER (ID, EWALLET, TOPUP_AMT, PAYMENT_TYPE, CREATE_DATE, RECORD_STATUS, MASTERID) 
         VALUES (RAWTOHEX(SYS_GUID()), :scno, :amt, 'TOPUP', SYSDATE, 'ACTIVE', :masterid)`,
        { scno, amt: topupAmt, masterid }
      );

      // 6. Update/Insert Balance Master (MERGE)
      const mergeBalSql = `
        MERGE INTO PREPAID_BALANCE_MASTER T
        USING (SELECT :scno AS SCNO FROM DUAL) S
        ON (T.SCNO = S.SCNO)
        WHEN MATCHED THEN
          UPDATE SET T.BALANCE_AMT = T.BALANCE_AMT + :amt, T.LAST_TOPUP_DATE = SYSDATE
        WHEN NOT MATCHED THEN
          INSERT (SCNO, BALANCE_AMT, LAST_TOPUP_DATE) VALUES (:scno, :amt, SYSDATE)
      `;
      await connection.execute(mergeBalSql, { scno, amt: topupAmt });

      // 7. Update Temp Table
      await connection.execute(
        `UPDATE PREPAID_TOPUP_MASTER_TEMP SET FLAG2 = 'Y', UPDATE_DATE = SYSDATE WHERE SCNO = :scno`,
        { scno }
      );

      // Commit the transaction
      await connection.commit();
      logger.info(`[PaymentDao] Prepaid top-up successful for SCNO: ${scno}`);

      // 8 & 9: Trigger async actions (failure in these doesn't roll back the DB)
      PaymentDao.prepaidReconnectionStatus(scno).catch(e => logger.error(`[PaymentDao] Reconnect Trigger failed: ${e.message}`));
      PaymentDao.prepaidRechargeSendingSMS(scno, topupAmt).catch(e => logger.error(`[PaymentDao] SMS Trigger failed: ${e.message}`));

      return true;
    } catch (err) {
      if (connection) {
        await connection.rollback();
      }
      logger.error(`[PaymentDao] Prepaid top-up transaction failed for ${scno}: ${err.message}`);
      throw err;
    } finally {
      if (connection) {
        await connection.close();
      }
    }
  }

  /**
   * METHOD 2: AESL Reconnection Logic
   * POST to external reconnection API
   */
  static async prepaidReconnectionStatus(scno) {
    const url = process.env.AESL_RECONNECT_URL;
    if (!url) {
      logger.warn('[PaymentDao] AESL_RECONNECT_URL not configured');
      return;
    }
    try {
      const response = await axios.post(url, {
        scno,
        timestamp: new Date().toISOString()
      }, { timeout: 10000 });
      logger.info(`[PaymentDao] AESL Reconnection sent for ${scno}, Response: ${JSON.stringify(response.data)}`);
    } catch (err) {
      logger.error(`[PaymentDao] AESL Reconnection failed for ${scno}: ${err.message}`);
    }
  }

  /**
   * METHOD 3: SMS Sending Logic
   */
  static async prepaidRechargeSendingSMS(scno, amount) {
    const smsUrl = process.env.SMS_URL;
    try {
      // Lookup mobile number
      const q = `SELECT MOBILE_NUM FROM CMTCONSUMER_M WHERE SCNO = :scno AND RECORD_STATUS = 'ACTIVE'`;
      const res = await db.executeQuery('epccb', q, { scno });
      const mobile = res.rows?.[0]?.MOBILE_NUM;

      if (mobile) {
        const msg = `Your prepaid meter recharge of Rs.${amount} for SC No ${scno} is successful.`;
        smsUtil.sendSMS(smsUrl, mobile, msg);
      } else {
        logger.warn(`[PaymentDao] No mobile found for prepaid SMS: ${scno}`);
      }
    } catch (err) {
      logger.error(`[PaymentDao] prepaidRechargeSendingSMS failed: ${err.message}`);
    }
  }
}

module.exports = PaymentDao;

