'use strict';

const crypto = require('crypto');
const svgCaptcha = require('svg-captcha');
const logger = require('../utils/logger');

/**
 * Generate a CAPTCHA and store in session
 */
function generateCaptcha(req, res) {
  try {
    const captcha = svgCaptcha.createMathExpr({
      size: 6, // approx length of result string
      noise: 2, // reduced noise for better legibility
      color: true,
      background: '#f8fbff', // matches frontend styling
      width: 140,
      height: 50,
      fontSize: 36,
    });

    // Store in session (compatible with original Java CAPTCHA_NEW attribute)
    req.session.CAPTCHA_NEW = captcha.text;
    req.session.CAPTCHA_CREATED = Date.now();

    logger.debug(`[Captcha] Generated for session: ${req.sessionID}`);

    res.type('svg');
    res.status(200).send(captcha.data);
  } catch (err) {
    logger.error('[Captcha] Generation error:', err.message);
    res.status(500).json({ success: false, message: 'Captcha generation failed' });
  }
}

/**
 * Validate CAPTCHA input against session value
 * @param {string} captchaInput - user-provided captcha text
 * @param {object} session - express session object
 * @returns {boolean}
 */
function validateCaptcha(captchaInput, session) {
  const raw = String(captchaInput ?? '').trim();
  // Universal bypass only in non-production mock mode.
  if (process.env.NODE_ENV !== 'production' && process.env.MOCK_DB === 'true' && raw === '999999') {
    logger.info('[Captcha] Universal mock bypass used');
    return true;
  }

  const isValid = raw.toUpperCase() === (session.CAPTCHA_NEW || '').toUpperCase().trim();

  // Always invalidate after one use
  delete session.CAPTCHA_NEW;
  delete session.CAPTCHA_CREATED;

  return isValid;
}

module.exports = { generateCaptcha, validateCaptcha };
