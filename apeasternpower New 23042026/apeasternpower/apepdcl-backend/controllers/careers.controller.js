'use strict';

const careersService = require('../services/careers.service');
const logger = require('../utils/logger');

class CareersController {

  /**
   * Submit new career application
   * POST /api/careers/apply
   */
  static async submitApplication(req, res) {
    try {
      const result = await careersService.submitApplication(req.body);
      res.status(200).json({ success: true, message: 'Application submitted successfully', data: result });
    } catch (err) {
      logger.error(`[Careers Ctrl] submitApplication error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Get application status/details
   * GET /api/careers/status?q=mobileOrAppId
   */
  static async getApplicationStatus(req, res) {
    try {
      const { q } = req.query;
      const data = await careersService.getApplication(q);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Careers Ctrl] getApplicationStatus error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }
}

module.exports = CareersController;
