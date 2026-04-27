const express = require('express');
const router = express.Router();
const {
  getAssets, getAssetById, createAsset, updateAsset, deleteAsset,
  importAssets, getAssetStats, getAlerts, checkIpConflict,
} = require('../controllers/assetController');
const { verifyToken, authorize } = require('../middleware/auth');

router.use(verifyToken);

router.get('/stats',     getAssetStats);
router.get('/alerts',    getAlerts);
router.get('/check-ip',  checkIpConflict);

router.route('/')
  .get(getAssets)
  .post(authorize('System Admin', 'AEE/IT', 'Team Lead'), createAsset);

router.post('/import', authorize('System Admin', 'AEE/IT'), importAssets);

router.route('/:id')
  .get(getAssetById)
  .put(authorize('System Admin', 'AEE/IT', 'Team Lead'), updateAsset)
  .delete(authorize('System Admin'), deleteAsset);

module.exports = router;
