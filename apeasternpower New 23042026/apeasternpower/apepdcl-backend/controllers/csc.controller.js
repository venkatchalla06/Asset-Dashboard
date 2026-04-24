'use strict';

const cscService = require('../services/csc.service');
const logger = require('../utils/logger');

class CscController {

  static async getWalletBalance(req, res) {
    try {
      const { userId, password } = req.body;
      cscService.validateCredentials(userId, password);
      const data = await cscService.getBalance(userId);
      res.status(200).json({ success: true, data });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[CscCtrl] getWalletBalance error: ${err.message}`);
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async initiateTopup(req, res) {
    try {
      const { userId, password, amount, transactionRef } = req.body;
      cscService.validateCredentials(userId, password);
      const result = await cscService.topup({ userId, amount, transactionRef });
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[CscCtrl] initiateTopup error: ${err.message}`);
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getTempBalance(req, res) {
    try {
      const { userId, password } = req.body;
      cscService.validateCredentials(userId, password);
      const data = await cscService.getTempBalance(userId);
      res.status(200).json({ success: true, data });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[CscCtrl] getTempBalance error: ${err.message}`);
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }
}

module.exports = CscController;
