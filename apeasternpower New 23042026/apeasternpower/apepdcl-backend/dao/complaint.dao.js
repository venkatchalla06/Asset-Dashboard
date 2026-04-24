'use strict';

const db = require('../config/db');
const logger = require('../utils/logger');

/**
 * Complaint DAO — Ports legacy Oracle-based APEPDCL Website logic
 * Replaces MySQL-based mobile logic to ensure database parity.
 */
class ComplaintDAO {

  /**
   * Validates SCNO and fetches basic consumer details
   * Pool: epccb
   */
  static async scnoCheckData(scno) {
    // 8-digit -> UKSCNO, others -> SCNO
    const is8Digit = scno.trim().length === 8;
    const sql = is8Digit
      ? 'SELECT SCNO, NAME, ADDRESS_1, ADDRESS_2, SECTION FROM CMTCONSUMER_M WHERE UKSCNO = :scno AND RECORD_STATUS = \'ACTIVE\''
      : 'SELECT SCNO, NAME, ADDRESS_1, ADDRESS_2, SECTION FROM CMTCONSUMER_M WHERE SCNO = :scno AND RECORD_STATUS = \'ACTIVE\'';

    try {
      const result = await db.executeQuery('epccb', sql, { scno });
      return result.rows.map(r => ({
        scno: r.SCNO,
        agentName: r.NAME,
        add1: r.ADDRESS_1,
        add2: r.ADDRESS_2,
        section: r.SECTION
      }));
    } catch (err) {
      logger.error(`[ComplaintDAO] Error in scnoCheckData: ${err.message}`);
      return [];
    }
  }

  /**
   * Fetches the master list of complaint categories
   */
  static async getComplaintTypeList() {
    const sql = `
      SELECT DISTINCT complaint_type_desc, complaint_type_cd 
      FROM cm_complaint_type 
      ORDER BY complaint_type_cd ASC
    `;
    try {
      const result = await db.executeQuery('epccb', sql);
      return result.rows.map(r => ({
        complaintType: r.COMPLAINT_TYPE_DESC,
        complaintTypeId: r.COMPLAINT_TYPE_CD
      }));
    } catch (err) {
      logger.error(`[ComplaintDAO] Error in getComplaintTypeList: ${err.message}`);
      return [];
    }
  }

  /**
   * Fetches sub-types based on parent complaint category
   */
  static async getComplaintSubTypeList(compTypeId) {
    const sql = `
      SELECT DISTINCT complaint_sub_type_desc, complaint_sub_type_cd 
      FROM cm_complaint_type 
      WHERE complaint_type_cd = :compTypeId 
      ORDER BY complaint_sub_type_cd ASC
    `;
    try {
      const result = await db.executeQuery('epccb', sql, { compTypeId });
      return result.rows.map(r => ({
        complaintSubType: r.COMPLAINT_SUB_TYPE_DESC,
        complaintSubTypeId: r.COMPLAINT_SUB_TYPE_CD
      }));
    } catch (err) {
      logger.error(`[ComplaintDAO] Error in getComplaintSubTypeList: ${err.message}`);
      return [];
    }
  }

  /**
   * Retrieves detailed status with legacy mapping and phone masking
   */
  static async getComplaintStatusData(compId) {
    const sql = `
      SELECT B.COMPLAINT_TYPE_DESC, B.COMPLAINT_SUB_TYPE_DESC, complaint_day_id, Phone, complaint_details, scno,
             remarks_af as REMAKRS, caller_name as name, completed_dt as rectified_date, COMPLAINT_REG_DT,
             (CASE COMPLAINT_STATUS 
               WHEN 'CLS' THEN 'Rectified' 
               WHEN 'COM' THEN 'Rectified' 
               WHEN 'BRT' THEN 'UNDER PROGRESS'
               WHEN 'ESC1' THEN 'UNDER PROGRESS' 
               WHEN 'ESC2' THEN 'UNDER PROGRESS' 
               WHEN 'PWD' THEN 'UNDER PROGRESS'
               WHEN 'PWA' THEN 'UNDER PROGRESS' 
              END) AS COMPLAINT_STATUS, 
             A.ETR, feedback, complainant_name, 
             (NVL(REMARKS,'') || ' ' || NVL(remarks_af,'')) AS ALL_REMARKS 
      FROM cm_complaint A, CM_COMPLAINT_TYPE B  
      WHERE A.COMPLAINT_SUB_TYPE = B.COMPLAINT_SUB_TYPE_CD 
        AND complaint_DAY_ID = :compId
    `;
    try {
      const result = await db.executeQuery('epccb', sql, { compId });
      if (result.rows && result.rows.length > 0) {
        const r = result.rows[0];
        return {
          complaintType: r.COMPLAINT_TYPE_DESC,
          complaintSubType: r.COMPLAINT_SUB_TYPE_DESC,
          complaintDayId: r.COMPLAINT_DAY_ID,
          phNo: r.PHONE ? '******' + r.PHONE.slice(-4) : '',
          complaintDetails: r.COMPLAINT_DETAILS,
          scno: r.SCNO,
          remarks: r.REMAKRS,
          agentName: '*************',
          rectDt: r.RECTIFIED_DATE,
          compRegDt: r.COMPLAINT_REG_DT,
          compStatus: r.COMPLAINT_STATUS,
          etr: r.ETR,
          feedback: r.FEEDBACK,
          username: r.COMPLAINANT_NAME || r.NAME,
          add2: r.ALL_REMARKS
        };
      }
    } catch (err) {
      logger.error(`[ComplaintDAO] Error in getComplaintStatusData: ${err.message}`);
    }
    return null;
  }

  /**
   * Returns Chronological history for a consumer
   */
  static async getComplaintHistory(scno) {
    const sql = `
      SELECT DISTINCT complaint_day_id, TO_CHAR(complaint_reg_dt, 'YYYY-MM-DD') as complaint_reg_dt, 
             complaint_type_desc, complaint_sub_type_desc, complaint_status, 
             TO_CHAR(completed_dt, 'YYYY-MM-DD') as completed_dt 
      FROM cm_complaint a, cm_complaint_type b 
      WHERE scno = :scno 
        AND a.complaint_sub_type = b.complaint_sub_type_cd
      ORDER BY complaint_day_id DESC
    `;
    try {
      const result = await db.executeQuery('epccb', sql, { scno });
      return result.rows || [];
    } catch (err) {
      logger.error(`[ComplaintDAO] Error in getComplaintHistory: ${err.message}`);
      return [];
    }
  }

  /**
   * Complex transactional registration logic
   * Handles ID generation, Office mapping, ETR calc, and dual-table insertion
   */
  static async complaintRegistration(regObj) {
    let connection = null;
    try {
      connection = await db.getConnection('epccb');

      // 1. Generate Complaint ID (YYMMDD + SEQ)
      const now = new Date();
      const sysdt = now.toISOString().substring(2, 10).replace(/-/g, ''); // YYMMDD
      
      const idQuery = `SELECT MAX(SUBSTR(complaint_day_id, 7, 4)) as MAX_SEQ FROM cm_complaint WHERE SUBSTR(complaint_day_id, 1, 6) = :sysdt`;
      const idResult = await connection.execute(idQuery, { sysdt });
      let nextSeq = 1001; // Default starting sequence for website is 100x
      if (idResult.rows && idResult.rows[0].MAX_SEQ) {
        nextSeq = parseInt(idResult.rows[0].MAX_SEQ) + 1;
      }
      const cmplId = `${sysdt}${nextSeq}`;

      // 2. Resolve Office & Consumer Details (Supports LT & HT)
      const officeSql = `
        SELECT A.SECTION_ID, A.SECTION_NAME, A.CIRCLE_NAME, A.IS_APDRP, SCNO, UKSCNO, FEEDER_NUM, DTR_NUM, phone_mobile, feeder_name, NAME   
        FROM COMMON_MASTER.OFFICE_MASTER A, CMTCONSUMER_M B 
        WHERE A.SECTION_ID = B.OFFICE_ID AND (SCNO = :scno OR UKSCNO = :scno)
        UNION ALL
        SELECT A.SECTION_ID, A.SECTION_NAME, A.CIRCLE_NAME, A.IS_APDRP, SCNO, scno AS UKSCNO, FEEDER_NUM, DTR_NUM, phone_mobile, FEEDER_NUM AS feeder_name, NAME  
        FROM COMMON_MASTER.OFFICE_MASTER A, HT_MASTER b 
        WHERE SCNO = :scno AND A.SECTION_NAME = B.SECTION_ID
      `;
      const officeResult = await connection.execute(officeSql, { scno: regObj.scno });
      const off = officeResult.rows?.[0];
      if (!off) throw new Error('Service Connection details not found in Master records.');

      // 3. ETR Logic (Urban/Rural based on IS_APDRP)
      const areaType = (off.IS_APDRP === 'Y') ? 'URBAN' : 'RURAL';
      const etrSql = `SELECT etr, GROUPID FROM cm_complaint_type WHERE complaint_sub_type_cd = :subId AND area_type = :area`;
      const etrResult = await connection.execute(etrSql, { subId: regObj.cmplsubTypeId, area: areaType });
      const etr = etrResult.rows?.[0]?.ETR || '0';
      const groupId = etrResult.rows?.[0]?.GROUPID || '';

      // 4. Primary Insert (CM_COMPLAINT)
      const insertMainSql = `
        INSERT INTO cm_complaint (
          complaint_day_id, created_by, COMPLAINT_STATUS, COMPLAINT_TYPE, COMPLAINT_SUB_TYPE,
          REMARKS, Landmarks, RECORD_STATUS, CONSUMER_TYPE, CIRCLE_NAME,
          SEC_CODE, SECTION_NAME, SCNO, UKSCNO, FEEDER_CODE,
          DTR_LOCATION, FEEDER_NAME, COMPLAINANT_NAME, PHONE, ALT_PHONE,
          AREA_CLSFICATION, ETR, GROUP_ID, COMPLAINT_REG_DT
        ) VALUES (
          :cmplId, :createdBy, 'PWA', :compType, :compSubType,
          :remarks, :landmark, 'ACTIVE', 'LT', :circle,
          :secCode, :secName, :scno, :ukscno, :feederCode,
          :dtrLoc, :feederName, :compName, :phone, :altPhone,
          :areaType, :etr, :groupId, SYSDATE
        )
      `;
      await connection.execute(insertMainSql, {
        cmplId, createdBy: regObj.cmplName || 'WEBSITE',
        compType: regObj.complaintTypeId, compSubType: regObj.cmplsubTypeId,
        remarks: regObj.remarks || '', landmark: regObj.landMark || '',
        circle: off.CIRCLE_NAME, secCode: off.SECTION_ID, secName: off.SECTION_NAME,
        scno: off.SCNO, ukscno: off.UKSCNO, feederCode: off.FEEDER_NUM,
        dtrLoc: off.DTR_NUM || '', feederName: off.FEEDER_NAME || '',
        compName: off.NAME, phone: off.PHONE_MOBILE || '', altPhone: regObj.phNo || '',
        areaType, etr, groupId
      });

      // 5. Secondary Insert (CM_COMPLAINT_DISP_DETAILS)
      const insertDispSql = `
        INSERT INTO CM_COMPLAINT_DISP_DETAILS (complaint_day_id, Phone, RESOL_LEVEL, COMPLAINT_REG_DT)
        VALUES (:cmplId, :phone, 'PWA', SYSDATE)
      `;
      await connection.execute(insertDispSql, { cmplId, phone: regObj.phNo || '' });

      await connection.commit();
      logger.info(`[ComplaintDAO] Complaint registered: ${cmplId} for SCNO: ${regObj.scno}`);
      return { success: true, cmplId, msg: `Complaint registered successfully. ID: ${cmplId}` };

    } catch (err) {
      if (connection) await connection.rollback();
      logger.error(`[ComplaintDAO] Registration failed: ${err.message}`);
      throw err;
    } finally {
      if (connection) await connection.close();
    }
  }
}

module.exports = ComplaintDAO;
