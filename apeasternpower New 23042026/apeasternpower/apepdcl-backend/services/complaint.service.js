'use strict';

const ComplaintDAO = require('../dao/complaint.dao');
const ComplaintOracleDAO = require('../dao/complaint.oracle.dao');
const smsUtil = require('../utils/sms.util');
const logger = require('../utils/logger');
const ValidationUtil = require('../utils/validation.util');

/**
 * APEPDCL Enterprise Portal — Complaint Service
 * Derived from legacy ComplaintServiceImpl.java
 */
class ComplaintService {

  /**
   * Register a new complaint in MySQL (Mobile App DB)
   * @param {Object} data 
   * @returns {Object} Result with complaintId
   */
  static async registerComplaint(data) {
    // 1. Validate SCNO
    if (!ValidationUtil.isValidScno(data.scno)) {
      throw { status: 400, message: 'Invalid SCNO format' };
    }

    // 2. Fetch office details via DAO check
    const officeDetails = await ComplaintDAO.scnoCheckData(data.scno);
    if (!officeDetails || officeDetails.length === 0) {
      throw { status: 404, message: 'Consumer details not found for given SCNO' };
    }

    // 3. Register complaint via DAO
    try {
      const complaintId = await ComplaintDAO.registerComplaint(data, officeDetails[0]);
      
      // 4. Send SMS notification asynchronously
      if (data.phNo && ValidationUtil.isValidMobile(data.phNo)) {
        this.sendComplaintSMS(data.phNo, complaintId);
      }

      return {
        complaintId,
        message: `Complaint Registered successfully against service number ${data.scno}. Complaint Number is : ${complaintId}`
      };
    } catch (err) {
      logger.error(`[ComplaintService] registerComplaint error: ${err.message}`);
      throw { status: 500, message: 'Unable to register complaint' };
    }
  }

  /**
   * Save Website complaint to Oracle (GD_COMPLAINT_DETAILS)
   * @param {Object} data 
   */
  static async registerOracleComplaint(data) {
    if (!ValidationUtil.isValidScno(data.scno)) {
      throw { status: 400, message: 'Invalid SCNO format' };
    }

    try {
      // Get next sequence
      const nextSeq = await ComplaintOracleDAO.getNextComplaintSeq();
      const complaintId = `W${new Date().getFullYear()}${nextSeq.padStart(6, '0')}`;
      
      const payload = {
        ...data,
        complaintId,
        createdBy: 'WEBSITE'
      };

      await ComplaintOracleDAO.saveComplaint(payload);

      if (data.phNo && ValidationUtil.isValidMobile(data.phNo)) {
        this.sendComplaintSMS(data.phNo, complaintId);
      }

      return {
        complaintId,
        message: `Complaint Registered successfully against service number ${data.scno}. Complaint Number is : ${complaintId}`
      };
    } catch (err) {
      logger.error(`[ComplaintService] registerOracleComplaint error: ${err.message}`);
      throw { status: 500, message: 'Unable to register complaint in Oracle' };
    }
  }

  /**
   * Send SMS Notification utilizing FastSMS
   * @param {string} phNo 
   * @param {string} compId 
   */
  static sendComplaintSMS(phNo, compId) {
    try {
      const smsUrl = process.env.SMS_COMPLAINT_URL || 'http://59.144.184.78:9001/epdcl/sms/SMSComplaint.jsp?';
      const message = `Dear Consumer, Your complaint has been registered. Ref: ${compId}. Team APEPDCL`;
      
      // Call Fast SMS template flow
      smsUtil.sendSMS(smsUrl, phNo, message);
    } catch (err) {
      logger.error(`[ComplaintService] sendComplaintSMS failed: ${err.message}`);
    }
  }

  /**
   * Get MySQL complaint status with masking
   */
  static async getComplaintStatus(compId) {
    if (!compId) throw { status: 400, message: 'Complaint ID is required' };
    const statusData = await ComplaintDAO.getComplaintStatusData(compId);
    if (!statusData) {
      throw { status: 404, message: 'Complaint details not found' };
    }
    return statusData;
  }

  /**
   * Get Oracle complaint status
   */
  static async getOracleComplaintStatus(compId) {
    if (!compId) throw { status: 400, message: 'Complaint ID is required' };
    const result = await ComplaintOracleDAO.getComplaintStatus(compId);
    if (!result || result.length === 0) {
      throw { status: 404, message: 'Complaint details not found in Website Tracking' };
    }
    return result[0];
  }

  static async getComplaintHistory(scno) {
    if (!ValidationUtil.isValidScno(scno)) {
      throw { status: 400, message: 'Invalid SCNO' };
    }
    return await ComplaintDAO.getComplaintHistory(scno);
  }

  static async getComplaintTypes() {
    return await ComplaintDAO.getComplaintTypeList();
  }

  static async getComplaintSubTypes(typeId) {
    if (!typeId) throw { status: 400, message: 'Type ID is required' };
    return await ComplaintDAO.getComplaintSubTypeList(typeId);
  }

  static async getOutageStatus(scno) {
    if (!ValidationUtil.isValidScno(scno)) {
      throw { status: 400, message: 'Invalid SCNO format' };
    }
    const outageTime = await ComplaintDAO.getOutageOfScnoData(scno);
    return {
      hasOutage: !!outageTime,
      outageStartTime: outageTime || null
    };
  }
}

module.exports = ComplaintService;
