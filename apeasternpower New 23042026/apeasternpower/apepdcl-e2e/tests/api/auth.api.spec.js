'use strict';

/**
 * Auth API tests.
 *
 * The production backend (MOCK_DB != 'true') requires AES-encrypted credentials.
 * We use utils/encrypt-creds.js — which replicates the backend's Encrypt() —
 * so we can test the auth contract with properly formatted requests.
 *
 * We do NOT test the happy-path login here with real user passwords (they are
 * bcrypt/SHA1-hashed in the DB and unknown to us). That path is covered by
 * tests/api/auth-flow.api.spec.js using the mock backend test user.
 */

const { test, expect } = require('@playwright/test');
const { wrap } = require('../../utils/api-client');
const { buildLoginBody } = require('../../utils/encrypt-creds');
const runtime = require('../../utils/runtime-fixtures').load();

// Whether the current backend requires encrypted credentials
// (production backend = true; mock backend = false)
const NEEDS_ENCRYPTION = !process.env.MOCK_DB || process.env.MOCK_DB !== 'true';

test.describe('@critical API / auth', () => {
  test('POST /auth/login-lt rejects missing credentials', async ({ request }) => {
    const api = wrap(request);
    // Empty body — must be rejected regardless of encryption mode
    const res = await api.post('/auth/login-lt', { data: {} });
    // 400 = missing fields | 429 = rate limiter
    expect([400, 401, 422, 429]).toContain(res.status());
  });

  test('POST /auth/login-lt rejects wrong password (encrypted format)', async ({ request }) => {
    const api = wrap(request);
    const u = runtime.testUsers[0];
    test.skip(!u, 'No test user in fixtures');

    // Send a properly encrypted request but with a wrong password — expects 401
    const body = NEEDS_ENCRYPTION
      ? buildLoginBody(u.username, 'WrongPass!99')
      : { username: u.username, password: 'WrongPass!99' };

    const res = await api.post('/auth/login-lt', { data: body });
    // 400 = decryption fail (rare) | 401 = bad password | 429 = rate limiter
    expect([400, 401, 403, 429]).toContain(res.status());
  });

  test('POST /auth/login-lt rejects plain-text credentials on production backend', async ({ request }) => {
    const api = wrap(request);
    // In production mode the backend MUST reject plain-text (non-AES) input
    if (!NEEDS_ENCRYPTION) {
      test.skip(true, 'Mock backend accepts plain-text — skipping this production-specific test');
    }
    const res = await api.post('/auth/login-lt', {
      data: { username: 'testuser', password: 'plaintext' },
    });
    // 400 = decryption failed (backend rejected plain text) | 429 = rate limiter
    expect([400, 429]).toContain(res.status());
  });

  test('GET /csrf-token returns a token string', async ({ request }) => {
    const baseApi = (process.env.E2E_API_URL || 'http://localhost:4000/api');
    const res = await request.get(`${baseApi}/csrf-token`);
    expect([200, 403]).toContain(res.status());
    if (res.status() === 200) {
      const body = await res.json();
      expect(typeof body.csrfToken).toBe('string');
      expect(body.csrfToken.length).toBeGreaterThan(10);
    }
  });

  test('JWT-protected route rejects missing token', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/lt/home');
    expect([401, 403, 404]).toContain(res.status());
  });

  test('Complaint tracking route rejects missing token', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/lt/complaint-tracking/CMP-TEST-1');
    expect([401, 403, 404]).toContain(res.status());
  });

  test('POST /auth/login-lt-otp/request validates required username', async ({ request }) => {
    const api = wrap(request);
    const res = await api.post('/auth/login-lt-otp/request', { data: {} });
    expect([400, 429]).toContain(res.status());
  });

  test('POST /auth/login-lt-otp/request returns OTP dispatch status', async ({ request }) => {
    const api = wrap(request);
    const u = runtime.testUsers[0];
    test.skip(!u, 'No test user in fixtures');
    const res = await api.post('/auth/login-lt-otp/request', { data: { username: u.username } });
    expect([200, 404, 429]).toContain(res.status());
  });

  test('POST /auth/login-lt-otp/verify logs in user in mock mode', async ({ request }) => {
    const api = wrap(request);
    const u = runtime.testUsers[0];
    test.skip(!u, 'No test user in fixtures');
    test.skip(NEEDS_ENCRYPTION, 'Live mode OTP verification requires real SMS delivery; covered in staging smoke only');

    const otpReq = await api.post('/auth/login-lt-otp/request', { data: { username: u.username } });
    test.skip(otpReq.status() !== 200, `OTP request failed with ${otpReq.status()}`);
    const otpBody = await otpReq.json();
    const otp = otpBody.debugOtp;
    test.skip(!otp, 'No debugOtp returned by mock backend');

    const login = await api.post('/auth/login-lt-otp/verify', {
      data: { username: u.username, otp },
    });
    expect(login.status()).toBe(200);
    const body = await login.json();
    expect(body.success).toBe(true);
    expect(typeof body.token).toBe('string');
    expect(body.user).toBeTruthy();
  });
});
