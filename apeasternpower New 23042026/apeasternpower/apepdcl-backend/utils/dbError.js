'use strict';

/**
 * Central Oracle & DB error classifier.
 * Converts raw oracledb errors to structured HTTP responses so no
 * uncaught Oracle error ever results in an unclassified 500.
 *
 * Usage in catch blocks:
 *   const { status, message } = classifyDbError(err);
 *   return res.status(status).json({ success: false, message });
 */
function classifyDbError(err) {
  const msg = err.message || '';

  // Oracle Thin mode auth hash incompatibility
  if (msg.includes('NJS-116') || msg.includes('password verifier type')) {
    return {
      status: 503,
      message: 'Database authentication requires Oracle Thick Mode client libraries. Please configure ORACLE_LIB_DIR.',
    };
  }

  // Pool not initialised
  if (msg.includes('pool') && msg.includes('not initialized')) {
    return { status: 503, message: 'Database connection pool is not available' };
  }

  // Network / connection refused
  if (msg.includes('ECONNREFUSED') || msg.includes('ENOTFOUND') || msg.includes('NJS-500')) {
    return { status: 503, message: 'Unable to connect to the database server' };
  }

  // Oracle ORA- errors
  if (/ORA-\d+/.test(msg)) {
    return { status: 503, message: `Database error: ${msg.split('\n')[0]}` };
  }

  // Redis errors
  if (msg.includes('Redis') || msg.includes('ENOTFOUND redis')) {
    return { status: 503, message: 'Cache service unavailable' };
  }

  // Custom service validation errors (thrown with .status property)
  if (err.status && err.status >= 400 && err.status < 500) {
    return { status: err.status, message: err.message };
  }

  // Fallback generic 500
  return { status: 500, message: 'Internal Server Error' };
}

module.exports = { classifyDbError };
