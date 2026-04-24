'use strict';

const pfaService = require('../services/pfa.service');
const logger = require('../utils/logger');

class PfaController {

  static async submitApp(req, res) {
    try {
      const ipAddress = req.headers['x-forwarded-for'] || req.ip;
      const file = req.file || null;
      // Parse formData depending on how frontend packs it (sometimes multipart comes in as req.body.data JSON string)
      const payload = req.body.data ? JSON.parse(req.body.data) : req.body;
      const result = await pfaService.submitGrievance(payload, file, ipAddress);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[PFA Ctrl] submitApp error: ${err.message}`);
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async trackApp(req, res) {
    try {
      const { trackingId } = req.query;
      const result = await pfaService.trackGrievance(trackingId);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[PFA Ctrl] trackApp error: ${err.message}`);
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async listApps(req, res) {
    try {
      const scno = req.query.scno || (req.user && req.user.username);
      const data = await pfaService.listByScno(scno);
      res.status(200).json({ success: true, data });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[PFA Ctrl] listApps error: ${err.message}`);
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }
}

module.exports = PfaController;
