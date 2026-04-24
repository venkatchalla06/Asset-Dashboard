'use strict';

const pfaDao = require('../dao/pfa.dao');
const logger = require('../utils/logger');

class PfaService {

  /**
   * Submit a PFA grievance
   */
  static async submitGrievance(data, file, ipAddress) {
    if (!data.applicantName) {
      throw { status: 400, message: 'Applicant name is required' };
    }
    if (!data.phoneNo || data.phoneNo.length < 10) {
      throw { status: 400, message: 'Valid phone number is required' };
    }
    if (!data.grievanceDetails) {
      throw { status: 400, message: 'Grievance details are required' };
    }

    const grievanceNumber = await pfaDao.getNextGrievanceNumber();

    let uploadedPath = '';
    if (file) {
      try {
        const DMSUtil = require('../utils/dms.util');
        const dmsTargetFolder = `/PFA/${new Date().getFullYear()}`;
        const ext = file.originalname.substring(file.originalname.lastIndexOf('.'));
        file.originalname = `PFA_${grievanceNumber}${ext}`;
        uploadedPath = await DMSUtil.uploadFile(file, dmsTargetFolder);
      } catch (err) {
        logger.warn(`[PfaSvc] DMS Upload failed for PFA ${grievanceNumber}`);
        uploadedPath = '';
      }
    }

    const payload = {
      grievanceNumber,
      grievanceType: data.type === 'GROUP' ? 'GROUP' : 'GRIEVANCE',
      applicantName: data.applicantName,
      applicantAddress: data.applicantAddress || '',
      phoneNo: data.phoneNo,
      emailId: data.emailId || '',
      scno: data.scno || '',
      grievanceDetails: data.grievanceDetails,
      circleName: data.circleName || '',
      divisionName: data.divisionName || '',
      sectionName: data.sectionName || '',
      proofDocument: uploadedPath,
      ipAddress: ipAddress || '',
    };

    await pfaDao.submitGrievance(payload);
    logger.info(`[PfaSvc] Grievance submitted: ${grievanceNumber}`);
    return { success: true, grievanceNumber };
  }

  /**
   * Track a PFA grievance by number
   */
  static async trackGrievance(grievanceNumber) {
    if (!grievanceNumber) {
      throw { status: 400, message: 'Grievance number is required' };
    }
    const result = await pfaDao.trackGrievance(grievanceNumber.trim());
    if (!result) {
      throw { status: 404, message: 'Grievance not found' };
    }
    return result;
  }

  /**
   * List grievances for a SCNO
   */
  static async listByScno(scno) {
    if (!scno) {
      throw { status: 400, message: 'SCNO is required' };
    }
    return pfaDao.listByScno(scno.trim());
  }
}

module.exports = PfaService;
