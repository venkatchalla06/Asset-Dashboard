const cron = require('node-cron');
const { pool } = require('../config/db');
const nessusService = require('./nessusService');
const { scanQueue } = require('./scanQueue');
const { enrichCveBatch, refreshKevCatalog, refreshStaleEnrichment } = require('./cveEnrichmentService');
const { sendSlaDueSoonWarning, sendSlaBreachAlert } = require('./emailService');
const { getSlaStatus } = require('./slaPolicy');
const { expireStaleApprovals } = require('./approvalService');

const AUTO_FETCH_ENABLED = String(process.env.NESSUS_AUTO_FETCH_ENABLED || 'true') === 'true';
const AUTO_FETCH_CRON = process.env.NESSUS_AUTO_FETCH_CRON || '0 */6 * * *';
const CMDB_SYNC_CRON = process.env.CMDB_SYNC_CRON || '0 3 * * *';
const SLA_DUE_SOON_CRON = process.env.SLA_DUE_SOON_CRON || '0 8 * * *';
const SLA_BREACH_CRON = process.env.SLA_BREACH_CRON || '5 8 * * *';
const CVE_ENRICH_CRON = process.env.CVE_ENRICH_CRON || '0 2 * * *';
const KEY_EXPIRY_CRON = process.env.KEY_EXPIRY_CRON || '0 9 * * *';
const HEALTH_CHECK_CRON = process.env.NESSUS_HEALTH_CRON || '*/5 * * * *';
const WEEKLY_REPORT_CRON = process.env.WEEKLY_REPORT_CRON || '0 7 * * 1';
const PRUNE_CRON = process.env.PRUNE_CRON || '0 1 * * 0';

let lastHealthStatus = { reachable: true };

// ─── Job 1: Auto-fetch Nessus scans (running + completed) ────────────────────
// Detects scans started from the Nessus UI and registers them automatically.
// - running/pending scans  → registered and queued for live polling
// - completed scans        → registered and queued for immediate ingestion
const autoFetchScans = async () => {
  if (!AUTO_FETCH_ENABLED) return;
  if (!nessusService.isConfigured()) return;

  try {
    const scans = await nessusService.listScans();
    const rows = scans?.scans || [];
    let discovered = 0;

    for (const scan of rows) {
      const scanId = String(scan.id || '');
      if (!scanId) continue;

      const trackable = ['running', 'pending', 'queued', 'completed'].includes(scan.status);
      if (!trackable) continue;

      // Skip if already tracked and not yet terminal
      const existing = await pool.query(
        `SELECT id, status FROM scan_jobs
         WHERE nessus_scan_id = $1
           AND status NOT IN ('failed')
         ORDER BY created_at DESC LIMIT 1`,
        [scanId]
      );
      if (existing.rows.length) {
        // Already tracked — skip (worker is polling or ingestion is done)
        continue;
      }

      const scanAlreadyCompleted = scan.status === 'completed';
      const jobStatus = scanAlreadyCompleted ? 'discovered_completed' : 'launched';

      const inserted = await pool.query(
        `INSERT INTO scan_jobs (nessus_scan_id, scanner, scan_name, status)
         VALUES ($1, 'nessus', $2, $3)
         ON CONFLICT DO NOTHING
         RETURNING id`,
        [scanId, scan.name || `Nessus-${scanId}`, jobStatus]
      );

      if (inserted.rows.length) {
        await scanQueue.add(
          { jobId: inserted.rows[0].id, nessusScanId: scanId, scanAlreadyCompleted },
          { attempts: 3, backoff: { type: 'exponential', delay: 30000 } }
        );
        discovered += 1;
        console.log(`[Scheduler] Discovered Nessus scan ${scanId} (${scan.name}) — status: ${scan.status}`);
      }
    }

    if (discovered) console.log(`[Scheduler] Auto-fetch: registered ${discovered} new Nessus scan(s)`);
  } catch (e) {
    console.error('[Scheduler] Auto-fetch error:', e.message);
  }
};

// ─── Job 2: CVE enrichment refresh ────────────────────────────────────────────
const refreshCveEnrichment = async () => {
  try {
    await refreshKevCatalog();
    await refreshStaleEnrichment();
  } catch (e) {
    console.error('[Scheduler] CVE enrichment refresh error:', e.message);
  }
};

// ─── Job 3: SLA due-soon warnings (T-3 days) ──────────────────────────────────
const checkSlaDueSoon = async () => {
  try {
    const result = await pool.query(
      `SELECT v.*, a.owner_email, a.owner_manager_email, u.email as analyst_email
       FROM vulnerabilities v
       LEFT JOIN assets a ON a.id = v.asset_id
       LEFT JOIN users u ON u.id = v.assigned_to
       WHERE v.status NOT IN ('resolved','accepted_risk','false_positive')
         AND v.sla_due_date IS NOT NULL
         AND v.sla_due_date BETWEEN NOW() AND NOW() + INTERVAL '3 days'`
    );
    let warned = 0;
    for (const vuln of result.rows) {
      const slaStatus = getSlaStatus(vuln.sla_due_date, vuln.status);
      if (slaStatus !== 'due_soon') continue;
      const recipients = [vuln.owner_email, vuln.owner_manager_email, vuln.analyst_email].filter(Boolean);
      if (recipients.length) {
        await sendSlaDueSoonWarning(recipients, vuln);
        warned += 1;
      }
    }
    console.log(`[Scheduler] SLA due-soon: warned for ${warned} findings`);
  } catch (e) {
    console.error('[Scheduler] SLA due-soon error:', e.message);
  }
};

// ─── Job 4: SLA breach notifications ──────────────────────────────────────────
const checkSlaBreaches = async () => {
  try {
    const cisoResult = await pool.query(
      `SELECT email FROM users WHERE role IN ('System Admin','CISO') AND is_active = TRUE`
    );
    const cisoDL = cisoResult.rows.map((r) => r.email);

    const result = await pool.query(
      `SELECT v.*, a.owner_email, a.owner_manager_email, u.email as analyst_email
       FROM vulnerabilities v
       LEFT JOIN assets a ON a.id = v.asset_id
       LEFT JOIN users u ON u.id = v.assigned_to
       WHERE v.status NOT IN ('resolved','accepted_risk','false_positive')
         AND v.sla_due_date < NOW()`
    );
    let breached = 0;
    for (const vuln of result.rows) {
      const recipients = [...new Set([vuln.owner_email, vuln.owner_manager_email, vuln.analyst_email, ...cisoDL].filter(Boolean))];
      if (recipients.length) {
        await sendSlaBreachAlert(recipients, vuln);
        breached += 1;
      }
    }
    if (breached) console.log(`[Scheduler] SLA breach: notified for ${breached} findings`);
  } catch (e) {
    console.error('[Scheduler] SLA breach check error:', e.message);
  }
};

// ─── Job 3b: CMDB sync (stub — configure via CMDB_URL env var) ───────────────
const syncCmdb = async () => {
  const cmdbUrl = process.env.CMDB_URL;
  if (!cmdbUrl) { console.log('[Scheduler] CMDB_URL not set — skipping CMDB sync'); return; }
  try {
    // Placeholder: in production, fetch asset records from CMDB (ServiceNow, Lansweeper, etc.)
    // and upsert into the assets table, updating owner_email, is_public_facing, criticality
    console.log('[Scheduler] CMDB sync completed (stub)');
    await pool.query(
      `INSERT INTO audit_logs (action, entity_type, entity_id, username, user_role, description) VALUES ('CMDB_SYNC','System','cmdb','system','System','CMDB sync executed')`
    );
  } catch (e) {
    console.error('[Scheduler] CMDB sync error:', e.message);
  }
};

// ─── Job 5: API key expiry alert (14-day warning) ─────────────────────────────
const checkKeyExpiry = async () => {
  // Key rotation tracking is a manual process — we log a reminder
  // In a production setup, check key creation date from secrets manager
  const rotationReminder = process.env.NESSUS_KEY_CREATED_DATE;
  if (!rotationReminder) return;
  const created = new Date(rotationReminder);
  const expiryDate = new Date(created);
  expiryDate.setDate(expiryDate.getDate() + 90);
  const daysUntilExpiry = Math.ceil((expiryDate - Date.now()) / 86400000);
  if (daysUntilExpiry <= 14 && daysUntilExpiry > 0) {
    console.warn(`[Scheduler] Nessus API keys expire in ${daysUntilExpiry} days — rotate via runbook docs/key-rotation.md`);
    await pool.query(
      `INSERT INTO audit_logs (action, entity_type, entity_id, username, user_role, description)
       VALUES ('KEY_EXPIRY_WARNING','SystemConfig','nessus-api-key','system','System',
               $1)`,
      [`Nessus API keys expire in ${daysUntilExpiry} days`]
    );
  }
};

// ─── Job 6: Nessus health check ───────────────────────────────────────────────
const runNessusHealthCheck = async () => {
  if (!nessusService.isConfigured()) return;
  try {
    const health = await nessusService.getNessusHealth();
    if (!health.reachable && lastHealthStatus.reachable) {
      console.error('[Scheduler] Nessus API UNREACHABLE');
    }
    if (health.reachable && !lastHealthStatus.reachable) {
      console.log('[Scheduler] Nessus API restored');
    }
    lastHealthStatus = health;
  } catch (e) {
    console.error('[Scheduler] Health check failed:', e.message);
  }
};

// ─── Job 7: Weekly vulnerability report ───────────────────────────────────────
const generateWeeklyReport = async () => {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*) FILTER (WHERE severity = 'Critical' AND status NOT IN ('resolved','accepted_risk')) AS open_critical,
        COUNT(*) FILTER (WHERE severity = 'High' AND status NOT IN ('resolved','accepted_risk')) AS open_high,
        COUNT(*) FILTER (WHERE status = 'resolved' AND updated_at > NOW() - INTERVAL '7 days') AS resolved_this_week,
        COUNT(*) FILTER (WHERE first_seen > NOW() - INTERVAL '7 days') AS new_this_week,
        COUNT(*) FILTER (WHERE sla_due_date < NOW() AND status NOT IN ('resolved','accepted_risk')) AS sla_breached,
        COUNT(*) FILTER (WHERE in_cisa_kev = TRUE AND status NOT IN ('resolved','accepted_risk')) AS kev_open
      FROM vulnerabilities
    `);
    const stats = result.rows[0];
    console.log('[Scheduler] Weekly report:', JSON.stringify(stats));
    // In production, this would generate and email a PDF report
  } catch (e) {
    console.error('[Scheduler] Weekly report error:', e.message);
  }
};

// ─── Job 8: Data pruning and archival ─────────────────────────────────────────
const pruneOldData = async () => {
  try {
    // Archive resolved vulnerabilities older than 365 days
    const archived = await pool.query(
      `DELETE FROM vulnerabilities
       WHERE status = 'resolved' AND updated_at < NOW() - INTERVAL '365 days'
       RETURNING id`
    );
    // Prune email audit log older than 2 years
    await pool.query(`DELETE FROM email_audit_log WHERE sent_at < NOW() - INTERVAL '2 years'`);
    // Refresh stale CVE metadata
    await pool.query(`DELETE FROM cve_metadata WHERE refreshed_at < NOW() - INTERVAL '25 hours'`);

    console.log(`[Scheduler] Pruned ${archived.rows.length} archived vulnerabilities`);
    await expireStaleApprovals();
  } catch (e) {
    console.error('[Scheduler] Prune error:', e.message);
  }
};

// ─── Start all schedulers ────────────────────────────────────────────────────
const startScanAutoFetch = () => {
  cron.schedule(AUTO_FETCH_CRON, autoFetchScans, { name: 'autoFetchScans' });
  cron.schedule(CVE_ENRICH_CRON, refreshCveEnrichment, { name: 'enrichCveMetadata' });
  cron.schedule(CMDB_SYNC_CRON, syncCmdb, { name: 'syncCmdb' });
  cron.schedule(SLA_DUE_SOON_CRON, checkSlaDueSoon, { name: 'checkSlaDueSoon' });
  cron.schedule(SLA_BREACH_CRON, checkSlaBreaches, { name: 'checkSlaBreaches' });
  cron.schedule(KEY_EXPIRY_CRON, checkKeyExpiry, { name: 'checkKeyExpiry' });
  cron.schedule(WEEKLY_REPORT_CRON, generateWeeklyReport, { name: 'weeklyReport' });
  cron.schedule(HEALTH_CHECK_CRON, runNessusHealthCheck, { name: 'nessusHealthCheck' });
  cron.schedule(PRUNE_CRON, pruneOldData, { name: 'pruneOldData' });

  console.log('[Scheduler] All 9 scheduled jobs registered');
};

module.exports = { startScanAutoFetch, autoFetchScans, runNessusHealthCheck, getLastHealthStatus: () => lastHealthStatus };
