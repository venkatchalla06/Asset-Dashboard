'use strict';

const {
  SLA_DAYS,
  computeSlaDeadline,
  getSlaStatus,
  daysUntilSla,
  enrichWithSlaStatus,
} = require('../../services/slaPolicy');

// ─── computeSlaDeadline ───────────────────────────────────────────────────────

describe('computeSlaDeadline', () => {
  const base = new Date('2025-01-01T00:00:00.000Z');

  test.each([
    ['critical', true,  7],
    ['high',     true, 10],
    ['medium',   true, 20],
    ['low',      true, 45],
    ['critical', false, 14],
    ['high',     false, 30],
    ['medium',   false, 60],
    ['low',      false, 90],
  ])('%s / public=%s → +%d days', (severity, isPublic, expectedDays) => {
    const due = computeSlaDeadline(severity, isPublic, base);
    expect(due).toBeInstanceOf(Date);
    const diffDays = Math.round((due - base) / 86400000);
    expect(diffDays).toBe(expectedDays);
  });

  test('returns null for Informational severity', () => {
    expect(computeSlaDeadline('informational', false, base)).toBeNull();
  });

  test('returns null for unknown severity', () => {
    expect(computeSlaDeadline('unknown', false, base)).toBeNull();
  });

  test('returns null when severity is empty string', () => {
    expect(computeSlaDeadline('', false, base)).toBeNull();
  });

  test('uses current date when scanCompletedAt is omitted', () => {
    const before = Date.now();
    const due = computeSlaDeadline('critical', true, null);
    const after = Date.now();
    expect(due).toBeInstanceOf(Date);
    // should be ~7 days from now
    expect(due.getTime()).toBeGreaterThanOrEqual(before + 6 * 86400000);
    expect(due.getTime()).toBeLessThanOrEqual(after + 8 * 86400000);
  });

  test('severity matching is case-insensitive', () => {
    const due1 = computeSlaDeadline('Critical', true, base);
    const due2 = computeSlaDeadline('CRITICAL', true, base);
    expect(due1).toEqual(due2);
  });
});

// ─── SLA_DAYS constant ────────────────────────────────────────────────────────

describe('SLA_DAYS', () => {
  test('public critical is 7 days', () => expect(SLA_DAYS.public.critical).toBe(7));
  test('internal critical is 14 days', () => expect(SLA_DAYS.internal.critical).toBe(14));
  test('public low is 45 days', () => expect(SLA_DAYS.public.low).toBe(45));
  test('internal low is 90 days', () => expect(SLA_DAYS.internal.low).toBe(90));
});

// ─── getSlaStatus ─────────────────────────────────────────────────────────────

describe('getSlaStatus', () => {
  test('returns closed when status is resolved', () => {
    const future = new Date(Date.now() + 10 * 86400000);
    expect(getSlaStatus(future, 'resolved')).toBe('closed');
  });

  test('returns closed when status is accepted_risk', () => {
    const future = new Date(Date.now() + 10 * 86400000);
    expect(getSlaStatus(future, 'accepted_risk')).toBe('closed');
  });

  test('returns closed when slaDueDate is null', () => {
    expect(getSlaStatus(null, 'open')).toBe('closed');
  });

  test('returns overdue when deadline has passed', () => {
    const past = new Date(Date.now() - 86400000);
    expect(getSlaStatus(past, 'open')).toBe('overdue');
  });

  test('returns due_soon when 1 day remaining', () => {
    const soon = new Date(Date.now() + 1 * 86400000);
    expect(getSlaStatus(soon, 'open')).toBe('due_soon');
  });

  test('returns due_soon when 5 days remaining', () => {
    const soon = new Date(Date.now() + 5 * 86400000 - 60000);
    expect(getSlaStatus(soon, 'open')).toBe('due_soon');
  });

  test('returns on_track when more than 5 days remaining', () => {
    const onTrack = new Date(Date.now() + 10 * 86400000);
    expect(getSlaStatus(onTrack, 'open')).toBe('on_track');
  });

  test('status comparison is case-insensitive', () => {
    const future = new Date(Date.now() + 10 * 86400000);
    expect(getSlaStatus(future, 'Resolved')).toBe('closed');
    expect(getSlaStatus(future, 'ACCEPTED_RISK')).toBe('closed');
  });
});

// ─── daysUntilSla ─────────────────────────────────────────────────────────────

describe('daysUntilSla', () => {
  test('returns null for null input', () => {
    expect(daysUntilSla(null)).toBeNull();
  });

  test('returns negative number for past date', () => {
    const past = new Date(Date.now() - 3 * 86400000);
    expect(daysUntilSla(past)).toBeLessThan(0);
  });

  test('returns positive number for future date', () => {
    const future = new Date(Date.now() + 7 * 86400000);
    expect(daysUntilSla(future)).toBeGreaterThan(0);
  });
});

// ─── enrichWithSlaStatus ─────────────────────────────────────────────────────

describe('enrichWithSlaStatus', () => {
  test('adds sla_status and sla_days_remaining to row', () => {
    const future = new Date(Date.now() + 20 * 86400000);
    const row = { id: 1, status: 'open', sla_due_date: future, title: 'Test' };
    const enriched = enrichWithSlaStatus(row);
    expect(enriched).toMatchObject({ id: 1, title: 'Test' });
    expect(enriched.sla_status).toBe('on_track');
    expect(typeof enriched.sla_days_remaining).toBe('number');
    expect(enriched.sla_days_remaining).toBeGreaterThan(0);
  });

  test('preserves all original row fields', () => {
    const row = { id: 5, host_ip: '10.0.0.1', severity: 'Critical', status: 'open', sla_due_date: null };
    const enriched = enrichWithSlaStatus(row);
    expect(enriched.host_ip).toBe('10.0.0.1');
    expect(enriched.severity).toBe('Critical');
  });

  test('closed status row gets sla_status=closed', () => {
    const future = new Date(Date.now() + 10 * 86400000);
    const row = { id: 2, status: 'resolved', sla_due_date: future };
    expect(enrichWithSlaStatus(row).sla_status).toBe('closed');
  });
});
