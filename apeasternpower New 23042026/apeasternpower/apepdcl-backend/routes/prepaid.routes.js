'use strict';

const express = require('express');
const router = express.Router();
const prepaidController = require('../controllers/prepaid.controller');
const { verifyToken } = require('../middleware/auth');

router.get('/balance/:scno', verifyToken, prepaidController.getBalance);
router.post('/topup', verifyToken, prepaidController.topup);
router.get('/history/:scno', verifyToken, prepaidController.getHistory);

module.exports = router;
