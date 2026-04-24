'use strict';

const rateLimit = require('express-rate-limit');

// Relax limits under test — the E2E suite intentionally exercises login / bill /
// grievance endpoints multiple times in quick succession across parallel workers.
// Production values are preserved unchanged.
const IS_TEST = process.env.NODE_ENV === 'test' || process.env.RATE_LIMIT_TEST_MODE === 'true';
const t = (prod, test) => (IS_TEST ? test : prod);

/**
 * Rate limiter for bill fetch endpoints — 15 req/min (300/min in test mode)
 */
const billFetchLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: t(15, 300),
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many bill fetch requests. Please try again after 1 minute.' },
});

/**
 * Rate limiter for authentication endpoints — 5 req/min (100/min in test mode)
 */
const authLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: t(5, 100),
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many login attempts. Please try again after 1 minute.' },
});

/**
 * Rate limiter for payment endpoints — 20 req/min (200/min in test mode)
 */
const paymentLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: t(20, 200),
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many payment requests. Please try again after 1 minute.' },
});

/**
 * General API limiter — 100 req/min (1000/min in test mode)
 */
const generalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: t(100, 1000),
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please slow down.' },
});

/**
 * Rate limiter for grievance submissions (CGRF / PFA) — 3 req/min (50/min in test mode)
 * Aggressive restriction since file ingestion hits memory and DMS constraints
 */
const grievanceLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: t(3, 50),
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many grievance submissions. Please try again after 1 minute.' },
});

module.exports = { billFetchLimiter, authLimiter, paymentLimiter, generalLimiter, grievanceLimiter };
