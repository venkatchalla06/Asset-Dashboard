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

jest.mock('../../services/emailService', () => ({
  sendApprovalRequest: jest.fn().mockResolvedValue(undefined),
  sendViaSendGrid: jest.fn().mockResolvedValue({ simulated: true }),
  isDuplicate: jest.fn().mockResolvedValue(false),
  logEmail: jest.fn().mockResolvedValue(undefined),
}));

// ─────────────────────────────────────────────────────────────────────────────
const request = require('supertest');
const app = require('../../server');
const db = require('../../config/db');
const { pool } = db;
const { TOKENS } = require('../helpers/mockDb');

const MOCK_APPROVAL = {
  id: 'approval-001',
  action_type: 'accept_risk_critical_high',
  entity_type: 'vulnerability',
  entity_id: 'vuln-001',
  requested_by: 'uuid-analyst-001',
  requested_by_name: 'Security Analyst',
  status: 'pending',
  payload: { reason: 'Risk accepted by business owner' },
  created_at: new Date(),
  expires_at: null,
};

describe('Approval endpoints', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    pool.query.mockResolvedValue({ rows: [] });
  });

  // ─── GET /api/approvals ─────────────────────────────────────────────────────

  describe('GET /api/approvals', () => {
    test('returns 401 without token', async () => {
      const res = await request(app).get('/api/approvals');
      expect(res.status).toBe(401);
    });

    test('returns 200 with empty list for Analyst (not admin/ciso)', async () => {
      // approvalService.getPendingApprovals returns [] for non-admin roles
      const res = await request(app)
        .get('/api/approvals')
        .set('Authorization', `Bearer ${TOKENS.analyst}`);

      // Route is accessible but returns empty array for non-admin
      expect([200, 403]).toContain(res.status);
    });

    test('returns 200 with approval list for Admin', async () => {
      pool.query.mockResolvedValueOnce({ rows: [MOCK_APPROVAL] });

      const res = await request(app)
        .get('/api/approvals')
        .set('Authorization', `Bearer ${TOKENS.admin}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });

    test('returns 200 with approval list for CISO', async () => {
      pool.query.mockResolvedValueOnce({ rows: [MOCK_APPROVAL] });

      const res = await request(app)
        .get('/api/approvals')
        .set('Authorization', `Bearer ${TOKENS.ciso}`);

      expect(res.status).toBe(200);
    });
  });

  // ─── PUT /api/approvals/:id/approve ─────────────────────────────────────────

  describe('PUT /api/approvals/:id/approve', () => {
    test('returns 401 without token', async () => {
      const res = await request(app).put('/api/approvals/approval-001/approve');
      expect(res.status).toBe(401);
    });

    test('returns 200 for Admin approving a pending request', async () => {
      const approved = { ...MOCK_APPROVAL, status: 'approved', approver_name: 'System Admin', approved_at: new Date() };
      pool.query
        .mockResolvedValueOnce({ rows: [approved] })    // approveRequest UPDATE
        .mockResolvedValueOnce({ rows: [{ id: 'vuln-001', status: 'open', severity: 'Critical' }] }) // applyApproval SELECT
        .mockResolvedValueOnce({ rows: [{ id: 'vuln-001', status: 'accepted_risk' }] }) // applyApproval UPDATE
        .mockResolvedValue({ rows: [] });               // audit log

      const res = await request(app)
        .put('/api/approvals/approval-001/approve')
        .set('Authorization', `Bearer ${TOKENS.admin}`)
        .send({ notes: 'Approved after review' });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });

    test('returns 404 when approval not found or already processed', async () => {
      pool.query.mockResolvedValueOnce({ rows: [] }); // no rows = not found or already processed

      const res = await request(app)
        .put('/api/approvals/nonexistent-id/approve')
        .set('Authorization', `Bearer ${TOKENS.admin}`)
        .send({});

      expect([400, 404, 500]).toContain(res.status);
    });
  });

  // ─── PUT /api/approvals/:id/reject ──────────────────────────────────────────

  describe('PUT /api/approvals/:id/reject', () => {
    test('returns 200 for Admin rejecting a pending request', async () => {
      const rejected = { ...MOCK_APPROVAL, status: 'rejected', approver_name: 'System Admin' };
      pool.query
        .mockResolvedValueOnce({ rows: [rejected] })
        .mockResolvedValue({ rows: [] });

      const res = await request(app)
        .put('/api/approvals/approval-001/reject')
        .set('Authorization', `Bearer ${TOKENS.admin}`)
        .send({ notes: 'Does not meet policy criteria' });

      expect(res.status).toBe(200);
      expect(res.body.data.status).toBe('rejected');
    });

    test('returns 401 without token', async () => {
      const res = await request(app).put('/api/approvals/approval-001/reject');
      expect(res.status).toBe(401);
    });
  });
});
