'use strict';

const db = require('../config/db');
const QUERIES = require('../queries/sql.queries');
const logger = require('../utils/logger');

/**
 * Admin DAO — handles admin-specific database operations
 */
class AdminDAO {
  static async saveIncidentAssignment(incidentId, assignee, note = '') {
    const requestId = `IA-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
    const sql = `
      INSERT INTO WEBSITE.SERVICE_REQUESTS (
        REQUEST_ID, REQUEST_TYPE, SCNO, APPLICANT_NAME, MOBILE_NUM,
        DISTRICT, STATUS, CREATED_AT, PAYLOAD_JSON, RECORD_STATUS
      ) VALUES (
        :requestId, 'INCIDENT_ASSIGNMENT', :incidentId, :assignee, '',
        'ALL', 'ACTIVE', CURRENT_TIMESTAMP, :payload, 'ACTIVE'
      )
    `;
    await db.executeDML('website', sql, {
      requestId,
      incidentId: String(incidentId || ''),
      assignee: String(assignee || ''),
      payload: JSON.stringify({ incidentId, assignee, note, updatedAt: new Date().toISOString() }),
    });
    return true;
  }

  static async addIncidentNote(incidentId, note) {
    const requestId = `IN-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
    const sql = `
      INSERT INTO WEBSITE.SERVICE_REQUESTS (
        REQUEST_ID, REQUEST_TYPE, SCNO, APPLICANT_NAME, MOBILE_NUM,
        DISTRICT, STATUS, CREATED_AT, PAYLOAD_JSON, RECORD_STATUS
      ) VALUES (
        :requestId, 'INCIDENT_NOTE', :incidentId, 'ADMIN', '',
        'ALL', 'ACTIVE', CURRENT_TIMESTAMP, :payload, 'ACTIVE'
      )
    `;
    await db.executeDML('website', sql, {
      requestId,
      incidentId: String(incidentId || ''),
      payload: JSON.stringify({ incidentId, note: String(note || ''), updatedAt: new Date().toISOString() }),
    });
    return true;
  }

  static async saveIncidentStatusUpdate(incidentId, status, note = '') {
    const requestId = `IS-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
    const sql = `
      INSERT INTO WEBSITE.SERVICE_REQUESTS (
        REQUEST_ID, REQUEST_TYPE, SCNO, APPLICANT_NAME, MOBILE_NUM,
        DISTRICT, STATUS, CREATED_AT, PAYLOAD_JSON, RECORD_STATUS
      ) VALUES (
        :requestId, 'INCIDENT_STATUS_UPDATE', :incidentId, 'ADMIN', '',
        'ALL', 'ACTIVE', CURRENT_TIMESTAMP, :payload, 'ACTIVE'
      )
    `;
    await db.executeDML('website', sql, {
      requestId,
      incidentId: String(incidentId || ''),
      payload: JSON.stringify({ incidentId, status: String(status || ''), note: String(note || ''), updatedAt: new Date().toISOString() }),
    });
    return true;
  }

  static async getRecentIncidentStatusUpdates(limit = 500) {
    const sql = `
      SELECT SCNO, PAYLOAD_JSON, CREATED_AT
      FROM WEBSITE.SERVICE_REQUESTS
      WHERE REQUEST_TYPE = 'INCIDENT_STATUS_UPDATE'
        AND RECORD_STATUS IN ('ACTIVE', 'PENDING')
      ORDER BY CREATED_AT DESC
      FETCH FIRST :lim ROWS ONLY
    `;
    const result = await db.executeQuery('website', sql, {
      lim: Math.max(1, Math.min(Number(limit) || 500, 2000)),
    });
    return (result.rows || []).map((r) => {
      let payload = {};
      try { payload = r.PAYLOAD_JSON ? JSON.parse(r.PAYLOAD_JSON) : {}; } catch { payload = {}; }
      return {
        incidentId: String(r.SCNO || payload.incidentId || ''),
        status: String(payload.status || '').toUpperCase(),
        note: String(payload.note || ''),
        createdAt: r.CREATED_AT || null,
      };
    });
  }

  static async getIncidentAuditTrail(incidentId, limit = 20) {
    const sql = `
      SELECT REQUEST_TYPE, APPLICANT_NAME, PAYLOAD_JSON, CREATED_AT
      FROM WEBSITE.SERVICE_REQUESTS
      WHERE SCNO = :incidentId
        AND REQUEST_TYPE IN ('INCIDENT_ASSIGNMENT', 'INCIDENT_NOTE', 'INCIDENT_STATUS_UPDATE')
      ORDER BY CREATED_AT DESC
      FETCH FIRST :lim ROWS ONLY
    `;
    const result = await db.executeQuery('website', sql, {
      incidentId: String(incidentId || ''),
      lim: Math.max(1, Math.min(Number(limit) || 20, 100)),
    });
    return (result.rows || []).map((r) => {
      let payload = {};
      try { payload = r.PAYLOAD_JSON ? JSON.parse(r.PAYLOAD_JSON) : {}; } catch { payload = {}; }
      return {
        type: r.REQUEST_TYPE,
        actor: r.APPLICANT_NAME || 'SYSTEM',
        createdAt: r.CREATED_AT || null,
        payload,
      };
    });
  }

  static async getIncidentAuditReport(filters = {}) {
    const limit = Math.max(1, Math.min(Number(filters.limit) || 200, 1000));
    const actionType = String(filters.actionType || '').trim().toUpperCase();
    const assignee = String(filters.assignee || '').trim().toUpperCase();
    const from = String(filters.from || '').trim();
    const to = String(filters.to || '').trim();
    let sql = `
      SELECT REQUEST_TYPE, SCNO, APPLICANT_NAME, PAYLOAD_JSON, CREATED_AT
      FROM WEBSITE.SERVICE_REQUESTS
      WHERE REQUEST_TYPE IN ('INCIDENT_ASSIGNMENT', 'INCIDENT_NOTE', 'INCIDENT_STATUS_UPDATE')
        AND RECORD_STATUS IN ('ACTIVE', 'PENDING')
    `;
    const binds = { lim: limit };
    if (actionType) {
      sql += ` AND REQUEST_TYPE = :actionType`;
      binds.actionType = actionType;
    }
    if (assignee) {
      sql += ` AND UPPER(APPLICANT_NAME) = :assignee`;
      binds.assignee = assignee;
    }
    if (from) {
      sql += ` AND CREATED_AT >= TO_TIMESTAMP(:fromTs, 'YYYY-MM-DD"T"HH24:MI:SS.FF3"Z"')`;
      binds.fromTs = from;
    }
    if (to) {
      sql += ` AND CREATED_AT <= TO_TIMESTAMP(:toTs, 'YYYY-MM-DD"T"HH24:MI:SS.FF3"Z"')`;
      binds.toTs = to;
    }
    sql += ` ORDER BY CREATED_AT DESC FETCH FIRST :lim ROWS ONLY`;
    const result = await db.executeQuery('website', sql, binds);
    return (result.rows || []).map((r) => {
      let payload = {};
      try { payload = r.PAYLOAD_JSON ? JSON.parse(r.PAYLOAD_JSON) : {}; } catch { payload = {}; }
      return {
        type: String(r.REQUEST_TYPE || ''),
        incidentId: String(r.SCNO || payload.incidentId || ''),
        actor: String(r.APPLICANT_NAME || 'SYSTEM'),
        createdAt: r.CREATED_AT || null,
        payload,
      };
    });
  }

  static async getAlertRules() {
    const sql = `
      SELECT PAYLOAD_JSON, CREATED_AT
      FROM WEBSITE.SERVICE_REQUESTS
      WHERE REQUEST_TYPE = 'ALERT_RULES' AND RECORD_STATUS IN ('ACTIVE', 'PENDING')
      ORDER BY CREATED_AT DESC
    `;
    const result = await db.executeQuery('website', sql);
    const row = result.rows?.[0];
    if (!row?.PAYLOAD_JSON) return null;
    try {
      const parsed = JSON.parse(row.PAYLOAD_JSON);
      parsed.updatedAt = row.CREATED_AT || parsed.updatedAt || null;
      return parsed;
    } catch {
      return null;
    }
  }

  static async saveAlertRules(rules) {
    const requestId = `AR-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
    const sql = `
      INSERT INTO WEBSITE.SERVICE_REQUESTS (
        REQUEST_ID, REQUEST_TYPE, SCNO, APPLICANT_NAME, MOBILE_NUM,
        DISTRICT, STATUS, CREATED_AT, PAYLOAD_JSON, RECORD_STATUS
      ) VALUES (
        :requestId, 'ALERT_RULES', 'ADMIN', 'SYSTEM ADMIN', '',
        'ALL', 'ACTIVE', CURRENT_TIMESTAMP, :payload, 'ACTIVE'
      )
    `;
    await db.executeDML('website', sql, {
      requestId,
      payload: JSON.stringify(rules || {}),
    });
    return true;
  }

  /**
   * Get dashboard KPI statistics
   */
  static async getDashboardStats() {
    try {
      // Today's collections
      const collectionsSql = `
        SELECT COUNT(*) AS TXN_COUNT, NVL(SUM(TXNAMOUNT), 0) AS TOTAL_AMOUNT
        FROM ONLINE_BILL_PAID
        WHERE TRUNC(SYSDT) = TRUNC(SYSDATE) AND AUTHSTATUS = '0300'
      `;
      // Active consumers
      const consumersSql = `
        SELECT COUNT(*) AS ACTIVE_COUNT
        FROM CMTCONSUMER_M WHERE RECORD_STATUS = 'ACTIVE'
      `;
      // Open complaints
      const complaintsSql = `
        SELECT COUNT(*) AS OPEN_COUNT
        FROM cm_complaint
        WHERE COMPLAINT_STATUS NOT IN ('CLS', 'COM') AND RECORD_STATUS = 'ACTIVE'
      `;

      const [collResult, consResult, compResult] = await Promise.all([
        db.executeQuery('tpp', collectionsSql).catch(() => ({ rows: [{ TXN_COUNT: 0, TOTAL_AMOUNT: 0 }] })),
        db.executeQuery('epccb', consumersSql).catch(() => ({ rows: [{ ACTIVE_COUNT: 0 }] })),
        db.executeQuery('epccb', complaintsSql).catch(() => ({ rows: [{ OPEN_COUNT: 0 }] })),
      ]);

      return {
        todayCollections: collResult.rows?.[0]?.TOTAL_AMOUNT || 0,
        todayTxnCount: collResult.rows?.[0]?.TXN_COUNT || 0,
        activeConsumers: consResult.rows?.[0]?.ACTIVE_COUNT || 0,
        openComplaints: compResult.rows?.[0]?.OPEN_COUNT || 0,
      };
    } catch (err) {
      logger.error(`[AdminDAO] getDashboardStats error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get recent transactions
   */
  static async getRecentTransactions(limit = 20) {
    try {
      const sql = `
        SELECT TXNREFERENCENO AS TRXID, CUSTOMERID AS SCNO,
               TXNAMOUNT AS AMOUNT, BANKID AS GATEWAY,
               AUTHSTATUS AS STATUS,
               TO_CHAR(SYSDT, 'DD-MON-YYYY HH24:MI') AS TXN_TIME
        FROM ONLINE_BILL_PAID
        WHERE ROWNUM <= :lim
        ORDER BY SYSDT DESC
      `;
      const result = await db.executeQuery('tpp', sql, { lim: limit });
      return result.rows || [];
    } catch (err) {
      logger.error(`[AdminDAO] getRecentTransactions error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Search transactions by date or SCNO
   */
  static async searchTransactions({ payDate, scno }) {
    try {
      if (payDate) {
        const result = await db.executeQuery('tpp', QUERIES.TRANSACTION_DATE_REPORT, { payDate });
        return result.rows || [];
      }
      if (scno) {
        const result = await db.executeQuery('tpp', QUERIES.TRANSACTION_SCNO_REPORT, { scno: scno.toUpperCase() });
        return result.rows || [];
      }
      return [];
    } catch (err) {
      logger.error(`[AdminDAO] searchTransactions error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get user list from WSS_USER
   */
  static async getUsers(userType, limit = 50) {
    try {
      let sql = `
        SELECT ID, USERNAME, USER_TYPE, MOBILENO AS MOBILE_NO,
               EMAIL AS EMAIL_ID, RECORD_STATUS,
               TO_CHAR(LAST_LOGIN_DATE, 'DD-MON-YYYY HH24:MI') AS LAST_LOGIN,
               LOGIN_COUNT
        FROM WSS_USER
        WHERE RECORD_STATUS = 'ACTIVE'
      `;
      const binds = {};
      if (userType) {
        sql += ` AND USER_TYPE = :userType`;
        binds.userType = userType;
      }
      sql += ` ORDER BY LAST_LOGIN_DATE DESC NULLS LAST`;
      sql += ` FETCH FIRST :lim ROWS ONLY`;
      binds.lim = limit;

      const result = await db.executeQuery('website', sql, binds);
      return result.rows || [];
    } catch (err) {
      logger.error(`[AdminDAO] getUsers error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get complaint list for admin view
   */
  static async getComplaints(status, limit = 50) {
    try {
      let sql = `
        SELECT COMPLAINT_DAY_ID, SCNO, COMPLAINANT_NAME,
               COMPLAINT_STATUS, CIRCLE_NAME, SECTION_NAME,
               TO_CHAR(COMPLAINT_REG_DT, 'DD-MON-YYYY') AS REG_DATE,
               TO_CHAR(COMPLETED_DT, 'DD-MON-YYYY') AS COMPLETED_DATE
        FROM cm_complaint
        WHERE RECORD_STATUS = 'ACTIVE'
      `;
      const binds = {};
      if (status) {
        sql += ` AND COMPLAINT_STATUS = :status`;
        binds.status = status;
      }
      sql += ` ORDER BY COMPLAINT_REG_DT DESC`;
      sql += ` FETCH FIRST :lim ROWS ONLY`;
      binds.lim = limit;

      const result = await db.executeQuery('epccb', sql, binds);
      return result.rows || [];
    } catch (err) {
      logger.error(`[AdminDAO] getComplaints error: ${err.message}`);
      throw err;
    }
  }

  /**
   * Get system health — pool connection counts
   */
  static async getSystemHealth() {
    try {
      const pools = ['website', 'epccb', 'tpp', 'gmit'];
      const health = [];
      for (const pool of pools) {
        try {
          const start = Date.now();
          await db.executeQuery(pool, 'SELECT 1 FROM DUAL');
          const latency = Date.now() - start;
          health.push({ service: `Oracle DB (${pool})`, status: latency < 500 ? 'healthy' : 'warning', latency: `${latency}ms` });
        } catch {
          health.push({ service: `Oracle DB (${pool})`, status: 'error', latency: 'N/A' });
        }
      }
      return health;
    } catch (err) {
      logger.error(`[AdminDAO] getSystemHealth error: ${err.message}`);
      throw err;
    }
  }
}

module.exports = AdminDAO;
