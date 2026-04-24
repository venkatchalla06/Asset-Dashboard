'use strict';

/**
 * Dynamic test-data loader.
 *
 * Strategy:
 *   1. If E2E_DB_MODE=live, connect to Oracle WEBSITE pool
 *      (nonepccb.apeasternpower.com) for portal users + PFA grievances.
 *
 *   2. Also connect to Oracle EPCCB pool for real consumer SCNOs.
 *      In production this pool is IP-restricted, so we redirect it to the
 *      PRE-PROD EPCCB (preprodepccbdb.apeasternpower.com / TEST_EPCCB /
 *      VISEPDCL) which is reachable without VPN.  The CMTCONSUMER_M table
 *      in TEST_EPCCB has real consumer records with live SCNOs.
 *
 *   3. If any Oracle connection fails, data falls back to mock-data.json.
 *
 * WEBSITE DB schema (nonepccb / APEPDCL_PRD):
 *   • WSS_USER          — registered portal users
 *   • WSS_USER_SCNOMAP  — user ↔ SCNO mapping
 *   • GRIEVANCES_PFA    — PFA complaint rows
 *
 * EPCCB DB schema (preprodepccbdb / TEST_EPCCB / VISEPDCL):
 *   • CMTCONSUMER_M     — LT consumer master (SCNO, NAME, BILLING_STATUS)
 *   • HT_DISCOM.*       — HT consumer tables (accessible via synonym)
 */

const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

const MOCK_PATH = path.join(__dirname, 'mock-data.json');
const mock = JSON.parse(fs.readFileSync(MOCK_PATH, 'utf8'));

let source = 'mock';
let oracledb = null;
let websitePool = null;
let epccbPool = null;

// Backwards-compat alias (global-setup uses `pool` via queryMany)
let pool = null;

async function tryConnectOracle() {
  if (process.env.E2E_DB_MODE !== 'live') {
    logger.info({ mode: 'mock' }, '[fixtures] Using mock fixtures (E2E_DB_MODE != live)');
    return false;
  }

  try {
    oracledb = require('oracledb');
    if (process.env.ORACLE_LIB_DIR) {
      try {
        oracledb.initOracleClient({ libDir: process.env.ORACLE_LIB_DIR });
        logger.info('[fixtures] Oracle Thick Mode initialized');
      } catch (e) {
        logger.warn('[fixtures] Thick Mode skip (already init or no instant client):', e.message);
      }
    }
    oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

    // ── 1. Connect to WEBSITE pool (portal DB) ────────────────────────────
    try {
      websitePool = await oracledb.createPool({
        user:          process.env.ORACLE_WEBSITE_USER,
        password:      process.env.ORACLE_WEBSITE_PASS,
        connectString: `${process.env.ORACLE_WEBSITE_HOST}:${process.env.ORACLE_WEBSITE_PORT}/${process.env.ORACLE_WEBSITE_SERVICE}`,
        poolMin: 1, poolMax: 4, poolTimeout: 60,
        poolAlias: 'e2e_website',
      });
      pool = websitePool; // default pool for queryMany
      source = 'live';
      logger.info({ host: process.env.ORACLE_WEBSITE_HOST }, '[fixtures] Connected to WEBSITE pool');
    } catch (err) {
      logger.warn('[fixtures] WEBSITE pool unavailable:', err.message);
    }

    // ── 2. Connect to EPCCB pool (preprod billing DB) ─────────────────────
    if (process.env.ORACLE_EPCCB_HOST && process.env.ORACLE_EPCCB_USER) {
      try {
        epccbPool = await oracledb.createPool({
          user:          process.env.ORACLE_EPCCB_USER,
          password:      process.env.ORACLE_EPCCB_PASS,
          connectString: `${process.env.ORACLE_EPCCB_HOST}:${process.env.ORACLE_EPCCB_PORT}/${process.env.ORACLE_EPCCB_SERVICE}`,
          poolMin: 1, poolMax: 3, poolTimeout: 30,
          poolAlias: 'e2e_epccb',
        });
        logger.info({ host: process.env.ORACLE_EPCCB_HOST, service: process.env.ORACLE_EPCCB_SERVICE },
          '[fixtures] Connected to EPCCB pool (preprod)');
      } catch (err) {
        logger.warn('[fixtures] EPCCB pool unavailable (will use WEBSITE SCNOs or mock):', err.message);
        epccbPool = null;
      }
    }

    return source === 'live';
  } catch (err) {
    logger.warn({ err: err.message }, '[fixtures] Oracle connection failed — falling back to mock');
    source = 'mock';
    websitePool = null; epccbPool = null; pool = null;
    return false;
  }
}

async function queryMany(sql, binds = {}, limit = 5, usePool = null) {
  const p = usePool || pool;
  if (!p) return [];
  const conn = await p.getConnection();
  try {
    conn.callTimeout = 15000;
    const r = await conn.execute(sql, binds, { maxRows: limit });
    return r.rows || [];
  } finally {
    await conn.close();
  }
}

/**
 * Fetch active LT consumers.
 *
 * Priority:
 *   1. Real SCNOs from preprod EPCCB CMTCONSUMER_M (BILLING_STATUS = 'L')
 *   2. SCNOs from WEBSITE WSS_USER_SCNOMAP (portal-registered)
 *   3. Mock fallback
 */
async function getLtConsumers(limit = 3) {
  if (source !== 'live') return mock.ltConsumers.slice(0, limit);

  // Try preprod EPCCB first — has real consumer master data
  if (epccbPool) {
    try {
      const rows = await queryMany(
        `SELECT SCNO, NAME, BILLING_STATUS, MOBILE_NUM, UCODE
           FROM CMTCONSUMER_M
          WHERE RECORD_STATUS = 'ACTIVE'
            AND BILLING_STATUS = 'L'
            AND ROWNUM <= :lim`,
        { lim: limit }, limit, epccbPool
      );
      if (rows.length) {
        logger.info('[fixtures] LT consumers from preprod EPCCB CMTCONSUMER_M:', rows.length);
        return rows.map(r => ({
          scno:      r.SCNO,
          name:      r.NAME || 'Unknown',
          category:  'LT',
          status:    r.BILLING_STATUS,
          dueAmount: 0,
          source:    'epccb-preprod',
        }));
      }
    } catch (err) {
      logger.warn('[fixtures] EPCCB getLtConsumers failed:', err.message);
    }
  }

  // Fall back to WEBSITE pool SCNOs
  try {
    const rows = await queryMany(
      `SELECT DISTINCT M.SCNO, NVL(U.FIRSTNAME || ' ' || U.LASTNAME, U.USERNAME) AS NAME,
              M.LT_HT, M.OFFICE_ID
         FROM WSS_USER_SCNOMAP M
         JOIN WSS_USER U ON U.ID = M.USERID
        WHERE M.RECORD_STATUS = 'ACTIVE'
          AND M.LT_HT = 'LT'
          AND U.RECORD_STATUS = 'ACTIVE'
          AND ROWNUM <= :lim`,
      { lim: limit }, limit
    );
    if (rows.length) return rows.map(r => ({
      scno: r.SCNO, name: r.NAME, category: 'LT', status: 'L', dueAmount: 0,
    }));
  } catch (err) {
    logger.warn('[fixtures] WEBSITE getLtConsumers failed:', err.message);
  }

  return mock.ltConsumers.slice(0, limit);
}

/**
 * Fetch active HT consumers.
 *
 * Priority:
 *   1. Preprod EPCCB CMTCONSUMER_M (SERVICE_TYPE='H' rows)
 *   2. WEBSITE WSS_USER_SCNOMAP LT_HT='HT'
 *   3. Mock fallback
 */
async function getHtConsumers(limit = 2) {
  if (source !== 'live') return mock.htConsumers.slice(0, limit);

  // Try preprod EPCCB — HT consumers have SERVICE_TYPE = 'H'
  if (epccbPool) {
    try {
      const rows = await queryMany(
        `SELECT SCNO, NAME, BILLING_STATUS, MOBILE_NUM
           FROM CMTCONSUMER_M
          WHERE RECORD_STATUS = 'ACTIVE'
            AND SERVICE_TYPE = 'H'
            AND ROWNUM <= :lim`,
        { lim: limit }, limit, epccbPool
      );
      if (rows.length) {
        logger.info('[fixtures] HT consumers from preprod EPCCB CMTCONSUMER_M:', rows.length);
        return rows.map(r => ({
          scno: r.SCNO, name: r.NAME || 'Unknown', category: 'HT',
          status: r.BILLING_STATUS, dueAmount: 0, source: 'epccb-preprod',
        }));
      }
    } catch (err) {
      logger.warn('[fixtures] EPCCB getHtConsumers failed:', err.message);
    }
  }

  // Fall back to WEBSITE pool
  try {
    const rows = await queryMany(
      `SELECT DISTINCT M.SCNO, NVL(U.FIRSTNAME || ' ' || U.LASTNAME, U.USERNAME) AS NAME,
              M.LT_HT, M.OFFICE_ID
         FROM WSS_USER_SCNOMAP M
         JOIN WSS_USER U ON U.ID = M.USERID
        WHERE M.RECORD_STATUS = 'ACTIVE'
          AND M.LT_HT = 'HT'
          AND U.RECORD_STATUS = 'ACTIVE'
          AND ROWNUM <= :lim`,
      { lim: limit }, limit
    );
    if (rows.length) return rows.map(r => ({
      scno: r.SCNO, name: r.NAME, category: 'HT', status: 'L', dueAmount: 0,
    }));
  } catch (err) {
    logger.warn('[fixtures] WEBSITE getHtConsumers failed:', err.message);
  }

  return mock.htConsumers.slice(0, limit);
}

/**
 * Test users — in live mode we return real WSS_USER usernames paired with
 * their registered email so tests can validate the auth contract.
 * Passwords are hashed in the DB; we don't expose them here — auth tests
 * use encrypted known-wrong passwords to validate the 401 path, or skip
 * the happy-path login when no known-plaintext credential is available.
 */
async function getTestUsers() {
  if (source !== 'live') return mock.testUsers;
  try {
    const rows = await queryMany(
      `SELECT U.ID, U.USERNAME, U.EMAIL AS EMAIL_ID, U.MOBILENO, U.USER_TYPE,
              M.SCNO
         FROM WSS_USER U
         JOIN WSS_USER_SCNOMAP M ON M.USERID = U.ID AND M.RECORD_STATUS = 'ACTIVE'
        WHERE U.RECORD_STATUS = 'ACTIVE'
          AND U.USER_TYPE IN ('LT', 'HT', 'DDO', 'DEPTCSC')
          AND ROWNUM <= 5`,
      {},
      5
    );
    if (!rows.length) return mock.testUsers;
    return rows.map(r => ({
      id:       r.ID,
      username: r.USERNAME,
      password: null,          // unknown — tests must use mock user for happy-path login
      userType: r.USER_TYPE,
      emailId:  r.EMAIL_ID,
      scno:     r.SCNO,
    }));
  } catch (err) {
    logger.warn('[fixtures] getTestUsers query failed:', err.message);
    return mock.testUsers;
  }
}

/**
 * Real PFA grievance tracking IDs for testing the /pfa/track endpoint.
 */
async function getPfaTrackingIds(limit = 3) {
  if (source !== 'live') return [];
  try {
    const rows = await queryMany(
      `SELECT GRIEVANCENUMBER, COMPLAINANT_NAME, MOBILE_NO
         FROM GRIEVANCES_PFA
        WHERE RECORD_STATUS = 'ACTIVE'
          AND ROWNUM <= :lim`,
      { lim: limit },
      limit
    );
    return rows.map(r => ({
      trackingId:  r.GRIEVANCENUMBER,
      name:        r.COMPLAINANT_NAME,
      mobile:      r.MOBILE_NO,
    }));
  } catch (err) {
    logger.warn('[fixtures] getPfaTrackingIds query failed:', err.message);
    return [];
  }
}

function getInvalidScnos() { return mock.invalidScnos; }
function getSource()       { return source; }

async function close() {
  if (websitePool) { try { await websitePool.close(10); } catch {} websitePool = null; pool = null; }
  if (epccbPool)   { try { await epccbPool.close(10);   } catch {} epccbPool = null; }
}

module.exports = {
  tryConnectOracle,
  getLtConsumers,
  getHtConsumers,
  getTestUsers,
  getPfaTrackingIds,
  getInvalidScnos,
  getSource,
  close,
  mock,
};
