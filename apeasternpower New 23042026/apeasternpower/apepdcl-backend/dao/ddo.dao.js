'use strict';

const db = require('../config/db');
const QUERIES = require('../queries/sql.queries');
const logger = require('../utils/logger');

/**
 * DDO DAO — handles DDO-specific database operations
 */
class DdoDAO {

  /**
   * Get office consumption data for a DDO office
   */
  static async getOfficeConsumption(officeId) {
    try {
      const result = await db.executeQuery('epccb', QUERIES.DDO_OFFICE_CONSUMPTION, { officeId });
      return result.rows || [];
    } catch (err) {
      logger.error(`[DdoDAO] getOfficeConsumption error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get street light hourly data for a section
   */
  static async getStreetlightHourly(sectionId) {
    try {
      const result = await db.executeQuery('epccb', QUERIES.DDO_STREETLIGHT_HOURLY, { sectionId });
      return result.rows || [];
    } catch (err) {
      logger.error(`[DdoDAO] getStreetlightHourly error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get exception report for a DDO office
   */
  static async getExceptionReport(officeId) {
    try {
      const result = await db.executeQuery('epccb', QUERIES.DDO_EXCEPTION_REPORT, { officeId });
      return result.rows || [];
    } catch (err) {
      logger.error(`[DdoDAO] getExceptionReport error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get street light exception report for a section
   */
  static async getStreetlightException(sectionId) {
    try {
      const result = await db.executeQuery('epccb', QUERIES.DDO_STREETLIGHT_EXCEPTION, { sectionId });
      return result.rows || [];
    } catch (err) {
      logger.error(`[DdoDAO] getStreetlightException error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get DDO dashboard summary — count of active connections, pending bills
   */
  static async getDashboardSummary(officeId) {
    try {
      const activeConnectionsSql = `
        SELECT COUNT(*) AS ACTIVE_COUNT
        FROM CMTCONSUMER_M
        WHERE OFFICE_ID = :officeId AND RECORD_STATUS = 'ACTIVE'
          AND BILLING_STATUS = 'L'
      `;
      const pendingBillsSql = `
        SELECT COUNT(*) AS PENDING_COUNT, NVL(SUM(BILL_AMOUNT), 0) AS TOTAL_DUE
        FROM MBC.LTBILL_DETAILS_T B, CMTCONSUMER_M C
        WHERE B.CONS_NUM = C.ID AND C.OFFICE_ID = :officeId
          AND B.RECORD_STATUS = 'ACTIVE' AND C.RECORD_STATUS = 'ACTIVE'
          AND TRUNC(B.BILL_DUE_DATE) < TRUNC(SYSDATE)
      `;

      const [activeResult, pendingResult] = await Promise.all([
        db.executeQuery('epccb', activeConnectionsSql, { officeId }),
        db.executeQuery('epccb', pendingBillsSql, { officeId }),
      ]);

      return {
        activeConnections: activeResult.rows?.[0]?.ACTIVE_COUNT || 0,
        pendingBills: pendingResult.rows?.[0]?.PENDING_COUNT || 0,
        totalDue: pendingResult.rows?.[0]?.TOTAL_DUE || 0,
      };
    } catch (err) {
      logger.error(`[DdoDAO] getDashboardSummary error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get connection status summary for a DDO office
   */
  static async getConnectionStatus(officeId) {
    try {
      const sql = `
        SELECT BILLING_STATUS, COUNT(*) AS CNT
        FROM CMTCONSUMER_M
        WHERE OFFICE_ID = :officeId AND RECORD_STATUS = 'ACTIVE'
        GROUP BY BILLING_STATUS
        ORDER BY 2 DESC
      `;
      const result = await db.executeQuery('epccb', sql, { officeId });
      return result.rows || [];
    } catch (err) {
      logger.error(`[DdoDAO] getConnectionStatus error: ${err.message}`);
      throw err;
    }
  }
}

module.exports = DdoDAO;
