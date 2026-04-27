const express = require('express');
const router = express.Router();
const { verifyToken, authorize } = require('../middleware/auth');
const { listApprovals, approveAction, rejectAction } = require('../controllers/approvalController');

router.use(verifyToken);

router.get('/', authorize('System Admin', 'CISO'), listApprovals);
router.put('/:id/approve', authorize('System Admin', 'CISO'), approveAction);
router.put('/:id/reject', authorize('System Admin', 'CISO'), rejectAction);

module.exports = router;
