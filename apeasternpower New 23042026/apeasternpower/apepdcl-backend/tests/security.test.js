'use strict';

const xssMiddleware = require('../middleware/xss');
const paymentValidation = require('../middleware/paymentValidation');

describe('Security Middleware Tests', () => {
  
  describe('XSS Middleware', () => {
    let req, res, next;

    beforeEach(() => {
      req = {
        body: {},
        query: {},
        params: {}
      };
      res = {};
      next = jest.fn();
    });

    test('should strip <script> tags from strings', () => {
      req.body.name = '<script>alert("xss")</script>John';
      xssMiddleware(req, res, next);
      expect(req.body.name).toBe('John');
      expect(next).toHaveBeenCalled();
    });

    test('should strip dangerous attributes like onclick', () => {
      req.query.search = '<img src="x" onerror="alert(1)">';
      xssMiddleware(req, res, next);
      // xss library might keep the img tag but strip onerror or strip the whole tag depending on config
      expect(req.query.search).not.toContain('onerror');
      expect(next).toHaveBeenCalled();
    });

    test('should strip javascript: URIs', () => {
      req.body.url = 'javascript:alert(1)';
      xssMiddleware(req, res, next);
      expect(req.body.url).toBe('');
    });

    test('should handle nested objects recursively', () => {
      req.body.user = {
        profile: {
          bio: '<script>evil()</script>Hello'
        },
        tags: ['<b>bold</b>', '<iframe src="malicious.com"></iframe>']
      };
      xssMiddleware(req, res, next);
      expect(req.body.user.profile.bio).toBe('Hello');
      expect(req.body.user.tags[0]).toBe('bold');
      expect(req.body.user.tags[1]).toBe('');
    });
  });

  describe('Payment Validation Middleware', () => {
    let req, res, next;

    beforeEach(() => {
      req = { body: {} };
      res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn().mockReturnThis()
      };
      next = jest.fn();
    });

    test('should allow valid payment inputs', () => {
      req.body = {
        totalAmt: '123.45',
        ltScnoBillFetch: '1234567890'
      };
      paymentValidation(req, res, next);
      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });

    test('should reject invalid SCNO (too short)', () => {
      req.body = { ltScnoBillFetch: '123' };
      paymentValidation(req, res, next);
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ field: 'scno' }));
    });

    test('should reject non-numeric amounts', () => {
      req.body = { totalAmt: '123.abc' };
      paymentValidation(req, res, next);
      expect(res.status).toHaveBeenCalledWith(400);
    });

    test('should reject negative amounts', () => {
      req.body = { totalAmt: '-50' };
      paymentValidation(req, res, next);
      expect(res.status).toHaveBeenCalledWith(400);
    });

    test('should reject amounts with more than 2 decimal places', () => {
      req.body = { totalAmt: '123.456' };
      paymentValidation(req, res, next);
      expect(res.status).toHaveBeenCalledWith(400);
    });

    test('should reject extremely large amounts', () => {
      req.body = { totalAmt: '1000000.00' };
      paymentValidation(req, res, next);
      expect(res.status).toHaveBeenCalledWith(400);
    });
  });
});
