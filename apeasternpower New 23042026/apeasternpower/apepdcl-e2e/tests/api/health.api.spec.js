'use strict';

const { test, expect } = require('@playwright/test');
const { wrap } = require('../../utils/api-client');

test.describe('@critical API / health & meta', () => {
  test('GET /health (absolute) is up', async ({ request }) => {
    const baseApi = (process.env.E2E_API_URL || 'http://localhost:4000/api').replace(/\/api\/?$/, '');
    const res = await request.get(`${baseApi}/health`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toMatchObject({
      status: 'ok',
      service: expect.stringContaining('APEPDCL'),
    });
    expect(body).toHaveProperty('uptime');
  });

  test('GET /api/ root returns endpoint list', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty('availableEndpoints');
    expect(Array.isArray(body.availableEndpoints)).toBe(true);
    // Smoke: /api/bill and /api/auth should be declared
    expect(body.availableEndpoints.some(p => p.includes('/bill'))).toBe(true);
    expect(body.availableEndpoints.some(p => p.includes('/auth'))).toBe(true);
  });

  test('Unknown route yields 404 with JSON shape', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/this-route-does-not-exist-xyz');
    expect(res.status()).toBe(404);
    const body = await res.json();
    expect(body).toMatchObject({ success: false });
  });
});
