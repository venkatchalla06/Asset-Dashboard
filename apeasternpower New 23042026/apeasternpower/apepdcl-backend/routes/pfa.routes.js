'use strict';

const express = require('express');
const router = express.Router();
const pfaController = require('../controllers/pfa.controller');
const upload = require('../utils/file.upload.util');
const { grievanceLimiter } = require('../middleware/rateLimiter');

// PFA relies on tracking numbers (S/G + timestamp)
router.post('/submit', grievanceLimiter, upload.single('proofDocument'), pfaController.submitApp);
router.get('/track', pfaController.trackApp);
router.get('/list', pfaController.listApps);

module.exports = router;
