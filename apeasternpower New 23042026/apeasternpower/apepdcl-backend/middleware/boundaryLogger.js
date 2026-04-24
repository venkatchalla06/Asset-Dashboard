'use strict';

const logger = require('../utils/logger');

/**
 * Boundary Logger — logs request/response details for all API calls
 * Compatible with original Java BoundaryLoggingInterceptor
 */
function boundaryLogger(req, res, next) {
  // Skip health check
  if (req.path === '/health' || req.path === '/') {
    return next();
  }

  const startTime = Date.now();
  const requestId = Math.random().toString(36).substring(2, 10).toUpperCase();

  // Attach request ID for tracing
  req.requestId = requestId;
  res.setHeader('X-Request-ID', requestId);

  // Get client IP (handle proxies)
  const clientIp = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.ip;

  logger.info(`→ ${req.method} ${req.originalUrl} — IP: ${clientIp}`, { requestId, clientIp });

  // Intercept response to log status + timing
  const originalSend = res.send.bind(res);
  res.send = function (body) {
    const elapsed = Date.now() - startTime;
    const level = res.statusCode >= 400 ? 'warn' : 'info';
    logger[level](`← ${res.statusCode} ${req.method} ${req.originalUrl} — ${elapsed}ms`, { 
      requestId, 
      statusCode: res.statusCode, 
      elapsed 
    });
    return originalSend(body);
  };

  next();
}

module.exports = boundaryLogger;
