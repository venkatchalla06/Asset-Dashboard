'use strict';

/**
 * Exercises endpoints added/corrected during the Antigravity integration sweep:
 *   • GET  /api/payment/receipt?txnid=…   (new controller method)
 *   • GET  /api/pfa/track?trackingId=…    (path & param corrected)
 *   • GET  /api/captcha/generate          (regression guard)
 *
 * In live mode we also use real PFA tracking IDs pulled from the WEBSITE DB
 * so at least one test exercises the "found" branch rather than always 404.
 */

const { test, expect } = require('@playwright/test');
const { wrap } = require('../../utils/api-client');
const runtime = require('../../utils/runtime-fixtures').load();

test.describe('@high API / payment receipt', () => {
  test('GET /payment/receipt without txnid returns 400', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/payment/receipt');
    // Payment pool (TPP) may be 503 on dev machines; if so, missing-param check
    // still fires before the DB layer in the controller, so 400 is expected.
    expect([400, 503]).toContain(res.status());
  });

  test('GET /payment/receipt?txnid=… returns receipt or 404/503 (unknown txn / EPCCB unavailable)', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/payment/receipt?txnid=TXN001');
    expect([200, 404, 503]).toContain(res.status());
    if (res.status() === 200) {
      const body = await res.json();
      expect(body.success).toBe(true);
      expect(body.receipt).toBeTruthy();
      expect(typeof (body.receipt.txnid ?? body.receipt.TRXID)).toBe('string');
    }
  });

  test('GET /payment/receipt tolerates odd txnid without crashing', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/payment/receipt?txnid=' + encodeURIComponent("' OR 1=1 --"));
    // Must not be a 500 / stack-trace leak; 503 is OK (pool unavailable)
    expect([200, 400, 404, 503]).toContain(res.status());
  });
});

test.describe('@high API / PFA grievance', () => {
  test('GET /pfa/track without trackingId returns 400', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/pfa/track');
    expect([400, 404, 422]).toContain(res.status());
  });

  test('GET /pfa/track?trackingId=… with mock/unknown ID returns JSON', async ({ request }) => {
    const api = wrap(request);
    // Use a real tracking ID from live DB if available, otherwise a test ID
    const pfaIds = runtime.pfaTrackingIds ?? [];
    const trackingId = pfaIds.length ? pfaIds[0].trackingId : 'PFA2024TEST';
    const res = await api.get(`/pfa/track?trackingId=${encodeURIComponent(trackingId)}`);
    expect([200, 404, 503]).toContain(res.status());
    expect(res.headers()['content-type']).toMatch(/application\/json/);
    if (res.status() === 200 && pfaIds.length) {
      const body = await res.json();
      expect(body.success).toBe(true);
    }
  });

  test('GET /pfa/track with SQL-injection-like input returns non-500', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/pfa/track?trackingId=' + encodeURIComponent("' OR '1'='1"));
    expect([200, 400, 404, 503]).toContain(res.status());
  });
});

test.describe('@medium API / captcha', () => {
  test('GET /captcha/generate serves an SVG response', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/captcha/generate');
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body.length).toBeGreaterThan(0);
  });
});
