const { pool } = require('../config/db');
const { createAuditLog } = require('../middleware/auditLogger');
const { normalizeRole } = require('../middleware/auth');
const {
  sendOwnerResolvedAdminNotification,
  sendRescanClearedNotification,
  sendRescanStillPresentNotification,
} = require('../services/emailService');
const nessusService = require('../services/nessusService');
const { scanQueue } = require('../services/scanQueue');

const MANAGER_ROLES = ['admin', 'security_manager'];
const OWNER_ROLES   = ['asset_owner', 'sysadmin', 'telecom'];

// ─── POST /api/rescan-requests/tickets/:ticketId ──────────────────────────────
// R3/R4/R5 create a re-scan request after marking their ticket resolved
const createRescanRequest = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const role = normalizeRole(req.user?.role);

    const ticketRes = await pool.query(
      `SELECT vt.*, v.id AS vuln_id, v.cve, v.severity, v.host_ip, v.host_fqdn, v.title AS vuln_title
       FROM vulnerability_tickets vt
       LEFT JOIN vulnerabilities v ON v.id = vt.vulnerability_id
       WHERE vt.id = $1 LIMIT 1`,
      [ticketId]
    );
    if (!ticketRes.rows.length) return res.status(404).json({ success: false, message: 'Ticket not found' });
    const ticket = ticketRes.rows[0];

    // Ownership check for non-manager roles
    if (!MANAGER_ROLES.includes(role)) {
      const email = String(req.user?.email || '').toLowerCase();
      const own   = String(ticket.owner_email    || '').toLowerCase();
      const asn   = String(ticket.assignee_email || '').toLowerCase();
      if (!email || (email !== own && email !== asn)) {
        return res.status(403).json({ success: false, message: 'Access denied — not your ticket' });
      }
    }

    if (!['resolved', 'pending_validation'].includes(ticket.status)) {
      return res.status(400).json({ success: false, message: 'Ticket must be in resolved state before requesting a re-scan' });
    }

    // Guard: no duplicate pending request
    const existing = await pool.query(
      `SELECT 1 FROM rescan_requests WHERE ticket_id = $1 AND status IN ('pending','in_progress') LIMIT 1`,
      [ticketId]
    );
    if (existing.rows.length) {
      return res.status(409).json({ success: false, message: 'A re-scan request is already pending for this ticket' });
    }

    const inserted = await pool.query(
      `INSERT INTO rescan_requests (ticket_id, vulnerability_id, requested_by, status)
       VALUES ($1, $2, $3, 'pending') RETURNING *`,
      [ticketId, ticket.vuln_id, req.user.id]
    );

    // Move ticket to pending_validation
    await pool.query(
      `UPDATE vulnerability_tickets SET status = 'pending_validation', updated_at = NOW() WHERE id = $1`,
      [ticketId]
    );

    // Notify security managers / admins
    const adminRows = await pool.query(
      `SELECT email FROM users
       WHERE role IN ('System Admin','DEE/IT','AEE/IT','Security Analyst','Security Manager','CISO')
         AND is_active = TRUE AND COALESCE(email,'') <> ''`
    );
    sendOwnerResolvedAdminNotification(
      adminRows.rows.map((r) => r.email),
      ticket,
      { id: ticket.vuln_id, cve: ticket.cve, severity: ticket.severity, host_ip: ticket.host_ip, host_fqdn: ticket.host_fqdn }
    ).catch(() => {});

    await createAuditLog({
      action: 'RESCAN_REQUEST_CREATED',
      entityType: 'RescanRequest',
      entityId: inserted.rows[0].id,
      userId: req.user.id,
      username: req.user.username,
      userRole: req.user.role,
      ipAddress: req.ip,
      description: `Re-scan request created for ticket ${ticket.ticket_id}`,
    });

    return res.status(201).json({ success: true, data: inserted.rows[0] });
  } catch (e) {
    return res.status(500).json({ success: false, message: e.message });
  }
};

// ─── GET /api/rescan-requests ─────────────────────────────────────────────────
// R1/R2 see all; R3/R4/R5 see only their own requests
const listRescanRequests = async (req, res) => {
  try {
    const role = normalizeRole(req.user?.role);
    let rows;

    if (MANAGER_ROLES.includes(role)) {
      rows = await pool.query(
        `SELECT rr.*,
           vt.ticket_id, vt.owner_name, vt.owner_email, vt.status AS ticket_status,
           v.cve, v.severity, v.host_ip, v.title AS vuln_title,
           (ur.first_name || ' ' || ur.last_name) AS requested_by_name,
           (ue.first_name || ' ' || ue.last_name) AS executed_by_name
         FROM rescan_requests rr
         LEFT JOIN vulnerability_tickets vt ON vt.id = rr.ticket_id
         LEFT JOIN vulnerabilities v ON v.id = rr.vulnerability_id
         LEFT JOIN users ur ON ur.id = rr.requested_by
         LEFT JOIN users ue ON ue.id = rr.executed_by
         ORDER BY rr.created_at DESC`
      );
    } else {
      rows = await pool.query(
        `SELECT rr.*,
           vt.ticket_id, vt.owner_name, vt.owner_email, vt.status AS ticket_status,
           v.cve, v.severity, v.host_ip, v.title AS vuln_title,
           (ur.first_name || ' ' || ur.last_name) AS requested_by_name
         FROM rescan_requests rr
         LEFT JOIN vulnerability_tickets vt ON vt.id = rr.ticket_id
         LEFT JOIN vulnerabilities v ON v.id = rr.vulnerability_id
         LEFT JOIN users ur ON ur.id = rr.requested_by
         WHERE rr.requested_by = $1
         ORDER BY rr.created_at DESC`,
        [req.user.id]
      );
    }

    return res.json({ success: true, data: rows.rows });
  } catch (e) {
    return res.status(500).json({ success: false, message: e.message });
  }
};

// ─── POST /api/rescan-requests/:id/execute ────────────────────────────────────
// R1/R2 execute the pending request by launching Nessus re-scan
const executeRescan = async (req, res) => {
  try {
    const { id } = req.params;

    const reqRow = await pool.query(
      `SELECT rr.*, vt.ticket_id, vt.owner_email, vt.owner_name,
              v.host_ip, v.host_fqdn, v.scan_type, v.asset_id
       FROM rescan_requests rr
       JOIN vulnerability_tickets vt ON vt.id = rr.ticket_id
       LEFT JOIN vulnerabilities v ON v.id = rr.vulnerability_id
       WHERE rr.id = $1 LIMIT 1`,
      [id]
    );
    if (!reqRow.rows.length) return res.status(404).json({ success: false, message: 'Rescan request not found' });
    const rr = reqRow.rows[0];

    if (rr.status !== 'pending') {
      return res.status(400).json({ success: false, message: `Cannot execute: current status is '${rr.status}'` });
    }

    const target = rr.host_ip || rr.host_fqdn;
    if (!target) {
      return res.status(400).json({ success: false, message: 'Cannot execute re-scan: vulnerability has no host target' });
    }

    const policyId = Number(process.env.NESSUS_RESCAN_POLICY_ID || process.env.NESSUS_POLICY_ID || 1);
    const scanName = `Rescan-${rr.ticket_id}-${new Date().toISOString().slice(0, 10)}`;
    const launched = await nessusService.createAndLaunchScan({
      name: scanName,
      policyId,
      targets: [target],
    });

    const job = await pool.query(
      `INSERT INTO scan_jobs (
         nessus_scan_id, scanner, scan_name, policy_id, scan_type, asset_ids,
         target_ips, target_hostnames, status, initiated_by, initiated_by_name, started_at
       ) VALUES (
         $1,'nessus',$2,$3,$4,$5::jsonb,$6::jsonb,$7::jsonb,'launched',$8,$9,NOW()
       ) RETURNING *`,
      [
        String(launched.scanId),
        scanName,
        String(policyId),
        rr.scan_type || 'unauthenticated',
        JSON.stringify(rr.asset_id ? [rr.asset_id] : []),
        JSON.stringify(rr.host_ip ? [rr.host_ip] : []),
        JSON.stringify(rr.host_fqdn ? [rr.host_fqdn] : []),
        req.user.id,
        req.user.username || 'admin',
      ]
    );

    await scanQueue.add({ jobId: job.rows[0].id, nessusScanId: job.rows[0].nessus_scan_id });

    await pool.query(
      `UPDATE rescan_requests
       SET status = 'in_progress', executed_by = $1, executed_at = NOW(), rescan_job_id = $2, updated_at = NOW()
       WHERE id = $3`,
      [req.user.id, job.rows[0].id, id]
    );

    await pool.query(
      `UPDATE vulnerability_tickets SET status = 'pending_validation', updated_at = NOW() WHERE id = $1`,
      [rr.ticket_id]
    );

    await createAuditLog({
      action: 'RESCAN_EXECUTED',
      entityType: 'RescanRequest',
      entityId: id,
      userId: req.user.id,
      username: req.user.username,
      userRole: req.user.role,
      ipAddress: req.ip,
      description: `Re-scan request ${id} executed by ${req.user.username}; scan job ${job.rows[0].id}`,
    });

    return res.json({
      success: true,
      message: 'Re-scan executed and queued for ingestion.',
      data: {
        rescanRequestId: id,
        rescanJobId: job.rows[0].id,
        nessusScanId: job.rows[0].nessus_scan_id,
      },
    });
  } catch (e) {
    return res.status(500).json({ success: false, message: e.message });
  }
};

// ─── PATCH /api/rescan-requests/:id/complete ─────────────────────────────────
// R1/R2 record the re-scan result (cleared or still_present)
const completeRescan = async (req, res) => {
  try {
    const { id } = req.params;
    const { result, notes } = req.body;

    if (!['cleared', 'still_present'].includes(result)) {
      return res.status(400).json({ success: false, message: 'result must be "cleared" or "still_present"' });
    }

    const reqRow = await pool.query(
      `SELECT rr.*, vt.id AS ticket_uuid, vt.ticket_id, vt.owner_email, vt.owner_name
       FROM rescan_requests rr
       JOIN vulnerability_tickets vt ON vt.id = rr.ticket_id
       WHERE rr.id = $1 LIMIT 1`,
      [id]
    );
    if (!reqRow.rows.length) return res.status(404).json({ success: false, message: 'Rescan request not found' });
    const rr = reqRow.rows[0];

    if (rr.status !== 'in_progress') {
      return res.status(400).json({ success: false, message: `Can only complete an 'in_progress' re-scan (current: '${rr.status}')` });
    }

    await pool.query(
      `UPDATE rescan_requests SET status = 'done', result = $1, notes = $2, updated_at = NOW() WHERE id = $3`,
      [result, notes || null, id]
    );

    if (result === 'cleared') {
      await pool.query(
        `UPDATE vulnerability_tickets SET status = 'closed', updated_at = NOW() WHERE id = $1`,
        [rr.ticket_uuid]
      );
      if (rr.vulnerability_id) {
        await pool.query(
          `UPDATE vulnerabilities SET status = 'resolved', updated_at = NOW() WHERE id = $1`,
          [rr.vulnerability_id]
        );
      }
      sendRescanClearedNotification(rr.owner_email, rr, { id: rr.vulnerability_id, cve: null, severity: null }).catch(() => {});
    } else {
      await pool.query(
        `UPDATE vulnerability_tickets SET status = 'in_progress', updated_at = NOW() WHERE id = $1`,
        [rr.ticket_uuid]
      );
      if (rr.vulnerability_id) {
        await pool.query(
          `UPDATE vulnerabilities SET status = 'open', updated_at = NOW() WHERE id = $1`,
          [rr.vulnerability_id]
        );
      }
      sendRescanStillPresentNotification(rr.owner_email, rr, { id: rr.vulnerability_id }).catch(() => {});
    }

    await createAuditLog({
      action: 'RESCAN_COMPLETED',
      entityType: 'RescanRequest',
      entityId: id,
      userId: req.user.id,
      username: req.user.username,
      userRole: req.user.role,
      ipAddress: req.ip,
      description: `Re-scan ${id} completed: ${result}`,
    });

    return res.json({ success: true, message: `Re-scan recorded as '${result}'. Ticket ${result === 'cleared' ? 'closed' : 'reopened'}.` });
  } catch (e) {
    return res.status(500).json({ success: false, message: e.message });
  }
};

module.exports = { createRescanRequest, listRescanRequests, executeRescan, completeRescan };
