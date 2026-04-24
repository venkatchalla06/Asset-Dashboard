'use strict';

const express = require('express');
const router = express.Router();
const boundaryLogger = require('../middleware/boundaryLogger');
const { generalLimiter } = require('../middleware/rateLimiter');
const logger = require('../utils/logger');

// Broad API throttle (per-IP); stricter limiters still apply on auth/bill/payment routes
router.use(generalLimiter);

// Apply boundary logger to all API routes
router.use(boundaryLogger);

// ── Route modules ──────────────────────────────────────────
const routeModules = {
  '/auth':      './auth.routes',
  '/bill':      './bill.routes',
  '/static':    './static.routes',
  '/captcha':   './captcha.routes',
  '/lt':        './lt.routes',
  '/ht':        './ht.routes',
  '/payment':   './payment.routes',
  '/complaint': './complaint.routes',
  '/cgrf':      './cgrf.routes',
  '/pfa':       './pfa.routes',
  '/prepaid':   './prepaid.routes',
  '/ebill':     './ebill.routes',
  '/vendor':    './vendor.routes',
  '/admin':     './admin.routes',
  '/ddo':       './ddo.routes',
  '/csc':       './csc.routes',
  '/feedback':  './feedback.routes',
  '/service':   './service.routes',
  '/tender':    './tender.routes',
  '/smartmeter':'./smartmeter.routes',
  '/careers':   './careers.routes',
};

for (const [path, modulePath] of Object.entries(routeModules)) {
  try {
    const routeModule = require(modulePath);
    router.use(path, routeModule);
    logger.debug(`[Routes] Mounted: /api${path}`);
  } catch (err) {
    if (err.code === 'MODULE_NOT_FOUND') {
      logger.warn(`[Routes] Route module not yet implemented: ${modulePath} — creating stub`);
      // Create stub router so server doesn't crash
      const stubRouter = express.Router();
      stubRouter.all('*', (req, res) => {
        res.status(501).json({
          success: false,
          message: `Module ${path.replace('/', '')} is under development`,
        });
      });
      router.use(path, stubRouter);
    } else {
      logger.error(`[Routes] Error loading ${modulePath}:`, err.message);
    }
  }
}

// API info endpoint
router.get('/', (req, res) => {
  res.status(200).json({
    service: 'APEPDCL API',
    version: '1.0.0',
    availableEndpoints: Object.keys(routeModules).map(p => '/api' + p),
  });
});

module.exports = router;
