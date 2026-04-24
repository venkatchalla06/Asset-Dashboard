'use strict';

const axios = require('axios');
const logger = require('./logger');

/**
 * Replicates Java's SMSUtil
 */

/**
 * Normal SMS Sending
 * URL: smsUrl + "mobile=" + mobile + "&msg=" + msg + "&cid=2"
 */
function sendSMS(smsUrl, mobile, message) {
  if (!smsUrl || !mobile || !message) {
    logger.warn('[SMSUtil] sendSMS missing required parameters');
    return;
  }

  const url = `${smsUrl}mobile=${mobile}&msg=${encodeURIComponent(message)}&cid=2`;

  logger.debug(`[SMSUtil] Sending SMS to ${mobile} via ${smsUrl}`);
  // Fire and forget
  axios.get(url).catch((err) => {
    logger.error(`[SMSUtil] sendSMS failed for ${mobile}: ${err.message}`);
  });
}

/**
 * Fast SMS Sending (with priority and template id)
 * URL: smsUrl + "MOBILE_NO=" + mobile + "&SMS_MSG=" + msg + "&PRIORITY=high&TEMP_ID=" + templateId
 */
function sendFastSMS(smsUrl, mobile, message, templateId) {
  if (!smsUrl || !mobile || !message || !templateId) {
    logger.warn('[SMSUtil] sendFastSMS missing required parameters');
    return;
  }

  const url = `${smsUrl}MOBILE_NO=${mobile}&SMS_MSG=${encodeURIComponent(message)}&PRIORITY=high&TEMP_ID=${templateId}`;

  logger.debug(`[SMSUtil] Sending Fast SMS to ${mobile} with template ${templateId}`);
  // Fire and forget
  axios.get(url).catch((err) => {
    logger.error(`[SMSUtil] sendFastSMS failed for ${mobile}: ${err.message}`);
  });
}

module.exports = {
  sendSMS,
  sendFastSMS,
};
