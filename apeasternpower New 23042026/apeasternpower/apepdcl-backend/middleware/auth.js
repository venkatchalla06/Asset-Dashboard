'use strict';

const jwt = require('jsonwebtoken');
const logger = require('../utils/logger');

/**
 * JWT Auth Middleware — verifies Bearer token or cookie
 */
function verifyToken(req, res, next) {
  let token = null;

  // 1. Try Authorization header
  const authHeader = req.headers['authorization'];
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  }

  // 2. Fallback to httpOnly cookie
  if (!token && req.cookies && req.cookies['apepdcl_token']) {
    token = req.cookies['apepdcl_token'];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No authentication token provided.',
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    
    // IP Binding Check
    const currentIp = req.headers['x-forwarded-for'] || req.ip;
    if (req.session) {
      if (!req.session.ip) {
        // Session exists but IP was never bound — bind it now and log for audit
        req.session.ip = currentIp;
        logger.warn(`[Auth] IP binding missing for session ${req.sessionID} — bound retroactively to ${currentIp}`);
      } else if (req.session.ip !== currentIp) {
        logger.warn(`[Auth] Session Hijack Attempt thwarted. Expected IP: ${req.session.ip}, Got: ${currentIp}`);
        return res.status(401).json({ success: false, message: 'Session invalid due to IP change. Please login again.' });
      }
    }

    next();
  } catch (err) {
    logger.warn(`[Auth] Token verification failed: ${err.message} — IP: ${req.ip}`);
    return res.status(401).json({
      success: false,
      message: err.name === 'TokenExpiredError'
        ? 'Session expired. Please login again.'
        : 'Invalid authentication token.',
    });
  }
}

/**
 * Role-based access control middleware factory
 * @param {...string} allowedTypes - e.g. 'LT', 'HT', 'DDO', 'DEPTCSC', 'APNACSC'
 */
function requireUserType(...allowedTypes) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authenticated.' });
    }
    if (!allowedTypes.includes(req.user.userType)) {
      logger.warn(`[Auth] Forbidden access — User ${req.user.username} (${req.user.userType}) tried accessing resource requiring: ${allowedTypes.join(',')}`);
      return res.status(403).json({
        success: false,
        message: 'Access forbidden. Insufficient permissions.',
      });
    }
    next();
  };
}

module.exports = { verifyToken, requireUserType };
