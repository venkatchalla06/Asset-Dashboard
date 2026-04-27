'use strict';

describe('nessusService', () => {
  const ORIGINAL_ENV = { ...process.env };

  afterEach(() => {
    jest.resetModules();
    process.env = { ...ORIGINAL_ENV };
  });

  // ─── isConfigured ───────────────────────────────────────────────────────────

  describe('isConfigured', () => {
    test('returns false when env vars are missing', () => {
      delete process.env.NESSUS_BASE_URL;
      delete process.env.NESSUS_ACCESS_KEY;
      delete process.env.NESSUS_SECRET_KEY;
      const { isConfigured } = require('../../services/nessusService');
      expect(isConfigured()).toBe(false);
    });

    test('returns true when all three env vars are set', () => {
      process.env.NESSUS_BASE_URL = 'https://nessus.local:8834';
      process.env.NESSUS_ACCESS_KEY = 'abc';
      process.env.NESSUS_SECRET_KEY = 'xyz';
      const { isConfigured } = require('../../services/nessusService');
      expect(isConfigured()).toBe(true);
    });

    test('returns false when only base URL is set', () => {
      process.env.NESSUS_BASE_URL = 'https://nessus.local:8834';
      delete process.env.NESSUS_ACCESS_KEY;
      delete process.env.NESSUS_SECRET_KEY;
      const { isConfigured } = require('../../services/nessusService');
      expect(isConfigured()).toBe(false);
    });
  });

  // ─── requestNessus throws when not configured ───────────────────────────────

  describe('API calls without configuration', () => {
    beforeEach(() => {
      delete process.env.NESSUS_BASE_URL;
      delete process.env.NESSUS_ACCESS_KEY;
      delete process.env.NESSUS_SECRET_KEY;
    });

    test('listScans throws "Nessus not configured" error', async () => {
      const { listScans } = require('../../services/nessusService');
      await expect(listScans()).rejects.toThrow('Nessus not configured');
    });

    test('launchScan throws "Nessus not configured" error', async () => {
      const { launchScan } = require('../../services/nessusService');
      await expect(launchScan(123)).rejects.toThrow('Nessus not configured');
    });

    test('listPolicies throws "Nessus not configured" error', async () => {
      const { listPolicies } = require('../../services/nessusService');
      await expect(listPolicies()).rejects.toThrow('Nessus not configured');
    });
  });

  // ─── getNessusHealth returns unreachable when not configured ────────────────

  describe('getNessusHealth', () => {
    test('returns { reachable: false } when Nessus is not configured', async () => {
      delete process.env.NESSUS_BASE_URL;
      const { getNessusHealth } = require('../../services/nessusService');
      const result = await getNessusHealth();
      expect(result.reachable).toBe(false);
      expect(result.error).toBeDefined();
      expect(result.timestamp).toBeDefined();
    });
  });

  // ─── Circuit breaker ─────────────────────────────────────────────────────────
  // We test the breaker by verifying that after 3 failures the next call
  // throws the "circuit breaker open" error before even attempting a request.

  describe('circuit breaker', () => {
    test('opens after 3 consecutive 5xx failures and blocks subsequent calls', async () => {
      process.env.NESSUS_BASE_URL = 'https://127.0.0.1:19999'; // guaranteed unreachable
      process.env.NESSUS_ACCESS_KEY = 'key';
      process.env.NESSUS_SECRET_KEY = 'secret';
      process.env.NESSUS_TIMEOUT_MS = '200';

      const { listScans } = require('../../services/nessusService');

      // All three calls should fail with a network/timeout error (not circuit breaker)
      for (let i = 0; i < 3; i++) {
        await expect(listScans()).rejects.toThrow();
      }

      // 4th call: circuit breaker should be open
      await expect(listScans()).rejects.toThrow(/circuit breaker/i);
    }, 10000);
  });
});
