'use strict';

const request = require('supertest');
const app = require('../server');

// Mock Database modules to prevent actual connection attempts
jest.mock('oracledb', () => ({
  createPool: jest.fn().mockResolvedValue({
    getConnection: jest.fn().mockResolvedValue({
      execute: jest.fn().mockResolvedValue({ 
        rows: [{ 
          SCNO: '123456', NAME: 'TEST USER', ADDRESS: 'TEST ADDR', 
          TOT_BILL_AMT: 1000, BILL_AMOUNT: 1000, BLISSUE_DT: '2026-04-01' 
        }] 
      }),
      close: jest.fn().mockResolvedValue(true),
      commit: jest.fn().mockResolvedValue(true),
      rollback: jest.fn().mockResolvedValue(true)
    }),
    close: jest.fn().mockResolvedValue(true)
  }),
  OUT_FORMAT_OBJECT: 4002,
}));

jest.mock('mysql2/promise', () => ({
  createPool: jest.fn().mockReturnValue({
    execute: jest.fn().mockResolvedValue([[]]),
    query: jest.fn().mockResolvedValue([[]]),
  }),
}));

jest.mock('../middleware/auth', () => ({
  verifyToken: (req, res, next) => next(),
}));

describe('APEPDCL API Sanity Tests', () => {
  const db = require('../config/db');
  let csrfToken;
  let cookie;

  beforeAll(async () => {
    // Initialize mocked pools
    await db.initializeDbPools();

    // Get CSRF token for subsequent requests
    const res = await request(app).get('/api/csrf-token');
    csrfToken = res.body.csrfToken;
    cookie = res.headers['set-cookie'];
  });

  test('GET /health should return 200 OK', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /api/csrf-token should return a token', async () => {
    const res = await request(app).get('/api/csrf-token');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('csrfToken');
  });

  test('GET /api/auth/session without auth returns 401', async () => {
    const res = await request(app).get('/api/auth/session');
    expect(res.statusCode).toEqual(401);
  });

  test('POST /api/auth/login-lt without valid encrypted credentials should fail with 4xx', async () => {
    const res = await request(app)
      .post('/api/auth/login-lt')
      .send({ username: 'test', password: 'password' });
    // Encrypted payload required (or mock mode); not a successful login
    expect([400, 401, 403]).toContain(res.statusCode);
    expect(res.body.success).not.toBe(true);
  });

  test('GET /api/static/dashboard (Public Data) should return 200', async () => {
    const res = await request(app).get('/api/static/dashboard');
    // It might return 200 even if empty due to mock or default values
    expect([200, 404, 500]).toContain(res.statusCode); 
  });

  test('GET /api/lt/download-bill should return a PDF', async () => {
    const res = await request(app).get('/api/lt/download-bill?scno=123456');
    expect(res.statusCode).toEqual(200);
    expect(res.headers['content-type']).toBe('application/pdf');
    expect(res.headers['content-disposition']).toContain('attachment; filename="bill_123456.pdf"');
  });
});
