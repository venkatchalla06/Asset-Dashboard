'use strict';

// Mock db before requiring anything that touches emailService
const mockPool = { query: jest.fn() };
jest.mock('../../config/db', () => {
  const fn = jest.fn().mockResolvedValue(undefined);
  fn.pool = mockPool;
  return fn;
});

const {
  sendScanCompletionSummary,
  sendNewCriticalAlert,
  sendRegressionAlert,
  sendSlaDueSoonWarning,
  sendSlaBreachAlert,
  sendScanFailureNotification,
  sendApprovalRequest,
} = require('../../services/emailService');

const MOCK_VULN = {
  id: 'vuln-001',
  title: 'OpenSSL Heap Buffer Overflow',
  cve: 'CVE-2022-1234',
  severity: 'Critical',
  host_ip: '10.0.0.1',
  host_fqdn: 'server01.local',
  port: 443,
  protocol: 'tcp',
  cvss_v3_base_score: 9.8,
  epss_score: 0.042,
  epss_percentile: 0.95,
  vpr_score: 8.5,
  in_cisa_kev: false,
  is_public_facing: false,
  status: 'open',
  scan_type: 'unauthenticated',
  sla_due_date: new Date(Date.now() + 10 * 86400000),
  scan_job_id: 'job-001',
};

describe('emailService — trigger functions (no SENDGRID_API_KEY)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Default: dedup query returns no match (not duplicate), audit log insert succeeds
    mockPool.query.mockResolvedValue({ rows: [] });
  });

  // When SENDGRID_API_KEY is unset, sendViaSendGrid returns {simulated:true}
  // so trigger functions should complete without throwing

  describe('sendScanCompletionSummary', () => {
    test('resolves without error when no API key', async () => {
      await expect(
        sendScanCompletionSummary('owner@example.com', {
          scanName: 'Test Scan', jobId: 'job-1',
          totalFindings: 10, criticalFindings: 2,
        })
      ).resolves.toBeUndefined();
    });

    test('returns immediately when ownerEmail is empty', async () => {
      await expect(sendScanCompletionSummary('', {})).resolves.toBeUndefined();
      await expect(sendScanCompletionSummary(null, {})).resolves.toBeUndefined();
      // No DB calls should be made for dedup check or audit log
      expect(mockPool.query).not.toHaveBeenCalled();
    });
  });

  describe('sendNewCriticalAlert', () => {
    test('resolves without error for a Critical finding', async () => {
      await expect(
        sendNewCriticalAlert('analyst@example.com', MOCK_VULN)
      ).resolves.toBeUndefined();
    });

    test('includes KEV flag in flow without throwing', async () => {
      const kevVuln = { ...MOCK_VULN, in_cisa_kev: true };
      await expect(
        sendNewCriticalAlert('analyst@example.com', kevVuln)
      ).resolves.toBeUndefined();
    });

    test('returns immediately when ownerEmail is falsy', async () => {
      await expect(sendNewCriticalAlert(null, MOCK_VULN)).resolves.toBeUndefined();
      expect(mockPool.query).not.toHaveBeenCalled();
    });
  });

  describe('sendRegressionAlert', () => {
    test('resolves without error for multiple recipients', async () => {
      await expect(
        sendRegressionAlert(['a@example.com', 'b@example.com'], MOCK_VULN, { resolved_at: new Date(), resolved_by: 'analyst1' })
      ).resolves.toBeUndefined();
    });

    test('returns immediately when recipients array is empty', async () => {
      await expect(sendRegressionAlert([], MOCK_VULN)).resolves.toBeUndefined();
      expect(mockPool.query).not.toHaveBeenCalled();
    });
  });

  describe('sendSlaDueSoonWarning', () => {
    test('resolves without error', async () => {
      await expect(
        sendSlaDueSoonWarning(['analyst@example.com'], MOCK_VULN)
      ).resolves.toBeUndefined();
    });
  });

  describe('sendSlaBreachAlert', () => {
    const overdueVuln = { ...MOCK_VULN, sla_due_date: new Date(Date.now() - 5 * 86400000) };

    test('resolves without error for an overdue vuln', async () => {
      await expect(
        sendSlaBreachAlert(['analyst@example.com', 'ciso@example.com'], overdueVuln)
      ).resolves.toBeUndefined();
    });
  });

  describe('sendScanFailureNotification', () => {
    test('resolves without error', async () => {
      await expect(
        sendScanFailureNotification(['admin@example.com'], {
          id: 'job-1', scan_name: 'Failed Scan', nessus_scan_id: 99,
          status: 'failed', error_message: 'Timeout', started_at: new Date(),
        })
      ).resolves.toBeUndefined();
    });
  });

  describe('sendApprovalRequest', () => {
    test('resolves without error', async () => {
      await expect(
        sendApprovalRequest(['approver@example.com'], {
          id: 'approval-001',
          action_type: 'accept_risk_critical_high',
          entity_type: 'vulnerability',
          entity_id: 'vuln-001',
          requested_by_name: 'Analyst',
          payload: { reason: 'Business approved' },
          expires_at: null,
        })
      ).resolves.toBeUndefined();
    });

    test('returns immediately when approverEmails is empty', async () => {
      await expect(sendApprovalRequest([], {})).resolves.toBeUndefined();
      expect(mockPool.query).not.toHaveBeenCalled();
    });
  });

  describe('deduplication behavior', () => {
    test('skips sending when pool returns existing email log entry (dedup)', async () => {
      // First call to pool.query (isDuplicate check) returns a match → duplicate
      mockPool.query.mockResolvedValueOnce({ rows: [{ id: 1 }] });

      await sendScanCompletionSummary('owner@example.com', {
        scanName: 'Scan', jobId: 'j1', totalFindings: 5, criticalFindings: 1,
      });

      // isDuplicate was called (1 query), but no audit log insert should follow
      expect(mockPool.query).toHaveBeenCalledTimes(1);
    });
  });
});
