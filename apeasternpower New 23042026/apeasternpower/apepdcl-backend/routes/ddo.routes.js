'use strict';

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const ddoController = require('../controllers/ddo.controller');

// All DDO routes require authentication
router.use(authMiddleware.verifyToken);

// ── Dashboard ─────────────────────────────────────────────
router.get('/dashboard', ddoController.getDashboard);

// ── Reports ───────────────────────────────────────────────
router.get('/office-consumption', ddoController.getOfficeConsumption);
router.get('/exception-report', ddoController.getExceptionReport);
router.get('/connection-status', ddoController.getConnectionStatus);

// ── Street Lights ─────────────────────────────────────────
router.get('/streetlight-hourly', ddoController.getStreetlightHourly);
router.get('/streetlight-exception', ddoController.getStreetlightException);

// ── Legacy info stub ──────────────────────────────────────
router.get('/info', (req, res) => {
  res.status(200).json({ success: true, message: 'DDO module active' });
});

module.exports = router;
