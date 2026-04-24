'use strict';

const CareersDAO = require('../dao/careers.dao');
const logger = require('../utils/logger');

class CareersService {

  /**
   * Submit a new career application
   */
  static async submitApplication(data) {
    if (!data.fullName || !data.mobileNumber || !data.aadhaarCardNumber) {
      throw { status: 400, message: 'Missing required personal information' };
    }
    
    // Generate an application ID
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const applicationId = `COEET${new Date().getFullYear()}${randomNum}`;
    
    const payload = { ...data, applicationId };
    return await CareersDAO.saveApplication(payload);
  }

  /**
   * Get an applicant's submitted details
   */
  static async getApplication(searchTerm) {
    if (!searchTerm) {
      throw { status: 400, message: 'Search term (Mobile Number or Application ID) is required' };
    }
    
    const details = await CareersDAO.getApplicantDetails(searchTerm);
    if (!details) {
      throw { status: 404, message: 'No application found for the provided details' };
    }
    
    return details;
  }
}

module.exports = CareersService;
