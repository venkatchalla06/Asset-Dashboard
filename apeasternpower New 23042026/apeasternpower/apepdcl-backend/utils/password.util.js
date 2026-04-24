'use strict';

const crypto = require('crypto');

/**
 * Password utilities — SHA1 (backward compat with Oracle DB) + bcrypt for new users
 */

/**
 * SHA1 hash — matches Java PasswordUtil.encryptSha1()
 * Used for existing users in Oracle DB
 */
function sha1Hash(plainText) {
  return crypto.createHash('sha1').update(plainText, 'utf8').digest('base64');
}

/**
 * Compare a plain password to a SHA1 hash
 */
function sha1Compare(plainText, hash) {
  return sha1Hash(plainText) === hash;
}

/**
 * Validate password strength
 */
function validatePasswordStrength(password) {
  const errors = [];
  if (!password || password.length < 8) errors.push('Password must be at least 8 characters');
  if (!/[A-Z]/.test(password)) errors.push('Password must contain at least one uppercase letter');
  if (!/[a-z]/.test(password)) errors.push('Password must contain at least one lowercase letter');
  if (!/[0-9]/.test(password)) errors.push('Password must contain at least one number');
  return { valid: errors.length === 0, errors };
}

module.exports = { sha1Hash, sha1Compare, validatePasswordStrength };
