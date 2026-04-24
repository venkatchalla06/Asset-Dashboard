'use strict';

const db = require('../config/db');
const QUERIES = require('../queries/sql.queries');
const logger = require('../utils/logger');

class ServiceDAO {
  /**
   * Persist a new service request to the WEBSITE portal database
   */
  static async createRequest(data) {
    const { requestId, requestType, scno, applicantName, mobile, district, payload } = data;
    
    try {
      // Use the 'website' pool for portal state
      const connection = await db.getConnection('website');
      
      const binds = {
        requestId,
        requestType,
        scno: scno || null,
        applicantName: applicantName || 'APPLICANT',
        mobile: mobile || null,
        district: district || null,
        payload: JSON.stringify(payload || {})
      };

      await connection.execute(QUERIES.INSERT_SERVICE_REQUEST, binds, { autoCommit: true });
      await connection.close();
      
      logger.info(`[ServiceDAO] Persisted request: ${requestId} (${requestType})`);
      return true;
    } catch (err) {
      logger.error(`[ServiceDAO] createRequest error: ${err.message}`);
      // In staging/migration, we might not have the table yet. 
      // We log but don't crash the entire flow if DB persistence fails.
      return false;
    }
  }

  /**
   * Fetch request status by ID
   */
  static async getRequestById(requestId) {
    try {
      const connection = await db.getConnection('website');
      const result = await connection.execute(QUERIES.GET_SERVICE_REQUEST_BY_ID, { requestId });
      await connection.close();
      
      return result.rows[0] || null;
    } catch (err) {
      logger.error(`[ServiceDAO] getRequestById error: ${err.message}`);
      return null;
    }
  }

  /**
   * Fetch user's service requests
   */
  static async getUserRequests(scno, mobile) {
    try {
      const connection = await db.getConnection('website');
      const result = await connection.execute(QUERIES.GET_USER_SERVICE_REQUESTS, { scno, mobile });
      await connection.close();
      
      return result.rows;
    } catch (err) {
      logger.error(`[ServiceDAO] getUserRequests error: ${err.message}`);
      return [];
    }
  }
}

module.exports = ServiceDAO;
