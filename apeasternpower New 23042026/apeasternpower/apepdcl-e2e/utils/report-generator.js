'use strict';

/**
 * Consolidate Playwright's JSON report into a single human-readable summary
 * plus a machine-readable JSON the production-gate can enforce thresholds on.
 *
 * Inputs:
 *   reports/results.json          — from Playwright (JSON reporter)
 *   autofix/cycles.json           — optional autofix log
 *
 * Outputs:
 *   reports/summary.md
 *   reports/summary.json
 */

const fs = require('fs');
const path = require('path');

const SEVERITY_MAP = {
  // Spec-file path → severity override. Unmatched defaults to 'medium'.
  'tests/api/health.api.spec.js':             'critical',
  'tests/api/auth.api.spec.js':               'critical',
  'tests/api/auth-flow.api.spec.js':          'critical',
  'tests/api/bill.api.spec.js':               'high',
  'tests/api/payment-pfa.api.spec.js':        'high',
  'tests/api/service.api.spec.js':            'high',
  'tests/api/static.api.spec.js':             'medium',
  'tests/cross-layer/bill-e2e.spec.js':       'critical',
  'tests/cross-layer/complaint-flow.spec.js': 'high',
  'tests/ui/home.ui.spec.js':                 'high',
  'tests/ui/bill-fetch.ui.spec.js':           'high',
  'tests/ui/login-lt.ui.spec.js':             'high',
};

function classify(specRelPath) {
  const normalized = (specRelPath || '').replace(/\\/g, '/');
  const basename = normalized.split('/').pop();
  for (const [k, v] of Object.entries(SEVERITY_MAP)) {
    // Allow matching by full path OR by basename so classification works regardless
    // of whether Playwright reports paths relative to project root or testDir.
    if (normalized.endsWith(k) || k.endsWith(basename)) return v;
  }
  return 'medium';
}

function flattenSuites(suites, acc = []) {
  for (const s of suites || []) {
    for (const spec of s.specs || []) {
      for (const test of spec.tests || []) {
        for (const r of test.results || []) {
          acc.push({
            title: spec.title,
            file: spec.file || s.file || '',
            project: test.projectName || '',
            status: r.status,
            duration: r.duration,
            errors: r.errors || [],
          });
        }
      }
    }
    flattenSuites(s.suites, acc);
  }
  return acc;
}

function percentile(arr, p) {
  if (!arr.length) return 0;
  const sorted = [...arr].sort((a, b) => a - b);
  const idx = Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length));
  return sorted[idx];
}

/**
 * Read per-worker JSONL timing files (written by utils/api-client.js) and
 * return a flat array of samples `{ route, ms, status, at }`.
 * Separate from Playwright's test durations, which include page-load time
 * for UI specs and would otherwise pollute the API-latency budget.
 */
function loadApiSamples(timingsDir) {
  if (!fs.existsSync(timingsDir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(timingsDir)) {
    if (!entry.endsWith('.jsonl')) continue;
    const lines = fs.readFileSync(path.join(timingsDir, entry), 'utf8').split('\n');
    for (const line of lines) {
      if (!line.trim()) continue;
      try { out.push(JSON.parse(line)); } catch {}
    }
  }
  return out;
}

function buildSummary(resultsPath, autofixPath, timingsDir) {
  if (!fs.existsSync(resultsPath)) {
    throw new Error(`Playwright JSON report not found at ${resultsPath}`);
  }
  const raw = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
  const runs = flattenSuites(raw.suites);

  const passed  = runs.filter(r => r.status === 'passed').length;
  const failed  = runs.filter(r => r.status === 'failed' || r.status === 'timedOut').length;
  const flaky   = runs.filter(r => r.status === 'flaky').length;
  const skipped = runs.filter(r => r.status === 'skipped').length;
  const total   = runs.length;
  const passRate = total ? passed / total : 0;

  // Overall test durations (includes UI page-loads) — kept for transparency
  const durations = runs.map(r => r.duration).filter(Boolean);
  const p50 = percentile(durations, 50);
  const p95 = percentile(durations, 95);

  // API-only latency from api-client timings
  const apiSamples = loadApiSamples(timingsDir);
  const apiDurations = apiSamples.map(s => s.ms).filter(Number.isFinite);
  const apiP50 = percentile(apiDurations, 50);
  const apiP95 = percentile(apiDurations, 95);
  const apiMax = apiDurations.length ? Math.max(...apiDurations) : 0;

  // Slowest 5 API endpoints (by max observed latency)
  const byRoute = new Map();
  for (const s of apiSamples) {
    const r = byRoute.get(s.route) || { route: s.route, count: 0, max: 0, sum: 0 };
    r.count++; r.sum += s.ms; r.max = Math.max(r.max, s.ms);
    byRoute.set(s.route, r);
  }
  const slowestRoutes = [...byRoute.values()]
    .sort((a, b) => b.max - a.max)
    .slice(0, 5)
    .map(r => ({ route: r.route, count: r.count, avgMs: Math.round(r.sum / r.count), maxMs: r.max }));

  const failuresBySeverity = { critical: 0, high: 0, medium: 0, low: 0 };
  const failures = runs
    .filter(r => r.status === 'failed' || r.status === 'timedOut')
    .map(r => {
      const severity = classify(r.file);
      failuresBySeverity[severity]++;
      return {
        title: r.title,
        file: r.file,
        project: r.project,
        severity,
        error: (r.errors[0]?.message || '').split('\n').slice(0, 3).join(' '),
      };
    });

  const autofix = fs.existsSync(autofixPath)
    ? JSON.parse(fs.readFileSync(autofixPath, 'utf8'))
    : { cycles: [] };

  return {
    meta: {
      generatedAt: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'test',
      dbMode: process.env.E2E_DB_MODE || 'mock',
    },
    totals: { total, passed, failed, flaky, skipped, passRate: Number(passRate.toFixed(4)) },
    performance: {
      // Playwright test durations — includes UI page-loads, navigations, etc.
      p50Ms: p50,
      p95Ms: p95,
      // HTTP-call latencies from api-client.js — the metric the gate enforces
      api: {
        samples: apiDurations.length,
        p50Ms: apiP50,
        p95Ms: apiP95,
        maxMs: apiMax,
        slowestRoutes,
      },
    },
    failuresBySeverity,
    failures,
    autofix,
  };
}

function renderMarkdown(s) {
  const rows = s.failures.map(f =>
    `| ${f.severity.toUpperCase().padEnd(8)} | \`${path.basename(f.file)}\` | ${f.title} | ${f.error || '—'} |`
  ).join('\n');

  const cycleLines = (s.autofix.cycles || []).map((c, i) =>
    `- **Cycle ${i + 1}** (${c.durationMs} ms): ran ${c.testsRun} tests → ${c.passed} pass / ${c.failed} fail. Fixes applied: ${c.fixesApplied.length ? c.fixesApplied.map(x => `\`${x.type}\``).join(', ') : '_none_'}`
  ).join('\n');

  return `# APEPDCL (Antigravity) E2E Run Report

**Generated:** ${s.meta.generatedAt}  
**Data mode:** \`${s.meta.dbMode}\`  
**Environment:** \`${s.meta.environment}\`

## Totals
| Total | Passed | Failed | Flaky | Skipped | Pass Rate |
|------:|-------:|-------:|------:|--------:|----------:|
| ${s.totals.total} | ${s.totals.passed} | ${s.totals.failed} | ${s.totals.flaky} | ${s.totals.skipped} | ${(s.totals.passRate * 100).toFixed(2)}% |

## Performance

### API latency (enforced by gate)
| Samples | p50 | p95 | max |
|--------:|----:|----:|----:|
| ${s.performance.api.samples} | ${s.performance.api.p50Ms} ms | **${s.performance.api.p95Ms} ms** | ${s.performance.api.maxMs} ms |

${s.performance.api.slowestRoutes.length ? `**Slowest endpoints (by max observed latency):**
| Route | Samples | Avg | Max |
|-------|--------:|----:|----:|
${s.performance.api.slowestRoutes.map(r => `| \`${r.route}\` | ${r.count} | ${r.avgMs} ms | ${r.maxMs} ms |`).join('\n')}
` : ''}
### Test-level durations (informational — includes UI page-loads)
- p50: ${s.performance.p50Ms} ms
- p95: ${s.performance.p95Ms} ms

## Failures by Severity
| Critical | High | Medium | Low |
|---------:|-----:|-------:|----:|
| ${s.failuresBySeverity.critical} | ${s.failuresBySeverity.high} | ${s.failuresBySeverity.medium} | ${s.failuresBySeverity.low} |

${s.failures.length ? `
### Failure detail
| Severity | File | Title | Error |
|----------|------|-------|-------|
${rows}
` : '_No failures._'}

## Auto-fix cycles
${cycleLines || '_No auto-fix cycles were run._'}
`;
}

function write(outDir, autofixPath) {
  const resultsPath = path.join(outDir, 'results.json');
  const timingsDir = path.join(outDir, 'api-timings');
  const summary = buildSummary(
    resultsPath,
    autofixPath || path.join(outDir, 'autofix.json'),
    timingsDir
  );

  fs.writeFileSync(path.join(outDir, 'summary.json'), JSON.stringify(summary, null, 2));
  fs.writeFileSync(path.join(outDir, 'summary.md'),   renderMarkdown(summary));
  return summary;
}

module.exports = { write, buildSummary, renderMarkdown };
