'use strict';

const axios = require('axios');
const logger = require('./logger');

/**
 * Replicates Java's EmailClient (rest-based allemail API usage in BaseController)
 */

/**
 * Send Email
 * URL: emailUrl + "allemail?email=" + to + "&subject=" + subject + "&body=" + body
 */
function sendEmail(emailUrl, to, subject, body) {
  if (!emailUrl || !to || !subject || !body) {
    logger.warn('[EmailUtil] sendEmail missing required parameters');
    return;
  }

  const url = `${emailUrl}allemail?email=${encodeURIComponent(to)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  logger.debug(`[EmailUtil] Sending Email to ${to}`);
  // Fire and forget
  axios.get(url).catch((err) => {
    logger.error(`[EmailUtil] sendEmail failed for ${to}: ${err.message}`);
  });
}

module.exports = {
  sendEmail,
};
