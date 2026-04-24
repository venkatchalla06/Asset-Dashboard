'use strict';

const VendorService = require('../services/vendor.service');
const logger = require('../utils/logger');

class VendorController {

  static async getList(req, res) {
    try {
      const type = req.query.type;
      const data = await VendorService.getVendorList(type);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[VendorCtrl] getList error: ${err.message}`);
      res.status(err.status || 500).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getBlacklistedContractors(req, res) {
    try {
      const data = await VendorService.getBlacklistedContractors();
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[VendorCtrl] getBlacklistedContractors error: ${err.message}`);
      res.status(err.status || 500).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getBlacklistedFirms(req, res) {
    try {
      const data = await VendorService.getBlacklistedFirms();
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[VendorCtrl] getBlacklistedFirms error: ${err.message}`);
      res.status(err.status || 500).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }
}

module.exports = VendorController;
