'use strict';

const staticService = require('../services/static.service');
const logger = require('../utils/logger');

/**
 * GET /api/static/dashboard
 * Home page KPI dashboard data
 */
async function getDashboard(req, res) {
  try {
    const data = await staticService.getHomeDashboard();
    return res.status(200).json({ success: true, data });
  } catch (err) {
    logger.error('[StaticController] getDashboard:', err.message);
    return res.status(500).json({ success: false, message: 'Dashboard data unavailable' });
  }
}

/**
 * GET /api/static/news
 * Home page news items
 */
async function getNews(req, res) {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);
    const data = await staticService.getHomeNews(limit);
    return res.status(200).json({ success: true, data, count: data.length });
  } catch (err) {
    logger.error('[StaticController] getNews:', err.message);
    return res.status(500).json({ success: false, message: 'News data unavailable' });
  }
}

/**
 * GET /api/static/visitor-count
 */
async function getVisitorCount(req, res) {
  try {
    const count = await staticService.getVisitorCount();
    return res.status(200).json({ success: true, count });
  } catch (err) {
    return res.status(500).json({ success: false, count: 0 });
  }
}

async function getOutageStatus(req, res) {
  try {
    const limit = Math.min(parseInt(req.query.limit, 10) || 50, 200);
    const district = String(req.query.district || '').trim();
    const feeder = String(req.query.feeder || '').trim();
    const type = String(req.query.type || '').trim();
    const status = String(req.query.status || '').trim();
    const data = await staticService.getOutageStatus({ limit, district, feeder, type, status });
    return res.status(200).json({ success: true, data, count: data.length });
  } catch (err) {
    logger.error('[StaticController] getOutageStatus:', err.message);
    return res.status(500).json({ success: false, data: [], count: 0 });
  }
}

async function getOutageSummary(req, res) {
  try {
    const limit = Math.min(parseInt(req.query.limit, 10) || 200, 500);
    const district = String(req.query.district || '').trim();
    const feeder = String(req.query.feeder || '').trim();
    const type = String(req.query.type || '').trim();
    const status = String(req.query.status || '').trim();
    const data = await staticService.getOutageSummary({ limit, district, feeder, type, status });
    return res.status(200).json({ success: true, data });
  } catch (err) {
    logger.error('[StaticController] getOutageSummary:', err.message);
    return res.status(500).json({ success: false, data: { total: 0, byStatus: {}, byType: {}, districtsCovered: 0 } });
  }
}

module.exports = { getDashboard, getNews, getVisitorCount, getOutageStatus, getOutageSummary };
