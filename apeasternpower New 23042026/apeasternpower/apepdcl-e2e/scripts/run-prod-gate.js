'use strict';

/**
 * Production-readiness gate.
 *
 * Flow:
 *   1. Seed runtime fixtures (live or mock).
 *   2. Run the Playwright suite.
 *   3. If failures, enter the auto-fix loop up to E2E_AUTOFIX_MAX_CYCLES.
 *   4. Generate summary.md / summary.json.
 *   5. Enforce gate thresholds and exit 0 (pass) or non-zero (block).
 *
 * Exit codes:
 *   0  — all gates pass; build may be promoted
 *   10 — critical failures detected
 *   11 — performance budget exceeded
 *   12 — pass-rate below threshold
 *   20 — harness error (couldn't run at all)
 */

require('dotenv').config();
const path = require('path');
const fs = require('fs');
const { spawnSync } = require('child_process');
const logger = require('../utils/logger');
const autofix = require('../utils/autofix');
const { write: writeReport } = require('../utils/report-generator');

const CWD = path.resolve(__dirname, '..');
const REPORT_DIR = path.join(CWD, 'reports');

const MAX_CYCLES = Number(process.env.E2E_AUTOFIX_MAX_CYCLES || 3);
const MIN_PASS_RATE = Number(process.env.E2E_GATE_MIN_PASS_RATE || 0.95);
const MAX_P95_MS = Number(process.env.E2E_GATE_MAX_P95_MS || 2000);
const ALLOW_MEDIUM = String(process.env.E2E_GATE_ALLOW_MEDIUM_FAILURES || 'false') === 'true';

function ensureDir(p) { fs.mkdirSync(p, { recursive: true }); }

function seed() {
  logger.info('[prod-gate] Seeding runtime fixtures …');
  const r = spawnSync(process.execPath, [path.join(CWD, 'scripts', 'fetch-seed-data.js')],
    { cwd: CWD, stdio: 'inherit', env: process.env });
  if (r.status !== 0) {
    logger.error('[prod-gate] Seed failed — aborting');
    process.exit(20);
  }
}

function runPlaywrightOnce() {
  logger.info('[prod-gate] Running Playwright test suite (cycle 1) …');
  // Reporters are configured in playwright.config.js (json → reports/results.json).
  // Passing --reporter here would REPLACE the configured reporters and send JSON to stdout.
  const r = spawnSync('npx', ['playwright', 'test'],
    { cwd: CWD, stdio: 'inherit', shell: true, env: process.env });
  return r.status;
}

async function main() {
  ensureDir(REPORT_DIR);
  // Clear API timings so p95 reflects THIS run only.
  const timingsDir = path.join(REPORT_DIR, 'api-timings');
  if (fs.existsSync(timingsDir)) fs.rmSync(timingsDir, { recursive: true, force: true });
  seed();

  const initialStatus = runPlaywrightOnce();

  let autofixResult = { cycles: [] };
  if (initialStatus !== 0 && process.env.E2E_AUTOFIX_ENABLED !== 'false') {
    logger.warn('[prod-gate] Failures detected — entering auto-fix loop');
    autofixResult = await autofix.loop({ cwd: CWD, maxCycles: MAX_CYCLES });
  }

  // Write autofix log before report generation picks it up
  fs.writeFileSync(path.join(REPORT_DIR, 'autofix.json'), JSON.stringify(autofixResult, null, 2));

  let summary;
  try {
    summary = writeReport(REPORT_DIR);
  } catch (err) {
    logger.error({ err: err.message }, '[prod-gate] Report generation failed');
    process.exit(20);
  }

  logger.info({
    passed: summary.totals.passed,
    failed: summary.totals.failed,
    passRate: summary.totals.passRate,
    apiP95: summary.performance.api?.p95Ms,
    apiSamples: summary.performance.api?.samples,
    overallP95: summary.performance.p95Ms,
  }, '[prod-gate] Final summary');

  // ── Gate enforcement ───────────────────────────────────────
  const reasons = [];
  if (summary.failuresBySeverity.critical > 0) reasons.push({ code: 10, msg: `${summary.failuresBySeverity.critical} critical failure(s)` });
  if (summary.failuresBySeverity.high > 0)     reasons.push({ code: 10, msg: `${summary.failuresBySeverity.high} high-severity failure(s)` });
  if (!ALLOW_MEDIUM && summary.failuresBySeverity.medium > 0) reasons.push({ code: 10, msg: `${summary.failuresBySeverity.medium} medium failure(s) and E2E_GATE_ALLOW_MEDIUM_FAILURES=false` });
  if (summary.totals.passRate < MIN_PASS_RATE) reasons.push({ code: 12, msg: `Pass rate ${(summary.totals.passRate * 100).toFixed(1)}% < ${(MIN_PASS_RATE * 100).toFixed(0)}%` });
  // Budget enforces API-only latency; overall test duration includes UI page-loads and is merely informational.
  const apiP95 = summary.performance.api?.p95Ms ?? summary.performance.p95Ms;
  if (apiP95 > MAX_P95_MS) {
    reasons.push({ code: 11, msg: `API p95 ${apiP95}ms > budget ${MAX_P95_MS}ms (samples=${summary.performance.api?.samples ?? 'n/a'})` });
  }

  console.log('\n' + '─'.repeat(60));
  if (reasons.length === 0) {
    console.log('✅  PRODUCTION GATE: PASSED');
    console.log(`   Tests:   ${summary.totals.passed}/${summary.totals.total}`);
    console.log(`   API p95: ${summary.performance.api?.p95Ms ?? summary.performance.p95Ms} ms (samples=${summary.performance.api?.samples ?? 0})`);
    console.log(`   Report:  ${path.join(REPORT_DIR, 'summary.md')}`);
    console.log('─'.repeat(60) + '\n');
    process.exit(0);
  }

  console.log('❌  PRODUCTION GATE: BLOCKED');
  for (const r of reasons) console.log(`   • [${r.code}] ${r.msg}`);
  console.log(`   Report: ${path.join(REPORT_DIR, 'summary.md')}`);
  console.log('─'.repeat(60) + '\n');
  process.exit(reasons[0].code);
}

main().catch(err => {
  logger.error({ err }, '[prod-gate] Uncaught error');
  process.exit(20);
});
