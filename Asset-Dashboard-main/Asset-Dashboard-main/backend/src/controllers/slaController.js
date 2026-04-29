const { pool } = require('../config/db');
const { normalizeRole } = require('../middleware/auth');
const { loadSlaConfigFromDb } = require('../services/slaPolicy');

const listBreached = async (req, res) => {
  try {
    const role = normalizeRole(req.user?.role);
    const ownerScoped = ['asset_owner', 'sysadmin', 'telecom'].includes(role);
    const params = [];
    const filters = [
      `t.status NOT IN ('resolved','closed','rejected')`,
      `t.due_date < NOW()`,
    ];
    if (ownerScoped && req.user?.email) {
      params.push(req.user.email);
      filters.push(`(t.owner_email = $${params.length} OR t.assignee_email = $${params.length})`);
    }
    const where = `WHERE ${filters.join(' AND ')}`;
    const rows = await pool.query(
      `SELECT t.*, v.severity, v.cve, v.title AS vulnerability_title, v.host_ip, v.host_fqdn
       FROM vulnerability_tickets t
       LEFT JOIN vulnerabilities v ON v.id = t.vulnerability_id
       ${where}
       ORDER BY t.due_date ASC`,
      params
    );
    return res.json({ success: true, data: rows.rows });
  } catch (e) {
    return res.status(500).json({ success: false, message: e.message });
  }
};

const listReport = async (req, res) => {
  try {
    const role = normalizeRole(req.user?.role);
    const ownerScoped = ['asset_owner', 'sysadmin', 'telecom'].includes(role);
    const params = [];
    const filters = [`t.status NOT IN ('resolved','closed','rejected')`];
    if (ownerScoped && req.user?.email) {
      params.push(req.user.email);
      filters.push(`(t.owner_email = $${params.length} OR t.assignee_email = $${params.length})`);
    }
    const where = `WHERE ${filters.join(' AND ')}`;
    const rows = await pool.query(
      `SELECT t.ticket_id, t.status, t.due_date, t.owner_name, t.owner_email, a.hostname AS asset,
              v.severity,
              CASE
                WHEN t.due_date < NOW() THEN 'overdue'
                WHEN t.due_date <= NOW() + INTERVAL '3 days' THEN 'due_soon'
                ELSE 'on_track'
              END AS sla_status
       FROM vulnerability_tickets t
       LEFT JOIN vulnerabilities v ON v.id = t.vulnerability_id
       LEFT JOIN assets a ON a.id = t.asset_id
       ${where}
       ORDER BY t.due_date ASC`,
      params
    );
    return res.json({ success: true, data: rows.rows });
  } catch (e) {
    return res.status(500).json({ success: false, message: e.message });
  }
};

const getSlaConfig = async (req, res) => {
  try {
    const rows = await pool.query(
      `SELECT asset_type, severity, working_days FROM sla_config ORDER BY asset_type, CASE severity WHEN 'Critical' THEN 1 WHEN 'High' THEN 2 WHEN 'Medium' THEN 3 WHEN 'Low' THEN 4 END`
    );
    return res.json({ success: true, data: rows.rows });
  } catch (e) {
    return res.status(500).json({ success: false, message: e.message });
  }
};

const updateSlaConfig = async (req, res) => {
  try {
    const { entries } = req.body;
    if (!Array.isArray(entries) || !entries.length) {
      return res.status(400).json({ success: false, message: 'entries[] required: [{asset_type, severity, working_days}]' });
    }
    for (const e of entries) {
      if (!['internal', 'external'].includes(e.asset_type)) return res.status(400).json({ success: false, message: `Invalid asset_type: ${e.asset_type}` });
      if (!['Critical', 'High', 'Medium', 'Low'].includes(e.severity)) return res.status(400).json({ success: false, message: `Invalid severity: ${e.severity}` });
      if (!Number.isInteger(Number(e.working_days)) || Number(e.working_days) < 1) return res.status(400).json({ success: false, message: `working_days must be positive integer` });
      await pool.query(
        `INSERT INTO sla_config (asset_type, severity, working_days) VALUES ($1,$2,$3)
         ON CONFLICT (asset_type, severity) DO UPDATE SET working_days = EXCLUDED.working_days`,
        [e.asset_type, e.severity, Number(e.working_days)]
      );
    }
    await loadSlaConfigFromDb(pool);
    const rows = await pool.query(`SELECT asset_type, severity, working_days FROM sla_config ORDER BY asset_type, CASE severity WHEN 'Critical' THEN 1 WHEN 'High' THEN 2 WHEN 'Medium' THEN 3 WHEN 'Low' THEN 4 END`);
    return res.json({ success: true, data: rows.rows });
  } catch (e) {
    return res.status(500).json({ success: false, message: e.message });
  }
};

module.exports = { listBreached, listReport, getSlaConfig, updateSlaConfig };

