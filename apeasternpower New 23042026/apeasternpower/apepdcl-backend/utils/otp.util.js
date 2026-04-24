'use strict';

const crypto = require('crypto');

/**
 * OTP Utilities
 */

/**
 * Generates a 6-digit OTP and stores it in the session object
 */
function generateOTP(session, key = 'otp') {
  // Generate a random integer between 100000 and 999999
  const otp = crypto.randomInt(100000, 1000000).toString();
  
  if (session) {
    session[key] = otp;
    // Set 5 minute expiry (stored in session to avoid complex DB state)
    session[`${key}Expiry`] = Date.now() + 5 * 60 * 1000;
  }
  
  return otp;
}

/**
 * Validates the OTP against the session state
 */
function verifyOTP(session, inputOtp, key = 'otp') {
  if (!session || !session[key] || !session[`${key}Expiry`]) {
    return false;
  }
  
  if (Date.now() > session[`${key}Expiry`]) {
    // Expired
    delete session[key];
    delete session[`${key}Expiry`];
    return false;
  }
  
  if (session[key] === inputOtp) {
    // Clear OTP after successful use
    delete session[key];
    delete session[`${key}Expiry`];
    return true;
  }
  
  return false;
}

module.exports = {
  generateOTP,
  verifyOTP,
};
