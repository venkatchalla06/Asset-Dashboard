'use strict';

jest.mock('../../config/db', () => {
  const mockConnect = jest.fn().mockResolvedValue(undefined);
  mockConnect.pool = { query: jest.fn() };
  return mockConnect;
});

jest.mock('../../services/scanScheduler', () => ({
  startScanAutoFetch: jest.fn(),
  getLastHealthStatus: jest.fn().mockReturnValue(null),
}));

jest.mock('../../services/scanQueue', () => ({
  scanQueue: { add: jest.fn().mockResolvedValue({ id: 'bull-job-1' }), on: jest.fn() },
}));

jest.mock('../../services/nessusService', () => ({
  isConfigured: jest.fn().mockReturnValue(true),
  listPolicies: jest.fn().mockResolvedValue({ policies: [{ id: 1, name: 'Basic Network Scan' }] }),
  getScanners: jest.fn().mockResolvedValue([{ id: 1, name: 'Local Scanner' }]),
  createAndLaunchScan: jest.fn().mockResolvedValue({ scanId: 42, raw: { scan: { id: 42 } } }),
  getNessusHealth: jest.fn().mockResolvedValue({ reachable: true, status: 'ready', timestamp: new Date().toISOString() }),
}));

// ─────────────────────────────────────────────────────────────────────────────
// Raise rate limit cap so tests never hit 429
process.env.SCAN_RATE_LIMIT_MAX = '100';

const request = require('supertest');
const app = require('../../server');
const db = require('../../config/db');
const { pool } = db;
const { TOKENS } = require('../helpers/mockDb');

describe('Scan endpoints', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    pool.query.mockResolvedValue({ rows: [] });
  });

  // ─── GET /api/scans/health ──────────────────────────────────────────────────

  describe('GET /api/scans/health', () => {
    test('returns 401 without token', async () => {
      const res = await request(app).get('/api/scans/health');
      expect(res.status).toBe(401);
    });

    test('returns 200 with health data for any authenticated user', async () => {
      const res = await request(app)
        .get('/api/scans/health')
        .set('Authorization', `Bearer ${TOKENS.auditor}`);

      expect(res.status).toBe(200);
      expect(res.body.data.reachable).toBe(true);
    });
  });

  // ─── GET /api/scans/policies ────────────────────────────────────────────────

  describe('GET /api/scans/policies', () => {
    test('returns 403 for Auditor', async () => {
      const res = await request(app)
        .get('/api/scans/policies')
        .set('Authorization', `Bearer ${TOKENS.auditor}`);
      expect(res.status).toBe(403);
    });

    test('returns 200 for Security Analyst', async () => {
      const res = await request(app)
        .get('/api/scans/policies')
        .set('Authorization', `Bearer ${TOKENS.analyst}`);
      expect(res.status).toBe(200);
    });
  });

  // ─── GET /api/scans/history ─────────────────────────────────────────────────

  describe('GET /api/scans/history', () => {
    test('returns 200 with scan list for Analyst', async () => {
      pool.query.mockResolvedValueOnce({
        rows: [{
          id: 'job-001', scan_name: 'Test Scan', nessus_scan_id: 42,
          status: 'completed', scan_type: 'unauthenticated',
          critical_count: 3, high_count: 5, total_findings: 20,
          started_at: new Date(), completed_at: new Date(),
        }],
      });

      const res = await request(app)
        .get('/api/scans/history')
        .set('Authorization', `Bearer ${TOKENS.analyst}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.data)).toBe(true);
    });
  });

  // ─── POST /api/scans/initiate ────────────────────────────────────────────────

  describe('POST /api/scans/initiate', () => {
    test('returns 403 for Auditor', async () => {
      const res = await request(app)
        .post('/api/scans/initiate')
        .set('Authorization', `Bearer ${TOKENS.auditor}`)
        .send({ targetIps: ['10.0.0.1'], policyId: 1 });

      expect(res.status).toBe(403);
    });

    test('returns 400 when no targets provided', async () => {
      const res = await request(app)
        .post('/api/scans/initiate')
        .set('Authorization', `Bearer ${TOKENS.analyst}`)
        .send({ targetIps: [], policyId: 1 });

      expect(res.status).toBe(400);
      expect(res.body.message).toMatch(/target/i);
    });

    test('returns 400 when policyId is missing', async () => {
      const res = await request(app)
        .post('/api/scans/initiate')
        .set('Authorization', `Bearer ${TOKENS.analyst}`)
        .send({ targetIps: ['10.0.0.1'] });

      expect(res.status).toBe(400);
    });

    test('returns 403 when target is on blocklist', async () => {
      // blocklist query returns a blocked entry
      pool.query.mockResolvedValueOnce({ rows: [{ value: '10.0.0.1' }] });

      const res = await request(app)
        .post('/api/scans/initiate')
        .set('Authorization', `Bearer ${TOKENS.analyst}`)
        .send({ targetIps: ['10.0.0.1'], policyId: 1 });

      expect(res.status).toBe(403);
      expect(res.body.message).toMatch(/blocklist/i);
    });

    test('returns 409 when an active scan conflicts with target', async () => {
      pool.query
        .mockResolvedValueOnce({ rows: [] })   // blocklist: empty
        .mockResolvedValueOnce({ rows: [{ id: 'job-existing', scan_name: 'Active Scan' }] }); // conflict

      const res = await request(app)
        .post('/api/scans/initiate')
        .set('Authorization', `Bearer ${TOKENS.analyst}`)
        .send({ targetIps: ['10.0.0.5'], policyId: 1 });

      expect(res.status).toBe(409);
      expect(res.body.message).toMatch(/conflict/i);
    });

    test('returns 201 and creates scan job when all checks pass', async () => {
      pool.query
        .mockResolvedValueOnce({ rows: [] })   // blocklist: clear
        .mockResolvedValueOnce({ rows: [] })   // no conflict
        .mockResolvedValueOnce({ rows: [] })   // no maintenance window
        .mockResolvedValueOnce({ rows: [{ count: '0' }] })  // user rate limit
        .mockResolvedValueOnce({ rows: [{ count: '0' }] })  // global rate limit
        .mockResolvedValueOnce({ rows: [{ id: 'new-job-id', nessus_scan_id: 42, scan_name: 'Test', status: 'launched' }] }) // INSERT scan_job
        .mockResolvedValue({ rows: [] });       // audit log

      const res = await request(app)
        .post('/api/scans/initiate')
        .set('Authorization', `Bearer ${TOKENS.analyst}`)
        .send({ targetIps: ['192.168.1.1'], policyId: 1, scanName: 'Test Scan' });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
    });

    test('returns 400 for invalid target format', async () => {
      const res = await request(app)
        .post('/api/scans/initiate')
        .set('Authorization', `Bearer ${TOKENS.analyst}`)
        .send({ targetIps: ['not_a_valid_target!!!'], policyId: 1 });

      expect(res.status).toBe(400);
    });
  });
});
