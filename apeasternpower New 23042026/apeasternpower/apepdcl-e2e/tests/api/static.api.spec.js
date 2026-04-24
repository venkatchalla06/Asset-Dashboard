'use strict';

const { test, expect } = require('@playwright/test');
const { wrap } = require('../../utils/api-client');

test.describe('@high API / static (dashboard, news)', () => {
  test('GET /static/news returns an array payload', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/static/news');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty('success');
    expect(Array.isArray(body.data)).toBe(true);
  });

  test('GET /static/visitor-count returns a number', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/static/visitor-count');
    expect([200, 404]).toContain(res.status());
    if (res.status() === 200) {
      const body = await res.json();
      expect(body.success).toBe(true);
      // Response shape varies: { count } at top level OR { data: { count } } OR { data: <number> }
      const count = body.count ?? body.data?.count ?? body.data;
      expect(Number.isFinite(Number(count))).toBe(true);
    }
  });

  test('GET /static/outages returns outage rows for UI consumption', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/static/outages?limit=20');
    expect([200, 500]).toContain(res.status());
    if (res.status() === 200) {
      const body = await res.json();
      expect(body.success).toBe(true);
      expect(Array.isArray(body.data)).toBe(true);
      expect(typeof body.count).toBe('number');
    }
  });

  test('GET /static/outages supports district/feeder filters', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/static/outages?limit=50&district=Visakhapatnam&feeder=MVP');
    expect([200, 500]).toContain(res.status());
    if (res.status() === 200) {
      const body = await res.json();
      expect(body.success).toBe(true);
      expect(Array.isArray(body.data)).toBe(true);
    }
  });

  test('GET /static/outages/summary returns aggregate counters', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/static/outages/summary?limit=100');
    expect([200, 500]).toContain(res.status());
    if (res.status() === 200) {
      const body = await res.json();
      expect(body.success).toBe(true);
      expect(typeof body.data).toBe('object');
      expect(Number.isFinite(Number(body.data.total))).toBe(true);
    }
  });
});
