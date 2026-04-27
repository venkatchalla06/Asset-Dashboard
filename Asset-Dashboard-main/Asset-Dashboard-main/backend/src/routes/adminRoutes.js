const express = require('express');
const router = express.Router();
const { verifyToken, authorize } = require('../middleware/auth');
const {
  listMaintenanceWindows, createMaintenanceWindow, updateMaintenanceWindow, deleteMaintenanceWindow,
  listBlocklist, addToBlocklist, removeFromBlocklist,
  getNotificationPrefs, updateNotificationPrefs,
  getEmailAuditLog, listComplianceMappings, getCompliancePosture,
} = require('../controllers/adminController');

router.use(verifyToken);

// Maintenance windows (admin only)
router.get('/maintenance-windows', authorize('System Admin', 'DEE/IT', 'AEE/IT', 'Security Analyst'), listMaintenanceWindows);
router.post('/maintenance-windows', authorize('System Admin', 'DEE/IT'), createMaintenanceWindow);
router.put('/maintenance-windows/:id', authorize('System Admin', 'DEE/IT'), updateMaintenanceWindow);
router.delete('/maintenance-windows/:id', authorize('System Admin', 'DEE/IT'), deleteMaintenanceWindow);

// Scan blocklist
router.get('/scan-blocklist', authorize('System Admin', 'DEE/IT', 'AEE/IT', 'Security Analyst'), listBlocklist);
router.post('/scan-blocklist', authorize('System Admin', 'DEE/IT'), addToBlocklist);
router.delete('/scan-blocklist/:id', authorize('System Admin', 'DEE/IT'), removeFromBlocklist);

// Notification preferences (self-service)
router.get('/notification-prefs', getNotificationPrefs);
router.put('/notification-prefs', updateNotificationPrefs);

// Email audit log (admin/auditor)
router.get('/email-audit-log', authorize('System Admin', 'DEE/IT', 'Auditor', 'CISO'), getEmailAuditLog);

// Compliance
router.get('/compliance-mappings', authorize('System Admin', 'DEE/IT', 'AEE/IT', 'Security Analyst', 'Auditor', 'CISO'), listComplianceMappings);
router.get('/compliance-posture', authorize('System Admin', 'DEE/IT', 'AEE/IT', 'Security Analyst', 'Auditor', 'CISO'), getCompliancePosture);

module.exports = router;
