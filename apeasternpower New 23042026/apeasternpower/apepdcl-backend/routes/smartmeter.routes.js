'use strict';

const express = require('express');
const router = express.Router();
const smartMeterController = require('../controllers/smartmeter.controller');
const { verifyToken } = require('../middleware/auth'); // If needed for internal stats
const { generalLimiter } = require('../middleware/rateLimiter');

// ── Smart Meter / MDMS API endpoints ───────────
router.get('/search', generalLimiter, smartMeterController.searchConsumer);
router.post('/load-profile', generalLimiter, smartMeterController.getLoadProfile);
router.get('/stats', generalLimiter, smartMeterController.getStats);

module.exports = router;
