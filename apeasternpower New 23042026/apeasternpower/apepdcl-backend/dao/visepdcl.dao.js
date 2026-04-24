'use strict';

const db = require('../config/db');
const logger = require('../utils/logger');

const POOL_NAME = 'epccb';

class VisepdclDao {

  /**
   * Fetches consumer master details checking master ID compatibility
   */
  static async getCmtConsMasterId(scno) {
    const sql = `SELECT ID FROM CMTCONSUMER_M WHERE SCNO = :scno AND RECORD_STATUS = 'ACTIVE'`;
    const result = await db.executeQuery(POOL_NAME, sql, { scno });
    return result.rows && result.rows.length > 0 ? result.rows[0] : null;
  }

  /**
   * Pulls contact details
   */
  static async getContactsOfScno(scno) {
    const sql = `SELECT MOBILE_NUM AS mobile, EMAIL as email FROM CMTCONSUMER_M WHERE SCNO = :scno AND RECORD_STATUS = 'ACTIVE'`;
    const result = await db.executeQuery(POOL_NAME, sql, { scno });
    return result.rows && result.rows.length > 0 ? result.rows[0] : null;
  }

  /**
   * HT Bill Details — replaces mock in VisepdclService.getBillDetailsHT
   */
  static async getBillDetailsHT(scno) {
    const sql = `
      SELECT BCM.SCNO, SUBSTR(BCM.SURNAME,1,20)||' '||BCM.NAME AS NAME,
             BCM.ADDRESS_1||'-'||BCM.ADDRESS_2 AS ADDRESS,
             O.CIRCLE_NAME AS CIRCLE, O.DIVISION_NAME, O.SECTION_NAME AS SECTION,
             BCM.CATEGORY, BCM.CONTRACTED_LOAD AS LOAD, BCM.PHASE,
             BCM.BILLING_STATUS AS STATUS, BCM.MOBILE_NUM, BCM.EMAIL,
             TO_CHAR(BCM.SUPP_RELEASE_DATE, 'DD-MON-YYYY') AS SUPP_RELEASE_DATE
      FROM CMTCONSUMER_M BCM, COMMON_MASTER.OFFICE_MASTER O
      WHERE BCM.SCNO = :scno
        AND BCM.RECORD_STATUS = 'ACTIVE'
        AND BCM.OFFICE_ID = O.SECTION_ID
        AND BCM.CATEGORY IN (SELECT CAT_ID FROM HHC_SUBCATEGORY_CODE_SAP WHERE SCCAT IN ('6','7','8','9'))
    `;
    const result = await db.executeQuery(POOL_NAME, sql, { scno });
    return result.rows && result.rows.length > 0 ? result.rows[0] : null;
  }

  /**
   * VAN Number lookup — replaces mock in VisepdclService.getVanNum
   */
  static async getVanNum(type, scno) {
    const sql = `
      SELECT VAN_PAY_ID, NAME, CONS_NUMBER
      FROM VAN_MASTER
      WHERE SCNO = :scno AND RECORD_STATUS = 'ACTIVE'
    `;
    const result = await db.executeQuery(POOL_NAME, sql, { scno });
    return result.rows && result.rows.length > 0 ? result.rows[0] : null;
  }

  /**
   * Payment and consumption details — replaces mock
   */
  static async getPayAndConsDetails(scno) {
    const sql = `
      SELECT TXNREFERENCENO AS TRXID, SCNO, TO_CHAR(TXNDATE, 'DD-MON-YYYY') AS PAY_DATE,
             TXNAMOUNT AS AMOUNT, AUTHSTATUS AS STATUS, BANKID AS PAY_GATEWAY, 
             RCAMT AS RC_AMT, CCAMT AS CC_AMT, ACDAMOUNT AS ACD_AMT
      FROM ONLINE_BILL_PAID
      WHERE SCNO = :scno AND AUTHSTATUS = '0300'
      ORDER BY TXNDATE DESC
    `;
    const result = await db.executeQuery('tpp', sql, { scno });
    return result.rows || [];
  }

  /**
   * Fetches consumer details to verify SCNO before mapping
   */
  static async verifyScnoForMapping(scno) {
    const sql = `
      SELECT SCNO, NAME, CATEGORY, ADDRESS_1 || ' ' || ADDRESS_2 AS ADDRESS
      FROM CMTCONSUMER_M
      WHERE SCNO = :scno AND RECORD_STATUS = 'ACTIVE'
    `;
    const result = await db.executeQuery(POOL_NAME, sql, { scno });
    return result.rows && result.rows.length > 0 ? result.rows[0] : null;
  }

  /**
   * Updates consumer mobile/email and records the update in SCNOMOBILEMAP
   */
  static async updateCmtConsumerMobile(scno, mobile, email) {
    // Note: This function requires transaction support or sequential execution
    const connection = await db.getConnection(POOL_NAME);
    if (!connection) throw new Error('Database connection failed');
    
    try {
      const updateCmtSql = `
        UPDATE CMTCONSUMER_M 
        SET MOBILE_NUM = :mobile, EMAIL = :email 
        WHERE SCNO = :scno AND RECORD_STATUS = 'ACTIVE'
      `;
      
      const insertMapSql = `
        INSERT INTO SCNOMOBILEMAP (SCNO, MOBILENUM, EMAIL, UPDATEDON)
        VALUES (:scno, :mobile, :email, SYSDATE)
      `;
      
      await connection.execute(updateCmtSql, { mobile, email, scno }, { autoCommit: false });
      await connection.execute(insertMapSql, { scno, mobile, email }, { autoCommit: true });
      
      return true;
    } catch (err) {
      logger.error('[VisepdclDao] updateCmtConsumerMobile error:', err.message);
      // rollback in case of error before autoCommit
      try { await connection.rollback(); } catch(e) {}
      throw err;
    } finally {
      try { await connection.close(); } catch(e) {}
    }
  }
}

module.exports = VisepdclDao;
