// SLA policy engine — all SLA computation lives here.
// sla_due_date is stored; sla_status is derived at query time from sla_due_date.

const SLA_DAYS = {
  public:   { critical: 7,  high: 10, medium: 20, low: 45 },
  internal: { critical: 14, high: 30, medium: 60, low: 90 },
};

/**
 * Compute the SLA deadline for a vulnerability.
 * @param {string} severity - 'critical'|'high'|'medium'|'low'
 * @param {boolean} isPublicFacing
 * @param {Date|string} scanCompletedAt - scan completion timestamp
 * @returns {Date|null}
 */
function computeSlaDeadline(severity, isPublicFacing, scanCompletedAt) {
  const profile = isPublicFacing ? 'public' : 'internal';
  const days = SLA_DAYS[profile]?.[String(severity || '').toLowerCase()];
  if (!days) return null;
  const base = scanCompletedAt ? new Date(scanCompletedAt) : new Date();
  const due = new Date(base);
  due.setDate(due.getDate() + days);
  return due;
}

/**
 * Derive current SLA status from the stored sla_due_date.
 * This is computed at query time so it is always accurate.
 * @param {Date|string|null} slaDueDate
 * @param {string} status - vulnerability status
 * @returns {'on_track'|'due_soon'|'overdue'|'closed'}
 */
function getSlaStatus(slaDueDate, status) {
  if (!slaDueDate || ['resolved', 'accepted_risk'].includes(String(status).toLowerCase())) {
    return 'closed';
  }
  const msRemaining = new Date(slaDueDate) - Date.now();
  const daysRemaining = Math.ceil(msRemaining / 86400000);
  if (daysRemaining > 5) return 'on_track';
  if (daysRemaining > 0) return 'due_soon';
  return 'overdue';
}

/**
 * Returns days remaining (negative = overdue).
 */
function daysUntilSla(slaDueDate) {
  if (!slaDueDate) return null;
  return Math.ceil((new Date(slaDueDate) - Date.now()) / 86400000);
}

/**
 * Given a vulnerability row, return computed sla_status.
 * Safe to call with raw DB row.
 */
function enrichWithSlaStatus(row) {
  return {
    ...row,
    sla_status: getSlaStatus(row.sla_due_date, row.status),
    sla_days_remaining: daysUntilSla(row.sla_due_date),
  };
}

module.exports = { SLA_DAYS, computeSlaDeadline, getSlaStatus, daysUntilSla, enrichWithSlaStatus };
