// @ts-check
require('dotenv').config();
const { defineConfig, devices } = require('@playwright/test');

/**
 * Playwright E2E configuration for the APEPDCL (Antigravity) portal.
 *
 * Run:
 *   npm test                     — full suite
 *   npm run test:api             — API layer only
 *   npm run test:ui              — UI layer only
 *   npm run test:cross           — UI↔API↔DB consistency
 *   npm run prod-gate            — auto-fix loop + production gate
 *
 * Environment flags:
 *   E2E_BASE_URL                 — frontend URL (default: http://localhost:8080)
 *   E2E_API_URL                  — API base   (default: http://localhost:4000/api)
 *   E2E_DB_MODE=live|mock        — fetch fixtures from Oracle or fall back to mocks
 *   E2E_REPORT_DIR               — report output directory
 */
const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:8080';
const API_URL  = process.env.E2E_API_URL  || 'http://localhost:4000/api';
const REPORT_DIR = process.env.E2E_REPORT_DIR || 'reports';

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  globalSetup: require.resolve('./utils/global-setup.js'),

  reporter: [
    ['list'],
    ['json',  { outputFile: `${REPORT_DIR}/results.json` }],
    ['html',  { outputFolder: `${REPORT_DIR}/html`, open: 'never' }],
    ['junit', { outputFile: `${REPORT_DIR}/junit.xml` }],
  ],

  use: {
    baseURL: BASE_URL,
    extraHTTPHeaders: { 'Accept': 'application/json' },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
    ignoreHTTPSErrors: true,
  },

  projects: [
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: API_URL,
        // API tests hit DB-backed endpoints; give 30s headroom for slow queries
        // (on production all DB pools are indexed — response times < 1s, but
        // the pre-prod EPCCB billing query touches unindexed MBC tables and
        // can take ~15-20s before the DAO fallback kicks in).
        actionTimeout: 30_000,
      },
    },
    {
      name: 'ui-chromium',
      testDir: './tests/ui',
      use: { ...devices['Desktop Chrome'], baseURL: BASE_URL },
    },
    {
      name: 'cross-layer',
      testDir: './tests/cross-layer',
      use: { ...devices['Desktop Chrome'], baseURL: BASE_URL },
    },
  ],

  outputDir: `${REPORT_DIR}/artifacts`,
});
