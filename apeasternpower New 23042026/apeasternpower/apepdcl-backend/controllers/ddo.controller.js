'use strict';

const ddoService = require('../services/ddo.service');
const logger = require('../utils/logger');

/**
 * DDO Controller — handles HTTP requests for DDO portal
 */
class DdoController {

  /**
   * DDO Dashboard — summary stats
   */
  static async getDashboard(req, res) {
    try {
      const officeId = req.query.officeId || req.user?.officeId || '';
      const data = await ddoService.getDashboard(officeId);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[DDO Ctrl] getDashboard error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Office consumption data
   */
  static async getOfficeConsumption(req, res) {
    try {
      const officeId = req.query.officeId || req.user?.officeId || '';
      const data = await ddoService.getOfficeConsumption(officeId);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[DDO Ctrl] getOfficeConsumption error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Exception report
   */
  static async getExceptionReport(req, res) {
    try {
      const officeId = req.query.officeId || req.user?.officeId || '';
      const data = await ddoService.getExceptionReport(officeId);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[DDO Ctrl] getExceptionReport error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Street light hourly consumption
   */
  static async getStreetlightHourly(req, res) {
    try {
      const sectionId = req.query.sectionId || req.user?.officeId || '';
      const data = await ddoService.getStreetlightHourly(sectionId);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[DDO Ctrl] getStreetlightHourly error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Street light exception report
   */
  static async getStreetlightException(req, res) {
    try {
      const sectionId = req.query.sectionId || req.user?.officeId || '';
      const data = await ddoService.getStreetlightException(sectionId);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[DDO Ctrl] getStreetlightException error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Connection status summary
   */
  static async getConnectionStatus(req, res) {
    try {
      const officeId = req.query.officeId || req.user?.officeId || '';
      const data = await ddoService.getConnectionStatus(officeId);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[DDO Ctrl] getConnectionStatus error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }
}

module.exports = DdoController;
