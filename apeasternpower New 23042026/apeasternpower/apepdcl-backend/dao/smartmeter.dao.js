'use strict';

const db = require('../config/db');
const logger = require('../utils/logger');
const axios = require('axios');

/**
 * Smart Meter DAO — Load Profiles & MDMS integration
 * Ported from BaseDAOImpl.java lines 3605-3770
 */
class SmartMeterDAO {

  /**
   * Get smart meter consumer info by SCNO / UKSCNO / Meter Serial
   * @param {string} searchTerm - SCNO, UKSCNO, or MTR_SNO
   */
  static async getLoadProfileConsumer(searchTerm) {
    try {
      const sql = `SELECT DISTINCT
        A.SCNO, A.UKSCNO, A.NAME, A.CATEGORY, A.PHASE, A.CONTRACTED_LOAD,
        C.CIRCLE_NAME, C.ERO_NAME, C.DIVISION_NAME, C.SUBDIV_NAME, C.SECTION_NAME
        FROM CMTCONSUMER_M A,
             SMARTMETERS.SMART_METERS_INSTALL_M B,
             OFFICE_MASTER C
        WHERE B.RECORD_STATUS = 'ACTIVE'
          AND B.AMISP = 'AESL'
          AND B.APR_STATUS = 'APPROVED'
          AND A.UKSCNO = B.UKSCNO
          AND A.OFFICE_ID = C.SECTION_ID
          AND (A.SCNO = :searchTerm OR B.UKSCNO = :searchTerm OR B.MTR_SNO = :searchTerm)`;

      const result = await db.executeQuery('epccb', sql, { searchTerm });
      return result.rows || [];
    } catch (err) {
      logger.error(`[SmartMeterDAO] getLoadProfileConsumer error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Authenticate to the SM API and get a JWT token
   */
  static async getSMApiToken() {
    try {
      const smApiAuth = process.env.SM_API_AUTH_URL || 'https://smapi.apeasternpower.com/rest/services/api/v1/authenticate';
      const smApiUser = process.env.SM_API_USER || 'apiuser';
      const smApiPwd = process.env.SM_API_PWD || '';

      const resp = await axios.post(smApiAuth, {
        username: smApiUser,
        password: smApiPwd,
      }, { timeout: 10000 });

      return resp.data?.token || null;
    } catch (err) {
      logger.error(`[SmartMeterDAO] getSMApiToken error: ${err.message}`);
      return null;
    }
  }

  /**
   * Get load profile interval data from SM API
   * @param {Object} params - { type, subtype, ukscno, fld1, fld2 }
   * type: BLP_SP, BLP_TP, DLP, IP_SP, IP_TP, BPP_SP, BPP_TP, NW_BLP
   * subtype: MONTH, RANGE, DAY
   * fld1: date/month string, fld2: end date (for RANGE)
   */
  static async getLoadProfileData(params) {
    try {
      const token = await SmartMeterDAO.getSMApiToken();
      if (!token) {
        throw new Error('Failed to authenticate with SM API');
      }

      const smApiUrl = process.env.SM_API_LOAD_PROFILE_URL ||
        'https://smapi.apeasternpower.com/rest/services/api/v1/getSmDataLoadProfiles';

      const resp = await axios.post(smApiUrl, params, {
        headers: { Authorization: `Bearer ${token}` },
        timeout: 30000,
      });

      let dataList = resp.data?.data || [];

      // Sort DLP data by date (same as Java implementation)
      if (params.type === 'DLP' && dataList.length > 0) {
        dataList.sort((a, b) => {
          const parseDate = (str) => {
            if (!str) return null;
            const parts = str.split('-');
            if (parts.length === 3) return new Date(parts[2], parts[1] - 1, parts[0]);
            return null;
          };
          const d1 = parseDate(a.TS);
          const d2 = parseDate(b.TS);
          if (!d1 && !d2) return 0;
          if (!d1) return 1;
          if (!d2) return -1;
          return d1 - d2;
        });
      }

      return dataList;
    } catch (err) {
      logger.error(`[SmartMeterDAO] getLoadProfileData error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get smart meter installation summary stats
   */
  static async getInstallationSummary() {
    try {
      const sql = `SELECT
        COUNT(*) AS TOTAL_INSTALLED,
        SUM(CASE WHEN APR_STATUS = 'APPROVED' THEN 1 ELSE 0 END) AS APPROVED,
        SUM(CASE WHEN APR_STATUS = 'PENDING' THEN 1 ELSE 0 END) AS PENDING,
        COUNT(DISTINCT AMISP) AS AMSP_COUNT
        FROM SMARTMETERS.SMART_METERS_INSTALL_M
        WHERE RECORD_STATUS = 'ACTIVE'`;

      const result = await db.executeQuery('epccb', sql);
      return result.rows?.[0] || {};
    } catch (err) {
      logger.error(`[SmartMeterDAO] getInstallationSummary error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get smart meter circle-wise breakdown
   */
  static async getCircleWiseSummary() {
    try {
      const sql = `SELECT C.CIRCLE_NAME,
        COUNT(*) AS METER_COUNT,
        SUM(CASE WHEN B.APR_STATUS = 'APPROVED' THEN 1 ELSE 0 END) AS APPROVED,
        SUM(CASE WHEN B.APR_STATUS = 'PENDING' THEN 1 ELSE 0 END) AS PENDING
        FROM SMARTMETERS.SMART_METERS_INSTALL_M B,
             CMTCONSUMER_M A,
             OFFICE_MASTER C
        WHERE B.RECORD_STATUS = 'ACTIVE'
          AND A.UKSCNO = B.UKSCNO
          AND A.OFFICE_ID = C.SECTION_ID
        GROUP BY C.CIRCLE_NAME
        ORDER BY METER_COUNT DESC`;

      const result = await db.executeQuery('epccb', sql);
      return result.rows || [];
    } catch (err) {
      logger.error(`[SmartMeterDAO] getCircleWiseSummary error: ${err.message}`);
      throw err;
    }
  }
}

module.exports = SmartMeterDAO;
