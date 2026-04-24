'use strict';

const express = require('express');
const router = express.Router();
const controller = require('../controllers/vendor.controller');

router.get('/list', controller.getList);
router.get('/blacklisted-contractors', controller.getBlacklistedContractors);
router.get('/blacklisted-firms', controller.getBlacklistedFirms);

module.exports = router;
