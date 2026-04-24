'use strict';

// Set process.env variables for testing
process.env.AES_PASSPHRASE = 'TEST_PASSPHRASE';
process.env.AES_PAYMENT_PASSPHRASE = 'TEST_PAYMENT_PASSPHRASE';

const encryption = require('../utils/custom.encryption');

describe('Encryption Utilities Tests', () => {
  
  test('should encrypt and decrypt strings correctly with default passphrase', () => {
    const original = 'HelloAPEPDCL123';
    const encrypted = encryption.Encrypt(original);
    const decrypted = encryption.Decrypt(encrypted);
    
    expect(encrypted).not.toBe(original);
    expect(decrypted).toBe(original);
  });

  test('should encrypt and decrypt payment strings correctly', () => {
    const original = 'TXN12345@100.50#2026-04-20';
    const encrypted = encryption.EncryptPayment(original);
    const decrypted = encryption.DecryptPayment(encrypted);
    
    expect(encrypted).not.toBe(original);
    expect(decrypted).toBe(original);
  });

  test('should produce different ciphertext for different passphrases', () => {
    const original = 'SecretData';
    const encrypted1 = encryption.Encrypt(original);
    const encrypted2 = encryption.EncryptPayment(original);
    
    expect(encrypted1).not.toBe(encrypted2);
  });

  test('should throw error on invalid ciphertext decryption', () => {
    expect(() => {
      encryption.Decrypt('InvalidBase64String!!!');
    }).toThrow('Decryption failed');
  });
});
