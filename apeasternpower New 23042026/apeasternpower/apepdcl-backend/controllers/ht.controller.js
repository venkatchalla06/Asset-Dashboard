'use strict';

const htService = require('../services/ht.service');
const visepdclService = require('../services/visepdcl.service');
const db = require('../config/db');
const { generateLTBillPDF } = require('../utils/pdf.bill.generator');
const { validateCaptcha } = require('../middleware/captcha');
const logger = require('../utils/logger');

class HtController {

  static async getHtHome(req, res) {
    try {
      const username = req.user.username;
      const userType = req.user.userType;

      if (!['HT', 'DEPTCSC', 'APNACSC'].includes(userType)) {
        return res.status(403).json({ success: false, message: 'Forbidden: HT user type required' });
      }

      const billDetails = await visepdclService.getBillDetailsHT(username);
      const payAndConsDetails = await visepdclService.getPayAndConsDetails(username);

      return res.status(200).json({ success: true, data: { billDetails, payAndConsDetails } });
    } catch (err) {
      logger.error(`[HT Ctrl] getHtHome error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getVanHT(req, res) {
    try {
      const scno = req.user.username;
      const result = await visepdclService.getVanNum({ type: 'HT', scno });
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      logger.error(`[HT Ctrl] getVanHT error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * HT View Bill — generate PDF from visepdcl bill details
   */
  static async getViewBill(req, res) {
    try {
      const username = req.user.username;
      const billData = await visepdclService.getBillDetailsHT(username);

      if (!billData) {
        return res.status(404).json({ success: false, message: 'Bill data not found' });
      }

      const pdfBuffer = await generateLTBillPDF(billData);
      res.writeHead(200, {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="ht_bill_${username}.pdf"`,
        'Content-Length': pdfBuffer.length,
      });
      res.end(pdfBuffer);
    } catch (err) {
      logger.error(`[HT Ctrl] getViewBill error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getIsoaDownHT(req, res) {
    try {
      const { month, year } = req.body;
      const scno = req.user.username;

      const result = await htService.getIsoaReport(scno, month, year);

      if (!result) {
        return res.status(404).json({ success: false, message: 'ISOA Data Not Found' });
      }
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      logger.error(`[HT Ctrl] getIsoaDownHT error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  /**
   * HT Complaint History — query GD_COMPLAINT_DETAILS from gmit
   */
  static async getComplaintHistory(req, res) {
    try {
      const scno = req.user.username;
      const sql = `
        SELECT COMPLAINT_ID, TO_CHAR(COMPLAINT_DATE, 'DD-MON-YYYY') AS COMPLAINT_DATE,
               CIRCLE_NAME, DIVISION_NAME, SECTION_NAME, RECTIFICATION_FLAG,
               CREATED_BY
        FROM GD_COMPLAINT_DETAILS
        WHERE PROJECT_TYPE = 'CB' AND CREATED_BY = :scno
        ORDER BY COMPLAINT_DATE DESC
      `;
      const result = await db.executeQuery('gmit', sql, { scno });
      res.status(200).json({ success: true, data: result.rows || [] });
    } catch (err) {
      logger.error(`[HT Ctrl] getComplaintHistory error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  static async paymentInfo(req, res) {
    try {
      const { captcha } = req.body;
      if (!captcha || !validateCaptcha(captcha, req.session)) {
        return res.status(400).json({ success: false, message: 'Invalid CAPTCHA' });
      }

      const result = await visepdclService.htPaymentInformationService(req.user.username);

      if (result && result.errorCode === '1' && result.regMessage === 'Success') {
        res.status(200).json({ success: true, data: result });
      } else {
        res.status(400).json({ success: false, message: 'Payment information pull failed' });
      }
    } catch (err) {
      logger.error(`[HT Ctrl] paymentInfo error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * HT SCNO list by circle
   */
  static async getScnoList(req, res) {
    try {
      const circle = req.query.circle;
      if (!circle) {
        return res.status(400).json({ success: false, message: 'Circle parameter is required' });
      }
      const sql = `
        SELECT BCM.SCNO, SUBSTR(BCM.SURNAME,1,20)||' '||BCM.NAME AS NAME
        FROM CMTCONSUMER_M BCM, COMMON_MASTER.OFFICE_MASTER O
        WHERE BCM.OFFICE_ID = O.SECTION_ID
          AND O.CIRCLE_NAME = :circle
          AND BCM.RECORD_STATUS = 'ACTIVE'
          AND BCM.CATEGORY IN (SELECT CAT_ID FROM HHC_SUBCATEGORY_CODE_SAP WHERE SCCAT IN ('6','7','8','9'))
        ORDER BY BCM.SCNO
      `;
      const result = await db.executeQuery('epccb', sql, { circle });
      res.status(200).json({ success: true, data: result.rows || [] });
    } catch (err) {
      logger.error(`[HT Ctrl] getScnoList error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }
}

module.exports = HtController;
