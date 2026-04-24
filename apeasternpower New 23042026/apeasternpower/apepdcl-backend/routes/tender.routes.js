'use strict';

const express = require('express');
const router = express.Router();
const tenderController = require('../controllers/tender.controller');

// ── Public tender endpoints (no auth required) ───────────
router.get('/active',      tenderController.getActiveTenders);
router.get('/search',      tenderController.searchTenders);
router.get('/allotted',    tenderController.getAllottedTenders);
router.get('/judicial',    tenderController.getJudicialTenders);
router.get('/blacklisted', tenderController.getBlacklisted);
router.get('/agencies',    tenderController.getAgencies);
router.get('/dropdowns',   tenderController.getDropdowns);
router.get('/vendors',     tenderController.getVendors);

module.exports = router;
