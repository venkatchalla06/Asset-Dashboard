'use strict';

const oracledb = require('oracledb');
const mysql = require('mysql2/promise');
const logger = require('../utils/logger');

const { dbQueryDurationSeconds } = require('../utils/metrics');

// ──────────────────────────────────────────────
// Oracle Thick Mode Configuration
// ──────────────────────────────────────────────
const THICK_MODE_CONFIG = {
  libDir: process.env.ORACLE_LIB_DIR, 
};

if (THICK_MODE_CONFIG.libDir) {
  try {
    oracledb.initOracleClient(THICK_MODE_CONFIG);
    logger.info('✅ Oracle Thick Mode initialized with: ' + THICK_MODE_CONFIG.libDir);
  } catch (e) {
    logger.warn('⚠️ Oracle Thick Mode skipped/failed: ' + e.message);
  }
} else {
  logger.info('ℹ️ Oracle Thick Mode skipped (ORACLE_LIB_DIR not set). Operating in Thin Mode by default.');
}

// Global Mock DB Redirect for Logic Verification
if (process.env.MOCK_DB === 'true') {
  module.exports = require('./mock_db');
} else {
  // Use object format for query results (key-value instead of array)
  oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;
  oracledb.autoCommit = false;

  // Connection pool registry
  const pools = {};
  let mysqlPool = null;

  /**
   * Build an Oracle Easy Connect Plus string
   */
  function buildConnectString(host, port, service) {
    return `(DESCRIPTION=(ADDRESS=(PROTOCOL=TCP)(HOST=${host})(PORT=${port}))(CONNECT_DATA=(SERVICE_NAME=${service})))`;
  }

  /**
   * Pool configurations from environment variables
   */
  const POOL_CONFIGS = {
    website: {
      user: process.env.ORACLE_WEBSITE_USER,
      password: process.env.ORACLE_WEBSITE_PASS,
      connectString: buildConnectString(
        process.env.ORACLE_WEBSITE_HOST,
        process.env.ORACLE_WEBSITE_PORT,
        process.env.ORACLE_WEBSITE_SERVICE
      ),
      poolAlias: 'website',
      poolMin: 2,
      poolMax: 10,
      poolIncrement: 1,
      poolTimeout: 60,
      queueTimeout: 10000,
    },
    epccb: {
      user: process.env.ORACLE_EPCCB_USER,
      password: process.env.ORACLE_EPCCB_PASS,
      connectString: buildConnectString(
        process.env.ORACLE_EPCCB_HOST,
        process.env.ORACLE_EPCCB_PORT,
        process.env.ORACLE_EPCCB_SERVICE
      ),
      poolAlias: 'epccb',
      poolMin: 2,
      poolMax: 15,
      poolIncrement: 2,
      poolTimeout: 60,
      queueTimeout: 15000,
    },
    tpp: {
      user: process.env.ORACLE_TPP_USER,
      password: process.env.ORACLE_TPP_PASS,
      connectString: buildConnectString(
        process.env.ORACLE_TPP_HOST,
        process.env.ORACLE_TPP_PORT,
        process.env.ORACLE_TPP_SERVICE
      ),
      poolAlias: 'tpp',
      poolMin: 1,
      poolMax: 8,
      poolIncrement: 1,
      poolTimeout: 60,
      queueTimeout: 10000,
    },
    feedback: {
      user: process.env.ORACLE_FEEDBACK_USER,
      password: process.env.ORACLE_FEEDBACK_PASS,
      connectString: buildConnectString(
        process.env.ORACLE_FEEDBACK_HOST,
        process.env.ORACLE_FEEDBACK_PORT,
        process.env.ORACLE_FEEDBACK_SERVICE
      ),
      poolAlias: 'feedback',
      poolMin: 1,
      poolMax: 5,
      poolIncrement: 1,
      poolTimeout: 60,
      queueTimeout: 10000,
    },
    gmit: {
      user: process.env.ORACLE_GMIT_USER,
      password: process.env.ORACLE_GMIT_PASS,
      connectString: buildConnectString(
        process.env.ORACLE_GMIT_HOST,
        process.env.ORACLE_GMIT_PORT,
        process.env.ORACLE_GMIT_SERVICE
      ),
      poolAlias: 'gmit',
      poolMin: 1,
      poolMax: 5,
      poolIncrement: 1,
      poolTimeout: 60,
      queueTimeout: 10000,
    },
  };

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  async function createPoolWithRetry(name, config, maxRetries = 4) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const pool = await oracledb.createPool(config);
        return pool;
      } catch (err) {
        if (attempt === maxRetries) throw err;
        const delay = Math.min(1000 * 2 ** (attempt - 1), 15000); // 1s, 2s, 4s, 8s… capped at 15s
        logger.warn(`[DB] Pool '${name}' attempt ${attempt}/${maxRetries} failed: ${err.message}. Retrying in ${delay}ms…`);
        await sleep(delay);
      }
    }
  }

  /**
   * Initialize all Oracle connection pools
   */
  const initializeDbPools = async () => {
    const poolNames = Object.keys(POOL_CONFIGS);
    const results = { success: [], failed: [] };

    for (const name of poolNames) {
      try {
        const pool = await createPoolWithRetry(name, POOL_CONFIGS[name]);
        pools[name] = pool;
        logger.info(`[DB] Pool '${name}' created — min:${POOL_CONFIGS[name].poolMin}, max:${POOL_CONFIGS[name].poolMax}`);
        results.success.push(name);
      } catch (err) {
        logger.error(`[DB] Failed to create pool '${name}' after retries: ${err.message}`);
        results.failed.push({ name, error: err.message });
      }
    }

    if (results.failed.length > 0) {
      logger.warn(`[DB] ${results.failed.length} pool(s) failed to initialize: ${results.failed.map(f => f.name).join(', ')}`);
    }

    if (results.success.length === 0) {
      throw new Error('All DB pools failed to initialize');
    }

    // Initialize MySQL pool for Mobile App data
    try {
      mysqlPool = mysql.createPool({
        host: process.env.MYSQL_HOST,
        port: process.env.MYSQL_PORT,
        database: process.env.MYSQL_DB,
        user: process.env.MYSQL_USER,
        password: process.env.MYSQL_PASS,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
      });
      // Test the pool
      const [rows] = await mysqlPool.execute('SELECT 1');
      if (rows) {
        logger.info(`[DB] MySQL Pool initialized for DB: ${process.env.MYSQL_DB}`);
      }
    } catch (err) {
      logger.warn(`[DB] Failed to initialize MySQL pool: ${err.message}`);
    }

    return results;
  };

  const getConnection = async (poolName) => {
    if (!pools[poolName]) {
      const err = new Error(`DB pool '${poolName}' is not initialized or unavailable`);
      err.status = 503;
      throw err;
    }
    return pools[poolName].getConnection();
  };

  const executeQuery = async (poolName, sql, binds = {}, options = {}) => {
    if (!pools[poolName]) {
      const err = new Error(`DB pool '${poolName}' is not initialized`);
      err.status = 503;
      throw err;
    }

    let connection = null;
    const startTime = Date.now();

    try {
      const { callTimeout, ...executeOptions } = options;
      connection = await pools[poolName].getConnection();
      if (callTimeout) connection.callTimeout = callTimeout;
      const result = await connection.execute(sql, binds, {
        outFormat: oracledb.OUT_FORMAT_OBJECT,
        ...executeOptions,
      });

      const elapsed = Date.now() - startTime;
      dbQueryDurationSeconds.labels(poolName, 'oracle').observe(elapsed / 1000);
      
      if (elapsed > 3000) {
        logger.warn(`[DB] Slow query on '${poolName}' (${elapsed}ms): ${sql.substring(0, 100)}...`);
      }

      return result;
    } catch (err) {
      const elapsed = Date.now() - startTime;
      logger.error(`[DB] Query error on pool '${poolName}' (${elapsed}ms): ${err.message}`, {
        sql: sql.substring(0, 200),
        binds: JSON.stringify(binds).substring(0, 200),
      });
      // ORA-04088 / ORA-20001: IP-restriction trigger — treat as service unavailable (503)
      if (err.message && (err.message.includes('ORA-04088') || err.message.includes('ORA-20001') ||
          err.message.includes('IP_RESTRICT') || err.message.includes('not Authorised'))) {
        const wrapErr = new Error('Database service is currently unavailable from this network location');
        wrapErr.status = 503;
        throw wrapErr;
      }
      // ORA-01013 / NJS-123 / DPI-1067 — callTimeout exceeded → treat as 503,
      // but keep the original errorNum on the wrapped error so downstream DAOs
      // can choose to run a lightweight fallback query instead of bubbling 503.
      if (err.errorNum === 1013 || (err.message && (
        err.message.includes('NJS-076') || err.message.includes('NJS-123') ||
        err.message.includes('callTimeout') || err.message.includes('DPI-1067') ||
        err.message.includes('ORA-03156')))) {
        const te = new Error('Database query timed out — please retry');
        te.status = 503;
        te.errorNum = 1013;
        te.isTimeout = true;
        throw te;
      }
      throw err;
    } finally {
      if (connection) {
        try {
          await connection.close();
        } catch (closeErr) {
          logger.error(`[DB] Error closing connection on pool '${poolName}': ${closeErr.message}`);
        }
      }
    }
  };

  const executeDML = async (poolName, sql, binds = {}) => {
    return executeQuery(poolName, sql, binds, { autoCommit: true });
  };

  const executeMysqlQuery = async (sql, binds = []) => {
    if (!mysqlPool) {
      throw new Error('MySQL pool is not initialized');
    }
    const startTime = Date.now();
    try {
      const [rows] = await mysqlPool.execute(sql, binds);
      const elapsed = Date.now() - startTime;
      
      // Track latency metric
      dbQueryDurationSeconds.labels('primary', 'mysql').observe(elapsed / 1000);
      
      if (elapsed > 3000) {
        logger.warn(`[DB] Slow MySQL query (${elapsed}ms): ${sql.substring(0, 100)}...`);
      }
      return rows;
    } catch (err) {
      const elapsed = Date.now() - startTime;
      logger.error(`[DB] MySQL Query error (${elapsed}ms): ${err.message}`);
      throw err;
    }
  };

  const closePools = async () => {
    for (const [name, pool] of Object.entries(pools)) {
      try {
        await pool.close(10);
        logger.info(`[DB] Pool '${name}' closed`);
      } catch (err) {
        logger.error(`[DB] Error closing pool '${name}': ${err.message}`);
      }
    }
  };

  module.exports = {
    initializeDbPools,
    getConnection,
    executeQuery,
    executeDML,
    executeMysqlQuery,
    closePools,
    oracledb,
  };
}
