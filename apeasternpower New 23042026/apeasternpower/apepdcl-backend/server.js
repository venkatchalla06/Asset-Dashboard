'use strict';

require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const xssMiddleware = require('./middleware/xss');
const tracingMiddleware = require('./middleware/tracingMiddleware');
const session = require('express-session');
const { RedisStore } = require('connect-redis');
const { createClient } = require('redis');
const hpp = require('hpp');
const csurf = require('csurf');

const logger = require('./utils/logger');
const db = process.env.MOCK_DB === 'true' ? require('./config/mock_db') : require('./config/db');
const { initializeDbPools } = db;

const NODE_ENV = process.env.NODE_ENV || 'development';

/**
 * Session signing secret — never use a weak default in production.
 */
function resolveSessionSecret() {
  const raw = process.env.SESSION_SECRET;
  const s = raw && String(raw).trim();
  if (s && s.length >= 16) return s;
  if (NODE_ENV === 'test') {
    return 'test-session-secret-32-char-minimum-length!!';
  }
  if (NODE_ENV === 'production') {
    logger.error('CRITICAL: SESSION_SECRET must be set and at least 16 characters in production.');
    process.exit(1);
  }
  logger.warn('[Security] SESSION_SECRET missing or short — using insecure development default. Set SESSION_SECRET in .env');
  return 'development-only-session-secret-32ch!!';
}

const SESSION_SIGNING_SECRET = resolveSessionSecret();

/** Secure cookies only when TLS terminates in front of the API (set COOKIE_SECURE=true). */
const SESSION_COOKIE_SECURE = process.env.COOKIE_SECURE === 'true' || process.env.SESSION_COOKIE_SECURE === 'true';

const app = express();
const PORT = process.env.PORT || 4000;

// Enable trust proxy for Nginx
app.set('trust proxy', 1);

// ──────────────────────────────────────────────
// Tracing Context (Must be first)
// ──────────────────────────────────────────────
app.use(tracingMiddleware);

// ──────────────────────────────────────────────
// Security Middleware
// ──────────────────────────────────────────────
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:', 'https:'],
      connectSrc: ["'self'"],
    },
  },
  crossOriginEmbedderPolicy: false,
}));

// CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
}));

// ──────────────────────────────────────────────
// Request Processing Middleware
// ──────────────────────────────────────────────
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(xssMiddleware);
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());
app.use(hpp()); // HTTP Parameter Pollution protection

// ──────────────────────────────────────────────
// Session (Redis-backed for production resilience)
// ──────────────────────────────────────────────
const redisClient = createClient({
  url: `redis://${process.env.REDIS_HOST || '127.0.0.1'}:${process.env.REDIS_PORT || 6379}`
});

if (process.env.REDIS_HOST) {
  redisClient.connect().catch(err => logger.error('Redis connection error:', err));
}

app.use(session({
  store: process.env.REDIS_HOST ? new RedisStore({ client: redisClient, prefix: 'apepdcl:sess:' }) : undefined,
  name: 'apepdcl.sid',
  secret: SESSION_SIGNING_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: SESSION_COOKIE_SECURE,
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 30 * 60 * 1000, // 30 minutes
  },
}));

// P5-A: CSRF protection defined here but applied selectively per route
// NOT applied globally — avoids conflict with multipart file-upload routes
const csrfProtection = csurf({ cookie: true });

// Export csrf middleware for selective use in route files
app.set('csrfProtection', csrfProtection);

// CSRF token endpoint — apply csrf only to this route
app.get('/api/csrf-token', csrfProtection, (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

// ──────────────────────────────────────────────
// HTTP Logging
// ──────────────────────────────────────────────
// Use custom format to include requestId in combined logs
morgan.token('requestId', (req) => req.requestId || 'no-id');
app.use(morgan(':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent" [:requestId]', {
  stream: logger.stream,
  skip: (req) => req.url === '/health' || req.url === '/metrics',
}));

const { register, httpRequestDurationMicroseconds } = require('./utils/metrics');

// ──────────────────────────────────────────────
// Prometheus Metrics Middleware
// ──────────────────────────────────────────────
app.use((req, res, next) => {
  const startTime = Date.now();
  res.on('finish', () => {
    const duration = (Date.now() - startTime) / 1000;
    const route = req.route ? req.route.path : req.path;
    httpRequestDurationMicroseconds.labels(req.method, route, res.statusCode).observe(duration);
  });
  next();
});

// Metrics Endpoint
app.get('/metrics', async (req, res) => {
  try {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  } catch (ex) {
    res.status(500).end(ex);
  }
});

// Health Check (no auth required)
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'APEPDCL API Server',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    uptime: Math.floor(process.uptime()),
    environment: process.env.NODE_ENV || 'development',
  });
});

// ──────────────────────────────────────────────
// API Routes
// ──────────────────────────────────────────────
const routes = require('./routes/index');
app.use('/api', routes);

// ──────────────────────────────────────────────
// 404 Handler
// ──────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.url}`,
    timestamp: new Date().toISOString(),
  });
});

// ──────────────────────────────────────────────
// Global Error Handler
// ──────────────────────────────────────────────
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  logger.error('Unhandled Error:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
  });

  const statusCode = err.status || err.statusCode || 500;

  if (err.code === 'EBADCSRFTOKEN') {
    return res.status(403).json({ success: false, message: 'Invalid CSRF Token' });
  }

  res.status(statusCode).json({
    success: false,
    message: process.env.NODE_ENV === 'production'
      ? 'An internal server error occurred'
      : err.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    timestamp: new Date().toISOString(),
  });
});

// ──────────────────────────────────────────────
// Server Startup
// ──────────────────────────────────────────────
async function startServer() {
  try {
    // ──────────────────────────────────────────────
    // Environment Validation
    // ──────────────────────────────────────────────
    const requiredEnvVars = [
      'ORACLE_WEBSITE_USER', 'ORACLE_WEBSITE_PASS', 'ORACLE_WEBSITE_HOST', 'ORACLE_WEBSITE_SERVICE',
      'PAYU_KEY', 'PAYU_SALT', 'SBI_KEY', 'SBI_MERCHANT_ID', 'FEDERAL_KEY',
      'FEDERAL_MERCHANT_CODE', 'PHI_SEC_KEY', 'PHI_MID', 'BOB_KEY_ID', 'BOB_SECRET_KEY',
      'AES_PASSPHRASE', 'AES_PAYMENT_PASSPHRASE',
      'JWT_SECRET', 'SESSION_SECRET',
    ];

    const missingVars = requiredEnvVars.filter((v) => {
      const val = process.env[v];
      if (!val || !String(val).trim()) return true;
      if ((v === 'JWT_SECRET' || v === 'SESSION_SECRET') && String(val).trim().length < 16) return true;
      return false;
    });
    if (missingVars.length > 0) {
      logger.error('CRITICAL: Missing required environment variables:', missingVars.join(', '));
      process.exit(1);
    }

    // Attempt DB pool initialization (non-fatal)
    try {
      await initializeDbPools();
      logger.info('All Oracle DB connection pools initialized successfully');
    } catch (dbError) {
      logger.error('DB pool initialization failed:', dbError.message);
      logger.warn('API endpoints requiring DB will return errors, but server is staying alive for observability.');
    }

    app.listen(PORT, '0.0.0.0', () => {
      logger.info('═══════════════════════════════════════════════════════');
      logger.info('  APEPDCL API Server running on port ' + PORT);
      logger.info('  Environment : ' + (process.env.NODE_ENV || 'development'));
      logger.info('  Health check: http://localhost:' + PORT + '/health');
      logger.info('  API Base    : http://localhost:' + PORT + '/api');
      logger.info('═══════════════════════════════════════════════════════');
    });
  } catch (error) {
    logger.error('Fatal error during server startup:', error);
    process.exit(1);
  }
}

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled Rejection:', reason);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received — shutting down gracefully');
  process.exit(0);
});

if (require.main === module) {
  startServer();
}

module.exports = app;
