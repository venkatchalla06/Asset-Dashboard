const express = require('express');
const router = express.Router();
const multer = require('multer');
const {
  getAssets, getAssetById, createAsset, updateAsset, deleteAsset,
  importAssets, getAssetStats, getAlerts, checkIpConflict, exportAssets, createAssetUpdateChangeRequest, getVulnerabilityDashboard, getAssetImportLogs,
} = require('../controllers/assetController');
const { verifyToken, authorize } = require('../middleware/auth');
const { assetUpsertValidators, validate } = require('../middleware/validators');

router.use(verifyToken);
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 15 * 1024 * 1024 } });

router.get('/stats',     getAssetStats);
router.get('/alerts',    getAlerts);
router.get('/vulnerability-dashboard', getVulnerabilityDashboard);
router.get('/check-ip',  checkIpConflict);
router.get('/export',    exportAssets);
router.get('/import-logs', authorize('System Admin', 'DEE/IT', 'AEE/IT', 'Security Analyst', 'Auditor'), getAssetImportLogs);

router.route('/')
  .get(getAssets)
  .post(assetUpsertValidators, validate, createAsset);

router.post('/import', authorize('System Admin', 'AEE/IT', 'DEE/IT', 'Security Analyst'), upload.single('file'), importAssets);
router.post('/:id/change-request', assetUpsertValidators, validate, createAssetUpdateChangeRequest);

router.route('/:id')
  .get(getAssetById)
  .put(assetUpsertValidators, validate, updateAsset)
  .delete(authorize('System Admin'), deleteAsset);

module.exports = router;
