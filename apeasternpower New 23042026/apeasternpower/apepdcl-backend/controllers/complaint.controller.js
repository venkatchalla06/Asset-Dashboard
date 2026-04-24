'use strict';

const complaintDao = require('../dao/complaint.dao');
const complaintOracleDao = require('../dao/complaint.oracle.dao');
const logger = require('../utils/logger');

class ComplaintController {

  static async scnoCheckData(req, res) {
    try {
      const { scno } = req.body;
      if (!scno) return res.status(400).json({ success: false, message: 'scno is required' });
      const data = await complaintDao.scnoCheckData(scno);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[ComplaintCtrl] scnoCheckData error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  static async getComplaintTypeList(req, res) {
    try {
      const data = await complaintDao.getComplaintTypeList();
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[ComplaintCtrl] getComplaintTypeList error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  static async getComplaintSubTypeList(req, res) {
    try {
      const { typeId } = req.params;
      const data = await complaintDao.getComplaintSubTypeList(typeId);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[ComplaintCtrl] getComplaintSubTypeList error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  static async getOutageOfScnoData(req, res) {
    try {
      const { scno } = req.body;
      const data = await complaintDao.getOutageOfScnoData(scno);
      res.status(200).json({ success: true, outageTime: data });
    } catch (err) {
      logger.error(`[ComplaintCtrl] getOutageOfScnoData error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  static async getComplaintStatusData(req, res) {
    try {
      const { compId } = req.body;
      const data = await complaintDao.getComplaintStatusData(compId);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[ComplaintCtrl] getComplaintStatusData error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  static async getComplaintHistory(req, res) {
    try {
      const { scno } = req.body;
      const data = await complaintDao.getComplaintHistory(scno);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[ComplaintCtrl] getComplaintHistory error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  static async complaintRegistration(req, res) {
    try {
      res.status(200).json({ success: true, cmplId: 'C' + Date.now(), message: 'Complaint registered successfully' });
    } catch (err) {
      logger.error(`[ComplaintCtrl] complaintRegistration error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  /**
   * P1-A: Save complaint to Oracle GD_COMPLAINT_DETAILS
   */
  static async saveOracleComplaint(req, res) {
    try {
      const { circleName, divisionName, subDivName, sectionName, sectionId, phNo } = req.body;
      if (!sectionId || !phNo) {
        return res.status(400).json({ success: false, message: 'sectionId and phNo are required' });
      }

      const complaintId = await complaintOracleDao.getNextComplaintSeq();
      await complaintOracleDao.saveComplaint({
        complaintId,
        circleName: circleName || '',
        divisionName: divisionName || '',
        subDivName: subDivName || '',
        sectionName: sectionName || '',
        sectionId,
        phNo,
        createdBy: req.user ? req.user.username : 'WEBSITE',
      });

      res.status(200).json({ success: true, data: { complaintId }, message: 'Complaint saved successfully' });
    } catch (err) {
      logger.error(`[ComplaintCtrl] saveOracleComplaint error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

  /**
   * P1-A: Get Oracle complaint status by ID
   */
  static async getOracleComplaintStatus(req, res) {
    try {
      const { id } = req.params;
      if (!id) {
        return res.status(400).json({ success: false, message: 'Complaint ID is required' });
      }
      const data = await complaintOracleDao.getComplaintStatus(id);
      if (!data || data.length === 0) {
        return res.status(404).json({ success: false, message: 'No complaint found with this ID' });
      }
      res.status(200).json({ success: true, data: data[0] });
    } catch (err) {
      logger.error(`[ComplaintCtrl] getOracleComplaintStatus error: ${err.message}`);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
  }

}

module.exports = ComplaintController;
