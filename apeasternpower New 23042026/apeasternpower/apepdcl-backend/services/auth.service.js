'use strict';

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { sha1Hash } = require('../utils/password.util');
const authDAO = require('../dao/auth.dao');
const logger = require('../utils/logger');

/**
 * Auth Service — handles login logic for LT and HT consumers
 */

async function comparePassword(inputPassword, storedPassword) {
  const plain = String(inputPassword ?? '').trim();
  const stored = String(storedPassword ?? '').trim();
  // 1. Try legacy SHA-1
  const sha1Attempt = sha1Hash(plain);
  if (sha1Attempt === stored) {
    return true; // Match found via legacy hash
  }
  
  // 2. Try modern bcrypt
  if (stored.startsWith('$2a$') || stored.startsWith('$2b$')) {
    return await bcrypt.compare(plain, stored);
  }
  
  return false;
}

/**
 * LT Consumer Login
 * Matches Java BaseController.loginValidateLT logic
 */
async function loginLT(username, password) {
  // First attempt: type-specific query (LT/DEPTCSC/APNACSC/DDO)
  let user = await authDAO.getWssUserLT(username);

  // Fallback: any user type (matches Java fallback query)
  if (!user) {
    user = await authDAO.getWssUserAny(username);
  }

  if (!user) {
    logger.info(`[Auth] Login failed for username: ${username} (User not found)`);
    return null;
  }

  // Compare passwords
  const isValidPassword = await comparePassword(password, user.PASSWORD);
  if (!isValidPassword) {
    logger.info(`[Auth] Login failed for username: ${username} (Invalid password)`);
    return null;
  }

  // Non-blocking update of login timestamp
  authDAO.updateLoginTimeAndCount(user.ID).catch(err =>
    logger.warn(`[Auth] Login count update failed: ${err.message}`)
  );

  logger.info(`[Auth] Login success: ${username} (${user.USER_TYPE})`);
  return user;
}

/**
 * HT Consumer Login (same logic, captcha is enforced at controller level)
 */
async function loginHT(username, password) {
  return loginLT(username, password);
}

/**
 * LT login via OTP (passwordless).
 */
async function loginLTByOtp(username) {
  let user = await authDAO.getWssUserLT(username);
  if (!user) {
    user = await authDAO.getWssUserAny(username);
  }
  if (!user) return null;

  authDAO.updateLoginTimeAndCount(user.ID).catch(err =>
    logger.warn(`[Auth] OTP login count update failed: ${err.message}`)
  );
  return user;
}

/**
 * Change password
 */
async function changePassword(userId, oldPassword, newPassword) {
  const user = await authDAO.getUserById(userId);

  if (!user) {
    throw { status: 404, message: 'User not found' };
  }

  const isOldValid = await comparePassword(oldPassword, user.PASSWORD);

  if (!isOldValid) {
    throw { status: 400, message: 'Old password is incorrect' };
  }

  // New passwords are ALL hashed with bcrypt moving forward
  const salt = await bcrypt.genSalt(10);
  const hashedNew = await bcrypt.hash(newPassword, salt);

  await authDAO.updatePassword(userId, hashedNew);
  logger.info(`[Auth] Password changed for user ID: ${userId} (Migrated to bcrypt)`);
  return { success: true, message: 'Password changed successfully' };
}

/**
 * Generate JWT token
 */
function generateToken(user) {
  const payload = {
    userId: user.ID,
    username: user.USERNAME,
    userType: user.USER_TYPE,
    officeId: user.OFFICE_ID,
    circleId: user.CIRCLE_ID,
  };

  if (user.MOBILE_NO) payload.mobileNo = user.MOBILE_NO;
  if (user.EMAIL_ID) payload.emailId = user.EMAIL_ID;

  // P4-E: Force password change if not yet changed
  if (user.IS_PASSWORD_CHANGED === 'N') {
    payload.forcePasswordChange = true;
  }

  return jwt.sign(
    payload,
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
  );
}

module.exports = { loginLT, loginHT, loginLTByOtp, changePassword, generateToken };
