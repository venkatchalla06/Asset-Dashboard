const { pool } = require('../config/db');
const { createAuditLog } = require('../middleware/auditLogger');
const nessusService = require('../services/nessusService');
const { scanQueue } = require('../services/scanQueue');

const isIp = (v) => {
  if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(v)) return false;
  return v.split('.').every((octet) => {
    const n = Number(octet);
    return Number.isInteger(n) && n >= 0 && n <= 255;
  });
};
const isFqdn = (v) => /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(v);
const normalizeTarget = (v) => (v == null ? '' : String(v).trim());
const isCidr = (v) => {
  const m = /^(\d{1,3}(?:\.\d{1,3}){3})\/(\d{1,2})$/.exec(v);
  if (!m) return false;
  const prefix = Number(m[2]);
  return isIp(m[1]) && Number.isInteger(prefix) && prefix >= 0 && prefix <= 32;
};
const isMac = (v) => /^([0-9a-fA-F]{2}[:-]){5}[0-9a-fA-F]{2}$/.test(v);
const ipv4ToInt = (ip) => ip.split('.').reduce((acc, oct) => (acc * 256) + Number(oct), 0);
const isIpRange = (v) => {
  const m = /^(\d{1,3}(?:\.\d{1,3}){3})\s*-\s*(\d{1,3}(?:\.\d{1,3}){3})$/.exec(v);
  if (!m) return false;
  if (!isIp(m[1]) || !isIp(m[2])) return false;
  return ipv4ToInt(m[1]) <= ipv4ToInt(m[2]);
};
const dedupe = (arr) => [...new Set(arr)];

// ─── SSRF: check target against blocklist ─────────────────────────────────────
const isBlocklisted = async (targets) => {
  const result = await pool.query(
    `SELECT value FROM scan_target_blocklist WHERE is_active = TRUE`
  );
  const blocked = result.rows.map((r) => r.value.toLowerCase().trim());
  return targets.find((t) => blocked.includes(t.toLowerCase()));
};

// ─── Conflict detection: running/queued jobs overlapping targets ───────────────
const hasConflict = async (targets) => {
  const result = await pool.query(
    `SELECT id, scan_name FROM scan_jobs
     WHERE status IN ('launched','polling','ingesting','queued')
       AND (
         target_ips::jsonb ?| $1::text[]
         OR target_hostnames::jsonb ?| $1::text[]
       )
     LIMIT 1`,
    [targets]
  );
  return result.rows[0] || null;
};

// ─── Maintenance window check ─────────────────────────────────────────────────
const isInMaintenanceWindow = async (scheduledAt) => {
  const checkTime = scheduledAt ? new Date(scheduledAt) : new Date();
  const result = await pool.query(
    `SELECT title, starts_at, ends_at FROM maintenance_windows
     WHERE is_active = TRUE
       AND starts_at <= $1 AND ends_at >= $1
     LIMIT 1`,
    [checkTime.toISOString()]
  );
  return result.rows[0] || null;
};

// ─── Rate limit: active scans per user / global ───────────────────────────────
const MAX_PER_USER = Number(process.env.MAX_SCANS_PER_USER || 5);
const MAX_GLOBAL = Number(process.env.MAX_SCANS_GLOBAL || 20);

const checkRateLimits = async (userId) => {
  const [perUser, global] = await Promise.all([
    pool.query(
      `SELECT COUNT(*) FROM scan_jobs
       WHERE status IN ('launched','polling','ingesting') AND initiated_by = $1`,
      [userId]
    ),
    pool.query(
      `SELECT COUNT(*) FROM scan_jobs WHERE status IN ('launched','polling','ingesting')`
    ),
  ]);
  const userCount = parseInt(perUser.rows[0].count, 10);
  const globalCount = parseInt(global.rows[0].count, 10);
  if (userCount >= MAX_PER_USER) return `User limit reached (${MAX_PER_USER} active scans)`;
  if (globalCount >= MAX_GLOBAL) return `Global limit reached (${MAX_GLOBAL} concurrent scans)`;
  return null;
};

// ─── POST /api/scans/initiate ─────────────────────────────────────────────────
const initiateScan = async (req, res) => {
  try {
    const {
      targetIps = [], targetHostnames = [], assetIds = [],
      targetSubnets = [], targetRanges = [], targetMacs = [],
      policyId, scannerId, scanName, scheduleAt = null, scanType = 'unauthenticated', templateUuid = null,
    } = req.body;

    const targets = dedupe([
      ...targetIps.map(normalizeTarget).filter(Boolean),
      ...targetHostnames.map(normalizeTarget).filter(Boolean),
      ...targetSubnets.map(normalizeTarget).filter(Boolean),
      ...targetRanges.map(normalizeTarget).filter(Boolean),
      ...targetMacs.map(normalizeTarget).filter(Boolean),
    ]);

    if (!targets.length) return res.status(400).json({ success: false, message: 'At least one target is required' });
    const invalid = targets.find((t) => !isIp(t) && !isFqdn(t) && !isCidr(t) && !isIpRange(t) && !isMac(t));
    if (invalid) return res.status(400).json({ success: false, message: `Invalid target: ${invalid}` });
    if (!policyId) return res.status(400).json({ success: false, message: 'policyId is required' });

    const normalizedTargetIps = dedupe(targets.filter(isIp));
    const normalizedTargetHostnames = dedupe(targets.filter((t) => !isIp(t)));

    // SSRF blocklist check
    const blocked = await isBlocklisted(targets);
    if (blocked) return res.status(403).json({ success: false, message: `Target '${blocked}' is on the scan blocklist` });

    // Conflict detection
    const conflict = await hasConflict(targets);
    if (conflict) {
      return res.status(409).json({
        success: false,
        message: `Conflict: an active scan already covers these targets (scan: ${conflict.scan_name})`,
        conflictingJobId: conflict.id,
      });
    }

    // Maintenance window check
    const maintenanceWindow = await isInMaintenanceWindow(scheduleAt);
    if (maintenanceWindow) {
      return res.status(409).json({
        success: false,
        message: `Scheduled time falls within maintenance window: "${maintenanceWindow.title}" (${maintenanceWindow.starts_at} – ${maintenanceWindow.ends_at})`,
      });
    }

    // Rate limits
    const rateLimitErr = await checkRateLimits(req.user?.id);
    if (rateLimitErr) return res.status(429).json({ success: false, message: rateLimitErr });

    const generatedScanName = scanName || `Asset-Scan-${new Date().toISOString().slice(0, 10)}`;
    const launched = await nessusService.createAndLaunchScan({
      name: generatedScanName,
      policyId,
      scannerId,
      targets,
      scheduleAt,
      templateUuid,
    });

    const inserted = await pool.query(
      `INSERT INTO scan_jobs (
         nessus_scan_id, asset_ids, status, initiated_by, initiated_by_name,
         target_ips, target_hostnames, scan_name, policy_id, schedule_at, scanner, scan_type
       ) VALUES ($1,$2::jsonb,$3,$4,$5,$6::jsonb,$7::jsonb,$8,$9,$10,$11,$12)
       RETURNING *`,
      [
        String(launched.scanId),
        JSON.stringify(assetIds),
        scheduleAt ? 'scheduled' : 'launched',
        req.user?.id || null,
        `${req.user?.firstName || ''} ${req.user?.lastName || ''}`.trim() || req.user?.username || 'system',
        JSON.stringify(normalizedTargetIps),
        JSON.stringify(normalizedTargetHostnames),
        generatedScanName,
        String(policyId),
        scheduleAt ? new Date(scheduleAt) : null,
        'nessus',
        scanType,
      ]
    );

    const job = inserted.rows[0];
    if (!scheduleAt) {
      await scanQueue.add({ jobId: job.id, nessusScanId: job.nessus_scan_id });
    }

    await createAuditLog({
      action: 'SCAN_INITIATED',
      entityType: 'ScanJob',
      entityId: job.id,
      userId: req.user?.id,
      username: req.user?.username,
      userRole: req.user?.role,
      ipAddress: req.ip,
      description: `Initiated Nessus scan ${job.nessus_scan_id} (${generatedScanName}) — type: ${scanType}`,
      newValues: { jobId: job.id, nessusScanId: job.nessus_scan_id, targets, scanType },
    });

    return res.status(201).json({
      success: true,
      data: { jobId: job.id, nessusScanId: job.nessus_scan_id, status: job.status },
    });
  } catch (error) {
    const nessusApiUnavailable = error?.statusCode === 412
      && typeof error?.details?.error === 'string'
      && error.details.error.toLowerCase().includes('api is not available');
    if (nessusApiUnavailable) {
      return res.status(503).json({
        success: false,
        message: 'Nessus Essentials does not allow scan creation via API. Create the scan in the Nessus UI, then use POST /api/scans/link with the Nessus scan ID to register and launch it through this platform.',
        workaround: 'Use GET /api/scans/nessus-list to find existing Nessus scan IDs, then POST /api/scans/link to register one.',
        details: error.details,
        statusCode: error.statusCode,
      });
    }
    return res.status(500).json({
      success: false,
      message: error.message,
      details: error.details || null,
      statusCode: error.statusCode || null,
    });
  }
};

// ─── GET /api/scans/status/:jobId ─────────────────────────────────────────────
const getScanStatus = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM scan_jobs WHERE id = $1 LIMIT 1', [req.params.jobId]);
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Scan job not found' });
    const row = result.rows[0];
    return res.json({
      success: true,
      data: {
        id: row.id, nessusScanId: row.nessus_scan_id, status: row.status,
        scanName: row.scan_name, scanType: row.scan_type,
        createdAt: row.created_at, updatedAt: row.updated_at,
        startedAt: row.started_at, completedAt: row.completed_at,
        errorMessage: row.error_message,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── GET /api/scans/policies ──────────────────────────────────────────────────
const listPolicies = async (req, res) => {
  try {
    const response = await nessusService.listPolicies();
    return res.json({ success: true, data: response?.policies || [] });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── GET /api/scans/scanners ──────────────────────────────────────────────────
const listScanners = async (req, res) => {
  try {
    const response = await nessusService.getScanners();
    const online = (response?.scanners || []).filter((s) => s.status === 'on');
    return res.json({ success: true, data: online });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── GET /api/scans/history ───────────────────────────────────────────────────
const listScanJobs = async (req, res) => {
  try {
    const { limit = 100, page = 1 } = req.query;
    const lim = Math.min(500, Number(limit) || 100);
    const off = (Math.max(1, Number(page)) - 1) * lim;
    const rows = await pool.query(
      `SELECT sj.*,
         COUNT(v.id) FILTER (WHERE v.severity = 'Critical') AS critical_count,
         COUNT(v.id) FILTER (WHERE v.severity = 'High') AS high_count,
         COUNT(v.id) FILTER (WHERE v.severity = 'Medium') AS medium_count,
         COUNT(v.id) FILTER (WHERE v.severity = 'Low') AS low_count,
         COUNT(v.id) AS total_findings
       FROM scan_jobs sj
       LEFT JOIN vulnerabilities v ON v.scan_job_id = sj.id
       GROUP BY sj.id
       ORDER BY sj.created_at DESC
       LIMIT $1 OFFSET $2`,
      [lim, off]
    );
    return res.json({ success: true, data: rows.rows });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── GET /api/scans/health ────────────────────────────────────────────────────
const getNessusHealth = async (req, res) => {
  try {
    const live = await nessusService.getNessusHealth();
    const lastSync = await pool.query(
      `SELECT MAX(completed_at) AS last_sync FROM scan_jobs WHERE status = 'completed'`
    );
    return res.json({
      success: true,
      data: {
        ...live,
        lastSuccessfulSync: lastSync.rows[0]?.last_sync || null,
        configured: nessusService.isConfigured(),
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message, configured: nessusService.isConfigured() });
  }
};

// ─── GET /api/scans/delta?scanA=&scanB= ──────────────────────────────────────
const getScanDelta = async (req, res) => {
  try {
    const { scanA, scanB } = req.query;
    if (!scanA || !scanB) return res.status(400).json({ success: false, message: 'scanA and scanB job IDs required' });

    const [aFindings, bFindings] = await Promise.all([
      pool.query(`SELECT plugin_id, host_ip, port, protocol, severity, title, cve FROM vulnerabilities WHERE scan_job_id = $1`, [scanA]),
      pool.query(`SELECT plugin_id, host_ip, port, protocol, severity, title, cve FROM vulnerabilities WHERE scan_job_id = $1`, [scanB]),
    ]);

    const makeKey = (r) => `${r.plugin_id}|${r.host_ip}|${r.port}|${r.protocol}`;
    const aKeys = new Set(aFindings.rows.map(makeKey));
    const bKeys = new Set(bFindings.rows.map(makeKey));

    const newFindings = bFindings.rows.filter((r) => !aKeys.has(makeKey(r)));
    const resolvedFindings = aFindings.rows.filter((r) => !bKeys.has(makeKey(r)));

    return res.json({
      success: true,
      data: {
        scanA, scanB,
        new: newFindings,
        resolved: resolvedFindings,
        unchanged: bFindings.rows.length - newFindings.length,
      },
    });
  } catch (e) {
    return res.status(500).json({ success: false, message: e.message });
  }
};

// ─── GET /api/scans/:jobId/findings ──────────────────────────────────────────
const getScanFindings = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { page = 1, limit = 100, boundary = 'all', severity } = req.query;
    const lim = Math.min(1000, Math.max(1, Number(limit) || 100));
    const off = (Math.max(1, Number(page) || 1) - 1) * lim;

    const clauses = ['v.scan_job_id = $1'];
    const params = [jobId];

    if (boundary === 'internal') {
      clauses.push('COALESCE(v.is_public_facing, FALSE) = FALSE');
    } else if (boundary === 'external') {
      clauses.push('COALESCE(v.is_public_facing, FALSE) = TRUE');
    }

    if (severity) {
      params.push(String(severity));
      clauses.push(`v.severity = $${params.length}`);
    }

    const where = `WHERE ${clauses.join(' AND ')}`;
    const order = `
      ORDER BY
        CASE v.severity WHEN 'Critical' THEN 1 WHEN 'High' THEN 2 WHEN 'Medium' THEN 3 WHEN 'Low' THEN 4 ELSE 5 END,
        v.epss_score DESC NULLS LAST,
        v.last_seen DESC NULLS LAST
    `;

    const [count, rows] = await Promise.all([
      pool.query(`SELECT COUNT(*)::int AS total FROM vulnerabilities v ${where}`, params),
      pool.query(
        `
        SELECT
          v.id, v.plugin_id, v.plugin_name, v.severity, v.cve, v.title,
          v.host_ip, v.host_fqdn, v.port, v.protocol, v.status,
          v.epss_score, v.in_cisa_kev, v.is_public_facing, v.first_seen, v.last_seen,
          v.description, v.solution, v.see_also, v.plugin_output, v.risk_factor,
          v.cvss_v2_base_score, v.cvss_v3_base_score, v.cvss_v3_vector, v.exploit_available,
          a.asset_id AS asset_ref, a.hostname AS asset_hostname
        FROM vulnerabilities v
        LEFT JOIN assets a ON a.id = v.asset_id
        ${where}
        ${order}
        LIMIT $${params.length + 1} OFFSET $${params.length + 2}
        `,
        [...params, lim, off]
      ),
    ]);

    return res.json({
      success: true,
      data: rows.rows,
      pagination: {
        page: Math.max(1, Number(page) || 1),
        limit: lim,
        total: count.rows[0]?.total || 0,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── GET /api/scans/nessus-list ───────────────────────────────────────────────
const listNessusScans = async (req, res) => {
  try {
    const response = await nessusService.listScans();
    const scans = (response?.scans || []).map((s) => ({
      id: s.id,
      name: s.name,
      status: s.status,
      type: s.type,
      owner: s.owner,
      lastModified: s.last_modification_date
        ? new Date(s.last_modification_date * 1000).toISOString()
        : null,
    }));
    return res.json({ success: true, data: scans });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── POST /api/scans/link ─────────────────────────────────────────────────────
// Registers an existing Nessus scan (created via Nessus UI) into the platform.
// Optionally launches it before polling. Works on Nessus Essentials.
const linkExistingScan = async (req, res) => {
  try {
    const {
      nessusScanId,
      scanName,
      scanType = 'unauthenticated',
      assetIds = [],
      launch = false,
    } = req.body;

    if (!nessusScanId) {
      return res.status(400).json({ success: false, message: 'nessusScanId is required' });
    }

    // Verify the scan exists in Nessus
    let nessusScan;
    try {
      nessusScan = await nessusService.getScan(nessusScanId);
    } catch (e) {
      return res.status(404).json({
        success: false,
        message: `Nessus scan ${nessusScanId} not found or inaccessible: ${e.message}`,
      });
    }

    const nessusStatus = nessusScan?.info?.status || 'unknown';
    const resolvedName = scanName || nessusScan?.info?.name || `Scan-${nessusScanId}`;
    const targets = (nessusScan?.info?.targets || '').split(',').map((t) => t.trim()).filter(Boolean);
    const targetIps = targets.filter(isIp);
    const targetHostnames = targets.filter((t) => !isIp(t));

    // Check if already registered
    const existing = await pool.query(
      `SELECT id, status FROM scan_jobs WHERE nessus_scan_id = $1 AND status NOT IN ('completed','failed') LIMIT 1`,
      [String(nessusScanId)]
    );
    if (existing.rows.length) {
      return res.status(409).json({
        success: false,
        message: `Nessus scan ${nessusScanId} is already tracked by platform job ${existing.rows[0].id} (status: ${existing.rows[0].status})`,
        existingJobId: existing.rows[0].id,
      });
    }

    // Launch in Nessus if requested and not already running/completed
    const launchable = ['idle', 'stopped', 'paused'].includes(nessusStatus);
    if (launch && launchable) {
      await nessusService.launchScan(nessusScanId);
    }

    const finalStatus = (launch && launchable) ? 'launched' : 'launched';
    const scanAlreadyCompleted = nessusStatus === 'completed';

    const inserted = await pool.query(
      `INSERT INTO scan_jobs (
         nessus_scan_id, asset_ids, status, initiated_by, initiated_by_name,
         target_ips, target_hostnames, scan_name, scanner, scan_type
       ) VALUES ($1,$2::jsonb,$3,$4,$5,$6::jsonb,$7::jsonb,$8,$9,$10)
       RETURNING *`,
      [
        String(nessusScanId),
        JSON.stringify(assetIds),
        finalStatus,
        req.user?.id || null,
        `${req.user?.firstName || ''} ${req.user?.lastName || ''}`.trim() || req.user?.username || 'system',
        JSON.stringify(targetIps),
        JSON.stringify(targetHostnames),
        resolvedName,
        'nessus',
        scanType,
      ]
    );

    const job = inserted.rows[0];
    await scanQueue.add(
      { jobId: job.id, nessusScanId: String(nessusScanId), scanAlreadyCompleted },
      { attempts: 3, backoff: { type: 'exponential', delay: 30000 } }
    );

    await createAuditLog({
      action: 'SCAN_LINKED',
      entityType: 'ScanJob',
      entityId: job.id,
      userId: req.user?.id,
      username: req.user?.username,
      userRole: req.user?.role,
      ipAddress: req.ip,
      description: `Linked existing Nessus scan ${nessusScanId} (${resolvedName}) — nessus status: ${nessusStatus}`,
      newValues: { jobId: job.id, nessusScanId, nessusStatus, launched: launch && launchable },
    });

    return res.status(201).json({
      success: true,
      data: {
        jobId: job.id,
        nessusScanId: job.nessus_scan_id,
        status: job.status,
        nessusStatus,
        scanAlreadyCompleted,
        launched: launch && launchable,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  initiateScan, getScanStatus, listPolicies, listScanners,
  listScanJobs, getNessusHealth, getScanDelta,
  listNessusScans, linkExistingScan, getScanFindings,
};
