const express = require('express');
const router = express.Router();
const {
  getAssets, getAssetById, createAsset, updateAsset, deleteAsset,
  importAssets, getAssetStats, getAlerts, checkIpConflict, exportAssets, createAssetUpdateChangeRequest, getVulnerabilityDashboard,
} = require('../controllers/assetController');
const { verifyToken, authorize } = require('../middleware/auth');
const { assetUpsertValidators, validate } = require('../middleware/validators');

router.use(verifyToken);

router.get('/stats',     getAssetStats);
router.get('/alerts',    getAlerts);
router.get('/vulnerability-dashboard', getVulnerabilityDashboard);
router.get('/check-ip',  checkIpConflict);
router.get('/export',    exportAssets);

router.route('/')
  .get(getAssets)
  .post(assetUpsertValidators, validate, createAsset);

router.post('/import', authorize('System Admin', 'AEE/IT'), importAssets);
router.post('/:id/change-request', assetUpsertValidators, validate, createAssetUpdateChangeRequest);

router.route('/:id')
  .get(getAssetById)
  .put(assetUpsertValidators, validate, updateAsset)
  .delete(authorize('System Admin'), deleteAsset);

module.exports = router;
