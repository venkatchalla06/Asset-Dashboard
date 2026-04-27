const { pool } = require('../config/db');
const { createAuditLog } = require('../middleware/auditLogger');

// ─── Maintenance windows ───────────────────────────────────────────────────────
const listMaintenanceWindows = async (req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM maintenance_windows ORDER BY starts_at DESC`);
    return res.json({ success: true, data: result.rows });
  } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
};

const createMaintenanceWindow = async (req, res) => {
  try {
    const { title, startsAt, endsAt, reason } = req.body;
    if (!title || !startsAt || !endsAt) return res.status(400).json({ success: false, message: 'title, startsAt, endsAt required' });
    const r = await pool.query(
      `INSERT INTO maintenance_windows (title, starts_at, ends_at, reason) VALUES ($1,$2,$3,$4) RETURNING *`,
      [title, new Date(startsAt), new Date(endsAt), reason || null]
    );
    await createAuditLog({ action: 'MW_CREATED', entityType: 'MaintenanceWindow', entityId: r.rows[0].id,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role, ipAddress: req.ip,
      description: `Created maintenance window: ${title}` });
    return res.status(201).json({ success: true, data: r.rows[0] });
  } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
};

const updateMaintenanceWindow = async (req, res) => {
  try {
    const { title, startsAt, endsAt, reason, isActive } = req.body;
    const r = await pool.query(
      `UPDATE maintenance_windows SET title = COALESCE($1,title), starts_at = COALESCE($2,starts_at),
       ends_at = COALESCE($3,ends_at), reason = COALESCE($4,reason),
       is_active = COALESCE($5,is_active) WHERE id = $6 RETURNING *`,
      [title, startsAt ? new Date(startsAt) : null, endsAt ? new Date(endsAt) : null, reason, isActive, req.params.id]
    );
    return res.json({ success: true, data: r.rows[0] });
  } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
};

const deleteMaintenanceWindow = async (req, res) => {
  try {
    await pool.query(`UPDATE maintenance_windows SET is_active = FALSE WHERE id = $1`, [req.params.id]);
    return res.json({ success: true });
  } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
};

// ─── Scan target blocklist ─────────────────────────────────────────────────────
const listBlocklist = async (req, res) => {
  try {
    const r = await pool.query(`SELECT * FROM scan_target_blocklist WHERE is_active = TRUE ORDER BY created_at DESC`);
    return res.json({ success: true, data: r.rows });
  } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
};

const addToBlocklist = async (req, res) => {
  try {
    const { targetType, value, reason } = req.body;
    if (!targetType || !value) return res.status(400).json({ success: false, message: 'targetType and value required' });
    const r = await pool.query(
      `INSERT INTO scan_target_blocklist (target_type, value, reason) VALUES ($1,$2,$3) ON CONFLICT (value) DO NOTHING RETURNING *`,
      [targetType, value, reason || null]
    );
    return res.status(201).json({ success: true, data: r.rows[0] });
  } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
};

const removeFromBlocklist = async (req, res) => {
  try {
    await pool.query(`UPDATE scan_target_blocklist SET is_active = FALSE WHERE id = $1`, [req.params.id]);
    return res.json({ success: true });
  } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
};

// ─── Notification preferences ──────────────────────────────────────────────────
const getNotificationPrefs = async (req, res) => {
  try {
    const r = await pool.query(`SELECT * FROM user_notification_prefs WHERE user_id = $1`, [req.user?.id]);
    return res.json({ success: true, data: r.rows[0] || null });
  } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
};

const updateNotificationPrefs = async (req, res) => {
  try {
    const { scanCompletion, newCritical, slaDueSoon, slaBreach, regressionAlert, scanFailure,
      deliveryMode, cvssThreshold, mutedAssets, mutedSeverities } = req.body;
    const r = await pool.query(
      `INSERT INTO user_notification_prefs (user_id, scan_completion, new_critical, sla_due_soon, sla_breach,
         regression_alert, scan_failure, delivery_mode, cvss_threshold, muted_assets, muted_severities)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11::jsonb)
       ON CONFLICT (user_id) DO UPDATE SET
         scan_completion = EXCLUDED.scan_completion, new_critical = EXCLUDED.new_critical,
         sla_due_soon = EXCLUDED.sla_due_soon, sla_breach = EXCLUDED.sla_breach,
         regression_alert = EXCLUDED.regression_alert, scan_failure = EXCLUDED.scan_failure,
         delivery_mode = EXCLUDED.delivery_mode, cvss_threshold = EXCLUDED.cvss_threshold,
         muted_assets = EXCLUDED.muted_assets, muted_severities = EXCLUDED.muted_severities,
         updated_at = NOW()
       RETURNING *`,
      [req.user?.id, scanCompletion ?? true, newCritical ?? true, slaDueSoon ?? true, slaBreach ?? true,
       regressionAlert ?? true, scanFailure ?? true, deliveryMode || 'immediate', cvssThreshold || 0,
       JSON.stringify(mutedAssets || []), JSON.stringify(mutedSeverities || [])]
    );
    return res.json({ success: true, data: r.rows[0] });
  } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
};

// ─── Email audit log ──────────────────────────────────────────────────────────
const getEmailAuditLog = async (req, res) => {
  try {
    const { page = 1, limit = 50, triggerType } = req.query;
    const off = (Math.max(1, Number(page)) - 1) * Math.min(200, Number(limit) || 50);
    const where = triggerType ? `WHERE trigger_type = $3` : '';
    const params = triggerType ? [Math.min(200, Number(limit) || 50), off, triggerType] : [Math.min(200, Number(limit) || 50), off];
    const r = await pool.query(
      `SELECT * FROM email_audit_log ${where} ORDER BY sent_at DESC LIMIT $1 OFFSET $2`,
      params
    );
    return res.json({ success: true, data: r.rows });
  } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
};

// ─── Compliance mappings ───────────────────────────────────────────────────────
const listComplianceMappings = async (req, res) => {
  try {
    const r = await pool.query(`SELECT * FROM compliance_mappings ORDER BY framework, control_id`);
    return res.json({ success: true, data: r.rows });
  } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
};

// ─── Compliance posture summary ────────────────────────────────────────────────
const getCompliancePosture = async (req, res) => {
  try {
    const frameworks = await pool.query(`SELECT DISTINCT framework FROM compliance_mappings ORDER BY framework`);
    const posture = [];

    for (const { framework } of frameworks.rows) {
      const openHighCrit = await pool.query(
        `SELECT COUNT(*) FROM vulnerabilities
         WHERE false_positive = FALSE
           AND status NOT IN ('resolved','accepted_risk')
           AND severity IN ('Critical','High')
           AND compliance_tags::text LIKE $1`,
        [`%${framework}%`]
      );
      const total = await pool.query(
        `SELECT COUNT(*) FROM vulnerabilities WHERE compliance_tags::text LIKE $1 AND false_positive = FALSE`,
        [`%${framework}%`]
      );
      posture.push({
        framework,
        openHighCritical: parseInt(openHighCrit.rows[0].count, 10),
        totalFindings: parseInt(total.rows[0].count, 10),
      });
    }

    return res.json({ success: true, data: posture });
  } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
};

module.exports = {
  listMaintenanceWindows, createMaintenanceWindow, updateMaintenanceWindow, deleteMaintenanceWindow,
  listBlocklist, addToBlocklist, removeFromBlocklist,
  getNotificationPrefs, updateNotificationPrefs,
  getEmailAuditLog, listComplianceMappings, getCompliancePosture,
};
