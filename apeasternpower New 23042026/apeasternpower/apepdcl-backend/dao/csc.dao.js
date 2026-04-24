'use strict';

const db = require('../config/db');
const logger = require('../utils/logger');

const POOL_NAME = 'website';

class CscDAO {

  /**
   * Get wallet balance for an ApnaCSC user
   */
  static async getBalance(userId) {
    const sql = `
      SELECT USER_ID, BALANCE, LAST_TOPUP_DATE,
             TO_CHAR(LAST_TOPUP_DATE, 'DD-MON-YYYY HH24:MI') AS TOPUP_DT_FMT
      FROM APNA_CSC_BALANCE_MASTER
      WHERE USER_ID = :userId AND RECORD_STATUS = 'ACTIVE'
    `;
    const result = await db.executeQuery(POOL_NAME, sql, { userId });
    return result.rows && result.rows.length > 0 ? result.rows[0] : null;
  }

  /**
   * Insert topup record for ApnaCSC
   */
  static async insertTopup(data) {
    const sql = `
      INSERT INTO APNA_CSC_TOPUP_MASTER (
        ID, USER_ID, AMOUNT, TRANSACTION_REF, CREATE_DATE, RECORD_STATUS
      ) VALUES (
        :id, :userId, :amount, :transactionRef, SYSDATE, 'ACTIVE'
      )
    `;
    await db.executeDML(POOL_NAME, sql, {
      id: data.id,
      userId: data.userId,
      amount: data.amount,
      transactionRef: data.transactionRef || '',
    });
    return true;
  }

  /**
   * Update balance after topup
   */
  static async updateBalance(userId, amount) {
    const sql = `
      UPDATE APNA_CSC_BALANCE_MASTER
      SET BALANCE = BALANCE + :amount, LAST_TOPUP_DATE = SYSDATE
      WHERE USER_ID = :userId AND RECORD_STATUS = 'ACTIVE'
    `;
    await db.executeDML(POOL_NAME, sql, { userId, amount });
    return true;
  }

  /**
   * Get temporary balance entries
   */
  static async getTempBalance(userId) {
    const sql = `
      SELECT USER_ID, TEMP_AMOUNT, TO_CHAR(CREATE_DATE, 'DD-MON-YYYY') AS ENTRY_DATE
      FROM APNA_CSC_TEMPE_BALANCE
      WHERE USER_ID = :userId AND RECORD_STATUS = 'ACTIVE'
      ORDER BY CREATE_DATE DESC
    `;
    const result = await db.executeQuery(POOL_NAME, sql, { userId });
    return result.rows || [];
  }
}

module.exports = CscDAO;
