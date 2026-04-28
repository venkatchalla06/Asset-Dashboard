const express = require('express');
const router = express.Router();
const { verifyToken, authorize } = require('../middleware/auth');
const { scanInitiationRateLimit } = require('../middleware/rateLimit');
const {
  initiateScan, getScanStatus, listPolicies, listScanners,
  listScanJobs, getNessusHealth, getScanDelta,
  listNessusScans, linkExistingScan, getScanFindings,
} = require('../controllers/scanController');

router.use(verifyToken);

router.get('/health', getNessusHealth);
router.get('/policies', authorize('System Admin', 'DEE/IT', 'AEE/IT', 'Security Analyst'), listPolicies);
router.get('/scanners', authorize('System Admin', 'DEE/IT', 'AEE/IT', 'Security Analyst'), listScanners);
router.get('/history', authorize('System Admin', 'DEE/IT', 'AEE/IT', 'Security Analyst', 'Auditor'), listScanJobs);
router.get('/nessus-list', authorize('System Admin', 'DEE/IT', 'AEE/IT', 'Security Analyst'), listNessusScans);
router.get('/delta', authorize('System Admin', 'DEE/IT', 'AEE/IT', 'Security Analyst'), getScanDelta);
router.post('/initiate', authorize('System Admin', 'DEE/IT', 'AEE/IT', 'Security Analyst'), scanInitiationRateLimit, initiateScan);
router.post('/link', authorize('System Admin', 'DEE/IT', 'AEE/IT', 'Security Analyst'), linkExistingScan);
router.get('/status/:jobId', authorize('System Admin', 'DEE/IT', 'AEE/IT', 'Security Analyst'), getScanStatus);
router.get('/:jobId/findings', authorize('System Admin', 'DEE/IT', 'AEE/IT', 'Security Analyst', 'Auditor'), getScanFindings);

module.exports = router;
