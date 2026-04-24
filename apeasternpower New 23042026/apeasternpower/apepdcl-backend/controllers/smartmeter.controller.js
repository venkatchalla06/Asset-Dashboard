'use strict';

const smartMeterService = require('../services/smartmeter.service');
const logger = require('../utils/logger');

class SmartMeterController {

  /**
   * Search for a smart meter consumer
   * GET /api/smartmeter/search?q=SCNO
   */
  static async searchConsumer(req, res) {
    try {
      const { q } = req.query;
      const data = await smartMeterService.getConsumerDetails(q);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[SmartMeter Ctrl] searchConsumer error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Get load profile interval data
   * POST /api/smartmeter/load-profile
   */
  static async getLoadProfile(req, res) {
    try {
      // Expects: { scno, type, subtype, month, fromDate, toDate, date }
      const data = await smartMeterService.getLoadProfile(req.body);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[SmartMeter Ctrl] getLoadProfile error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Get Smart Meter rollout stats
   * GET /api/smartmeter/stats
   */
  static async getStats(req, res) {
    try {
      const data = await smartMeterService.getDashboardStats();
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[SmartMeter Ctrl] getStats error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }
}

module.exports = SmartMeterController;
