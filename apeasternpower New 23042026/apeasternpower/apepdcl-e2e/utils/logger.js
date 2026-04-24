'use strict';

const pino = require('pino');

const isCI = !!process.env.CI;
const level = process.env.E2E_LOG_LEVEL || (isCI ? 'info' : 'debug');

const logger = pino({
  level,
  base: { app: 'apepdcl-e2e' },
  timestamp: pino.stdTimeFunctions.isoTime,
  transport: isCI ? undefined : {
    target: 'pino-pretty',
    options: { colorize: true, translateTime: 'SYS:HH:MM:ss.l', ignore: 'pid,hostname,app' },
  },
});

module.exports = logger;
