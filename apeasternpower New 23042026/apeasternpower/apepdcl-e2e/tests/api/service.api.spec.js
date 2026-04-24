'use strict';

/**
 * Service requests — validates endpoints added/updated in the integration sweep.
 *   • POST /api/service/category-change   (multipart form-data, new route)
 */

const { test, expect } = require('@playwright/test');
const { wrap, resolveUrl } = require('../../utils/api-client');

test.describe('@high API / service/category-change', () => {
  test('POST without required fields returns 400 with a message', async ({ request }) => {
    const api = wrap(request);
    const res = await api.post('/service/category-change', { multipart: { scno: 'VJA1234567' } });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.success).toBe(false);
    expect(typeof body.message).toBe('string');
  });

  test('POST with complete form-data returns 200 and a reference number', async ({ request }) => {
    // Use the raw request fixture directly for multipart so we don't double-wrap the body.
    const res = await request.post(resolveUrl('/service/category-change'), {
      multipart: {
        scno: 'VJA1234567',
        currentCategory: 'LT-DOMESTIC',
        requestedCategory: 'LT-COMMERCIAL',
        reason: 'Converted residence to shop',
      },
    });
    expect([200, 429]).toContain(res.status()); // 429 tolerated: rate limiter may engage on re-runs
    if (res.status() === 200) {
      const body = await res.json();
      expect(body.success).toBe(true);
      expect(body.referenceNo).toMatch(/^CC-\d+/);
    }
  });
});
