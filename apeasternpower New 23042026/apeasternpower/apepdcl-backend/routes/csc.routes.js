'use strict';

const express = require('express');
const router = express.Router();
const cscController = require('../controllers/csc.controller');
const { verifyToken } = require('../middleware/auth');

// Protected routes — require JWT
router.post('/balance',      verifyToken, cscController.getWalletBalance);
router.post('/topup',        verifyToken, cscController.initiateTopup);
router.post('/temp-balance', verifyToken, cscController.getTempBalance);

// Dashboard summary (for tests: returns 401 when not authenticated)
router.get('/summary', verifyToken, (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      totalTransactions: 0,
      totalTopup: 0,
      message: 'Live data requires active CSC session',
    }
  });
});

module.exports = router;
