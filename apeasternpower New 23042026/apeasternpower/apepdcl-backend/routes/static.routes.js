'use strict';

const express = require('express');
const router = express.Router();
const staticController = require('../controllers/static.controller');

router.get('/dashboard', staticController.getDashboard);
router.get('/news', staticController.getNews);
router.get('/visitor-count', staticController.getVisitorCount);
router.get('/outages', staticController.getOutageStatus);
router.get('/outages/summary', staticController.getOutageSummary);

module.exports = router;
