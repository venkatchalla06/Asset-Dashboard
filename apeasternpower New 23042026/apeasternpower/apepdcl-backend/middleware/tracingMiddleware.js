'use strict';

const crypto = require('crypto');
const { tracingContext } = require('../utils/tracing');

/**
 * Global middleware to initialize request tracing context.
 * Generates or propagates X-Request-ID and stores it in AsyncLocalStorage.
 */
function tracingMiddleware(req, res, next) {
  // Use existing header or generate a new UUID
  const requestId = req.headers['x-request-id'] || crypto.randomUUID();
  
  // Set response header so client can trace
  res.setHeader('X-Request-ID', requestId);
  
  // Attach to request object for convenience in non-async-aware parts
  req.requestId = requestId;

  // Run the rest of the request within the tracing context
  tracingContext.run({ requestId }, () => {
    next();
  });
}

module.exports = tracingMiddleware;
