'use strict';

import CryptoJS from 'crypto-js';

/**
 * Replicates the backend custom.encryption.js for frontend-to-backend communication.
 * Uses AES/CBC/PKCS7 (which is compatible with Java/Node PKCS5Padding), 
 * 128-bit key derived via PBKDF2WithHmacSHA1.
 */

// Must match backend AES_PBKDF2_SALT env var
const SALT = import.meta.env.VITE_AES_PBKDF2_SALT || 'a3f8c2d1e7b904561f2a8c3d5e6b7a09';
const IV = '00000000000000000000000000000000';   // Static IV for Java compatibility — must stay in sync with backend
const PASSPHRASE = import.meta.env.VITE_AES_PASSPHRASE || 'AP@epdcl';

function generateKey(passphrase) {
  // PBKDF2: passphrase, salt, iterations=10000, keySize=4 (128bit / 32 bitsPerRow), hasher=SHA1
  return CryptoJS.PBKDF2(passphrase, CryptoJS.enc.Hex.parse(SALT), {
    keySize: 128 / 32,
    iterations: 10000,
    hasher: CryptoJS.algo.SHA1,
  });
}

/**
 * Encrypt plaintext using AES-128-CBC
 * @param {string} plaintext 
 * @returns {string} base64 encrypted string
 */
export function Encrypt(plaintext) {
  if (!plaintext) return '';
  try {
    const key = generateKey(PASSPHRASE);
    const iv = CryptoJS.enc.Hex.parse(IV);
    
    const encrypted = CryptoJS.AES.encrypt(plaintext, key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });
    
    return encrypted.toString();
  } catch (err) {
    console.error('Encryption failed:', err);
    return plaintext; // Fallback to plain if encryption fails (though backend will likely reject)
  }
}

/**
 * Decrypt ciphertext using AES-128-CBC
 * @param {string} ciphertext 
 * @returns {string} decrypted plaintext
 */
export function Decrypt(ciphertext) {
  if (!ciphertext) return '';
  try {
    const key = generateKey(PASSPHRASE);
    const iv = CryptoJS.enc.Hex.parse(IV);
    
    const decrypted = CryptoJS.AES.decrypt(ciphertext, key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });
    
    return decrypted.toString(CryptoJS.enc.Utf8);
  } catch (err) {
    console.error('Decryption failed:', err);
    return '';
  }
}
