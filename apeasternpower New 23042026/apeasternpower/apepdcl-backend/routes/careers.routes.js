'use strict';

const express = require('express');
const router = express.Router();
const careersController = require('../controllers/careers.controller');
const { generalLimiter } = require('../middleware/rateLimiter');
const multer = require('multer');

// Standard memory storage for incoming documents
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB per file
});

// ── Careers / CoEET API endpoints ───────────
router.post('/apply', generalLimiter, upload.any(), careersController.submitApplication);
router.get('/status', generalLimiter, careersController.getApplicationStatus);

module.exports = router;
