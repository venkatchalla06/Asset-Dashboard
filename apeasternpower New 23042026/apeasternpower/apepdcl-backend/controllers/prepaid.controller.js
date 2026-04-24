'use strict';

const prepaidService = require('../services/prepaid.service');
const logger = require('../utils/logger');

class PrepaidController {

  static async getBalance(req, res) {
    try {
      const { scno } = req.params;
      const data = await prepaidService.getBalance(scno);
      res.status(200).json({ success: true, data });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[PrepaidCtrl] getBalance error: ${err.message}`);
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async topup(req, res) {
    try {
      const result = await prepaidService.topup(req.body);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[PrepaidCtrl] topup error: ${err.message}`);
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getHistory(req, res) {
    try {
      const { scno } = req.params;
      const data = await prepaidService.getHistory(scno);
      res.status(200).json({ success: true, data });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[PrepaidCtrl] getHistory error: ${err.message}`);
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }
}

module.exports = PrepaidController;
