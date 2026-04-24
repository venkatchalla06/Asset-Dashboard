'use strict';

const express = require('express');
const router = express.Router();
const cgrfController = require('../controllers/cgrf.controller');
const authMiddleware = require('../middleware/auth');
const { grievanceLimiter } = require('../middleware/rateLimiter');
const upload = require('../utils/file.upload.util');

// Create Multer fields matching legacy request parameters
const cgrfUploadFields = upload.fields([
  { name: 'filename', maxCount: 1 },
  { name: 'filenameCmpnt', maxCount: 1 },
  { name: 'optCompAddrdsFile', maxCount: 1 }
]);

// Public routes — CGRF registration does not require active session
// Verification is performed via SCNO/Phone validation in the controller

router.post('/complaint', grievanceLimiter, cgrfUploadFields, cgrfController.saveCGRFConsumerCompData);
router.post('/status', cgrfController.cgrfStatus);
router.get('/status/:compId*', cgrfController.cgrfStatus);
router.post('/dropdown', cgrfController.cgrfDropdown);

module.exports = router;
