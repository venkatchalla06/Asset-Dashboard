'use strict';

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const ltController = require('../controllers/lt.controller');

// All LT routes require authentication
router.use(authMiddleware.verifyToken);

// ── Dashboard & Home ──────────────────────────────────
router.get('/home', ltController.getLtHome);
router.get('/dashboard', ltController.getLtDashboard);

// ── Bills ─────────────────────────────────────────────
router.get('/view-bill', ltController.getViewBill);
router.get('/download-bill', ltController.downloadBill);
router.get('/bill-history', ltController.getBillHistory);
router.get('/consumption-history', ltController.getConsumptionHistory);

// ── Payments ──────────────────────────────────────────
router.get('/payment-history', ltController.getPaymentHistory);

// ── Complaints ────────────────────────────────────────
router.get('/complaint-history', ltController.getComplaintHistory);
router.get('/complaint-tracking/:complaintId', ltController.getComplaintTracking);

// ── eBill ─────────────────────────────────────────────
router.get('/ebill-status', ltController.getEbillStatus);
router.post('/ebill-register', ltController.ebillRegister);
router.post('/ebill-verify', ltController.ebillVerifyOtp);
router.post('/ebill-update', ltController.ebillUpdatePrefs);

// ── Prepaid ───────────────────────────────────────────
router.get('/prepaid-details', ltController.getPrepaidDetails);
router.get('/prepaid-history', ltController.getPrepaidHistory);

// ── Profile ───────────────────────────────────────────
router.post('/update-profile', ltController.updateProfile);
router.get('/scno-list', ltController.getScnoList);

module.exports = router;
