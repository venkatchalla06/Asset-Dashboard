'use strict';

const db = require('../config/db');
const logger = require('../utils/logger');
const QUERIES = require('../queries/sql.queries');

const POOL_NAME = 'website';

class EbillDAO {

  /**
   * Register a consumer for eBill
   */
  static async register(data) {
    const sql = `
      INSERT INTO EBILL_REG (
        ID, SCNO, MOBILE_NO, EMAIL_ID, OTP, VERIFIED,
        CREATE_DATE, RECORD_STATUS
      ) VALUES (
        :id, :scno, :mobileNo, :emailId, :otp, 'N',
        SYSDATE, 'ACTIVE'
      )
    `;
    await db.executeDML(POOL_NAME, sql, {
      id: data.id,
      scno: data.scno,
      mobileNo: data.mobileNo,
      emailId: data.emailId || '',
      otp: data.otp,
    });
    return true;
  }

  /**
   * Verify OTP for eBill registration
   */
  static async verifyOtp(scno, otp) {
    const checkSql = `
      SELECT ID FROM EBILL_REG
      WHERE SCNO = :scno AND OTP = :otp AND VERIFIED = 'N' AND RECORD_STATUS = 'ACTIVE'
    `;
    const checkResult = await db.executeQuery(POOL_NAME, checkSql, { scno, otp });
    if (!checkResult.rows || checkResult.rows.length === 0) {
      return false;
    }

    const updateSql = `
      UPDATE EBILL_REG SET VERIFIED = 'Y', VERIFY_DATE = SYSDATE
      WHERE SCNO = :scno AND OTP = :otp AND RECORD_STATUS = 'ACTIVE'
    `;
    await db.executeDML(POOL_NAME, updateSql, { scno, otp });
    return true;
  }

  /**
   * Update eBill preferences
   */
  static async updatePreferences(data) {
    const sql = `
      UPDATE EBILL_REG
      SET EMAIL_ID = :emailId, MOBILE_NO = :mobileNo, MODIFIED_DATE = SYSDATE
      WHERE SCNO = :scno AND RECORD_STATUS = 'ACTIVE' AND VERIFIED = 'Y'
    `;
    await db.executeDML(POOL_NAME, sql, {
      scno: data.scno,
      emailId: data.emailId || '',
      mobileNo: data.mobileNo || '',
    });
    return true;
  }

  /**
   * Check if SCNO is already registered for eBill
   */
  static async isRegistered(scno) {
    const sql = `SELECT SCNO FROM EBILL_REG WHERE SCNO = :scno AND VERIFIED = 'Y' AND RECORD_STATUS = 'ACTIVE'`;
    const result = await db.executeQuery(POOL_NAME, sql, { scno });
    return result.rows && result.rows.length > 0;
  }

  static async upsertNotificationPreferences(scno, mobile, preferences) {
    const requestId = `NP-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
    await db.executeDML(POOL_NAME, QUERIES.UPSERT_NOTIFICATION_PREFS, {
      requestId,
      scno,
      mobile: mobile || '',
      payload: JSON.stringify(preferences || {}),
    });
    return true;
  }

  static async getNotificationPreferences(scno) {
    const result = await db.executeQuery(
      POOL_NAME,
      QUERIES.GET_NOTIFICATION_PREFS,
      { scno }
    );
    const row = result.rows?.[0];
    if (!row?.PAYLOAD_JSON) return null;
    try {
      return JSON.parse(row.PAYLOAD_JSON);
    } catch {
      return null;
    }
  }

  static async getNotificationPreferenceHistory(scno, limit = 10) {
    const result = await db.executeQuery(
      POOL_NAME,
      QUERIES.GET_NOTIFICATION_PREFS_HISTORY,
      { scno, limit: Math.max(1, Math.min(Number(limit) || 10, 50)) }
    );
    return (result.rows || []).map((row) => {
      let preferences = null;
      try {
        preferences = row.PAYLOAD_JSON ? JSON.parse(row.PAYLOAD_JSON) : null;
      } catch {
        preferences = null;
      }
      return {
        updatedAt: row.CREATED_AT,
        preferences,
      };
    });
  }

  static async saveSubscriptionConfirmation(scno, mobile, payload) {
    const requestId = `NS-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
    const sql = `
      INSERT INTO WEBSITE.SERVICE_REQUESTS (
        REQUEST_ID, REQUEST_TYPE, SCNO, APPLICANT_NAME, MOBILE_NUM,
        DISTRICT, STATUS, CREATED_AT, PAYLOAD_JSON, RECORD_STATUS
      ) VALUES (
        :requestId, 'NOTIFICATION_SUBSCRIPTION_CONFIRMATION', :scno, 'LT PORTAL', :mobile,
        'N/A', 'ACTIVE', CURRENT_TIMESTAMP, :payload, 'ACTIVE'
      )
    `;
    await db.executeDML(POOL_NAME, sql, {
      requestId,
      scno,
      mobile: mobile || '',
      payload: JSON.stringify(payload || {}),
    });
    return true;
  }

  static async getSubscriptionConfirmationHistory(scno, limit = 10) {
    const sql = `
      SELECT CREATED_AT, PAYLOAD_JSON
      FROM WEBSITE.SERVICE_REQUESTS
      WHERE SCNO = :scno
        AND REQUEST_TYPE = 'NOTIFICATION_SUBSCRIPTION_CONFIRMATION'
        AND RECORD_STATUS IN ('ACTIVE', 'PENDING')
      ORDER BY CREATED_AT DESC
      FETCH FIRST :lim ROWS ONLY
    `;
    const result = await db.executeQuery(POOL_NAME, sql, {
      scno,
      lim: Math.max(1, Math.min(Number(limit) || 10, 50)),
    });
    return (result.rows || []).map((row) => {
      let confirmation = null;
      try {
        confirmation = row.PAYLOAD_JSON ? JSON.parse(row.PAYLOAD_JSON) : null;
      } catch {
        confirmation = null;
      }
      return {
        confirmedAt: row.CREATED_AT || null,
        confirmation,
      };
    });
  }
}

module.exports = EbillDAO;
