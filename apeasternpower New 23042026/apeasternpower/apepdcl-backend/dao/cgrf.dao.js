'use strict';

const db = require('../config/db');
const QUERIES = require('../queries/sql.queries');
const logger = require('../utils/logger');

const POOL_NAME = 'gmit';

class CGRFDao {
  /**
   * P4-B: Generate next Complaint ID — exact SQL without C.C.NO% filter
   * Format: C.C.NO.{Sequence}/{YYYY}
   */
  static async generateNextComplaintId() {
    const result = await db.executeQuery(POOL_NAME, QUERIES.CGRF_NEXT_COMPLAINT_ID);
    if (result.rows && result.rows.length > 0) {
      const { SEQ, YR } = result.rows[0];
      return `C.C.NO.${SEQ}${YR}`;
    }
    const currentYear = new Date().getFullYear();
    return `C.C.NO.1/${currentYear}`;
  }

  /**
   * Save a CGRF Consumer Complaint into COMPLAINT_CGRF_CUST
   * P4-C: Includes CAREOF_NAME, NOMINE_PHONE_NO, LANGUAGE_USED columns
   */
  static async saveCgrfComplaint(compData) {
    const sql = `
      INSERT INTO COMPLAINT_CGRF_CUST (
        COMPLAINTID, SCNO, CATEGORY, NAME, ADDRESS_1, ADDRESS_2, ADDRESS_3, ADDRESS_4,
        DATEOFCGRF, REGISTERDATE, DISTRICT, MANDAL, PHONENO, EMAIL,
        CREATED_ON, ACK_STATUS, RECORD_STATUS, USER_NAME, IPADDRESS, CAT_OTHERS,
        COMP_TYPE_OTHER, CONSUMER_TYPE, LT_HT_REGNO, FAX_NO, NATURE_OF_RELIEF,
        CONSUMER_NAME_BLOCK, NOMINATE_NAME, NOMINATE_ADDRESS, PENDING_COURTCASE,
        COURTCASE_DETAILS, CAUSE_OF_ACTION_DT, OTHER_INFO, AADHAAR,
        COMP_ADDRESS, CGRF_PRAYER, APP_TYPE, FILE_NAME, OTH_PROOF_DOC,
        COMP_ADDRESS_FILE, NOMINE_PHNO, CAREOF_NAME, COMP_FROM_LANG
      ) VALUES (
        :complaintId, :scno, :category, :consuName, :add1, :add2, :add3, :add4,
        SYSDATE, SYSDATE, :district, :mandal, :phoneNo, :email,
        SYSDATE, 'N', 'ACTIVE', :userName, :ipAddress, :catOthers,
        :compTypeOther, :consumerType, :ltHtRegNo, :faxNo, :natureOfRelief,
        :consumerNameBlock, :nominateName, :nominateAddress, :pendingCourtcase,
        :courtcaseDetails, TO_DATE(:causeOfActionDt, 'DD-MON-YYYY'), :otherInfo, :aadhaarNo,
        :previousCompAddrsd, :prayerToCgrf, 'ONLINE', :fileName, :othProofDoc,
        :previousCompAddrsdFile, :nominePhno, :careofName, :languageUsed
      )
    `;

    await db.executeDML(POOL_NAME, sql, {
      complaintId: compData.COMPLAINTID,
      scno: compData.SCNO,
      category: compData.CATEGORY,
      consuName: compData.CONSUNAME,
      add1: compData.ADD1 || '',
      add2: compData.ADD2 || '',
      add3: compData.ADD3 || '',
      add4: compData.ADD4 || '',
      district: compData.DISTRICT || '',
      mandal: compData.MANDAL || '',
      phoneNo: compData.PHONENO,
      email: compData.EMAIL || '',
      userName: compData.USER_NAME,
      ipAddress: compData.IPADDRESS,
      catOthers: compData.CAT_OTHERS || '',
      compTypeOther: compData.COMP_TYPE_OTHER || '',
      consumerType: compData.CONSUMER_TYPE || '',
      ltHtRegNo: compData.LT_HT_REGNO || '',
      faxNo: compData.FAX_NO || '',
      natureOfRelief: compData.NATURE_OF_RELIEF || '',
      consumerNameBlock: compData.CONSUMER_NAME_BLOCK || '',
      nominateName: compData.NOMINATE_NAME || '',
      nominateAddress: compData.NOMINATE_ADDRESS || '',
      pendingCourtcase: compData.PENDING_COURTCASE || '',
      courtcaseDetails: compData.COURTCASE_DETAILS || '',
      causeOfActionDt: compData.CAUSE_OF_ACTION_DT,
      otherInfo: compData.OTHER_INFO || '',
      aadhaarNo: compData.AADHAARNO || '',
      previousCompAddrsd: compData.PREVIOUS_COMP_ADDRSD || '',
      prayerToCgrf: compData.PRAYER_TO_CGRF || '',
      fileName: compData.FILE_NAME || '',
      othProofDoc: compData.OTH_PROOF_DOC || '',
      previousCompAddrsdFile: compData.PREVIOUS_COMP_ADDRSD_FILE || '',
      nominePhno: compData.NOMINE_PHNO || '',
      careofName: compData.CAREOF_NAME || '',
      languageUsed: compData.LANGUAGE_USED || '',
    });

    return true;
  }

  /**
   * P4-A: Get consumer complaint details with explicit 35-column SELECT
   * Uses AADHAAR not AADHAARNO — legacy column alias
   * Prepends CGRF_DOC_PATH to file columns
   * Builds RECORD_STATUS HTML
   */
  static async getConsumerComplaintDetails(id) {
    const result = await db.executeQuery(POOL_NAME, QUERIES.CGRF_CONSUMER_COMPLAINT_DETAILS, { id });

    if (!result.rows || result.rows.length === 0) {
      return null;
    }

    const row = result.rows[0];
    const docPath = process.env.CGRF_DOC_PATH || '/upload/cgrf/';

    // Build file paths (Object keys match column names or aliases)
    const fileName = row.FILE_NAME && row.FILE_NAME.trim() ? `${docPath}${row.FILE_NAME}` : '';
    const othProofDoc = row.OTH_PROOF_DOC && row.OTH_PROOF_DOC.trim() ? `${docPath}${row.OTH_PROOF_DOC}` : '';
    const prevCompFile = row.PREVIOUS_COMP_ADDRSD_FILE && row.PREVIOUS_COMP_ADDRSD_FILE.trim() ? `${docPath}${row.PREVIOUS_COMP_ADDRSD_FILE}` : '';

    // Build RECORD_STATUS HTML
    let recordStatusHtml = '';
    const rawStatus = row.RECORD_STATUS || '';
    const complaintId = row.COMPLAINTID || '';
    const rejectReason = row.REJECT_REASON || '';
    const returnOthReason = row.RETURN_OTH_REASON || '';

    if (rawStatus === 'ACTIVE') {
      recordStatusHtml = `<span style="color:green;font-weight:bold;font-size:16px;">Your complaint ${complaintId} is under process at CGRF</span>`;
    } else if (rawStatus === 'RETURNED') {
      recordStatusHtml = `<span style="color:red;font-weight:bold;font-size:16px;">Your complaint ${complaintId} has been returned. Reason: ${rejectReason} ${returnOthReason}</span>`;
    } else {
      recordStatusHtml = rawStatus;
    }

    return {
      CONSUMER_TYPE: row.CONSUMER_TYPE || '',
      CONSUNAME: row.CONSUNAME || '',
      ADD1: row.ADD1 || '',
      ADD2: row.ADD2 || '',
      ADD3: row.ADD3 || '',
      ADD4: row.ADD4 || '',
      DISTRICT: row.DISTRICT || '',
      MANDAL: row.MANDAL || '',
      PINCODE: row.PINCODE || '',
      PHONENO: row.PHONENO || '',
      EMAIL: row.EMAIL || '',
      FAX_NO: row.FAX_NO || '',
      SCNO: row.SCNO || '',
      CATEGORY: row.CATEGORY || '',
      PENDING_COURTCASE: row.PENDING_COURTCASE || '',
      COMPLAINTYPE: row.COMPLAINTYPE || '',
      CAUSE_OF_ACTION_DT: row.CAUSE_OF_ACTION_DT || '',
      OTHER_INFO: row.OTHER_INFO || '',
      FILE_NAME: fileName,
      OTH_PROOF_DOC: othProofDoc,
      CONSUMER_NAME_BLOCK: row.CONSUMER_NAME_BLOCK || '',
      NOMINATE_NAME: row.NOMINATE_NAME || '',
      NOMINATE_ADDRESS: row.NOMINATE_ADDRESS || '',
      AADHAARNO: row.AADHAARNO || '',
      PREVIOUS_COMP_ADDRSD: row.PREVIOUS_COMP_ADDRSD || '',
      PREVIOUS_COMP_ADDRSD_FILE: prevCompFile,
      PRAYER_TO_CGRF: row.PRAYER_TO_CGRF || '',
      COMP_TYPE_OTHER: row.COMP_TYPE_OTHER || '',
      COMPLAINTID: complaintId,
      RECORD_STATUS: recordStatusHtml,
      REJECT_REASON: rejectReason,
      REJECT_APPROVED_DATE: row.REJECT_APPROVED_DATE || '',
      RETURN_OTH_REASON: returnOthReason,
    };
  }

  /**
   * P4-D: CGRF dropdown data with hierarchical SQL returning multi-column results
   */
  static async cgrfDropDownData(params) {
    logger.info(`[CGRF Dao] cgrfDropDownData called with: ${JSON.stringify(params)}`);
    const selType = params.selType || params.action;
    logger.info(`[CGRF Dao] Resolved selType: ${selType}`);
    const { circle, division, subdivision, section, ucode } = params;
    let sql = '';
    let binds = {};

    switch (selType) {
      case 'init':
      case 'circle':
        sql = `SELECT DISTINCT CIRCLE_NAME AS ID, CIRCLE_NAME AS NAME FROM OFFICE_MASTER@EPCCBSUPP ORDER BY NAME`;
        break;
      case 'division':
        sql = `SELECT DISTINCT DIVISION_NAME AS ID, DIVISION_NAME AS NAME FROM OFFICE_MASTER@EPCCBSUPP WHERE CIRCLE_NAME = :circle ORDER BY NAME`;
        binds = { circle };
        break;
      case 'mandal':
        sql = `SELECT DISTINCT MANDAL_NAME AS ID, MANDAL_NAME AS NAME FROM OFFICE_MASTER@EPCCBSUPP WHERE CIRCLE_NAME = :circle ORDER BY NAME`;
        binds = { circle };
        break;
      default:
        return [];
    }

    try {
      const result = await db.executeQuery(POOL_NAME, sql, binds);
      if (result.rows && result.rows.length > 0) {
        return result.rows;
      }
      // Fall through to fallback if empty
    } catch (err) {
      if (!sql.includes('OFFICE_MASTER@EPCCBSUPP')) throw err;
      logger.warn('[CGRF Dao] DB Link @EPCCBSUPP threw error, falling back');
    }

    // Universal Fallback for office registry
    logger.warn('[CGRF Dao] Returning static circle fallback (DB empty or inaccessible)');
    return [
      { ID: 'VISAKHAPATNAM', NAME: 'VISAKHAPATNAM' },
      { ID: 'VIZIANAGARAM', NAME: 'VIZIANAGARAM' },
      { ID: 'SRIKAKULAM', NAME: 'SRIKAKULAM' },
      { ID: 'ELURU', NAME: 'ELURU' },
      { ID: 'RAJAMAHENDRAVARAM', NAME: 'RAJAMAHENDRAVARAM' }
    ];
  }

  /**
   * Recent CGRF submissions for DISCOM workflow dashboard (read-only).
   */
  static async getRecentComplaintQueue(limit = 20) {
    const lim = Math.max(1, Math.min(Number(limit) || 20, 100));
    const sql = `
      SELECT COMPLAINTID, SCNO, NAME AS COMPLAINANT_NAME, DISTRICT, RECORD_STATUS,
             TO_CHAR(REGISTERDATE, 'DD-MON-YYYY HH24:MI') AS REGISTERED_AT
      FROM COMPLAINT_CGRF_CUST
      ORDER BY REGISTERDATE DESC NULLS LAST
      FETCH FIRST :lim ROWS ONLY
    `;
    try {
      const result = await db.executeQuery(POOL_NAME, sql, { lim });
      return (result.rows || []).map((r) => ({
        complaintId: String(r.COMPLAINTID || ''),
        scno: String(r.SCNO || ''),
        complainant: String(r.COMPLAINANT_NAME || ''),
        district: String(r.DISTRICT || ''),
        status: String(r.RECORD_STATUS || ''),
        registeredAt: r.REGISTERED_AT || null,
      }));
    } catch (err) {
      logger.warn(`[CGRF Dao] getRecentComplaintQueue: ${err.message}`);
      return [];
    }
  }
}

module.exports = CGRFDao;
