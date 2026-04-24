'use strict';

const { test, expect } = require('@playwright/test');
const { wrap } = require('../../utils/api-client');

test.describe('@high API / admin alert rules', () => {
  test('GET /admin/alert-rules requires authentication', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/admin/alert-rules');
    expect([401, 403]).toContain(res.status());
  });

  test('PUT /admin/alert-rules requires authentication', async ({ request }) => {
    const api = wrap(request);
    const res = await api.put('/admin/alert-rules', {
      data: { enabled: true, escalationMinutes: 30, highPriorityMinutes: 15 },
    });
    expect([401, 403]).toContain(res.status());
  });

  test('GET /admin/incident-queue requires authentication', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/admin/incident-queue?limit=10');
    expect([401, 403]).toContain(res.status());
  });

  test('GET /admin/incident-queue with workload filters requires authentication', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/admin/incident-queue?limit=10&status=OPEN&assignee=AE-DUTY&breachedOnly=true');
    expect([401, 403]).toContain(res.status());
  });

  test('POST /admin/incident-queue/:id/assign requires authentication', async ({ request }) => {
    const api = wrap(request);
    const res = await api.post('/admin/incident-queue/INC-1/assign', {
      data: { assignee: 'DEE-DUTY', note: 'test' },
    });
    expect([401, 403]).toContain(res.status());
  });

  test('GET /admin/incident-queue/export requires authentication', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/admin/incident-queue/export?limit=20');
    expect([401, 403]).toContain(res.status());
  });

  test('GET /admin/incident-queue/:id/audit requires authentication', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/admin/incident-queue/INC-1/audit?limit=10');
    expect([401, 403]).toContain(res.status());
  });

  test('GET /admin/incident-audit-report requires authentication', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/admin/incident-audit-report?limit=25&actionType=INCIDENT_ASSIGNMENT');
    expect([401, 403]).toContain(res.status());
  });

  test('POST /admin/incident-queue/:id/notes requires authentication', async ({ request }) => {
    const api = wrap(request);
    const res = await api.post('/admin/incident-queue/INC-1/notes', { data: { note: 'sample note' } });
    expect([401, 403]).toContain(res.status());
  });

  test('POST /admin/incident-queue/:id/status requires authentication', async ({ request }) => {
    const api = wrap(request);
    const res = await api.post('/admin/incident-queue/INC-1/status', { data: { status: 'RESOLVED', note: 'done' } });
    expect([401, 403]).toContain(res.status());
  });

  test('GET /admin/discom-workflow-dashboard requires authentication', async ({ request }) => {
    const api = wrap(request);
    const res = await api.get('/admin/discom-workflow-dashboard?cgrfLimit=5');
    expect([401, 403]).toContain(res.status());
  });
});
