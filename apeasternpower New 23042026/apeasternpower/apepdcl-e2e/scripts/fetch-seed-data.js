'use strict';

/**
 * CLI: pre-populate fixtures/runtime.json without launching Playwright.
 * Useful from the autofix orchestrator and before `prod-gate`.
 */

require('dotenv').config();
const globalSetup = require('../utils/global-setup');

(async () => {
  try {
    await globalSetup();
    process.exit(0);
  } catch (err) {
    console.error('[fetch-seed-data] Failed:', err);
    process.exit(2);
  }
})();
