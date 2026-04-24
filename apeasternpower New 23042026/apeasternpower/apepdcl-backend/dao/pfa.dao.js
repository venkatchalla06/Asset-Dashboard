'use strict';

const db = require('../config/db');
const logger = require('../utils/logger');

/**
 * PFA Grievance DAO
 *
 * Schema discovered by probing WEBSITE pool (nonepccb / APEPDCL_PRD):
 *   Table : GRIEVANCES_PFA   (owned by WEBSITE user)
 *   Pool  : website
 *
 * Columns (actual DB):
 *   GRIEVANCENUMBER  — varchar, PK / grievance reference
 *   COMPLAINANT_NAME — name of applicant
 *   MOBILE_NO        — phone number
 *   EMAIL            — email address
 *   ADDRESS          — applicant address
 *   GRIEVANCE        — complaint details
 *   DATE_OF_GRIEVANCE — date field
 *   CREATE_DATE      — insertion timestamp
 *   RECORD_STATUS    — 'ACTIVE' / 'INACTIVE'
 *   GRIEVANE_TYPE    — typo in DB; actual column name (not GRIEVANCE_TYPE)
 *
 * Bug fixed: previous code used 'gmit' pool with table PFAGRIEVANCES — neither
 * pool nor table exist in the real database.  The table lives in the WEBSITE pool.
 */

const POOL_NAME = 'website';

class PfaDAO {
  /**
   * Generate next grievance reference number.
   * Extracts the largest numeric suffix from existing GRIEVANCENUMBER values.
   */
  static async getNextGrievanceNumber() {
    const sql = `
      SELECT NVL(MAX(TO_NUMBER(REGEXP_SUBSTR(GRIEVANCENUMBER, '[0-9]+'))), 0) + 1 AS NEXT_SEQ
        FROM GRIEVANCES_PFA
       WHERE RECORD_STATUS = 'ACTIVE'
    `;
    try {
      const result = await db.executeQuery(POOL_NAME, sql);
      const seq = result.rows?.[0]?.NEXT_SEQ || 1;
      return `PFA-${seq}/${new Date().getFullYear()}`;
    } catch (err) {
      logger.warn(`[PfaDAO] getNextGrievanceNumber fallback: ${err.message}`);
      return `PFA-1/${new Date().getFullYear()}`;
    }
  }

  /**
   * Insert a new PFA grievance into GRIEVANCES_PFA.
   * Column names match the real DB schema (note: GRIEVANE_TYPE typo is intentional).
   */
  static async submitGrievance(data) {
    const sql = `
      INSERT INTO GRIEVANCES_PFA (
        GRIEVANCENUMBER, GRIEVANE_TYPE,
        COMPLAINANT_NAME, ADDRESS,
        MOBILE_NO, EMAIL,
        GRIEVANCE, DATE_OF_GRIEVANCE,
        CREATE_DATE, RECORD_STATUS
      ) VALUES (
        :grievanceNumber, :grievanceType,
        :applicantName, :applicantAddress,
        :phoneNo, :emailId,
        :grievanceDetails, SYSDATE,
        SYSDATE, 'ACTIVE'
      )
    `;
    await db.executeDML(POOL_NAME, sql, {
      grievanceNumber:  data.grievanceNumber,
      grievanceType:    data.grievanceType   || 'GRIEVANCE',
      applicantName:    (data.applicantName  || '').toUpperCase(),
      applicantAddress: data.applicantAddress || '',
      phoneNo:          data.phoneNo          || '',
      emailId:          data.emailId          || '',
      grievanceDetails: data.grievanceDetails || '',
    });
    return true;
  }

  /**
   * Track a PFA grievance by its reference number.
   * Returns null when not found; the controller converts this to 404.
   */
  static async trackGrievance(grievanceNumber) {
    const sql = `
      SELECT GRIEVANCENUMBER,
             GRIEVANE_TYPE      AS GRIEVANCE_TYPE,
             COMPLAINANT_NAME   AS APPLICANT_NAME,
             ADDRESS            AS APPLICANT_ADDRESS,
             MOBILE_NO          AS PHONE_NO,
             EMAIL              AS EMAIL_ID,
             GRIEVANCE          AS GRIEVANCE_DETAILS,
             TO_CHAR(DATE_OF_GRIEVANCE, 'DD-MON-YYYY') AS FILED_DATE,
             TO_CHAR(CREATE_DATE,       'DD-MON-YYYY') AS CREATE_DATE,
             RECORD_STATUS
        FROM GRIEVANCES_PFA
       WHERE GRIEVANCENUMBER = :grievanceNumber
    `;
    const result = await db.executeQuery(POOL_NAME, sql, { grievanceNumber }, { callTimeout: 6000 });
    return result.rows?.[0] || null;
  }

  /**
   * List grievances filed for a specific SCNO.
   * GRIEVANCES_PFA does not have a SCNO column — return empty for now.
   * (A future migration can add the column; until then this is a no-op.)
   */
  static async listByScno(/* scno */) {
    return [];
  }
}

module.exports = PfaDAO;
