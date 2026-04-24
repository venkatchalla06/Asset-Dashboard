'use strict';

const db = require('../config/db');
const logger = require('../utils/logger');

class PrepaidDAO {

  /**
   * Get prepaid balance for a given SCNO
   * Pool: website
   */
  static async getBalance(scno) {
    const sql = `
      SELECT SCNO, BALANCE, LAST_RECHARGE_DATE, LAST_RECHARGE_AMT,
             TO_CHAR(LAST_RECHARGE_DATE, 'DD-MON-YYYY HH24:MI') AS RECHARGE_DT_FMT
      FROM PREPAID_BALANCE_MASTER
      WHERE SCNO = :scno AND RECORD_STATUS = 'ACTIVE'
    `;
    const result = await db.executeQuery('website', sql, { scno });
    return result.rows && result.rows.length > 0 ? result.rows[0] : null;
  }

  /**
   * Insert a topup record
   * Pool: website
   */
  static async insertTopup(data) {
    const sql = `
      INSERT INTO PREPAID_TOPUP_MASTER (
        ID, SCNO, AMOUNT, PAYMENT_MODE, TRANSACTION_ID,
        CREATE_DATE, RECORD_STATUS, CREATED_BY
      ) VALUES (
        :id, :scno, :amount, :paymentMode, :transactionId,
        SYSDATE, 'ACTIVE', :createdBy
      )
    `;
    await db.executeDML('website', sql, {
      id: data.id,
      scno: data.scno,
      amount: data.amount,
      paymentMode: data.paymentMode || 'ONLINE',
      transactionId: data.transactionId || '',
      createdBy: data.createdBy || 'WEBSITE',
    });
    return true;
  }

  /**
   * Get topup history for a given SCNO
   * Pool: website
   */
  static async getHistory(scno) {
    const sql = `
      SELECT SCNO, AMOUNT, PAYMENT_MODE, TRANSACTION_ID,
             TO_CHAR(CREATE_DATE, 'DD-MON-YYYY HH24:MI') AS TOPUP_DATE,
             RECORD_STATUS
      FROM PREPAID_TOPUP_MASTER
      WHERE SCNO = :scno AND RECORD_STATUS = 'ACTIVE'
      ORDER BY CREATE_DATE DESC
    `;
    const result = await db.executeQuery('website', sql, { scno });
    return result.rows || [];
  }

  /**
   * Check if SCNO is a prepaid consumer
   * Pool: website
   */
  static async isPrepaidConsumer(scno) {
    const sql = `SELECT SCNO FROM PREPAID_SERVICES WHERE SCNO = :scno AND RECORD_STATUS = 'ACTIVE'`;
    const result = await db.executeQuery('website', sql, { scno });
    return result.rows && result.rows.length > 0;
  }
}

module.exports = PrepaidDAO;
