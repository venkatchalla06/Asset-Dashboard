'use strict';

const billDao = require('../dao/bill.dao');
const PaymentDao = require('../dao/payment.dao');
const ComplaintDAO = require('../dao/complaint.dao');
const EbillDAO = require('../dao/ebill.dao');
const PrepaidDAO = require('../dao/prepaid.dao');
const db = require('../config/db');
const QUERIES = require('../queries/sql.queries');
const logger = require('../utils/logger');

/**
 * LT Service — orchestrates DAO calls for the LT Consumer Portal
 */
class LtService {
  static parseDateTime(value) {
    if (!value) return null;
    const d = new Date(value);
    if (!Number.isNaN(d.getTime())) return d;
    return null;
  }

  static addHours(base, hours) {
    if (!base || !Number.isFinite(hours)) return null;
    return new Date(base.getTime() + (hours * 60 * 60 * 1000));
  }

  static deriveSlaHours(complaintType = '') {
    const text = String(complaintType || '').toLowerCase();
    if (text.includes('no power') || text.includes('interruption') || text.includes('outage')) return 4;
    return 8;
  }

  /**
   * Get bill history for an SCNO
   * Returns all bills from MBC.LTBILL_DETAILS_T sorted by issue date descending
   */
  static async getBillHistory(scno) {
    if (!scno) throw { status: 400, message: 'SCNO is required' };
    try {
      const result = await db.executeQuery('epccb', QUERIES.LT_BILL_HISTORY, { scno: scno.toUpperCase() });
      return result.rows || [];
    } catch (err) {
      logger.error(`[LtService] getBillHistory error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get consumption history — extracts bill units from bill details
   * Re-uses bill history and maps to a consumption-friendly format
   */
  static async getConsumptionHistory(scno) {
    if (!scno) throw { status: 400, message: 'SCNO is required' };
    try {
      const result = await db.executeQuery('epccb', QUERIES.LT_BILL_HISTORY, { scno: scno.toUpperCase() });
      const rows = result.rows || [];
      // Map to consumption-friendly format
      return rows.map(r => ({
        billDate: r.BLISSUE_DT,
        amount: r.BILL_AMOUNT,
        arrears: r.ARR_DUE,
      }));
    } catch (err) {
      logger.error(`[LtService] getConsumptionHistory error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get payment history for an SCNO from ONLINE_BILL_PAID
   */
  static async getPaymentHistory(scno) {
    if (!scno) throw { status: 400, message: 'SCNO is required' };
    try {
      const result = await db.executeQuery('tpp', QUERIES.LT_PAYMENT_HISTORY, { scno: scno.toUpperCase() });
      return result.rows || [];
    } catch (err) {
      logger.error(`[LtService] getPaymentHistory error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get complaint history for an SCNO from cm_complaint
   */
  static async getComplaintHistory(scno) {
    if (!scno) throw { status: 400, message: 'SCNO is required' };
    try {
      return await ComplaintDAO.getComplaintHistory(scno.toUpperCase());
    } catch (err) {
      logger.error(`[LtService] getComplaintHistory error: ${err.message}`);
      throw err;
    }
  }

  static async getComplaintTracking(scno, complaintId) {
    if (!scno) throw { status: 400, message: 'SCNO is required' };
    if (!complaintId) throw { status: 400, message: 'Complaint ID is required' };
    try {
      const history = await ComplaintDAO.getComplaintHistory(scno.toUpperCase());
      const ownsComplaint = (history || []).some((row) => String(row.COMPLAINT_DAY_ID || '').trim() === String(complaintId).trim());
      if (!ownsComplaint) throw { status: 404, message: 'Complaint not found for this consumer' };

      const status = await ComplaintDAO.getComplaintStatusData(complaintId);
      if (!status) throw { status: 404, message: 'Complaint details not found' };

      const createdAt = this.parseDateTime(status.compRegDt);
      const resolvedAt = this.parseDateTime(status.rectDt);
      const slaHours = this.deriveSlaHours(status.complaintType);
      const dueAt = this.addHours(createdAt, slaHours);
      const now = new Date();
      const remainingMinutes = dueAt ? Math.floor((dueAt.getTime() - now.getTime()) / 60000) : null;
      const breached = dueAt ? now.getTime() > dueAt.getTime() && !resolvedAt : false;

      const timeline = [
        { key: 'registered', label: 'Complaint Registered', at: status.compRegDt || null, done: !!status.compRegDt, note: status.complaintDetails || '' },
        { key: 'in_progress', label: 'Under Progress', at: status.etr || null, done: String(status.compStatus || '').toLowerCase().includes('progress'), note: status.remarks || '' },
        { key: 'resolved', label: 'Resolved / Rectified', at: status.rectDt || null, done: !!status.rectDt, note: status.add2 || '' },
      ];

      return {
        complaintId: status.complaintDayId || complaintId,
        complaintType: status.complaintType || '',
        complaintSubType: status.complaintSubType || '',
        status: status.compStatus || 'UNDER PROGRESS',
        etr: status.etr || null,
        remarks: status.remarks || '',
        timeline,
        sla: {
          hours: slaHours,
          dueAt: dueAt ? dueAt.toISOString() : null,
          remainingMinutes,
          breached,
        },
      };
    } catch (err) {
      logger.error(`[LtService] getComplaintTracking error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get eBill registration status
   */
  static async getEbillStatus(scno) {
    if (!scno) throw { status: 400, message: 'SCNO is required' };
    try {
      const isRegistered = await EbillDAO.isRegistered(scno.toUpperCase());
      return { registered: isRegistered, scno };
    } catch (err) {
      logger.error(`[LtService] getEbillStatus error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get prepaid details for an SCNO (balance + check if prepaid)
   */
  static async getPrepaidDetails(scno) {
    if (!scno) throw { status: 400, message: 'SCNO is required' };
    try {
      const isPrepaid = await PrepaidDAO.isPrepaidConsumer(scno.toUpperCase());
      if (!isPrepaid) {
        return { isPrepaid: false, balance: null };
      }
      const balance = await PrepaidDAO.getBalance(scno.toUpperCase());
      return { isPrepaid: true, balance };
    } catch (err) {
      logger.error(`[LtService] getPrepaidDetails error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get prepaid top-up history
   */
  static async getPrepaidHistory(scno) {
    if (!scno) throw { status: 400, message: 'SCNO is required' };
    try {
      return await PrepaidDAO.getHistory(scno.toUpperCase());
    } catch (err) {
      logger.error(`[LtService] getPrepaidHistory error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Update consumer profile (mobile / email)
   */
  static async updateProfile(scno, { mobile, email }) {
    if (!scno) throw { status: 400, message: 'SCNO is required' };
    try {
      if (mobile) {
        await db.executeDML('epccb', QUERIES.LT_UPDATE_MOBILE, { scno: scno.toUpperCase(), mobile });
      }
      if (email) {
        await db.executeDML('epccb', QUERIES.LT_UPDATE_EMAIL, { scno: scno.toUpperCase(), email });
      }
      return { success: true, message: 'Profile updated successfully' };
    } catch (err) {
      logger.error(`[LtService] updateProfile error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get consumer details for an SCNO
   */
  static async getScnoDetails(scno) {
    if (!scno) throw { status: 400, message: 'SCNO is required' };
    try {
      const result = await db.executeQuery('epccb', QUERIES.LT_SCNO_DETAILS, { scno: scno.toUpperCase() });
      return result.rows || [];
    } catch (err) {
      logger.error(`[LtService] getScnoDetails error: ${err.message}`);
      throw err;
    }
  }
}

module.exports = LtService;
