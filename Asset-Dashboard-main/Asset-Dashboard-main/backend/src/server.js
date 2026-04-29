const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const winston = require('winston');
require('dotenv').config();

const connectDB = require('./config/db');
const { pool } = require('./config/db');
const { startScanAutoFetch } = require('./services/scanScheduler');
const { startThreatIntelScheduler } = require('./scheduler/feed_scheduler');
const { startNotificationScheduler } = require('./services/notificationScheduler');
const { loadHolidaysFromDb, loadSlaConfigFromDb } = require('./services/slaPolicy');

const assetRoutes = require('./routes/assetRoutes');
const changeRoutes = require('./routes/changeRoutes');
const authRoutes = require('./routes/authRoutes');
const scanRoutes = require('./routes/scanRoutes');
const vulnerabilityRoutes = require('./routes/vulnerabilityRoutes');
const approvalRoutes = require('./routes/approvalRoutes');
const adminRoutes = require('./routes/adminRoutes');
const threatIntelRoutes = require('./routes/threat_intel_routes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const slaRoutes = require('./routes/slaRoutes');
const rescanRoutes = require('./routes/rescanRoutes');
const ticketRoutes = require('./routes/ticketRoutes');
const auditLogRoutes = require('./routes/auditLogRoutes');

// ─── Structured JSON logger ───────────────────────────────────────────────────
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    ...(process.env.LOG_FILE ? [new winston.transports.File({ filename: process.env.LOG_FILE })] : []),
  ],
});

// ─── Startup guards ───────────────────────────────────────────────────────────
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error('[FATAL] JWT_SECRET must be set and at least 32 characters. Refusing to start.');
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();
// Load holiday calendar from DB on startup, then refresh every 24 hours
loadHolidaysFromDb(pool).catch(() => {});
setInterval(() => loadHolidaysFromDb(pool).catch(() => {}), 24 * 60 * 60 * 1000);
loadSlaConfigFromDb(pool).catch(() => {});
setInterval(() => loadSlaConfigFromDb(pool).catch(() => {}), 10 * 60 * 1000);
startScanAutoFetch();
startThreatIntelScheduler();
startNotificationScheduler();

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.FRONTEND_URL || true, credentials: true }));
app.use(morgan('combined', { stream: { write: (msg) => logger.info(msg.trim()) } }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/assets', assetRoutes);
app.use('/api/changes', changeRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/scans', scanRoutes);
app.use('/api/vulnerabilities', vulnerabilityRoutes);
app.use('/api/approvals', approvalRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/threat-intel', threatIntelRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/sla', slaRoutes);
app.use('/api/rescan-requests', rescanRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/audit-log', auditLogRoutes);

// ─── Prometheus metrics endpoint ─────────────────────────────────────────────
app.get('/metrics', async (req, res) => {
  try {
    const [scanStats, vulnStats, slaStats, emailStats] = await Promise.all([
      pool.query(`SELECT status, COUNT(*) FROM scan_jobs GROUP BY status`),
      pool.query(`SELECT severity, COUNT(*) FROM vulnerabilities WHERE false_positive = FALSE GROUP BY severity`),
      pool.query(`SELECT COUNT(*) FILTER (WHERE sla_due_date < NOW() AND status NOT IN ('resolved','accepted_risk')) AS sla_breaches FROM vulnerabilities`),
      pool.query(`SELECT trigger_type, COUNT(*) FROM email_audit_log WHERE sent_at > NOW() - INTERVAL '1 hour' GROUP BY trigger_type`),
    ]);

    const lines = [
      '# HELP vuln_mgmt_scans_total Total scans by status',
      '# TYPE vuln_mgmt_scans_total counter',
      ...scanStats.rows.map((r) => `vuln_mgmt_scans_total{status="${r.status}"} ${r.count}`),
      '# HELP vuln_mgmt_vulns_ingested_total Total vulnerabilities by severity',
      '# TYPE vuln_mgmt_vulns_ingested_total gauge',
      ...vulnStats.rows.map((r) => `vuln_mgmt_vulns_ingested_total{severity="${r.severity}"} ${r.count}`),
      '# HELP vuln_mgmt_sla_breaches_total Current SLA breaches',
      '# TYPE vuln_mgmt_sla_breaches_total gauge',
      `vuln_mgmt_sla_breaches_total ${slaStats.rows[0]?.sla_breaches || 0}`,
      '# HELP vuln_mgmt_email_sent_total Emails sent in last hour',
      '# TYPE vuln_mgmt_email_sent_total counter',
      ...emailStats.rows.map((r) => `vuln_mgmt_email_sent_total{trigger_type="${r.trigger_type}"} ${r.count}`),
    ];

    res.setHeader('Content-Type', 'text/plain; version=0.0.4');
    return res.send(lines.join('\n'));
  } catch (e) {
    return res.status(500).send(`# Error: ${e.message}`);
  }
});

// ─── Health endpoints ─────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), service: 'apepdcl-vuln-mgmt' });
});

app.get('/api/ready', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    return res.json({ status: 'ready', timestamp: new Date().toISOString() });
  } catch (err) {
    return res.status(503).json({ status: 'not_ready', message: err.message });
  }
});

// ─── Error handler ────────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  logger.error({ message: err.message, stack: err.stack, path: req.path });
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    logger.info({ message: 'Server started', port: PORT, env: process.env.NODE_ENV || 'development' });
    console.log(`
  ╔══════════════════════════════════════════════════════════════╗
  ║                                                              ║
  ║   APEPDCL Asset & Vulnerability Management System           ║
  ║   Server running on port ${PORT}                               ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝
    `);
  });
}

module.exports = app;
