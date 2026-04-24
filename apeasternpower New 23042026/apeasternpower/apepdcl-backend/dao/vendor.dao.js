'use strict';

const db = require('../config/db');
const logger = require('../utils/logger');

const POOL_NAME = 'gmit';

class VendorDAO {

  /**
   * Get vendor list filtered by material category
   * Exact SQL from GmitApEasternDAOImpl.getVendorList()
   */
  static async getVendorList(type) {
    const sql = `
      SELECT ID, REFNO, HO_ADDRESS, FIRM_NAME, FINALVREGNO,
             MATERIAL_NAME,
             TO_CHAR(VALIDFROM, 'DD-MON-RRRR') AS VALID_FROM,
             TO_CHAR(VALIDTO, 'DD-MON-RRRR') AS VALID_TO,
             CASE WHEN TRUNC(VALIDTO) < TRUNC(SYSDATE) THEN 'EXPIRED' ELSE 'N' END AS EXPSTATUS
      FROM VENDOR_PUR1
      WHERE RECORD_STATUS = 'ACTIVE' AND DOCSTAT = 'YES'
        AND MATCATEGORY = :type
      ORDER BY FINALVREGNO DESC
    `;
    const result = await db.executeQuery(POOL_NAME, sql, { type });
    return result.rows || [];
  }

  /**
   * Get blacklisted contractors
   */
  static async getBlacklistedContractors() {
    const sql = `
      SELECT FIRM_NAME, REASON, TO_CHAR(BLACKLISTED_DATE, 'DD-MON-YYYY') AS BL_DATE
      FROM BLACKLISTED_CONTRACTORS
      WHERE RECORD_STATUS = 'ACTIVE'
      ORDER BY BLACKLISTED_DATE DESC
    `;
    const result = await db.executeQuery(POOL_NAME, sql);
    return result.rows || [];
  }

  /**
   * Get blacklisted firms
   */
  static async getBlacklistedFirms() {
    const sql = `
      SELECT FIRM_NAME, MATERIAL_NAME, REASON, TO_CHAR(BLACKLISTED_DATE, 'DD-MON-YYYY') AS BL_DATE
      FROM BLACKLISTED_FIRMS
      WHERE RECORD_STATUS = 'ACTIVE'
      ORDER BY BLACKLISTED_DATE DESC
    `;
    const result = await db.executeQuery(POOL_NAME, sql);
    return result.rows || [];
  }
}

module.exports = VendorDAO;
