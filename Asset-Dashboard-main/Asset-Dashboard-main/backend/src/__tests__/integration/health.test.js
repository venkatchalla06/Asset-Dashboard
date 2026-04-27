'use strict';

// ─── Mocks must be declared before any require ────────────────────────────────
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

// ─────────────────────────────────────────────────────────────────────────────
const request = require('supertest');
const app = require('../../server');
const db = require('../../config/db');
const { pool } = db;

describe('Health endpoints', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('GET /api/health', () => {
    test('returns 200 with status ok', async () => {
      const res = await request(app).get('/api/health');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('ok');
      expect(res.body.timestamp).toBeDefined();
    });
  });

  describe('GET /api/ready', () => {
    test('returns 200 when DB query succeeds', async () => {
      pool.query.mockResolvedValueOnce({ rows: [{ '?column?': 1 }] });
      const res = await request(app).get('/api/ready');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('ready');
    });

    test('returns 503 when DB query fails', async () => {
      pool.query.mockRejectedValueOnce(new Error('Connection refused'));
      const res = await request(app).get('/api/ready');
      expect(res.status).toBe(503);
      expect(res.body.status).toBe('not_ready');
    });
  });

  describe('GET /unknown-route', () => {
    test('returns 404 for undefined routes', async () => {
      const res = await request(app).get('/api/does-not-exist-xyz');
      expect(res.status).toBe(404);
    });
  });
});
