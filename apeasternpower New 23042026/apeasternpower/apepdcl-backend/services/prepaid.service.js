'use strict';

const axios = require('axios');
const crypto = require('crypto');
const prepaidDao = require('../dao/prepaid.dao');
const logger = require('../utils/logger');

class PrepaidService {

  /**
   * Get prepaid balance with validation
   */
  static async getBalance(scno) {
    if (!scno || scno.trim().length === 0) {
      throw { status: 400, message: 'SCNO is required' };
    }

    const isPrepaid = await prepaidDao.isPrepaidConsumer(scno.trim());
    if (!isPrepaid) {
      throw { status: 404, message: 'Consumer is not registered for prepaid service' };
    }

    const balance = await prepaidDao.getBalance(scno.trim());
    if (!balance) {
      throw { status: 404, message: 'No balance record found for this SCNO' };
    }
    return balance;
  }

  /**
   * Process prepaid topup — authenticate with Smart Meter API, then insert record
   */
  static async topup(data) {
    if (!data.scno || !data.amount) {
      throw { status: 400, message: 'SCNO and amount are required' };
    }
    if (parseFloat(data.amount) <= 0) {
      throw { status: 400, message: 'Amount must be greater than zero' };
    }

    // 1. Authenticate with Smart Meter API
    let smToken = null;
    try {
      const authResp = await axios.post(process.env.SM_AUTH_URL, {
        username: process.env.SM_AUTH_USER,
        password: process.env.SM_AUTH_PWD,
      }, { timeout: 10000 });
      smToken = authResp.data.token || authResp.data.jwt;
    } catch (err) {
      logger.error(`[PrepaidSvc] SM Auth failed: ${err.message}`);
      throw { status: 502, message: 'Smart Meter authentication failed' };
    }

    // 2. Send prepaid SMS via SM API
    if (smToken) {
      try {
        await axios.post(process.env.SM_PREPAID_SMS_URL, {
          scno: data.scno,
          amount: data.amount,
          transactionId: data.transactionId || '',
        }, {
          headers: { Authorization: `Bearer ${smToken}` },
          timeout: 10000,
        });
      } catch (err) {
        logger.warn(`[PrepaidSvc] SM Prepaid SMS failed (non-blocking): ${err.message}`);
      }
    }

    // 3. Insert topup record
    const topupData = {
      id: crypto.randomUUID(),
      scno: data.scno.trim(),
      amount: parseFloat(data.amount),
      paymentMode: data.paymentMode || 'ONLINE',
      transactionId: data.transactionId || '',
      createdBy: data.createdBy || 'WEBSITE',
    };

    await prepaidDao.insertTopup(topupData);
    logger.info(`[PrepaidSvc] Topup recorded — SCNO: ${data.scno}, Amount: ${data.amount}`);
    return { success: true, transactionId: topupData.id };
  }

  /**
   * Get topup history
   */
  static async getHistory(scno) {
    if (!scno || scno.trim().length === 0) {
      throw { status: 400, message: 'SCNO is required' };
    }
    return prepaidDao.getHistory(scno.trim());
  }
}

module.exports = PrepaidService;
