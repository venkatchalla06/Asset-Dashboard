'use strict';

const paymentDao = require('../dao/payment.dao');

class PaymentService {
  /**
   * Validates pre-conditions before accepting payment requests.
   * Matches Java getLTBillDeskRequest logic structure lines 300-380.
   */
  static async checkPreValidationForTrns(gateway, scno, totalAmt, rcAmt, ccAmt, acdAmt, tempAmt) {
    totalAmt = parseFloat(totalAmt) || 0;
    rcAmt = parseFloat(rcAmt) || 0;
    ccAmt = parseFloat(ccAmt) || 0;
    acdAmt = parseFloat(acdAmt) || 0;
    tempAmt = parseFloat(tempAmt) || 0;

    // 8. If totalAmt < 0 → false
    if (totalAmt < 0) return false;
    // 7. If ccAmt < 0 → false
    if (ccAmt < 0) return false;

    // 1. Fetch live data via getLTOnlinePayData(scno)
    const dbData = await paymentDao.getLTOnlinePayData(scno);
    
    // 2. If null → false
    if (!dbData) return false;

    // Parse DB amounts
    const dbTotalAmt = parseFloat(dbData.TOT_BILL_AMT) || 0;
    const dbRcAmt = parseFloat(dbData.RC_AMOUNT) || 0;
    const dbAcdAmt = parseFloat(dbData.ACDAMT) || 0;
    const dbTempAmt = parseFloat(dbData.TEMP_AMT) || 0;
    const arrStatus = dbData.STATUS;

    // 3. If arrStatus === 'U': validate arrAmt + rcAmt <= totalAmt
    if (arrStatus === 'U' || arrStatus === 'UNDER DISCONNECTION') {
      const arrAmt = parseFloat(dbData.DISCONN_ARR) || 0;
      if (arrAmt + rcAmt > totalAmt) {
        return false;
      }
    }

    // 4. If rcAmt provided: validate matches DB rcAmt (0 or exact match)
    if (rcAmt > 0 && rcAmt !== dbRcAmt) return false;

    // 5. If acdAmt provided: validate matches DB acdAmt (0 or exact match)
    if (acdAmt > 0 && acdAmt !== dbAcdAmt) return false;

    // 6. If tempAmt provided: validate matches DB tempAmt (0 or exact match)
    if (tempAmt > 0 && tempAmt !== dbTempAmt) return false;

    return true; // All validations passed
  }

  /**
   * Computes CcAmount via transltccAmt business rule
   */
  static computeCcAmt(totalAmt, rcAmt, acdAmt, tempAmt) {
    totalAmt = parseFloat(totalAmt) || 0;
    rcAmt = parseFloat(rcAmt) || 0;
    acdAmt = parseFloat(acdAmt) || 0;
    tempAmt = parseFloat(tempAmt) || 0;
    
    return totalAmt - rcAmt - acdAmt - tempAmt;
  }

  /**
   * Resolves actual client IP
   */
  static getIpAddress(req) {
    const forwarded = req.headers['x-forwarded-for'];
    if (forwarded) {
      return forwarded.split(',')[0].trim();
    }
    return req.ip || req.socket.remoteAddress;
  }
}

module.exports = PaymentService;
