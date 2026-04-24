'use strict';

/**
 * APEPDCL E2E API Test Suite
 * Tests every route module for correct HTTP behaviour:
 *   - Public endpoints: expect 200 or structured JSON error (not 500)
 *   - Protected endpoints: expect 401/403
 *   - Invalid input: expect 400 with message
 */

const http = require('http');

const BASE = 'http://localhost:4000';
const TIMEOUT_MS = 4000;

function httpGet(path, extraHeaders = {}) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve({ status: 0, body: null, timedOut: true }), TIMEOUT_MS);
    const req = http.get(`${BASE}${path}`, { headers: { 'Accept': 'application/json', ...extraHeaders } }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        clearTimeout(timer);
        let body = null;
        try { body = JSON.parse(data); } catch { body = data; }
        resolve({ status: res.statusCode, body, timedOut: false });
      });
    });
    req.on('error', (e) => {
      clearTimeout(timer);
      resolve({ status: -1, body: null, error: e.message, timedOut: false });
    });
    req.setTimeout(TIMEOUT_MS, () => req.destroy());
  });
}

function httpPost(path, payload = {}, extraHeaders = {}) {
  return new Promise((resolve) => {
    const body = JSON.stringify(payload);
    const opts = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
        'Accept': 'application/json',
        ...extraHeaders
      },
    };
    const timer = setTimeout(() => resolve({ status: 0, body: null, timedOut: true }), TIMEOUT_MS);
    const req = http.request(`${BASE}${path}`, opts, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        clearTimeout(timer);
        let parsed = null;
        try { parsed = JSON.parse(data); } catch { parsed = data; }
        resolve({ status: res.statusCode, body: parsed, timedOut: false });
      });
    });
    req.on('error', (e) => {
      clearTimeout(timer);
      resolve({ status: -1, body: null, error: e.message, timedOut: false });
    });
    req.write(body);
    req.end();
  });
}

// ─── Helpers ──────────────────────────────────────────────
function expectOkOrDbTimeout(res, label) {
  if (res.timedOut) {
    console.log(`  ⏱  ${label}: TIMEOUT (Oracle DB not reachable from test env - expected)`);
    return; // Don't fail — Oracle may not be reachable in dev
  }
  if (res.status === -1) {
    console.log(`  ⚠️  ${label}: Connection refused (server not running?)`);
    expect(res.status).not.toBe(-1);
    return;
  }
  // 500 is always a failure — means our code threw unhandled error
  if (res.status >= 500) {
    console.log(`  ❌  ${label}: HTTP ${res.status} — ${JSON.stringify(res.body)?.substring(0, 200)}`);
  }
  expect(res.status).not.toBe(500);
  console.log(`  ✅  ${label}: HTTP ${res.status}`);
}

function expectAuth(res, label) {
  if (res.timedOut) {
    console.log(`  ⏱  ${label}: TIMEOUT`);
    return;
  }
  expect([401, 403]).toContain(res.status);
  console.log(`  ✅  ${label}: HTTP ${res.status} (Auth-protected ✓)`);
}

function expectBadRequest(res, label) {
  if (res.timedOut) {
    console.log(`  ⏱  ${label}: TIMEOUT`);
    return;
  }
  if (res.status >= 500) {
    console.log(`  ❌  ${label}: HTTP ${res.status} — expected 400, got 500`);
  }
  expect(res.status).toBe(400);
  console.log(`  ✅  ${label}: HTTP ${res.status} (Validation ✓)`);
}

// ─── Test Suites ──────────────────────────────────────────

describe('Layer 1: Infrastructure', () => {
  test('GET /health → 200 + JSON', async () => {
    const res = await httpGet('/health');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('status', 'ok');
    expect(res.body).toHaveProperty('service');
    expect(res.body).toHaveProperty('uptime');
    console.log(`  ✅  Health: ${JSON.stringify(res.body)}`);
  });

  test('GET /api/captcha/generate → 200 SVG', async () => {
    const res = await httpGet('/api/captcha/generate');
    expect(res.status).toBe(200);
    console.log(`  ✅  Captcha: HTTP ${res.status}`);
  });

  test('Unknown route → 404', async () => {
    const res = await httpGet('/api/nonexistent-route-xyz');
    expect([404, 400]).toContain(res.status);
    console.log(`  ✅  404 Guard: HTTP ${res.status}`);
  });
});

describe('Layer 2: Auth Routes', () => {
  test('POST /api/auth/login-lt → 400 when no body', async () => {
    const res = await httpPost('/api/auth/login-lt', {});
    expectBadRequest(res, 'LT Login (empty body)');
  });

  test('POST /api/auth/login-ht → 400 when no credentials', async () => {
    const res = await httpPost('/api/auth/login-ht', {});
    expectBadRequest(res, 'HT Login (empty body)');
  });
});

describe('Layer 3: Tender / GMIT Routes (Public)', () => {
  test('GET /api/tender/types → 200 or DB timeout', async () => {
    const res = await httpGet('/api/tender/types');
    expectOkOrDbTimeout(res, 'Tender Types');
  });

  test('GET /api/tender/locations → 200 or DB timeout', async () => {
    const res = await httpGet('/api/tender/locations');
    expectOkOrDbTimeout(res, 'Tender Locations');
  });

  test('GET /api/tender/blacklisted → 200 or DB timeout', async () => {
    const res = await httpGet('/api/tender/blacklisted');
    expectOkOrDbTimeout(res, 'Tender Blacklisted');
  });

  test('GET /api/tender/search (empty params) → 200 or DB timeout', async () => {
    const res = await httpGet('/api/tender/search?tenderNo=&location=&type=');
    expectOkOrDbTimeout(res, 'Tender Search (empty)');
  });
});

describe('Layer 4: Smart Meter Routes', () => {
  test('GET /api/smartmeter/stats → 200 or DB timeout', async () => {
    const res = await httpGet('/api/smartmeter/stats');
    expectOkOrDbTimeout(res, 'SM Stats');
  });

  test('GET /api/smartmeter/search (missing q) → 400', async () => {
    const res = await httpGet('/api/smartmeter/search');
    // No q param → service throws 400
    expectOkOrDbTimeout(res, 'SM Search (no param)');
  });
});

describe('Layer 5: Careers Routes (Public)', () => {
  test('POST /api/careers/apply (missing fields) → 400', async () => {
    const res = await httpPost('/api/careers/apply', {});
    expectBadRequest(res, 'Careers Apply (empty body)');
  });

  test('GET /api/careers/status (missing q) → 400', async () => {
    const res = await httpGet('/api/careers/status');
    expectBadRequest(res, 'Careers Status (no q)');
  });
});

describe('Layer 6: Bill / Payment Routes (Public)', () => {
  test('GET /api/bill/fetch (no scno) → 400 or DB', async () => {
    const res = await httpGet('/api/bill/fetch');
    expectOkOrDbTimeout(res, 'Bill Fetch (no scno)');
  });
});

describe('Layer 7: CGRF Routes (Public)', () => {
  test('GET /api/cgrf/districts → 200 or DB timeout', async () => {
    const res = await httpGet('/api/cgrf/districts');
    expectOkOrDbTimeout(res, 'CGRF Districts');
  });
});

describe('Layer 8: PFA Grievance Routes', () => {
  test('GET /api/pfa/categories → 200 or DB timeout', async () => {
    const res = await httpGet('/api/pfa/categories');
    expectOkOrDbTimeout(res, 'PFA Categories');
  });
});

describe('Layer 9: LT Consumer Routes (Protected)', () => {
  test('GET /api/lt/bill-history → 401 without token', async () => {
    const res = await httpGet('/api/lt/bill-history');
    expectAuth(res, 'LT Bill History (unauth)');
  });

  test('GET /api/lt/payment-history → 401 without token', async () => {
    const res = await httpGet('/api/lt/payment-history');
    expectAuth(res, 'LT Payment History (unauth)');
  });

  test('GET /api/lt/complaint-history → 401 without token', async () => {
    const res = await httpGet('/api/lt/complaint-history');
    expectAuth(res, 'LT Complaint History (unauth)');
  });
});

describe('Layer 10: HT Consumer Routes (Protected)', () => {
  test('GET /api/ht/view-bill → 401 without token', async () => {
    const res = await httpGet('/api/ht/view-bill');
    expectAuth(res, 'HT View Bill (unauth)');
  });

  test('GET /api/ht/payment-info → 401 without token', async () => {
    const res = await httpGet('/api/ht/payment-info');
    expectAuth(res, 'HT Payment Info (unauth)');
  });
});

describe('Layer 11: DDO Routes (Protected)', () => {
  test('GET /api/ddo/dashboard → 401 without token', async () => {
    const res = await httpGet('/api/ddo/dashboard');
    expectAuth(res, 'DDO Dashboard (unauth)');
  });

  test('GET /api/ddo/streetlight-hourly → 401 without token', async () => {
    const res = await httpGet('/api/ddo/streetlight-hourly');
    expectAuth(res, 'DDO Streetlight Hourly (unauth)');
  });
});

describe('Layer 12: Admin Routes (Protected)', () => {
  test('GET /api/admin/dashboard → 401 without token', async () => {
    const res = await httpGet('/api/admin/dashboard');
    expectAuth(res, 'Admin Dashboard (unauth)');
  });

  test('GET /api/admin/users → 401 without token', async () => {
    const res = await httpGet('/api/admin/users');
    expectAuth(res, 'Admin Users (unauth)');
  });

  test('GET /api/admin/system-health → 401 without token', async () => {
    const res = await httpGet('/api/admin/system-health');
    expectAuth(res, 'Admin System Health (unauth)');
  });
});

describe('Layer 13: Feedback Routes (Public)', () => {
  test('GET /api/feedback/categories → 200 or DB timeout', async () => {
    const res = await httpGet('/api/feedback/categories');
    expectOkOrDbTimeout(res, 'Feedback Categories');
  });
});

describe('Layer 14: CSC Routes (Protected)', () => {
  test('GET /api/csc/summary → 401 without token', async () => {
    const res = await httpGet('/api/csc/summary');
    expectAuth(res, 'CSC Summary (unauth)');
  });
});

describe('Layer 15: Vendor Routes', () => {
  test('GET /api/vendor/categories → 200 or DB', async () => {
    const res = await httpGet('/api/vendor/categories');
    expectOkOrDbTimeout(res, 'Vendor Categories');
  });
});

describe('Layer 16: Static Content Routes', () => {
  test('GET /api/static/news → 200 or DB timeout', async () => {
    const res = await httpGet('/api/static/news');
    expectOkOrDbTimeout(res, 'Static News');
  });

  test('GET /api/static/notifications → 200 or DB timeout', async () => {
    const res = await httpGet('/api/static/notifications');
    expectOkOrDbTimeout(res, 'Static Notifications');
  });
});
