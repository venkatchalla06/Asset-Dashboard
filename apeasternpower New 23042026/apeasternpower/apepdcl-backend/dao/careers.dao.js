'use strict';

const db = require('../config/db');
const logger = require('../utils/logger');

/**
 * Careers / CoEET DAO
 * Ported from BaseDAOImpl.java lines 3794-4085
 */
class CareersDAO {

  /**
   * Save a new CoEET Career Application
   */
  static async saveApplication(dataObj) {
    let connection;
    try {
      const { 
        applicationId, fullName, gender, dateOfBirth, mobileNumber, emailId, 
        aadhaarCardNumber, panNumber, addressForCorrespondence, permanentAddress,
        suitabilityDescription, photoPath, signaturePath, photoIdPath,
        degreesPath, experiencesPath, resumePath,
        education = [], // array of objects
        experience = [] // array of objects
      } = dataObj;

      connection = await db.getConnection('website');
      // Begin Transaction
      await connection.execute('BEGIN');

      // 1. Insert Personal Information
      const personalSQL = `INSERT INTO COE_PERSONAL_INFORMATION (
        APPLICATION_ID, FULL_NAME, GENDER, DATE_OF_BIRTH, MOBILE_NUMBER, EMAIL_ID,
        AADHAARCARD_NUMBER, PAN_NUMBER, CORR_ADDRESS, PERMANENT_ADDRESS,
        JOB_SUITABLE_DESC, PHOTOGRAPH_FILE_PATH, SIGNATURE_FILE_PATH, PHOTOID_FILE_PATH,
        QUA_DOCS_FILE_PATH, EXP_DOCS_FILE_PATH, CV_DOCS_FILE_PATH, CREATED_BY, CREATED_ON, RECORD_STATUS
      ) VALUES (
        :applicationId, :fullName, :gender, TO_DATE(:dateOfBirth,'YYYY-MM-DD'), :mobileNumber, :emailId,
        :aadhaarCardNumber, :panNumber, :corrAddress, :permanentAddress,
        :suitabilityDesc, :photoPath, :signaturePath, :photoIdPath,
        :degreesPath, :experiencesPath, :resumePath, 'WEB', SYSTIMESTAMP, 'ACTIVE'
      )`;

      const personalBinds = {
        applicationId,
        fullName: fullName || '',
        gender: gender || '',
        dateOfBirth: dateOfBirth || null,
        mobileNumber: mobileNumber || '',
        emailId: emailId || '',
        aadhaarCardNumber: aadhaarCardNumber || '',
        panNumber: panNumber || '',
        corrAddress: addressForCorrespondence || '',
        permanentAddress: permanentAddress || '',
        suitabilityDesc: suitabilityDescription || '',
        photoPath: photoPath || '',
        signaturePath: signaturePath || '',
        photoIdPath: photoIdPath || '',
        degreesPath: degreesPath || '',
        experiencesPath: experiencesPath || '',
        resumePath: resumePath || '',
      };

      await connection.execute(personalSQL, personalBinds);

      // 2. Insert Education Details
      const eduSQL = `INSERT INTO COE_EDUCATION_DETAILS (
        APPLICATION_ID, COURSE_NAME, COURSE_TYPE, INSTITUTE_NAME, PERC_OF_MARKS, CREATED_BY, CREATED_ON
      ) VALUES (
        :applicationId, :courseName, :courseType, :instituteName, :percOfMarks, 'WEB', SYSTIMESTAMP
      )`;

      for (const edu of education) {
        if (edu.course) {
          await connection.execute(eduSQL, {
            applicationId,
            courseName: edu.course || '',
            courseType: edu.partTimeFullTime || '',
            instituteName: edu.institute || '',
            percOfMarks: edu.percentage || ''
          });
        }
      }

      // 3. Insert Work Experience
      const workSQL = `INSERT INTO COE_WORK_EXPERIENCE (
        APPLICATION_ID, COMPANY_NAME, POSITION_NAME, POSITION_TYPE, 
        WORK_FROM_DATE, WORK_TO_DATE, ROLE_DESC, CREATED_BY, CREATED_ON
      ) VALUES (
        :applicationId, :companyName, :positionName, :positionType,
        TO_DATE(:fromDate,'YYYY-MM-DD'), TO_DATE(:toDate,'YYYY-MM-DD'), :roleDesc, 'WEB', SYSTIMESTAMP
      )`;

      for (const work of experience) {
        if (work.companyName) {
          await connection.execute(workSQL, {
            applicationId,
            companyName: work.companyName || '',
            positionName: work.position || '',
            positionType: work.fullTimePartTime || '',
            fromDate: work.fromDate || null,
            toDate: work.toDate || null,
            roleDesc: work.responsibilities || ''
          });
        }
      }

      await connection.commit();
      return { success: true, applicationId };
    } catch (err) {
      if (connection) {
        try { await connection.rollback(); } catch (e) { logger.error('Rollback error', e); }
      }
      logger.error(`[CareersDAO] saveApplication error: ${err.message}`);
      throw err;
    } finally {
      if (connection) {
        try { await connection.close(); } catch (e) { logger.error('Connection close error', e); }
      }
    }
  }

  /**
   * Get applicant details by Mobile or Application ID
   */
  static async getApplicantDetails(searchTerm) {
    try {
      // 1. Personal Details
      const personalSQL = `SELECT APPLICATION_ID, FULL_NAME, GENDER, 
        TO_CHAR(DATE_OF_BIRTH, 'DD-MON-YYYY') AS DATE_OF_BIRTH, MOBILE_NUMBER,
        EMAIL_ID, AADHAARCARD_NUMBER, PERMANENT_ADDRESS, PHOTOGRAPH_FILE_PATH, SIGNATURE_FILE_PATH,
        PHOTOID_FILE_PATH, QUA_DOCS_FILE_PATH, EXP_DOCS_FILE_PATH, CV_DOCS_FILE_PATH, 
        TO_CHAR(CREATED_ON, 'DD-MON-YYYY HH24:MI:SS') AS APPLY_DATE
        FROM COE_PERSONAL_INFORMATION 
        WHERE RECORD_STATUS='ACTIVE' AND (MOBILE_NUMBER = :term OR APPLICATION_ID = :term)`;
      
      const pResult = await db.executeQuery('website', personalSQL, { term: searchTerm });
      if (!pResult.rows || pResult.rows.length === 0) return null;
      const personal = pResult.rows[0];

      // 2. Education Details
      const eduSQL = `SELECT A.COURSE_NAME, A.COURSE_TYPE, A.INSTITUTE_NAME, A.PERC_OF_MARKS
        FROM COE_EDUCATION_DETAILS A
        WHERE A.APPLICATION_ID = :applicationId`;
      const eResult = await db.executeQuery('website', eduSQL, { applicationId: personal.APPLICATION_ID });

      // 3. Experience Details
      const expSQL = `SELECT COMPANY_NAME, POSITION_NAME, POSITION_TYPE,
        TO_CHAR(WORK_FROM_DATE,'DD-MON-YYYY') AS WORK_FROM_DATE, 
        TO_CHAR(WORK_TO_DATE,'DD-MON-YYYY') AS WORK_TO_DATE, ROLE_DESC
        FROM COE_WORK_EXPERIENCE
        WHERE APPLICATION_ID = :applicationId`;
      const wResult = await db.executeQuery('website', expSQL, { applicationId: personal.APPLICATION_ID });

      return {
        personal,
        education: eResult.rows || [],
        experience: wResult.rows || []
      };
    } catch (err) {
      logger.error(`[CareersDAO] getApplicantDetails error: ${err.message}`);
      throw err;
    }
  }
}

module.exports = CareersDAO;
