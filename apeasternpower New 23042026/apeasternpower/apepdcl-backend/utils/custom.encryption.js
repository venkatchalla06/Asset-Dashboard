'use strict';

const crypto = require('crypto');

/**
 * Replicates Java's CustomEncription and CustomEncriptionHelper.
 * Uses AES/CBC/PKCS5Padding, 128-bit key derived via PBKDF2WithHmacSHA1.
 */

// SALT must match the frontend encryption.js and any legacy Java system.
// Override via AES_PBKDF2_SALT env var (32 hex chars) for each deployment.
const SALT = process.env.AES_PBKDF2_SALT || 'a3f8c2d1e7b904561f2a8c3d5e6b7a09';
const IV = '00000000000000000000000000000000';   // Static IV for Java compatibility — do not change without coordinating frontend + Java
const PASSPHRASE = process.env.AES_PASSPHRASE || 'AP@epdcl';
const PASSPHRASE_PAYMENT = process.env.AES_PAYMENT_PASSPHRASE || 'AP_paY@ePDcl.2025';

function generateKey(passphrase) {
  // PBKDF2: passphrase, salt, iterations=10000, keylen=16 (128bit), digest='sha1'
  return crypto.pbkdf2Sync(passphrase, Buffer.from(SALT, 'hex'), 10000, 16, 'sha1');
}

function encryptWithPassphrase(plaintext, passphrase) {
  const key = generateKey(passphrase);
  const cipher = crypto.createCipheriv('aes-128-cbc', key, Buffer.from(IV, 'hex'));
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  return encrypted.toString('base64');
}

function decryptWithPassphrase(ciphertext, passphrase) {
  const key = generateKey(passphrase);
  const decipher = crypto.createDecipheriv('aes-128-cbc', key, Buffer.from(IV, 'hex'));
  const decrypted = Buffer.concat([decipher.update(Buffer.from(ciphertext, 'base64')), decipher.final()]);
  return decrypted.toString('utf8');
}

// ──────────────────────────────────────────────
// PUBLIC EXPORTS
// ──────────────────────────────────────────────

function Encrypt(plaintext) {
  try {
    return encryptWithPassphrase(plaintext, PASSPHRASE);
  } catch (err) {
    throw new Error('Encryption failed');
  }
}

function Decrypt(ciphertext) {
  try {
    return decryptWithPassphrase(ciphertext, PASSPHRASE);
  } catch (err) {
    throw new Error('Decryption failed');
  }
}

function EncryptPayment(plaintext) {
  try {
    return encryptWithPassphrase(plaintext, PASSPHRASE_PAYMENT);
  } catch (err) {
    throw new Error('Payment Encryption failed');
  }
}

function DecryptPayment(ciphertext) {
  try {
    return decryptWithPassphrase(ciphertext, PASSPHRASE_PAYMENT);
  } catch (err) {
    throw new Error('Payment Decryption failed');
  }
}

module.exports = {
  Encrypt,
  Decrypt,
  EncryptPayment,
  DecryptPayment,
};
