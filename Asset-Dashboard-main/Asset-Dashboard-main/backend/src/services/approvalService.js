const { pool } = require('../config/db');
const { sendApprovalRequest } = require('./emailService');

// Roles that can approve each action type
const APPROVER_ROLES = {
  accept_risk_critical_high: ['System Admin', 'CISO'],
  global_plugin_suppression: ['System Admin'],
  sla_extension: ['System Admin'],
  false_positive_critical: ['System Admin'],
};

const getApproverEmails = async (actionType) => {
  const roles = APPROVER_ROLES[actionType] || ['System Admin'];
  const result = await pool.query(
    `SELECT email FROM users WHERE role = ANY($1::text[]) AND is_active = TRUE`,
    [roles]
  );
  return result.rows.map((r) => r.email);
};

/**
 * Create a maker-checker approval request.
 * Returns the pending_approval record.
 */
const createApprovalRequest = async ({ actionType, entityType, entityId, requestedBy, requestedByName, payload }) => {
  const result = await pool.query(
    `INSERT INTO pending_approvals (action_type, entity_type, entity_id, requested_by, requested_by_name, payload, status)
     VALUES ($1,$2,$3,$4,$5,$6::jsonb,'pending')
     RETURNING *`,
    [actionType, entityType, entityId, requestedBy || null, requestedByName || null, JSON.stringify(payload || {})]
  );
  const approval = result.rows[0];

  // Notify approvers
  const approverEmails = await getApproverEmails(actionType);
  if (approverEmails.length) {
    sendApprovalRequest(approverEmails, approval).catch((e) =>
      console.error('[Approval] Email notification failed:', e.message)
    );
  }

  return approval;
};

/**
 * Approve a pending request.
 */
const approveRequest = async ({ approvalId, approverId, approverName, notes }) => {
  const result = await pool.query(
    `UPDATE pending_approvals
     SET status = 'approved', approver_id = $1, approver_name = $2, approval_notes = $3,
         approved_at = NOW(), updated_at = NOW()
     WHERE id = $4 AND status = 'pending'
     RETURNING *`,
    [approverId, approverName, notes || null, approvalId]
  );
  if (!result.rows.length) throw new Error('Approval not found or already processed');
  return result.rows[0];
};

/**
 * Reject a pending request.
 */
const rejectRequest = async ({ approvalId, approverId, approverName, notes }) => {
  const result = await pool.query(
    `UPDATE pending_approvals
     SET status = 'rejected', approver_id = $1, approver_name = $2, approval_notes = $3,
         approved_at = NOW(), updated_at = NOW()
     WHERE id = $4 AND status = 'pending'
     RETURNING *`,
    [approverId, approverName, notes || null, approvalId]
  );
  if (!result.rows.length) throw new Error('Approval not found or already processed');
  return result.rows[0];
};

/**
 * List pending approvals (for the approval queue UI).
 */
const getPendingApprovals = async (forUserId, forUserRole) => {
  const isAdmin = ['System Admin', 'CISO'].includes(forUserRole);
  if (!isAdmin) return [];

  const result = await pool.query(
    `SELECT pa.*, u.email as requester_email
     FROM pending_approvals pa
     LEFT JOIN users u ON u.id = pa.requested_by
     WHERE pa.status = 'pending' AND (pa.expires_at IS NULL OR pa.expires_at > NOW())
     ORDER BY pa.created_at DESC`
  );
  return result.rows;
};

/**
 * Expire stale pending approvals (called by daily cron).
 */
const expireStaleApprovals = async () => {
  const result = await pool.query(
    `UPDATE pending_approvals
     SET status = 'expired', updated_at = NOW()
     WHERE status = 'pending' AND expires_at < NOW()
     RETURNING id, requested_by, action_type`
  );
  console.log(`[Approval] Expired ${result.rows.length} stale approvals`);
  return result.rows;
};

module.exports = { createApprovalRequest, approveRequest, rejectRequest, getPendingApprovals, expireStaleApprovals };
