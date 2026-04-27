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
  scanQueue: { add: jest.fn(), on: jest.fn() },
}));

jest.mock('../../services/approvalService', () => ({
  createApprovalRequest: jest.fn().mockResolvedValue({ id: 'approval-001', status: 'pending' }),
}));

// ─────────────────────────────────────────────────────────────────────────────
const request = require('supertest');
const app = require('../../server');
const db = require('../../config/db');
const { pool } = db;
const { TOKENS } = require('../helpers/mockDb');

const MOCK_VULN = {
  id: 'vuln-001',
  plugin_id: 12345,
  title: 'OpenSSL Heap Buffer Overflow',
  severity: 'Critical',
  cve: 'CVE-2022-1234',
  status: 'open',
  host_ip: '10.0.0.1',
  hostname: 'server01.apepdcl.local',
  port: 443,
  protocol: 'tcp',
  cvss_v3_base_score: 9.8,
  epss_score: 0.042,
  in_cisa_kev: false,
  is_public_facing: false,
  regression: false,
  sla_due_date: new Date(Date.now() + 10 * 86400000),
  sla_status: 'on_track',
  sla_days_remaining: 10,
  false_positive: false,
  scan_type: 'unauthenticated',
  first_seen: new Date('2025-01-01'),
  last_seen: new Date('2025-01-15'),
  compliance_tags: ['PCI-DSS'],
};

describe('Vulnerability endpoints', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    pool.query.mockResolvedValue({ rows: [] });
  });

  // ─── Auth guard ─────────────────────────────────────────────────────────────

  describe('GET /api/vulnerabilities', () => {
    test('returns 401 without token', async () => {
      const res = await request(app).get('/api/vulnerabilities');
      expect(res.status).toBe(401);
    });

    test('returns 403 for Initiator role', async () => {
      // Create initiator token
      const { generateToken } = require('../../middleware/auth');
      const token = generateToken({ _id: 'u1', username: 'init', role: 'Initiator', vlanZones: [], dataCentres: [] });
      const res = await request(app)
        .get('/api/vulnerabilities')
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(403);
    });

    test('returns 200 with paginated data for Auditor', async () => {
      pool.query
        .mockResolvedValueOnce({ rows: [{ total: 1 }] })   // COUNT
        .mockResolvedValueOnce({ rows: [MOCK_VULN] });      // data rows

      const res = await request(app)
        .get('/api/vulnerabilities')
        .set('Authorization', `Bearer ${TOKENS.auditor}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.pagination).toBeDefined();
    });

    test('returns 200 for Security Analyst', async () => {
      pool.query
        .mockResolvedValueOnce({ rows: [{ total: 0 }] })
        .mockResolvedValueOnce({ rows: [] });

      const res = await request(app)
        .get('/api/vulnerabilities')
        .set('Authorization', `Bearer ${TOKENS.analyst}`);

      expect(res.status).toBe(200);
    });

    test('accepts severity filter', async () => {
      pool.query
        .mockResolvedValueOnce({ rows: [{ total: 1 }] })
        .mockResolvedValueOnce({ rows: [MOCK_VULN] });

      const res = await request(app)
        .get('/api/vulnerabilities?severity=Critical')
        .set('Authorization', `Bearer ${TOKENS.admin}`);

      expect(res.status).toBe(200);
    });

    test('accepts pagination params', async () => {
      pool.query
        .mockResolvedValueOnce({ rows: [{ total: 100 }] })
        .mockResolvedValueOnce({ rows: [] });

      const res = await request(app)
        .get('/api/vulnerabilities?page=2&limit=25')
        .set('Authorization', `Bearer ${TOKENS.admin}`);

      expect(res.status).toBe(200);
      expect(res.body.pagination.page).toBe(2);
      expect(res.body.pagination.limit).toBe(25);
    });
  });

  // ─── GET /api/vulnerabilities/sla-summary ──────────────────────────────────

  describe('GET /api/vulnerabilities/sla-summary', () => {
    test('returns 200 for Auditor', async () => {
      pool.query.mockResolvedValueOnce({
        rows: [{
          critical_open: 3, high_open: 10, medium_open: 20, low_open: 5,
          on_track: 15, due_soon: 3, overdue: 2, in_kev: 1,
        }],
      });

      const res = await request(app)
        .get('/api/vulnerabilities/sla-summary')
        .set('Authorization', `Bearer ${TOKENS.auditor}`);

      expect(res.status).toBe(200);
      expect(res.body.data).toBeDefined();
    });

    test('returns 401 without token', async () => {
      const res = await request(app).get('/api/vulnerabilities/sla-summary');
      expect(res.status).toBe(401);
    });
  });

  // ─── GET /api/vulnerabilities/kev-summary ──────────────────────────────────

  describe('GET /api/vulnerabilities/kev-summary', () => {
    test('returns 200 with KEV data', async () => {
      pool.query
        .mockResolvedValueOnce({ rows: [{ total: 2 }] })
        .mockResolvedValueOnce({ rows: [{ ...MOCK_VULN, in_cisa_kev: true }] });

      const res = await request(app)
        .get('/api/vulnerabilities/kev-summary')
        .set('Authorization', `Bearer ${TOKENS.admin}`);

      expect(res.status).toBe(200);
    });
  });

  // ─── PUT /api/vulnerabilities/:id ──────────────────────────────────────────

  describe('PUT /api/vulnerabilities/:id', () => {
    test('returns 403 for Auditor', async () => {
      const res = await request(app)
        .put('/api/vulnerabilities/vuln-001')
        .set('Authorization', `Bearer ${TOKENS.auditor}`)
        .send({ status: 'resolved' });

      expect(res.status).toBe(403);
    });

    test('returns 200 for Security Analyst', async () => {
      pool.query
        .mockResolvedValueOnce({ rows: [MOCK_VULN] })   // existing row
        .mockResolvedValueOnce({ rows: [{ ...MOCK_VULN, status: 'resolved' }] }) // update
        .mockResolvedValue({ rows: [] });                // audit log

      const res = await request(app)
        .put('/api/vulnerabilities/vuln-001')
        .set('Authorization', `Bearer ${TOKENS.analyst}`)
        .send({ status: 'resolved' });

      expect(res.status).toBe(200);
    });
  });

  // ─── POST /api/vulnerabilities/bulk ────────────────────────────────────────

  describe('POST /api/vulnerabilities/bulk', () => {
    test('returns 403 for Auditor', async () => {
      const res = await request(app)
        .post('/api/vulnerabilities/bulk')
        .set('Authorization', `Bearer ${TOKENS.auditor}`)
        .send({ ids: ['vuln-001'], action: 'resolve' });

      expect(res.status).toBe(403);
    });

    test('returns 400 when no ids provided', async () => {
      const res = await request(app)
        .post('/api/vulnerabilities/bulk')
        .set('Authorization', `Bearer ${TOKENS.analyst}`)
        .send({ ids: [], action: 'resolve' });

      expect(res.status).toBe(400);
    });

    test('returns 200 for Analyst with valid ids', async () => {
      pool.query
        .mockResolvedValueOnce({ rows: [{ id: 'vuln-001' }, { id: 'vuln-002' }] })
        .mockResolvedValue({ rows: [] });

      const res = await request(app)
        .post('/api/vulnerabilities/bulk')
        .set('Authorization', `Bearer ${TOKENS.analyst}`)
        .send({ ids: ['vuln-001', 'vuln-002'], action: 'resolve' });

      expect(res.status).toBe(200);
    });
  });

  // ─── GET /api/vulnerabilities/trend ────────────────────────────────────────

  describe('GET /api/vulnerabilities/trend', () => {
    test('returns 200 with trend data', async () => {
      pool.query.mockResolvedValueOnce({
        rows: [
          { week: '2025-01-01', critical: 5, high: 10, medium: 20, low: 3, total: 38 },
        ],
      });

      const res = await request(app)
        .get('/api/vulnerabilities/trend')
        .set('Authorization', `Bearer ${TOKENS.admin}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.data)).toBe(true);
    });
  });
});
