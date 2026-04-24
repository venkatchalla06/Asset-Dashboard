'use strict';

const { executeQuery, executeDML } = require('../config/db');
const QUERIES = require('../queries/sql.queries');
const logger = require('../utils/logger');

/**
 * Static DAO — Home dashboard, news, visitor count
 */

async function getHomeDashboard() {
  const result = await executeQuery('website', QUERIES.GET_HOME_DASHBOARD, {});
  return result.rows || [];
}

async function getHomeNews(limit = 10) {
  // Order inside a subquery so ROWNUM keeps the newest rows (Oracle applies ROWNUM before ORDER BY otherwise).
  const sql = `SELECT * FROM (
    ${QUERIES.GET_HOME_NEWS}
  ) news_sub WHERE ROWNUM <= :limit`;
  const result = await executeQuery('website', sql, { limit });
  return result.rows || [];
}

async function getVisitorCount() {
  const result = await executeQuery('website', QUERIES.GET_VISITOR_COUNT, {});
  const row = result.rows?.[0];
  return row ? (row.HIT_COUNT || 0) : 0;
}

async function incrementVisitorCount() {
  try {
    await executeDML('website', QUERIES.INCREMENT_VISITOR_COUNT, {});
  } catch (err) {
    logger.warn('[StaticDAO] Visitor count increment failed (non-fatal):', err.message);
  }
}

async function getUploadsByType(uploadType) {
  const result = await executeQuery('website', QUERIES.GET_NEWS_BY_TYPE, { uploadType });
  return result.rows || [];
}

/**
 * Attempt to read live outage data from EPCCB/OMS-backed tables.
 * If the table is unavailable in this environment, caller should fallback.
 */
async function getLiveOutages(limit = 50) {
  const result = await executeQuery(
    'epccb',
    `SELECT DISTRICT_NAME AS DISTRICT,
            FEEDER_NAME AS FEEDER,
            OUTAGE_TYPE AS TYPE,
            TO_CHAR(START_TIME, 'HH24:MI') AS START_TIME,
            TO_CHAR(END_TIME, 'HH24:MI') AS END_TIME,
            STATUS,
            REASON
       FROM OMS_OUTAGE_STATUS
      WHERE RECORD_STATUS = 'ACTIVE'
        AND ROWNUM <= :limit
      ORDER BY START_TIME DESC`,
    { limit },
    { callTimeout: 5000 }
  );
  return result.rows || [];
}

module.exports = {
  getHomeDashboard,
  getHomeNews,
  getVisitorCount,
  incrementVisitorCount,
  getUploadsByType,
  getLiveOutages,
};
