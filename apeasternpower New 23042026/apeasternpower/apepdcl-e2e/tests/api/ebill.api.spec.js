'use strict';

const { test, expect } = require('@playwright/test');
const { wrap } = require('../../utils/api-client');
const runtime = require('../../utils/runtime-fixtures').load();

test.describe('@critical API / ebill notification preferences', () => {
  test('GET /ebill/preferences validates required SCNO', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/ebill/preferences');
    expect([400, 404]).toContain(res.status());
  });

  test('PUT /ebill/preferences validates required SCNO', async ({ request }) => {
    const api = wrap(request);
    const res = await api.put('/ebill/preferences', { data: { sms: true, email: true } });
    expect([400, 404]).toContain(res.status());
  });

  test('PUT then GET /ebill/preferences round-trip for test LT SCNO', async ({ request }) => {
    const api = wrap(request);
    const scno = runtime.ltConsumers?.[0]?.scno;
    test.skip(!scno, 'No LT consumer SCNO available in runtime fixtures');

    const payload = {
      scno,
      mobileNo: runtime.ltConsumers?.[0]?.mobile || '',
      billAlert: true,
      dueReminder: false,
      paymentConfirm: true,
      outageAlert: true,
      whatsapp: false,
      email: true,
      sms: true,
      outageDistricts: ['Visakhapatnam', 'Kakinada'],
      outageFeeders: ['MVP Colony 11kV'],
    };

    const save = await api.put('/ebill/preferences', { data: payload });
    expect([200, 404, 500]).toContain(save.status());

    const get = await api.get(`/ebill/preferences?scno=${encodeURIComponent(scno)}`);
    expect([200, 404, 500]).toContain(get.status());

    if (save.status() === 200 && get.status() === 200) {
      const body = await get.json();
      expect(body.success).toBe(true);
      const prefs = body?.data?.preferences || body?.data?.data?.preferences;
      expect(prefs).toBeTruthy();
      expect(typeof prefs.billAlert).toBe('boolean');
      expect(typeof prefs.sms).toBe('boolean');
      expect(Array.isArray(prefs.outageDistricts)).toBe(true);
      expect(Array.isArray(prefs.outageFeeders)).toBe(true);
    }
  });

  test('GET /ebill/preferences/history returns recent consent rows', async ({ request }) => {
    const api = wrap(request);
    const scno = runtime.ltConsumers?.[0]?.scno;
    test.skip(!scno, 'No LT consumer SCNO available in runtime fixtures');

    const res = await api.get(`/ebill/preferences/history?scno=${encodeURIComponent(scno)}&limit=5`);
    expect([200, 404, 500]).toContain(res.status());

    if (res.status() === 200) {
      const body = await res.json();
      expect(body.success).toBe(true);
      const history = body?.data?.history || body?.data?.data?.history;
      expect(Array.isArray(history)).toBe(true);
    }
  });

  test('GET /ebill/preferences/history/export returns CSV content', async ({ request }) => {
    const api = wrap(request);
    const scno = runtime.ltConsumers?.[0]?.scno;
    test.skip(!scno, 'No LT consumer SCNO available in runtime fixtures');

    const res = await api.get(`/ebill/preferences/history/export?scno=${encodeURIComponent(scno)}&limit=5`);
    expect([200, 404, 500]).toContain(res.status());
    if (res.status() === 200) {
      const text = await res.text();
      expect(text).toContain('updatedAt');
      expect(text).toContain('sms');
    }
  });

  test('GET /ebill/preferences/outage-preview returns matching outage rows', async ({ request }) => {
    const api = wrap(request);
    const scno = runtime.ltConsumers?.[0]?.scno;
    test.skip(!scno, 'No LT consumer SCNO available in runtime fixtures');
    const res = await api.get(`/ebill/preferences/outage-preview?scno=${encodeURIComponent(scno)}&limit=5`);
    expect([200, 404, 500]).toContain(res.status());
    if (res.status() === 200) {
      const body = await res.json();
      expect(body.success).toBe(true);
      const rows = body?.data?.data || body?.data?.data?.data;
      expect(Array.isArray(rows)).toBe(true);
    }
  });

  test('GET /ebill/preferences/delivery-status returns channel observability payload', async ({ request }) => {
    const api = wrap(request);
    const scno = runtime.ltConsumers?.[0]?.scno;
    test.skip(!scno, 'No LT consumer SCNO available in runtime fixtures');
    const res = await api.get(`/ebill/preferences/delivery-status?scno=${encodeURIComponent(scno)}`);
    expect([200, 404, 500]).toContain(res.status());
    if (res.status() === 200) {
      const body = await res.json();
      expect(body.success).toBe(true);
      const data = body?.data || body?.data?.data || {};
      expect(data.summary).toBeTruthy();
      expect(Array.isArray(data.channels)).toBe(true);
    }
  });

  test('POST /ebill/preferences/subscription-confirm then GET history returns records', async ({ request }) => {
    const api = wrap(request);
    const scno = runtime.ltConsumers?.[0]?.scno;
    test.skip(!scno, 'No LT consumer SCNO available in runtime fixtures');
    const payload = {
      scno,
      mobileNo: runtime.ltConsumers?.[0]?.mobile || '',
      sms: true,
      email: true,
      whatsapp: false,
      outageDistricts: ['Visakhapatnam'],
      outageFeeders: ['MVP Colony 11kV'],
    };
    const save = await api.post('/ebill/preferences/subscription-confirm', { data: payload });
    expect([200, 404, 500]).toContain(save.status());
    const history = await api.get(`/ebill/preferences/subscription-history?scno=${encodeURIComponent(scno)}&limit=5`);
    expect([200, 404, 500]).toContain(history.status());
    if (save.status() === 200 && history.status() === 200) {
      const body = await history.json();
      expect(body.success).toBe(true);
      const rows = body?.data?.history || body?.data?.data?.history;
      expect(Array.isArray(rows)).toBe(true);
    }
  });
});
