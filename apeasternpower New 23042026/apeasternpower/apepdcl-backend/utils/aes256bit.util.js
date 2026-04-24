'use strict';

const crypto = require('crypto');

/**
 * Replicates Java's AES256Bit for SBI ePay encryption.
 * Extracts the first 16 bytes of the provided key string 
 * and uses it for both the AES Key and IV (Initialization Vector).
 */

function readKeyBytes(keyString) {
  // Extract first 16 bytes
  const buffer = Buffer.from(keyString, 'utf8');
  if (buffer.length < 16) {
    throw new Error('Key string must be at least 16 bytes');
  }
  return buffer.slice(0, 16);
}

function encrypt(plainText, keyString) {
  const keyAndIv = readKeyBytes(keyString);
  const cipher = crypto.createCipheriv('aes-128-cbc', keyAndIv, keyAndIv);
  const encrypted = Buffer.concat([cipher.update(plainText, 'utf8'), cipher.final()]);
  return encrypted.toString('base64');
}

function decrypt(cipherText, keyString) {
  const keyAndIv = readKeyBytes(keyString);
  const decipher = crypto.createDecipheriv('aes-128-cbc', keyAndIv, keyAndIv);
  const decrypted = Buffer.concat([decipher.update(Buffer.from(cipherText, 'base64')), decipher.final()]);
  return decrypted.toString('utf8');
}

module.exports = {
  readKeyBytes,
  encrypt,
  decrypt,
};
