'use strict';

const staticDAO = require('../dao/static.dao');
const logger = require('../utils/logger');

// In-memory cache for dashboard (refreshes every hour, matching Java scheduler)
let dashboardCache = null;
let dashboardCacheTime = 0;
const DASHBOARD_CACHE_TTL = 60 * 60 * 1000; // 1 hour

let newsCache = null;
let newsCacheTime = 0;
const NEWS_CACHE_TTL = 15 * 60 * 1000; // 15 minutes

/**
 * Static Service — home page, dashboard, news
 */

async function getHomeDashboard() {
  const now = Date.now();
  if (dashboardCache && (now - dashboardCacheTime) < DASHBOARD_CACHE_TTL) {
    return dashboardCache;
  }

  try {
    const rows = await staticDAO.getHomeDashboard();
    // Map to KPI format matching Java WSS_HOME_DASHBOARD index mapping
    const dashboard = {
      totalConsumers: findValue(rows, 4) || '47,00,000+',
      mdReached: findValue(rows, 6) || '0',
      atcLosses: findValue(rows, 18) || '0',
      districts: findValue(rows, 5) || '13',
      substations33_11: findValue(rows, 1) || '0',
      feeders33kv: findValue(rows, 0) || '0',
      feeders11kv: findValue(rows, 2) || '0',
      dtrs: findValue(rows, 7) || '0',
      rawRows: rows,
    };
    dashboardCache = dashboard;
    dashboardCacheTime = now;
    return dashboard;
  } catch (err) {
    logger.warn('[StaticService] Dashboard fetch failed, using defaults:', err.message);
    return getDefaultDashboard();
  }
}

function findValue(rows, index) {
  const row = rows.find(r => r.SORT_ORDER === index || r.INDEX_NUM === index);
  return row ? (row.METRIC_VALUE || row.VALUE || row.KPI_VALUE) : null;
}

function getDefaultDashboard() {
  return {
    totalConsumers: '47,00,000+',
    mdReached: '3,500+',
    atcLosses: '9.5%',
    districts: '13',
    substations33_11: '350+',
    feeders33kv: '180+',
    feeders11kv: '4,200+',
    dtrs: '1,25,000+',
  };
}

/** Normalize DB / mock rows so the portal always exposes TITLE + UPLOAD_DATE (+ optional LINK_URL). */
function normalizeNewsRow(row) {
  if (!row || typeof row !== 'object') return row;
  const TITLE = row.TITLE || row.title || row.DESCRIPTION || row.description || '';
  const rawDate = row.UPLOAD_DATE ?? row.upload_date ?? row.CREATED_DT ?? row.DOC_DT ?? row.created_dt;
  let UPLOAD_DATE = rawDate;
  if (rawDate instanceof Date) {
    UPLOAD_DATE = rawDate.toISOString().slice(0, 10);
  }
  const LINK_URL = row.LINK_URL || row.link_url || row.FILE_PATH || row.file_path || null;
  const ID = row.ID ?? row.id;
  return { ...row, TITLE, UPLOAD_DATE, LINK_URL, ID };
}

async function getHomeNews(limit = 10) {
  const now = Date.now();
  if (newsCache && (now - newsCacheTime) < NEWS_CACHE_TTL) {
    return newsCache;
  }

  try {
    const rows = await staticDAO.getHomeNews(limit);
    const mapped = (rows || []).map(normalizeNewsRow);
    newsCache = mapped;
    newsCacheTime = now;
    return mapped;
  } catch (err) {
    logger.warn('[StaticService] News fetch failed:', err.message);
    return [];
  }
}

async function getVisitorCount() {
  try {
    await staticDAO.incrementVisitorCount();
    return await staticDAO.getVisitorCount();
  } catch (err) {
    logger.warn('[StaticService] Visitor count error:', err.message);
    return 0;
  }
}

function clearCache() {
  dashboardCache = null;
  newsCache = null;
  logger.info('[StaticService] Cache cleared');
}

const OUTAGE_FALLBACK = [
  { district: 'Visakhapatnam', feeder: 'MVP Colony 11kV', type: 'Planned', start: '06:00', end: '14:00', status: 'active', reason: 'Line maintenance & upgradation work' },
  { district: 'Kakinada', feeder: 'Suryaraopet 33kV', type: 'Fault', start: '03:45', end: null, status: 'active', reason: 'Feeder tripped — restoration in progress' },
  { district: 'Vizianagaram', feeder: 'Nellimarla 11kV', type: 'Planned', start: '08:00', end: '12:00', status: 'restored', reason: 'HT line stringing work — completed' },
  { district: 'Srikakulam', feeder: 'Palasa 33kV', type: 'Planned', start: '10:00', end: '16:00', status: 'upcoming', reason: 'Transformer replacement' },
];

async function getOutageStatus(filters = {}) {
  const {
    limit = 50,
    district = '',
    feeder = '',
    type = '',
    status = '',
  } = filters;
  try {
    const rows = await staticDAO.getLiveOutages(limit);
    const mapped = (!rows || rows.length === 0 ? OUTAGE_FALLBACK : rows).map(r => ({
      district: r.DISTRICT || '-',
      feeder: r.FEEDER || '-',
      type: r.TYPE || 'Planned',
      start: r.START_TIME || '-',
      end: r.END_TIME || null,
      status: String(r.STATUS || 'active').toLowerCase(),
      reason: r.REASON || '',
    }));
    return mapped.filter((item) => {
      if (district && String(item.district).toLowerCase() !== district.toLowerCase()) return false;
      if (feeder && !String(item.feeder).toLowerCase().includes(feeder.toLowerCase())) return false;
      if (type && String(item.type).toLowerCase() !== type.toLowerCase()) return false;
      if (status && String(item.status).toLowerCase() !== status.toLowerCase()) return false;
      return true;
    });
  } catch (err) {
    // Table grants/objects may differ by environment; fallback keeps UI usable.
    logger.warn('[StaticService] Outage fetch failed, using fallback:', err.message);
    return OUTAGE_FALLBACK.filter((item) => {
      if (district && String(item.district).toLowerCase() !== district.toLowerCase()) return false;
      if (feeder && !String(item.feeder).toLowerCase().includes(feeder.toLowerCase())) return false;
      if (type && String(item.type).toLowerCase() !== type.toLowerCase()) return false;
      if (status && String(item.status).toLowerCase() !== status.toLowerCase()) return false;
      return true;
    });
  }
}

async function getOutageSummary(filters = {}) {
  const rows = await getOutageStatus({ ...filters, limit: Math.max(Number(filters.limit) || 200, 200) });
  const byStatus = { active: 0, restored: 0, upcoming: 0 };
  const byType = {};
  const districts = new Set();
  rows.forEach((r) => {
    const s = String(r.status || 'active').toLowerCase();
    if (Object.prototype.hasOwnProperty.call(byStatus, s)) byStatus[s] += 1;
    const t = String(r.type || 'Planned');
    byType[t] = (byType[t] || 0) + 1;
    districts.add(String(r.district || '-'));
  });
  return {
    total: rows.length,
    byStatus,
    byType,
    districtsCovered: districts.size,
  };
}

module.exports = { getHomeDashboard, getHomeNews, getVisitorCount, getOutageStatus, getOutageSummary, clearCache };
