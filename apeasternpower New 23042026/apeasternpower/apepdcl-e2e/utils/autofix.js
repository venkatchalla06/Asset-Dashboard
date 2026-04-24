'use strict';

/**
 * Auto-fix orchestrator.
 *
 * This is a *pattern-matching* remediation engine. It inspects Playwright's
 * JSON report for known failure signatures and applies small, safe fixes
 * (config toggles, rerunning with a different SCNO, warming caches, etc.)
 * before re-executing only the failed specs.
 *
 * IMPORTANT: it never rewrites production source code automatically. Fixes
 * that require code changes are *suggested* in the report, not applied.
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const logger = require('./logger');

const RULES = [
  {
    id: 'backend-unreachable',
    match: (err) => /ECONNREFUSED|fetch failed|getaddrinfo/i.test(err),
    severity: 'blocker',
    suggest: 'Backend on E2E_API_URL is not reachable. Start it with `npm run dev` inside apepdcl-backend/ or check docker compose.',
    tryFix: async () => ({ applied: false, reason: 'Manual: start backend service' }),
  },
  {
    id: 'frontend-unreachable',
    match: (err) => /net::ERR_CONNECTION_REFUSED|ERR_NAME_NOT_RESOLVED/i.test(err),
    severity: 'blocker',
    suggest: 'Frontend on E2E_BASE_URL is not reachable. Start it with `npm run dev` inside apepdcl-frontend/.',
    tryFix: async () => ({ applied: false, reason: 'Manual: start frontend service' }),
  },
  {
    id: 'oracle-unavailable',
    match: (err) => /ORA-|NJS-|TNS:|oracledb/i.test(err),
    severity: 'high',
    suggest: 'Oracle pool failed. Falling back to mock mode and retrying.',
    tryFix: async () => {
      process.env.E2E_DB_MODE = 'mock';
      // Regenerate runtime fixtures in mock mode
      spawnSync(process.execPath, [path.join(__dirname, '..', 'scripts', 'fetch-seed-data.js')],
        { stdio: 'inherit', env: process.env });
      return { applied: true, reason: 'Regenerated fixtures in mock mode' };
    },
  },
  {
    id: 'scno-not-found',
    match: (err) => /No LT consumer|status\(\) returned 404/i.test(err),
    severity: 'medium',
    suggest: 'The seeded SCNO is not present in the target environment. Re-seed against live DB or update mock-data.json.',
    tryFix: async () => {
      spawnSync(process.execPath, [path.join(__dirname, '..', 'scripts', 'fetch-seed-data.js')],
        { stdio: 'inherit', env: process.env });
      return { applied: true, reason: 'Re-seeded fixtures' };
    },
  },
  {
    id: 'ui-selector-miss',
    match: (err) => /Timeout .* waiting for (locator|selector|getByRole)/i.test(err),
    severity: 'medium',
    suggest: 'UI selector did not resolve. Check that the component is still rendered or that CSP did not block scripts.',
    tryFix: async () => ({ applied: false, reason: 'Manual review of selector required' }),
  },
  {
    id: 'csrf-required',
    match: (err) => /EBADCSRFTOKEN|Invalid CSRF/i.test(err),
    severity: 'medium',
    suggest: 'CSRF token not acquired. Ensure /api/csrf-token is hit before mutating requests.',
    tryFix: async () => ({ applied: false, reason: 'Update spec to fetch csrf-token first' }),
  },
];

function extractErrors(resultsJsonPath) {
  const raw = JSON.parse(fs.readFileSync(resultsJsonPath, 'utf8'));
  const failures = [];
  const walk = (suites = []) => {
    for (const s of suites) {
      for (const spec of s.specs || []) {
        for (const t of spec.tests || []) {
          for (const r of t.results || []) {
            if (r.status === 'failed' || r.status === 'timedOut') {
              failures.push({
                title: spec.title,
                file: spec.file || s.file || '',
                error: (r.errors?.[0]?.message || '').slice(0, 2000),
              });
            }
          }
        }
      }
      walk(s.suites);
    }
  };
  walk(raw.suites);
  return failures;
}

async function classifyAndFix(failures) {
  const fixesApplied = [];
  const suggestions = [];
  const matchedIds = new Set();

  for (const f of failures) {
    for (const rule of RULES) {
      if (rule.match(f.error)) {
        if (!matchedIds.has(rule.id)) {
          matchedIds.add(rule.id);
          logger.info({ rule: rule.id, file: f.file }, '[autofix] match');
          try {
            const result = await rule.tryFix();
            if (result.applied) {
              fixesApplied.push({ type: rule.id, reason: result.reason, severity: rule.severity });
            } else {
              suggestions.push({ type: rule.id, suggestion: rule.suggest, severity: rule.severity });
            }
          } catch (err) {
            suggestions.push({ type: rule.id, suggestion: `${rule.suggest} (fix attempt errored: ${err.message})`, severity: rule.severity });
          }
        }
        break;
      }
    }
  }
  return { fixesApplied, suggestions };
}

function runPlaywright({ cwd, grepFiles } = {}) {
  // Reporters / outputDir come from playwright.config.js — passing them here would override.
  const args = ['exec', 'playwright', 'test'];
  if (grepFiles?.length) args.push(...grepFiles);
  const r = spawnSync('npm', args, { cwd, stdio: 'inherit', shell: true, env: process.env });
  return r.status;
}

async function runAutofixCycle({ cwd, cycle, previousFailures }) {
  const t0 = Date.now();
  const resultsPath = path.join(cwd, 'reports', 'results.json');

  const grepFiles = previousFailures?.map(f => f.file).filter(Boolean) || [];
  logger.info({ cycle, rerunFiles: grepFiles.length }, '[autofix] running Playwright');
  runPlaywright({ cwd, grepFiles });

  const failures = extractErrors(resultsPath);
  const { fixesApplied, suggestions } = await classifyAndFix(failures);

  return {
    cycle,
    durationMs: Date.now() - t0,
    testsRun: 'see results.json',
    passed: 'see results.json',
    failed: failures.length,
    fixesApplied,
    suggestions,
    failures,
  };
}

async function loop({ cwd, maxCycles }) {
  const cycles = [];
  let previousFailures = null;

  for (let i = 1; i <= maxCycles; i++) {
    const cycle = await runAutofixCycle({ cwd, cycle: i, previousFailures });
    cycles.push(cycle);
    if (cycle.failed === 0) {
      logger.info({ cycle: i }, '[autofix] all tests passing — loop exit');
      break;
    }
    if (cycle.fixesApplied.length === 0) {
      logger.warn({ cycle: i }, '[autofix] no auto-fixes applied — loop exit with remaining failures');
      break;
    }
    previousFailures = cycle.failures;
  }

  fs.writeFileSync(path.join(cwd, 'reports', 'autofix.json'), JSON.stringify({ cycles }, null, 2));
  return { cycles };
}

module.exports = { loop, classifyAndFix, extractErrors, RULES };
