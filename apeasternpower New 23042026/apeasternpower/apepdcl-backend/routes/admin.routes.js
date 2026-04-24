'use strict';

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const adminController = require('../controllers/admin.controller');

// All admin routes require authentication
router.use(authMiddleware.verifyToken);

// ── Dashboard ─────────────────────────────────────────────
router.get('/dashboard', adminController.getDashboard);

// ── Users ─────────────────────────────────────────────────
router.get('/users', adminController.getUsers);

// ── Transactions ──────────────────────────────────────────
router.get('/transactions', adminController.getTransactions);

// ── Complaints ────────────────────────────────────────────
router.get('/complaints', adminController.getComplaints);

// ── System Health ─────────────────────────────────────────
router.get('/system-health', adminController.getSystemHealth);

// ── Analytics ─────────────────────────────────────────────
router.get('/analytics', adminController.getAnalytics);
router.get('/alert-rules', adminController.getAlertRules);
router.put('/alert-rules', adminController.saveAlertRules);
router.get('/incident-queue', adminController.getIncidentQueue);
router.post('/incident-queue/:incidentId/assign', adminController.assignIncident);
router.get('/incident-queue/export', adminController.exportIncidentQueueCsv);
router.get('/incident-queue/:incidentId/audit', adminController.getIncidentAuditTrail);
router.get('/incident-audit-report', adminController.getIncidentAuditReport);
router.get('/discom-workflow-dashboard', adminController.getDiscomWorkflowDashboard);
router.post('/incident-queue/:incidentId/notes', adminController.addIncidentNote);
router.post('/incident-queue/:incidentId/status', adminController.updateIncidentStatus);

module.exports = router;
