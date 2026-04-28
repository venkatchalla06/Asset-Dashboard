const { pool } = require('../config/db');
const { sendNewCriticalAlert, sendTicketLifecycleNotification } = require('./emailService');

const nextTicketId = async () => {
  const year = new Date().getFullYear();
  const count = await pool.query('SELECT COUNT(*)::int AS count FROM vulnerability_tickets');
  return `VT-${year}-${String((count.rows[0]?.count || 0) + 1).padStart(5, '0')}`;
};

const createVulnTicket = async (vulnerabilityId, options = {}) => {
  const vulnRow = await pool.query(
    `SELECT v.*, a.id AS asset_db_id, a.owner_email, a.secondary_owner_email, a.owner_manager_email,
            a.business_unit, a.data, a.asset_id AS asset_ref
     FROM vulnerabilities v
     LEFT JOIN assets a ON a.id = v.asset_id
     WHERE v.id = $1
     LIMIT 1`,
    [vulnerabilityId]
  );
  if (!vulnRow.rows.length) return null;
  const v = vulnRow.rows[0];
  const exists = await pool.query('SELECT id FROM vulnerability_tickets WHERE vulnerability_id = $1 LIMIT 1', [vulnerabilityId]);
  if (exists.rows.length) return null;

  const ownerName = options.ownerName || v?.data?.ownerName || null;
  const ownerEmail = options.ownerEmail || v.owner_email || v?.data?.ownerEmail || null;
  const secondaryOwnerEmail = v.secondary_owner_email || v?.data?.secondaryOwnerEmail || null;
  const ticketId = await nextTicketId();
  const priority = v.severity === 'Critical' ? 'P1' : v.severity === 'High' ? 'P2' : 'P3';
  const inserted = await pool.query(
    `INSERT INTO vulnerability_tickets (
       ticket_id, vulnerability_id, asset_id, owner_name, owner_email, owner_mobile, title, description,
       priority, status, assignee_name, assignee_email, due_date
     ) VALUES (
       $1,$2,$3,$4,$5,$6,$7,$8,$9,'assigned',$10,$11,$12
     ) RETURNING *`,
    [
      ticketId,
      vulnerabilityId,
      v.asset_id || null,
      ownerName,
      ownerEmail,
      v?.data?.ownerMobile || null,
      `Auto-ticket: ${v.severity} vulnerability remediation`,
      `Created from new ${v.severity} finding (${v.cve || v.plugin_id || 'no-cve'})`,
      priority,
      ownerName,
      ownerEmail,
      v.sla_due_date || null,
    ]
  );

  const recipients = [ownerEmail, secondaryOwnerEmail].filter(Boolean);
  for (const recipient of recipients) {
    sendTicketLifecycleNotification(recipient, inserted.rows[0], v, 'created').catch(() => {});
    if (['Critical', 'High'].includes(v.severity)) {
      sendNewCriticalAlert(recipient, v).catch(() => {});
    }
  }
  return inserted.rows[0];
};

module.exports = {
  createVulnTicket,
};

