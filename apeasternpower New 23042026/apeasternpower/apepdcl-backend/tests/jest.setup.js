'use strict';

/**
 * Supertest loads `server.js` without running `startServer()`, so payment/Oracle
 * env vars from `.env` may be absent in CI. Provide safe test defaults.
 */
process.env.NODE_ENV = process.env.NODE_ENV || 'test';

if (!process.env.SESSION_SECRET || String(process.env.SESSION_SECRET).trim().length < 16) {
  process.env.SESSION_SECRET = 'jest-session-secret-32-char-minimum!!';
}
if (!process.env.JWT_SECRET || String(process.env.JWT_SECRET).trim().length < 16) {
  process.env.JWT_SECRET = 'jest-jwt-secret-32-char-minimum-length!!';
}

const placeholders = {
  PAYU_KEY: 't', PAYU_SALT: 't', SBI_KEY: 't', SBI_MERCHANT_ID: 't',
  FEDERAL_KEY: 't', FEDERAL_MERCHANT_CODE: 't', PHI_SEC_KEY: 't', PHI_MID: 't',
  BOB_KEY_ID: 't', BOB_SECRET_KEY: 't', AES_PASSPHRASE: 't', AES_PAYMENT_PASSPHRASE: 't',
  ORACLE_WEBSITE_USER: 't', ORACLE_WEBSITE_PASS: 't', ORACLE_WEBSITE_HOST: 'localhost',
  ORACLE_WEBSITE_SERVICE: 'TEST',
};
for (const [k, v] of Object.entries(placeholders)) {
  if (!process.env[k]) process.env[k] = v;
}
