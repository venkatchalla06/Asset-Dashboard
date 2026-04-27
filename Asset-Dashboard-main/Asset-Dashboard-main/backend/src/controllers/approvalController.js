const { pool } = require('../config/db');
const { createAuditLog } = require('../middleware/auditLogger');
const { getPendingApprovals, approveRequest, rejectRequest } = require('../services/approvalService');
const { normalizeRole } = require('../middleware/auth');

// ─── GET /api/approvals ───────────────────────────────────────────────────────
const listApprovals = async (req, res) => {
  try {
    const approvals = await getPendingApprovals(req.user?.id, req.user?.role);
    return res.json({ success: true, data: approvals });
  } catch (e) {
    return res.status(500).json({ success: false, message: e.message });
  }
};

// ─── PUT /api/approvals/:id/approve ──────────────────────────────────────────
const approveAction = async (req, res) => {
  try {
    const { notes } = req.body;
    const role = normalizeRole(req.user?.role);
    if (!['admin', 'ciso'].includes(role)) {
      return res.status(403).json({ success: false, message: 'Only admin or CISO can approve requests' });
    }

    const approval = await approveRequest({
      approvalId: req.params.id,
      approverId: req.user?.id,
      approverName: `${req.user?.firstName || ''} ${req.user?.lastName || ''}`.trim(),
      notes,
    });

    // Apply the approved action
    await applyApproval(approval);

    await createAuditLog({
      action: 'APPROVAL_APPROVED', entityType: 'PendingApproval', entityId: req.params.id,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role, ipAddress: req.ip,
      description: `Approved ${approval.action_type} for ${approval.entity_type} ${approval.entity_id}`,
    });

    return res.json({ success: true, data: approval });
  } catch (e) {
    return res.status(400).json({ success: false, message: e.message });
  }
};

// ─── PUT /api/approvals/:id/reject ────────────────────────────────────────────
const rejectAction = async (req, res) => {
  try {
    const { notes } = req.body;
    const approval = await rejectRequest({
      approvalId: req.params.id,
      approverId: req.user?.id,
      approverName: `${req.user?.firstName || ''} ${req.user?.lastName || ''}`.trim(),
      notes,
    });

    await createAuditLog({
      action: 'APPROVAL_REJECTED', entityType: 'PendingApproval', entityId: req.params.id,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role, ipAddress: req.ip,
      description: `Rejected ${approval.action_type}: ${notes || 'no reason given'}`,
    });

    return res.json({ success: true, data: approval });
  } catch (e) {
    return res.status(400).json({ success: false, message: e.message });
  }
};

// Apply the effect of an approved action
const applyApproval = async (approval) => {
  const { action_type, entity_type, entity_id, payload } = approval;

  if (action_type === 'accept_risk_critical_high') {
    await pool.query(
      `UPDATE vulnerabilities SET status = 'accepted_risk', accepted_risk_reason = $1, updated_at = NOW() WHERE id = $2`,
      [payload?.reason || 'Approved by admin', entity_id]
    );
  } else if (action_type === 'sla_extension') {
    await pool.query(
      `UPDATE vulnerabilities
       SET sla_due_date = $1, sla_extension_reason = $2, sla_extended_by = $3, updated_at = NOW()
       WHERE id = $4`,
      [payload?.newDueDate, payload?.reason, approval.approver_id, entity_id]
    );
  } else if (action_type === 'global_plugin_suppression') {
    await pool.query(
      `INSERT INTO vuln_suppressions (plugin_id, reason, scope, created_by, approved_by)
       VALUES ($1,$2,'global',$3,$4) ON CONFLICT DO NOTHING`,
      [payload?.pluginId || entity_id, payload?.reason, approval.requested_by, approval.approver_id]
    );
  } else if (action_type === 'false_positive_critical') {
    await pool.query(
      `UPDATE vulnerabilities SET false_positive = TRUE, false_positive_reason = $1, false_positive_by = $2, updated_at = NOW() WHERE id = $3`,
      [payload?.reason, approval.requested_by, entity_id]
    );
  }
};

module.exports = { listApprovals, approveAction, rejectAction };
