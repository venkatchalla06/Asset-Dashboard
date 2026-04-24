'use strict';

const winston = require('winston');
const path = require('path');
const fs = require('fs');

// Ensure logs directory exists
const logsDir = path.join(__dirname, '..', 'logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const { combine, timestamp, printf, colorize, errors } = winston.format;

const { getRequestId } = require('./tracing');

// Custom log format for console
const consoleFormat = printf(({ level, message, timestamp: ts, stack, ...meta }) => {
  const requestId = getRequestId();
  const idStr = requestId ? ` [${requestId.substring(0, 8)}]` : '';
  let log = `${ts}${idStr} [${level.toUpperCase().padEnd(5)}] ${message}`;
  if (stack) log += `\n${stack}`;
  if (Object.keys(meta).length > 0) {
    log += `\n${JSON.stringify(meta, null, 2)}`;
  }
  return log;
});

// Custom log format for file (JSON)
const fileFormat = combine(
  timestamp(),
  errors({ stack: true }),
  winston.format((info) => {
    const requestId = getRequestId();
    if (requestId) {
      info.requestId = requestId;
    }
    return info;
  })(),
  winston.format.json()
);

// Determine log level by environment
const logLevel = process.env.NODE_ENV === 'production' ? 'http' : 'debug';

const logger = winston.createLogger({
  level: logLevel,
  defaultMeta: { service: 'apepdcl-api' },
  transports: [
    // Console transport
    new winston.transports.Console({
      level: logLevel,
      format: process.env.LOG_FORMAT === 'json' ? fileFormat : combine(
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        errors({ stack: true }),
        colorize({ all: process.env.NODE_ENV !== 'production' }),
        consoleFormat
      ),
    }),

    // All logs file (rotate daily, max 30 days)
    new winston.transports.File({
      filename: path.join(logsDir, 'app.log'),
      level: 'info',
      format: fileFormat,
      maxsize: 10 * 1024 * 1024, // 10MB
      maxFiles: 5,
      tailable: true,
    }),

    // Error-only log file
    new winston.transports.File({
      filename: path.join(logsDir, 'error.log'),
      level: 'error',
      format: fileFormat,
      maxsize: 10 * 1024 * 1024,
      maxFiles: 5,
    }),
  ],
});

// Morgan-compatible stream for HTTP access logging
logger.stream = {
  write: (message) => logger.http(message.trim()),
};

module.exports = logger;
