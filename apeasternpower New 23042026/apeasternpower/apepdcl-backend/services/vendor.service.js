'use strict';

const vendorDao = require('../dao/vendor.dao');
const logger = require('../utils/logger');
const ValidationUtil = require('../utils/validation.util');

/**
 * APEPDCL Enterprise Portal — Vendor Service
 * Derived from legacy GmitApEasternServiceImpl.java
 */
class VendorService {

  /**
   * Get the list of vendors by material category
   * @param {string} category 
   * @returns {Array} vendor list
   */
  static async getVendorList(category) {
    if (!category) {
      throw { status: 400, message: 'Material category type is required' };
    }
    const sanitizedCategory = ValidationUtil.sanitizeInput(category);
    try {
      return await vendorDao.getVendorList(sanitizedCategory);
    } catch (err) {
      logger.error(`[VendorService] getVendorList error: ${err.message}`);
      throw { status: 500, message: 'Failed to fetch vendor list' };
    }
  }

  /**
   * Register a new vendor
   * Note: This is an extensible stub for the actual VENDOR_REGISTRATION insertion
   * from the frontend vendor portal.
   * @param {Object} data 
   */
  static async registerVendor(data) {
    if (!data.firmName || !data.contactEmail) {
      throw { status: 400, message: 'Firm name and email are required' };
    }

    if (!ValidationUtil.isValidEmail(data.contactEmail)) {
      throw { status: 400, message: 'Invalid contact email' };
    }

    try {
      // Future: Actual DAO integration for VENDOR_REGISTRATION table
      // await vendorDao.registerVendor({...data});
      return { success: true, message: 'Vendor registration submitted successfully' };
    } catch (err) {
      logger.error(`[VendorService] registerVendor error: ${err.message}`);
      throw { status: 500, message: 'Vendor registration failed' };
    }
  }

  static async getBlacklistedContractors() {
    try {
      return await vendorDao.getBlacklistedContractors();
    } catch (err) {
      logger.error(`[VendorService] getBlacklistedContractors error: ${err.message}`);
      throw { status: 500, message: 'Failed to fetch blacklisted contractors' };
    }
  }

  static async getBlacklistedFirms() {
    try {
      return await vendorDao.getBlacklistedFirms();
    } catch (err) {
      logger.error(`[VendorService] getBlacklistedFirms error: ${err.message}`);
      throw { status: 500, message: 'Failed to fetch blacklisted firms' };
    }
  }
}

module.exports = VendorService;
