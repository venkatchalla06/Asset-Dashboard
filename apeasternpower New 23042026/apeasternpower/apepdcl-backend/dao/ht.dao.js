'use strict';

const db = require('../config/db');
const logger = require('../utils/logger');

// We use the epccb pool for HT consumer data based on legacy mapping.
const POOL_NAME = 'epccb';

class HTDao {
  /**
   * Fetch HT VAN (Virtual Account Number) details
   */
  static async getVanNum(scno) {
    const sql = `
      SELECT DISTINCT VAN_PAY_ID, NAME, CONS_NUMBER
      FROM HT_DISCOM.HTCMTCONSUMER_M 
      WHERE CONS_NUMBER = :scno
    `;
    const result = await db.executeQuery(POOL_NAME, sql, { scno });
    return result.rows.length > 0 ? result.rows[0] : null;
  }

  /**
   * Fetch ISOA download details by month/year
   */
  static async getIsoaDownloadsData(month, year) {
    const sql = `
      SELECT CONS_NUMBER, MONTH, YEAR, 
             MAIN_FILE_URL1, MAIN_FILE_URL2, 
             CHECK_FILE_URL1, CHECK_FILE_URL2, CHECK_METER_TYPE 
      FROM HT_DISCOM.HTISOA_TRANSCO 
      WHERE MONTH = :mon 
        AND YEAR = :year 
        AND RECORD_STATUS = 'ACTIVE' 
      ORDER BY 1
    `;
    const result = await db.executeQuery(POOL_NAME, sql, { mon: month, year: year });
    return result.rows;
  }

  /**
   * Fetch Payment and Consumption details for HT Dashboard
   */
  static async getPayAndConsDetails(scno) {
    const sql = `
      SELECT A.CONS_NUMBER, 
             '01-' || LPAD(B.BILL_MONTH, 2, '0') || '-' || B.BILL_YEAR AS BILL_YEAR, 
             NVL(BKWA_TOTAL, 0) AS BILL_UNITS, 
             NVL(GRAND_TOTAL, 0) AS DEMAND 
      FROM HT_DISCOM.HTCMTCONSUMER_M A, HT_DISCOM.HTBPBILLPROCESS_T B 
      WHERE A.RECORD_STATUS = 'ACTIVE' 
        AND B.RECORD_STATUS = 'ACTIVE' 
        AND A.ID = B.CONS_NUMBER 
        AND A.BILL_STATUS <> 'S' 
        AND TRUNC(BILLISSUE_DATE) BETWEEN ADD_MONTHS(SYSDATE, -12) AND SYSDATE 
        AND A.CONS_NUMBER = :scno 
      ORDER BY TO_DATE(LPAD(B.BILL_MONTH, 2, '0') || '-' || B.BILL_YEAR, 'MM/YYYY')
    `;
    const result = await db.executeQuery(POOL_NAME, sql, { scno });
    return result.rows;
  }
}

module.exports = HTDao;
