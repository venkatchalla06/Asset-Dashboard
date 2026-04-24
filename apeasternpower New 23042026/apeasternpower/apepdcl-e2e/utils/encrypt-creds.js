'use strict';

/**
 * Replicates apepdcl-backend/utils/custom.encryption.js so the E2E harness
 * can send AES-encrypted credentials to the production auth endpoints.
 *
 * The production backend decrypts username + password with AES-128-CBC before
 * comparing against the DB.  Plain-text credentials are only accepted when
 * MOCK_DB=true is set on the backend.
 *
 * Algorithm: AES/CBC/PKCS5Padding — 128-bit key derived via PBKDF2-SHA1
 *   salt:  32 zero hex chars  → 16 zero bytes
 *   IV:    32 zero hex chars  → 16 zero bytes
 *   iter:  10000
 *   keylen: 16 bytes
 */

const crypto = require('crypto');

const SALT       = '00000000000000000000000000000000';
const IV         = '00000000000000000000000000000000';
const PASSPHRASE = process.env.AES_PASSPHRASE || 'AP@epdcl';

function generateKey(passphrase) {
  return crypto.pbkdf2Sync(passphrase, Buffer.from(SALT, 'hex'), 10000, 16, 'sha1');
}

/**
 * Encrypt a plain-text credential for the production login endpoint.
 * @param {string} plaintext
 * @returns {string} base64-encoded ciphertext
 */
function encryptCred(plaintext) {
  const key    = generateKey(PASSPHRASE);
  const cipher = crypto.createCipheriv('aes-128-cbc', key, Buffer.from(IV, 'hex'));
  const enc    = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  return enc.toString('base64');
}

/**
 * Build a request body for POST /api/auth/login-lt with encrypted credentials.
 * @param {string} username  plain-text username
 * @param {string} password  plain-text password
 * @returns {{ username: string, password: string }}
 */
function buildLoginBody(username, password) {
  return {
    username: encryptCred(username),
    password: encryptCred(password),
  };
}

module.exports = { encryptCred, buildLoginBody };
