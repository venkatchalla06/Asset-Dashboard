'use strict';

const xss = require('xss');

/**
 * Custom recursive XSS middleware to replicate Java's XSSFilter/XSSRequestWrapper.
 * Sanitizes req.body, req.query, and req.params.
 */

// Custom configuration for strict stripping
const options = {
  whiteList: {}, // Empty whitelist means ALL HTML tags are stripped
  stripIgnoreTag: true,
  stripIgnoreTagBody: ['script', 'iframe', 'object', 'embed'],
  onTagAttr: (tag, name, value, isWhiteAttr) => {
    // Specifically strip dangerous attributes like onclick, onerror
    if (name.startsWith('on')) return '';
    // Strip javascript: and data: URIs
    if (value && (value.trim().toLowerCase().startsWith('javascript:') || value.trim().toLowerCase().startsWith('data:'))) {
      return '';
    }
  }
};

const sanitize = (data) => {
  if (typeof data === 'string') {
    let sanitized = xss(data, options);
    // Explicitly strip dangerous URI schemes in raw strings
    const lower = sanitized.trim().toLowerCase();
    if (lower.startsWith('javascript:') || lower.startsWith('data:')) {
      return '';
    }
    return sanitized;
  }
  if (Array.isArray(data)) {
    return data.map(item => sanitize(item));
  }
  if (typeof data === 'object' && data !== null) {
    const sanitized = {};
    for (const key in data) {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        sanitized[key] = sanitize(data[key]);
      }
    }
    return sanitized;
  }
  return data;
};

const xssMiddleware = (req, res, next) => {
  try {
    if (req.body) req.body = sanitize(req.body);
    if (req.query) req.query = sanitize(req.query);
    if (req.params) req.params = sanitize(req.params);
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = xssMiddleware;
