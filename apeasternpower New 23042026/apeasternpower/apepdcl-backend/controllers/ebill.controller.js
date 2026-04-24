'use strict';

const ebillService = require('../services/ebill.service');
const logger = require('../utils/logger');

class EbillController {

  static async register(req, res) {
    try {
      const result = await ebillService.register(req.body);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[EbillCtrl] register error: ${err.message}`);
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async verifyOtp(req, res) {
    try {
      const { scno, otp } = req.body;
      const result = await ebillService.verifyOtp(scno, otp);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[EbillCtrl] verifyOtp error: ${err.message}`);
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async update(req, res) {
    try {
      const result = await ebillService.updatePreferences(req.body);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[EbillCtrl] update error: ${err.message}`);
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getNotificationPreferences(req, res) {
    try {
      const scno = String(req.query.scno || '').trim();
      const result = await ebillService.getNotificationPreferences(scno);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[EbillCtrl] getNotificationPreferences error: ${err.message}`);
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async saveNotificationPreferences(req, res) {
    try {
      const result = await ebillService.saveNotificationPreferences(req.body || {});
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[EbillCtrl] saveNotificationPreferences error: ${err.message}`);
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getNotificationPreferenceHistory(req, res) {
    try {
      const scno = String(req.query.scno || '').trim();
      const limit = Number(req.query.limit || 10);
      const result = await ebillService.getNotificationPreferenceHistory(scno, limit);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[EbillCtrl] getNotificationPreferenceHistory error: ${err.message}`);
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async exportNotificationPreferenceHistoryCsv(req, res) {
    try {
      const scno = String(req.query.scno || '').trim();
      const limit = Number(req.query.limit || 25);
      const result = await ebillService.exportNotificationPreferenceHistoryCsv(scno, limit);
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="notification-preferences-${scno || 'unknown'}.csv"`);
      return res.status(200).send(result.csv);
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[EbillCtrl] exportNotificationPreferenceHistoryCsv error: ${err.message}`);
      return res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getOutagePreview(req, res) {
    try {
      const scno = String(req.query.scno || '').trim();
      const limit = Number(req.query.limit || 20);
      const result = await ebillService.getOutagePreview(scno, limit);
      return res.status(200).json({ success: true, data: result });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[EbillCtrl] getOutagePreview error: ${err.message}`);
      return res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getNotificationDeliveryStatus(req, res) {
    try {
      const scno = String(req.query.scno || '').trim();
      const result = await ebillService.getNotificationDeliveryStatus(scno);
      return res.status(200).json({ success: true, data: result });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[EbillCtrl] getNotificationDeliveryStatus error: ${err.message}`);
      return res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async confirmNotificationSubscription(req, res) {
    try {
      const result = await ebillService.confirmNotificationSubscription(req.body || {});
      return res.status(200).json({ success: true, data: result });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[EbillCtrl] confirmNotificationSubscription error: ${err.message}`);
      return res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getSubscriptionConfirmationHistory(req, res) {
    try {
      const scno = String(req.query.scno || '').trim();
      const limit = Number(req.query.limit || 10);
      const result = await ebillService.getSubscriptionConfirmationHistory(scno, limit);
      return res.status(200).json({ success: true, data: result });
    } catch (err) {
      const status = err.status || 500;
      logger.error(`[EbillCtrl] getSubscriptionConfirmationHistory error: ${err.message}`);
      return res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }
}

module.exports = EbillController;
