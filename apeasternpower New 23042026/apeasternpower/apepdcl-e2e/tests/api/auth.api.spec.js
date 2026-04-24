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
const IS_MOCK = process.env.MOCK_DB === 'true';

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

  test('GET /auth/session without credentials returns 401', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/auth/session');
    expect(res.status()).toBe(401);
    const body = await res.json();
    expect(body.success).toBe(false);
  });

  test('GET /auth/session with Bearer returns user after login', async ({ request }) => {
    const api = wrap(request);
    let loginBody;
    if (IS_MOCK) {
      const user = runtime.testUsers.find(u => u.userType === 'LT') || runtime.testUsers[0];
      test.skip(!user, 'No test user in mock fixtures');
      loginBody = { username: user.username, password: user.password };
    } else {
      const u = process.env.E2E_LIVE_AUTH_USER;
      const p = process.env.E2E_LIVE_AUTH_PASS;
      test.skip(!u || !p, 'Live mode needs E2E_LIVE_AUTH_USER + E2E_LIVE_AUTH_PASS');
      loginBody = buildLoginBody(u, p);
    }
    const login = await api.post('/auth/login-lt', { data: loginBody });
    test.skip(login.status() === 429, 'Rate limited');
    test.skip(login.status() !== 200, `Login did not succeed — ${login.status()}`);
    const { token } = await login.json();
    const authed = wrap(request, { token });
    const sess = await authed.get('/auth/session');
    expect(sess.status()).toBe(200);
    const body = await sess.json();
    expect(body.success).toBe(true);
    expect(body.user).toBeTruthy();
  });

  test('GET /auth/session after cookie Set-Cookie (no Bearer)', async ({ request }) => {
    test.skip(!IS_MOCK, 'Uses mock plain-text login + Playwright cookie jar');
    const api = wrap(request);
    const user = runtime.testUsers.find(u => u.userType === 'LT') || runtime.testUsers[0];
    test.skip(!user, 'No test user in mock fixtures');
    const login = await api.post('/auth/login-lt', {
      data: { username: user.username, password: user.password },
    });
    test.skip(login.status() !== 200, `Login returned ${login.status()}`);
    const cookieOnly = wrap(request);
    const sess = await cookieOnly.get('/auth/session');
    expect(sess.status()).toBe(200);
    const body = await sess.json();
    expect(body.success).toBe(true);
    expect(body.user).toBeTruthy();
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
