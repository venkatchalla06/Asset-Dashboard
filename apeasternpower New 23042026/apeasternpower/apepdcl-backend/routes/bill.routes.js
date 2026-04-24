'use strict';

const express = require('express');
const router = express.Router();
const billController = require('../controllers/bill.controller');
const { billFetchLimiter } = require('../middleware/rateLimiter');

// Public routes — no authentication, with rate limiting
router.get('/fetch/:scno', billFetchLimiter, billController.fetchBill);
router.get('/fetch', billFetchLimiter, billController.fetchBill); // ?scno=XXX
router.get('/history', billFetchLimiter, billController.fetchHistory); // ?scno=XXX&years=6
router.get('/history/export', billFetchLimiter, billController.exportHistoryCsv); // ?scno=XXX&years=6
router.get('/history/trend', billFetchLimiter, billController.fetchHistoryTrend); // ?scno=XXX&years=6
router.get('/history/export/pdf', billFetchLimiter, billController.exportLatestBillPdf); // ?scno=XXX
router.get('/history/export/statement-pack', billFetchLimiter, billController.exportStatementPackPdf); // ?scno=XXX&years=6
router.post('/group', billFetchLimiter, billController.fetchGroupBill);

module.exports = router;

