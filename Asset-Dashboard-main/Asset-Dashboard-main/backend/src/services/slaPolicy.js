// SLA policy engine — all SLA computation lives here.
// sla_due_date is stored; sla_status is derived at query time from sla_due_date.

const DEFAULT_SLA_DAYS = {
  public:   { critical: 1,  high: 10, medium: 15, low: 20 },
  internal: { critical: 1,  high: 15, medium: 30, low: 45 },
};
let slaDaysCache = JSON.parse(JSON.stringify(DEFAULT_SLA_DAYS));

// Seed from env var; merged with DB holidays at startup
const ENV_HOLIDAYS = String(process.env.SLA_HOLIDAYS || '')
  .split(',')
  .map((x) => x.trim())
  .filter(Boolean);

// In-memory holiday cache — populated from DB at startup, refreshed daily
let holidayCache = new Set(ENV_HOLIDAYS);
let cacheLoadedAt = 0;

const loadHolidaysFromDb = async (pool) => {
  try {
    const rows = await pool.query(`SELECT holiday_date::text FROM holiday_calendar`);
    const dbDates = rows.rows.map((r) => r.holiday_date.slice(0, 10));
    holidayCache = new Set([...ENV_HOLIDAYS, ...dbDates]);
    cacheLoadedAt = Date.now();
    console.log(`[SLAPolicy] Loaded ${holidayCache.size} holidays (${dbDates.length} from DB)`);
  } catch (e) {
    console.warn('[SLAPolicy] Could not load holidays from DB, using env var only:', e.message);
  }
};

const loadSlaConfigFromDb = async (pool) => {
  try {
    const result = await pool.query(`SELECT asset_type, severity, working_days FROM sla_config`);
    const next = JSON.parse(JSON.stringify(DEFAULT_SLA_DAYS));
    for (const row of result.rows) {
      const profile = row.asset_type === 'external' ? 'public' : 'internal';
      const sev = String(row.severity || '').toLowerCase();
      const days = Number(row.working_days);
      if (next[profile] && Number.isFinite(days) && days > 0) {
        next[profile][sev] = days;
      }
    }
    slaDaysCache = next;
    console.log('[SLAPolicy] SLA config cache refreshed from DB');
  } catch (e) {
    console.warn('[SLAPolicy] Could not load SLA config from DB, using defaults:', e.message);
  }
};

const dateOnly = (d) => new Date(d).toISOString().slice(0, 10);
const isWeekend = (d) => { const day = d.getDay(); return day === 0 || day === 6; };
const isHoliday = (d) => holidayCache.has(dateOnly(d));
const isBusinessDay = (d) => !isWeekend(d) && !isHoliday(d);
const addBusinessDays = (baseDate, daysToAdd) => {
  const due = new Date(baseDate);
  let remaining = Math.max(0, Number(daysToAdd) || 0);
  while (remaining > 0) {
    due.setDate(due.getDate() + 1);
    if (isBusinessDay(due)) remaining -= 1;
  }
  return due;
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
  const days = slaDaysCache[profile]?.[String(severity || '').toLowerCase()];
  if (!days) return null;
  const base = scanCompletedAt ? new Date(scanCompletedAt) : new Date();
  return addBusinessDays(base, days);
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

module.exports = {
  SLA_DAYS: DEFAULT_SLA_DAYS,
  DEFAULT_SLA_DAYS,
  computeSlaDeadline,
  getSlaStatus,
  daysUntilSla,
  enrichWithSlaStatus,
  loadHolidaysFromDb,
  loadSlaConfigFromDb,
};
