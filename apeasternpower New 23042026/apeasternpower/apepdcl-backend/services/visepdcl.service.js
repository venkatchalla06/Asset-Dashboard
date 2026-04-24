'use strict';

const axios = require('axios');
const visepdclDao = require('../dao/visepdcl.dao');
const logger = require('../utils/logger');

class VisepdclService {

  /**
   * Get HT bill details from Oracle
   */
  static async getBillDetailsHT(username) {
    if (!username) {
      throw { status: 400, message: 'Username/SCNO is required' };
    }
    const billData = await visepdclDao.getBillDetailsHT(username);
    if (!billData) {
      throw { status: 404, message: 'No HT bill data found for this consumer' };
    }
    return billData;
  }

  /**
   * Get payment and consumption details from Oracle
   */
  static async getPayAndConsDetails(username) {
    if (!username) {
      throw { status: 400, message: 'Username/SCNO is required' };
    }
    return visepdclDao.getPayAndConsDetails(username);
  }

  /**
   * Get VAN number for payment
   */
  static async getVanNum(params) {
    if (!params || !params.scno) {
      throw { status: 400, message: 'SCNO is required' };
    }
    const vanData = await visepdclDao.getVanNum(params.type || 'LT', params.scno);
    if (!vanData) {
      return { van: null, message: 'VAN not found for this consumer' };
    }
    return vanData;
  }

  /**
   * HT Payment Information Service — calls external WhatsApp API
   */
  static async htPaymentInformationService(username) {
    if (!username) {
      throw { status: 400, message: 'Username is required' };
    }

    const url = process.env.EPWHATSAPP_URL;
    if (!url) {
      logger.warn('[VisepdclSvc] EPWHATSAPP_URL not configured');
      throw { status: 503, message: 'Payment information service unavailable' };
    }

    try {
      const response = await axios.post(url, {
        scno: username,
        type: 'HT_PAYMENT_INFO',
      }, { timeout: 15000 });

      return response.data || { errorCode: '0', regMessage: 'No response' };
    } catch (err) {
      logger.error(`[VisepdclSvc] HT Payment Info API error: ${err.message}`);
      throw { status: 502, message: 'External payment service unavailable' };
    }
  }
}

module.exports = VisepdclService;
