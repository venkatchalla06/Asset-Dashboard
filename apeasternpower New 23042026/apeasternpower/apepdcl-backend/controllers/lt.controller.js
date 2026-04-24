'use strict';

const billService = require('../services/bill.service');
const ltService = require('../services/lt.service');
const ebillService = require('../services/ebill.service');
const prepaidService = require('../services/prepaid.service');
const db = require('../config/db');
const { generateLTBillPDF } = require('../utils/pdf.bill.generator');
const logger = require('../utils/logger');

class LtController {

  /**
   * LT Home — fetch bill data for the logged-in consumer
   */
  static async getLtHome(req, res) {
    try {
      const scno = req.user.username;
      const billData = await billService.getBillBySCNO(scno);
      res.status(200).json({ success: true, data: billData });
    } catch (err) {
      logger.error(`[LT Ctrl] getLtHome error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * LT Dashboard — payment history from ONLINE_BILL_PAID
   */
  static async getLtDashboard(req, res) {
    try {
      const scno = req.user.username;
      const sql = `
        SELECT TRXID, TO_CHAR(PAY_DATE, 'DD-MON-YYYY') AS PAY_DATE,
               AMOUNT, STATUS, PAY_GATEWAY, RC_AMT, CC_AMT, ACD_AMT, TEMP_AMT
        FROM ONLINE_BILL_PAID
        WHERE SCNO = :scno AND STATUS = 'SUCCESS'
        ORDER BY PAY_DATE DESC
      `;
      const result = await db.executeQuery('tpp', sql, { scno });
      res.status(200).json({ success: true, data: result.rows || [] });
    } catch (err) {
      logger.error(`[LT Ctrl] getLtDashboard error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  /**
   * LT View Bill — fetch bill details as JSON
   */
  static async getViewBill(req, res) {
    try {
      const scno = req.query.scno || req.user.username;
      const billData = await billService.getBillBySCNO(scno);
      res.status(200).json({ success: true, data: billData });
    } catch (err) {
      logger.error(`[LT Ctrl] getViewBill error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * LT Download Bill — stream PDF
   */
  static async downloadBill(req, res) {
    try {
      const scno = req.query.scno || req.user.username;
      const result = await billService.getBillBySCNO(scno);

      if (!result || !result.data) {
        return res.status(404).json({ success: false, message: 'Bill data not found' });
      }

      const pdfBuffer = await generateLTBillPDF(result.data);

      res.writeHead(200, {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="bill_${scno}.pdf"`,
        'Content-Length': pdfBuffer.length,
      });
      res.end(pdfBuffer);
    } catch (err) {
      logger.error(`[LT Ctrl] downloadBill error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  // ── Bill History ────────────────────────────────────────────

  /**
   * LT Bill History — returns all bills for the consumer
   */
  static async getBillHistory(req, res) {
    try {
      const scno = req.query.scno || req.user.username;
      const data = await ltService.getBillHistory(scno);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[LT Ctrl] getBillHistory error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * LT Consumption History — bill amounts over time
   */
  static async getConsumptionHistory(req, res) {
    try {
      const scno = req.query.scno || req.user.username;
      const data = await ltService.getConsumptionHistory(scno);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[LT Ctrl] getConsumptionHistory error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  // ── Payments ────────────────────────────────────────────────

  /**
   * LT Payment History — returns online payment records
   */
  static async getPaymentHistory(req, res) {
    try {
      const scno = req.query.scno || req.user.username;
      const data = await ltService.getPaymentHistory(scno);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[LT Ctrl] getPaymentHistory error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  // ── Complaints ──────────────────────────────────────────────

  /**
   * LT Complaint History — returns complaints from cm_complaint
   */
  static async getComplaintHistory(req, res) {
    try {
      const scno = req.query.scno || req.user.username;
      const data = await ltService.getComplaintHistory(scno);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[LT Ctrl] getComplaintHistory error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getComplaintTracking(req, res) {
    try {
      const scno = req.query.scno || req.user.username;
      const complaintId = String(req.params.complaintId || '').trim();
      const data = await ltService.getComplaintTracking(scno, complaintId);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[LT Ctrl] getComplaintTracking error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  // ── eBill ───────────────────────────────────────────────────

  /**
   * Check eBill registration status
   */
  static async getEbillStatus(req, res) {
    try {
      const scno = req.query.scno || req.user.username;
      const data = await ltService.getEbillStatus(scno);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[LT Ctrl] getEbillStatus error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Register for eBill
   */
  static async ebillRegister(req, res) {
    try {
      const scno = req.user.username;
      const { email, mobile, mobileNo, sendMode } = req.body;
      const data = await ebillService.register({
        scno,
        emailId: email || '',
        mobileNo: mobile || mobileNo || '',
        sendMode: sendMode || 'both',
      });
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[LT Ctrl] ebillRegister error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Verify eBill OTP
   */
  static async ebillVerifyOtp(req, res) {
    try {
      const scno = req.user.username;
      const { otp } = req.body;
      const data = await ebillService.verifyOtp(scno, otp);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[LT Ctrl] ebillVerifyOtp error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Update eBill preferences
   */
  static async ebillUpdatePrefs(req, res) {
    try {
      const scno = req.user.username;
      const { email, mobile, emailId, mobileNo } = req.body;
      const data = await ebillService.updatePreferences({
        scno,
        emailId: email || emailId || '',
        mobileNo: mobile || mobileNo || '',
      });
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[LT Ctrl] ebillUpdatePrefs error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  // ── Prepaid ─────────────────────────────────────────────────

  /**
   * Get prepaid details (balance + isPrepaid flag)
   */
  static async getPrepaidDetails(req, res) {
    try {
      const scno = req.query.scno || req.user.username;
      const data = await ltService.getPrepaidDetails(scno);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[LT Ctrl] getPrepaidDetails error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Get prepaid top-up history
   */
  static async getPrepaidHistory(req, res) {
    try {
      const scno = req.query.scno || req.user.username;
      const data = await ltService.getPrepaidHistory(scno);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[LT Ctrl] getPrepaidHistory error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  // ── Profile ─────────────────────────────────────────────────

  /**
   * Update profile (mobile / email)
   */
  static async updateProfile(req, res) {
    try {
      const scno = req.user.username;
      const { mobile, email } = req.body;
      const data = await ltService.updateProfile(scno, { mobile, email });
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[LT Ctrl] updateProfile error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Get all SCNOs mapped to the logged-in user.
   *
   * Resolution:
   *   1. If the user has rows in WSS_USER_SCNOMAP (the portal mapping table),
   *      return those SCNOs.
   *   2. Otherwise fall back to interpreting the username as an SCNO and
   *      returning its consumer details (legacy behaviour for users who
   *      registered with their SCNO as the USERNAME).
   */
  static async getScnoList(req, res) {
    try {
      const authDAO = require('../dao/auth.dao');
      const userId  = req.user.userId;
      const username = req.user.username;

      let data = [];
      if (userId) {
        try {
          data = await authDAO.getUserScnoMap(userId);
        } catch (mapErr) {
          logger.warn(`[LT Ctrl] SCNOMAP lookup failed, falling back to username path: ${mapErr.message}`);
        }
      }

      if ((!data || data.length === 0) && username && /^[A-Za-z0-9]{6,}$/.test(username)) {
        data = await ltService.getScnoDetails(username);
      }

      res.status(200).json({ success: true, data: data || [] });
    } catch (err) {
      logger.error(`[LT Ctrl] getScnoList error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }
}

module.exports = LtController;
