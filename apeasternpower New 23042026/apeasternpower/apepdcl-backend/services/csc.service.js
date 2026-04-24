'use strict';

const cscDao = require('../dao/csc.dao');
const crypto = require('crypto');
const logger = require('../utils/logger');

class CscService {

  /**
   * Validate CSC credentials against env vars
   */
  static validateCredentials(userId, password) {
    const validUser = process.env.APNACSC_USER || 'EAPNAUSER';
    const validPwd = process.env.APNACSC_PWD || '!ApEpdcl@123v*p';

    if (userId !== validUser || password !== validPwd) {
      throw { status: 401, message: 'Invalid CSC credentials' };
    }
    return true;
  }

  /**
   * Get wallet balance
   */
  static async getBalance(userId) {
    if (!userId) {
      throw { status: 400, message: 'User ID is required' };
    }
    const balance = await cscDao.getBalance(userId);
    if (!balance) {
      throw { status: 404, message: 'No wallet found for this user' };
    }
    return balance;
  }

  /**
   * Process CSC topup
   */
  static async topup(data) {
    if (!data.userId || !data.amount) {
      throw { status: 400, message: 'userId and amount are required' };
    }
    if (parseFloat(data.amount) <= 0) {
      throw { status: 400, message: 'Amount must be greater than zero' };
    }

    const topupData = {
      id: crypto.randomUUID(),
      userId: data.userId,
      amount: parseFloat(data.amount),
      transactionRef: data.transactionRef || '',
    };

    await cscDao.insertTopup(topupData);
    await cscDao.updateBalance(data.userId, parseFloat(data.amount));

    logger.info(`[CscSvc] Topup processed — User: ${data.userId}, Amount: ${data.amount}`);
    return { success: true, topupId: topupData.id };
  }

  /**
   * Get temporary balance entries
   */
  static async getTempBalance(userId) {
    if (!userId) {
      throw { status: 400, message: 'User ID is required' };
    }
    return cscDao.getTempBalance(userId);
  }
}

module.exports = CscService;
