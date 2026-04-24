'use strict';

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const htController = require('../controllers/ht.controller');

// All HT routes are protected
router.use(authMiddleware.verifyToken);

// Real Endpoints matching legacy mapping
router.get('/home', htController.getHtHome);
router.get('/van-number', htController.getVanHT);
router.get('/view-bill', htController.getViewBill);
router.post('/isoa-download', htController.getIsoaDownHT);
router.get('/complaint-history', htController.getComplaintHistory);
router.post('/payment-info', htController.paymentInfo);
router.get('/scno-list', htController.getScnoList);

module.exports = router;
