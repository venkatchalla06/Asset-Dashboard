'use strict';

const express = require('express');
const router = express.Router();
const { generateCaptcha } = require('../middleware/captcha');

// Generate a new captcha image
router.get('/generate', generateCaptcha);

module.exports = router;
