'use strict';

const { normalizeRole, generateToken, verifyToken, authorize, JWT_SECRET } = require('../../middleware/auth');
const jwt = require('jsonwebtoken');

// ─── normalizeRole ────────────────────────────────────────────────────────────

describe('normalizeRole', () => {
  test.each([
    ['System Admin',      'admin'],
    ['system admin',      'admin'],
    ['SYSTEM ADMIN',      'admin'],
    ['DEE/IT',            'admin'],
    ['dee/it',            'admin'],
    ['AEE/IT',            'security_analyst'],
    ['Security Analyst',  'security_analyst'],
    ['security analyst',  'security_analyst'],
    ['Team Lead',         'soc_analyst'],
    ['SOC Analyst',       'soc_analyst'],
    ['CISO',              'ciso'],
    ['Auditor',           'auditor'],
    ['Initiator',         'initiator'],
  ])('%s → %s', (input, expected) => {
    expect(normalizeRole(input)).toBe(expected);
  });

  test('returns empty string for empty input', () => {
    expect(normalizeRole('')).toBe('');
  });

  test('returns empty string for null', () => {
    expect(normalizeRole(null)).toBe('');
  });

  test('returns empty string for undefined', () => {
    expect(normalizeRole(undefined)).toBe('');
  });

  test('snake-cases unknown roles', () => {
    expect(normalizeRole('Some Custom Role')).toBe('some_custom_role');
  });
});

// ─── generateToken ────────────────────────────────────────────────────────────

describe('generateToken', () => {
  const user = {
    _id: 'user-123',
    username: 'testuser',
    role: 'System Admin',
    firstName: 'Test',
    lastName: 'User',
    vlanZones: ['VLAN10'],
    dataCentres: ['DC1'],
  };

  test('returns a non-empty string', () => {
    const token = generateToken(user);
    expect(typeof token).toBe('string');
    expect(token.length).toBeGreaterThan(0);
  });

  test('token is a valid JWT with correct payload', () => {
    const token = generateToken(user);
    const decoded = jwt.verify(token, JWT_SECRET);
    expect(decoded.id).toBe('user-123');
    expect(decoded.username).toBe('testuser');
    expect(decoded.role).toBe('System Admin');
  });

  test('token expires in 12 hours', () => {
    const token = generateToken(user);
    const decoded = jwt.decode(token);
    const diffHours = (decoded.exp - decoded.iat) / 3600;
    expect(diffHours).toBeCloseTo(12, 0);
  });
});

// ─── verifyToken middleware ───────────────────────────────────────────────────

describe('verifyToken', () => {
  const mockUser = { _id: 'u1', username: 'admin', role: 'System Admin', vlanZones: [], dataCentres: [] };
  const validToken = generateToken(mockUser);

  const makeReqRes = (authHeader) => {
    const req = { header: (h) => authHeader };
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    const next = jest.fn();
    return { req, res, next };
  };

  test('calls next() with valid token', () => {
    const { req, res, next } = makeReqRes(`Bearer ${validToken}`);
    verifyToken(req, res, next);
    expect(next).toHaveBeenCalledTimes(1);
    expect(req.user).toBeDefined();
    expect(req.user.username).toBe('admin');
  });

  test('returns 401 when no token provided', () => {
    const { req, res, next } = makeReqRes(undefined);
    verifyToken(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  test('returns 401 for invalid token', () => {
    const { req, res, next } = makeReqRes('Bearer invalidtoken123');
    verifyToken(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  test('returns 401 for expired token', () => {
    const expired = jwt.sign({ id: 'x', username: 'x', role: 'admin' }, JWT_SECRET, { expiresIn: '-1s' });
    const { req, res, next } = makeReqRes(`Bearer ${expired}`);
    verifyToken(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
  });
});

// ─── authorize middleware ─────────────────────────────────────────────────────

describe('authorize', () => {
  const makeReq = (role) => ({ user: { role } });
  const mockRes = () => {
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    return res;
  };

  test('calls next() when role is in the allowed list', () => {
    const next = jest.fn();
    const mw = authorize('System Admin', 'DEE/IT');
    mw(makeReq('System Admin'), mockRes(), next);
    expect(next).toHaveBeenCalledTimes(1);
  });

  test('returns 403 when role is not in the allowed list', () => {
    const next = jest.fn();
    const res = mockRes();
    const mw = authorize('System Admin');
    mw(makeReq('Auditor'), res, next);
    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });

  test('returns 401 when req.user is missing', () => {
    const next = jest.fn();
    const res = mockRes();
    const mw = authorize('System Admin');
    mw({ user: null }, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
  });

  test('role matching is alias-aware (DEE/IT maps to admin)', () => {
    const next = jest.fn();
    const mw = authorize('System Admin');
    mw(makeReq('DEE/IT'), mockRes(), next);
    expect(next).toHaveBeenCalledTimes(1);
  });
});
