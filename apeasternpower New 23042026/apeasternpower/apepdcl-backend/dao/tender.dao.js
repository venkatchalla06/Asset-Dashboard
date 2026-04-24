'use strict';

const db = require('../config/db');
const logger = require('../utils/logger');

/**
 * Tender DAO — handles all tender/GMIT database operations
 * Ported from GmitApEasternDAOImpl.java
 */
class TenderDAO {

  /**
   * Search active tenders with filters
   * @param {Object} filters - { location, issuDate, tendertype, subDate }
   */
  static async searchTenders({ location, issuDate, tendertype, subDate } = {}) {
    try {
      let sql = `SELECT a.TENDER_ID, ISSUING_AUTHORITY, DETAILS,
        TO_CHAR(TO_DATE(SUBMISSION_DT,'DD-MON-YYYY HH24:MI'),'DD-MON-YYYY') AS SUBMISSION_DT,
        TO_CHAR(TO_DATE(ISSUE_DT,'DD-MON-YYYY HH24:MI'),'DD-MM-YYYY') AS ISSUE_DT,
        LOCATION, TENDER_TYPE, ELIGIBILITY_CRITERIA, IUSER_ID, UPLOADDOCTYPE, FILEPATH
        FROM tender_new a, TENDER_UPLOADS b
        WHERE b.TENDER_ID = a.TENDER_ID
          AND a.record_status = 'ACTIVE'
          AND TENDER_TYPE != 'JUDICIAL_TENDER'`;

      const binds = {};

      if (location && location !== 'ALL') {
        sql += ` AND LOCATION = :location`;
        binds.location = location;
      }
      if (tendertype && tendertype !== 'ALL') {
        sql += ` AND tender_type = :tendertype`;
        binds.tendertype = tendertype;
      }
      if (issuDate && issuDate !== 'ALL' && subDate && subDate !== 'ALL') {
        sql += ` AND TO_DATE(ISSUE_DT) >= TO_DATE(:issuDate, 'YYYY-MM-DD')
                 AND TO_DATE(ISSUE_DT) <= TO_DATE(:subDate, 'YYYY-MM-DD')`;
        binds.issuDate = issuDate;
        binds.subDate = subDate;
      } else if ((!issuDate || issuDate === 'ALL') && subDate && subDate !== 'ALL') {
        sql += ` AND TO_DATE(ISSUE_DT) = TO_DATE(:subDate, 'YYYY-MM-DD')`;
        binds.subDate = subDate;
      } else if (issuDate && issuDate !== 'ALL' && (!subDate || subDate === 'ALL')) {
        sql += ` AND TO_DATE(ISSUE_DT) = TO_DATE(:issuDate, 'YYYY-MM-DD')`;
        binds.issuDate = issuDate;
      }

      sql += ` ORDER BY TO_DATE(SUBMISSION_DT,'DD-MON-YYYY HH24:MI')`;

      const result = await db.executeQuery('gmit', sql, binds);
      return result.rows || [];
    } catch (err) {
      logger.error(`[TenderDAO] searchTenders error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get agencies by location for dropdown
   */
  static async getAgenciesByLocation(location) {
    try {
      let sql, binds = {};

      if (!location || location === 'ALL') {
        sql = `SELECT DISTINCT AGENCY FROM ALLOTTEDTENDER_NEW WHERE RECORD_STATUS = 'ACTIVE'`;
      } else if (location === 'CORPORATEOFFICE') {
        sql = `SELECT DISTINCT AGENCY FROM ALLOTTEDTENDER_NEW WHERE RECORD_STATUS = 'ACTIVE' AND circle IS NULL`;
      } else {
        sql = `SELECT DISTINCT AGENCY FROM ALLOTTEDTENDER_NEW WHERE RECORD_STATUS = 'ACTIVE' AND circle = :location`;
        binds.location = location;
      }

      const result = await db.executeQuery('gmit', sql, binds);
      // Flatten to string array
      return (result.rows || []).map(r => r.AGENCY);
    } catch (err) {
      logger.error(`[TenderDAO] getAgenciesByLocation error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get allotted tender details with filters
   */
  static async getAllottedTenders({ location, issuDate, agencyName } = {}) {
    try {
      let sql = `SELECT ID, TENDER_BID_NO, WORK_DESC,
        TO_CHAR(TO_DATE(SUBSTR(OPENING_DT,1,11)),'DD-MM-YYYY') AS OPENING_DT,
        AGENCY, PROJECT_SCHEME, PONO, PODT, QTY, COMPLETION_PERIOD, CIRCLE,
        RATE, AMOUNT,
        TO_CHAR(TO_DATE(SUBSTR(OPEN_ACTUAL_DT,1,11)),'DD-MM-YYYY') AS OPEN_ACTUAL_DT,
        COMMERCIAL_OPEN_SCHEDULEDT, COMMERCIAL_OPEN_ACTUALDT
        FROM ALLOTTEDTENDER_NEW
        WHERE 1=1 AND RECORD_STATUS = 'ACTIVE'`;

      const binds = {};

      if (location && location !== 'ALL') {
        if (location === 'CORPORATEOFFICE') {
          sql += ` AND circle IS NULL`;
        } else {
          sql += ` AND circle = :location`;
          binds.location = location;
        }
      }
      if (issuDate && issuDate !== 'ALL') {
        sql += ` AND TO_CHAR(TO_DATE(SUBSTR(OPENING_DT,1,11)),'YYYY-MM-DD') = :issuDate`;
        binds.issuDate = issuDate;
      }
      if (agencyName && agencyName !== 'ALL') {
        sql += ` AND AGENCY = :agencyName`;
        binds.agencyName = agencyName;
      }

      const result = await db.executeQuery('gmit', sql, binds);
      return result.rows || [];
    } catch (err) {
      logger.error(`[TenderDAO] getAllottedTenders error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get blacklisted contractors
   */
  static async getBlacklistedContractors() {
    try {
      // VENDOR_BLACK_LIST lives in the WEBSITE schema; GMITAPEASTERN has cross-schema access
      const sql = `SELECT SLNO, FIRMNAMEORCONTRACTOR, CONT_ADDRESS, WORKNAME,
        PERIOD_BLACKLIST, REASON, REMARKS
        FROM WEBSITE.VENDOR_BLACK_LIST WHERE RECORD_STATUS = 'ACTIVE'`;

      const result = await db.executeQuery('gmit', sql);
      return result.rows || [];
    } catch (err) {
      logger.error(`[TenderDAO] getBlacklistedContractors error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get judicial tender details
   */
  static async getJudicialTenders() {
    try {
      const sql = `SELECT a.TENDER_ID, ISSUING_AUTHORITY, DETAILS,
        TO_CHAR(TO_DATE(SUBSTR(ISSUE_DT,1,11)),'DD-MM-YYYY') AS ISSUE_DT,
        TENDER_TYPE, IUSER_ID, UPLOADDOCTYPE, FILEPATH, TENDER_NATURE
        FROM tender_new a, TENDER_UPLOADS b
        WHERE b.TENDER_ID = a.TENDER_ID
          AND a.record_status = 'ACTIVE'
          AND TENDER_TYPE = 'JUDICIAL_TENDER'`;

      const result = await db.executeQuery('gmit', sql);
      return result.rows || [];
    } catch (err) {
      logger.error(`[TenderDAO] getJudicialTenders error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get vendor list by category (centralised / non-centralised)
   */
  static async getVendorList(type) {
    try {
      const sql = `SELECT ID, REFNO, HO_ADDRESS AS ADDRESS, FIRM_NAME, FINALVREGNO, MATERIAL_NAME,
        TO_CHAR(VALIDFROM, 'DD-MON-RRRR') AS VALIDFRM,
        TO_CHAR(VALIDTO, 'DD-MON-RRRR') AS VALIDTO,
        CASE WHEN TRUNC(VALIDTO) < TRUNC(SYSDATE) THEN 'EXPIRED' ELSE 'N' END AS EXPSTATUS,
        NVL2(BLTO, 'BLACKLISTED', 'N') AS BLSTATUS,
        RENEW_COUNT, MATCATEGORY, MATGROUP
        FROM VENDOR_PUR1
        WHERE RECORD_STATUS = 'ACTIVE' AND DOCSTAT = 'YES' AND MATCATEGORY = :type
        ORDER BY FINALVREGNO DESC`;

      const result = await db.executeQuery('gmit', sql, { type });
      return result.rows || [];
    } catch (err) {
      logger.error(`[TenderDAO] getVendorList error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get gallery activity list (Navaratnaalu content)
   */
  static async getGalleryActivities() {
    try {
      const sql = `SELECT DISTINCT file_path, dms_shortcode, description
        FROM website.wss_uploads
        WHERE doc_type = 'GALLERY' AND RECORD_STATUS = 'ACTIVE'
          AND file_path = 'Navaratnaalu'`;

      const result = await db.executeQuery('gmit', sql);
      return result.rows || [];
    } catch (err) {
      logger.error(`[TenderDAO] getGalleryActivities error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get tender location dropdown values
   */
  static async getTenderLocations() {
    try {
      const sql = `SELECT DISTINCT LOCATION FROM tender_new
        WHERE record_status = 'ACTIVE' AND LOCATION IS NOT NULL
        ORDER BY LOCATION`;

      const result = await db.executeQuery('gmit', sql);
      return (result.rows || []).map(r => r.LOCATION);
    } catch (err) {
      logger.error(`[TenderDAO] getTenderLocations error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get tender type dropdown values
   */
  static async getTenderTypes() {
    try {
      const sql = `SELECT DISTINCT TENDER_TYPE FROM tender_new
        WHERE record_status = 'ACTIVE' AND TENDER_TYPE IS NOT NULL
          AND TENDER_TYPE != 'JUDICIAL_TENDER'
        ORDER BY TENDER_TYPE`;

      const result = await db.executeQuery('gmit', sql);
      return (result.rows || []).map(r => r.TENDER_TYPE);
    } catch (err) {
      logger.error(`[TenderDAO] getTenderTypes error: ${err.message}`);
      throw err;
    }
  }
}

module.exports = TenderDAO;
