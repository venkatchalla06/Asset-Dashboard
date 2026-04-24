'use strict';

const express = require('express');
const router = express.Router();

const paymentController = require('../controllers/payment.controller');
const { paymentLimiter } = require('../middleware/rateLimiter');
const validatePaymentInput = require('../middleware/paymentValidation');

// Apply rate limiting to all payment routes
router.use(paymentLimiter);

// Unified gateway initiation endpoint (new frontend)
// POST /api/payment/initiate { scno, gateway, totalAmt, rcAmt, acdAmt, tempAmt }
router.post('/initiate', validatePaymentInput, paymentController.initiatePayment);

// Receipt lookup by transaction id (used by the frontend PaymentResult page)
// GET /api/payment/receipt?txnid=XXX
router.get('/receipt', paymentController.getReceipt);

// Legacy per-gateway endpoints
router.post('/payu-request', validatePaymentInput, paymentController.payuRequest);
router.post('/payu-response', paymentController.payuResponse);

router.post('/sbi-request', validatePaymentInput, paymentController.sbiRequest);
router.post('/sbi-response', paymentController.sbiResponse);

router.post('/paytm-request', validatePaymentInput, paymentController.paytmRequest);
router.post('/paytm-response', paymentController.paytmResponse);

router.post('/billdesk-request', validatePaymentInput, paymentController.billdeskRequest);
router.post('/billdesk-response', paymentController.billdeskResponse);
router.post('/billdesk-grp-request', validatePaymentInput, paymentController.billdeskGrpRequest);
router.post('/billdesk-grp-response', paymentController.billdeskGrpResponse);

module.exports = router;
