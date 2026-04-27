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

jest.mock('bcryptjs', () => ({
  hash: jest.fn().mockResolvedValue('$2b$10$hashedpassword'),
  compare: jest.fn(),
}));

// ─────────────────────────────────────────────────────────────────────────────
process.env.LOGIN_RATE_LIMIT_MAX = '100';

const request = require('supertest');
const app = require('../../server');
const db = require('../../config/db');
const bcrypt = require('bcryptjs');
const { pool } = db;
const { MOCK_USERS, TOKENS } = require('../helpers/mockDb');

const adminUser = MOCK_USERS.admin;

describe('Auth endpoints', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Default: all pool.query calls succeed with empty rows (e.g. audit logs)
    pool.query.mockResolvedValue({ rows: [] });
  });

  // ─── POST /api/auth/login ───────────────────────────────────────────────────

  describe('POST /api/auth/login', () => {
    test('returns 200 + token for valid credentials', async () => {
      bcrypt.compare.mockResolvedValue(true);
      pool.query
        .mockResolvedValueOnce({ rows: [adminUser] })   // SELECT user
        .mockResolvedValueOnce({ rows: [{ ...adminUser, last_login: new Date() }] }) // UPDATE last_login
        .mockResolvedValue({ rows: [] });               // audit log

      const res = await request(app)
        .post('/api/auth/login')
        .send({ username: 'sysadmin', password: 'password123' });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.token).toBeDefined();
      expect(res.body.data.user.username).toBe('sysadmin');
    });

    test('returns 401 for wrong password', async () => {
      bcrypt.compare.mockResolvedValue(false);
      pool.query
        .mockResolvedValueOnce({ rows: [adminUser] }) // SELECT user found
        .mockResolvedValue({ rows: [] });             // audit log

      const res = await request(app)
        .post('/api/auth/login')
        .send({ username: 'sysadmin', password: 'wrongpassword' });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    test('returns 401 for non-existent user', async () => {
      pool.query
        .mockResolvedValueOnce({ rows: [] })  // user not found
        .mockResolvedValue({ rows: [] });     // audit log

      const res = await request(app)
        .post('/api/auth/login')
        .send({ username: 'nobody', password: 'password' });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    test('returns 401 for disabled account', async () => {
      bcrypt.compare.mockResolvedValue(true);
      const inactiveUser = { ...adminUser, is_active: false };
      pool.query.mockResolvedValueOnce({ rows: [inactiveUser] });

      const res = await request(app)
        .post('/api/auth/login')
        .send({ username: 'sysadmin', password: 'password123' });

      expect(res.status).toBe(401);
      expect(res.body.message).toMatch(/disabled/i);
    });

    test('returns 422 when username is missing', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({ password: 'password123' });

      // Validator returns 422 for missing fields
      expect([400, 422]).toContain(res.status);
    });
  });

  // ─── GET /api/auth/me ───────────────────────────────────────────────────────

  describe('GET /api/auth/me', () => {
    test('returns 401 without token', async () => {
      const res = await request(app).get('/api/auth/me');
      expect(res.status).toBe(401);
    });

    test('returns 200 with valid admin token', async () => {
      pool.query.mockResolvedValueOnce({ rows: [adminUser] });

      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${TOKENS.admin}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.username).toBe('sysadmin');
    });

    test('returns 404 when user no longer exists in DB', async () => {
      pool.query.mockResolvedValueOnce({ rows: [] });

      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${TOKENS.admin}`);

      expect(res.status).toBe(404);
    });
  });

  // ─── GET /api/auth/users ────────────────────────────────────────────────────

  describe('GET /api/auth/users', () => {
    test('returns 200 for authenticated user', async () => {
      pool.query.mockResolvedValueOnce({ rows: [adminUser] });

      const res = await request(app)
        .get('/api/auth/users')
        .set('Authorization', `Bearer ${TOKENS.admin}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
    });
  });
});
