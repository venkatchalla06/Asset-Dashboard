'use strict';

const db = require('../config/db');
const QUERIES = require('../queries/sql.queries');
const logger = require('../utils/logger');

const POOL_NAME = 'gmit';

class ComplaintOracleDAO {

  /**
   * Save a website complaint into GD_COMPLAINT_DETAILS
   */
  static async saveComplaint(data) {
    const sql = `
      INSERT INTO GD_COMPLAINT_DETAILS (
        COMPLAINT_ID, PROJECT_TYPE, CIRCLE_NAME, DIVISION_NAME,
        SUB_DIV_NAME, SECTION_NAME, SECTION_ID, PH_NO,
        CREATED_BY, COMPLAINT_DATE, RECTIFICATION_FLAG, RECORD_STATUS
      ) VALUES (
        :complaintId, 'CB', :circleName, :divisionName,
        :subDivName, :sectionName, :sectionId, :phNo,
        :createdBy, SYSDATE, 'N', 'ACTIVE'
      )
    `;
    await db.executeDML(POOL_NAME, sql, {
      complaintId: data.complaintId,
      circleName: data.circleName || '',
      divisionName: data.divisionName || '',
      subDivName: data.subDivName || '',
      sectionName: data.sectionName || '',
      sectionId: data.sectionId || '',
      phNo: data.phNo || '',
      createdBy: data.createdBy || 'WEBSITE',
    });
    return true;
  }

  /**
   * Get complaint status by complaint ID from Oracle
   */
  static async getComplaintStatus(cmpId) {
    const sql = `
      SELECT TO_CHAR(COMPLAINT_DATE, 'DD-MM-YYYY') AS CMPDT,
             CIRCLE_NAME, DIVISION_NAME, SUB_DIV_NAME, SECTION_NAME,
             SECTION_ID, PH_NO, CREATED_BY, RECTIFICATION_FLAG
      FROM GD_COMPLAINT_DETAILS
      WHERE PROJECT_TYPE = 'CB' AND COMPLAINT_ID = :cmpId
    `;
    const result = await db.executeQuery(POOL_NAME, sql, { cmpId });
    return result.rows || [];
  }

  /**
   * Generate next complaint sequence number
   */
  static async getNextComplaintSeq() {
    const sql = `SELECT NVL(MAX(TO_NUMBER(COMPLAINT_ID)), 0) + 1 AS NEXT_SEQ FROM GD_COMPLAINT_DETAILS WHERE PROJECT_TYPE = 'CB'`;
    const result = await db.executeQuery(POOL_NAME, sql);
    if (result.rows && result.rows.length > 0) {
      return String(result.rows[0].NEXT_SEQ);
    }
    return '1';
  }
}

module.exports = ComplaintOracleDAO;
