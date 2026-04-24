'use strict';

/**
 * APEPDCL Performance Test Harness
 * ================================
 *
 * Fires sustained HTTP load at the staging stack using autocannon, collects
 * latency percentiles and throughput, then grades each scenario against a
 * documented SLO.  The final markdown report is written to
 *   reports/perf-<timestamp>.md
 * alongside a machine-readable JSON sibling.
 *
 * Run:
 *   node perf/run-perf.js              # default staging target
 *   TARGET=http://10.150.250.46 node perf/run-perf.js
 *   DURATION=60 CONCURRENCY=100 node perf/run-perf.js health  # run a single scenario
 */

require('dotenv').config();

const fs   = require('fs');
const path = require('path');
const autocannon = require('autocannon');

const TARGET  = process.env.TARGET || 'http://10.150.250.46';
const API     = `${TARGET}:4000`;
const WEB     = `${TARGET}:8082`;

// Pick a real SCNO from the E2E fixture (preprod EPCCB-seeded) to exercise the
// bill path with a value that can actually return a row.
let SCNO = '1163242150001034';
try {
  const rt = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'fixtures', 'runtime.json'), 'utf8'));
  if (rt.ltConsumers?.[0]?.scno) SCNO = rt.ltConsumers[0].scno;
} catch { /* fall back to the literal above */ }

// ──────────────────────────────────────────────────────────────────────────
//  Scenarios
//  `slo` is used to grade each run.  p95/p99 are in ms; minRps is req/sec.
//  Scenarios marked `heavy=true` intentionally run at lower concurrency
//  because the backing Oracle preprod query is unindexed and dominates wall
//  time; the SLO for them reflects the "acceptable under pre-prod DB" target,
//  not what production EPCCB would deliver.
// ──────────────────────────────────────────────────────────────────────────
const SCENARIOS = [
  {
    name: 'health',
    title: 'API health (no DB)',
    url: `${API}/health`,
    connections: 100, duration: 20,
    slo: { p95: 50, p99: 200, minRps: 500, maxErrRate: 0 },
  },
  {
    name: 'api-root',
    title: 'API root endpoint list',
    url: `${API}/api/`,
    connections: 50, duration: 15,
    slo: { p95: 100, p99: 400, minRps: 200, maxErrRate: 0 },
  },
  {
    name: 'csrf-token',
    title: 'Issue CSRF token',
    url: `${API}/api/csrf-token`,
    connections: 50, duration: 15,
    slo: { p95: 100, p99: 400, minRps: 200, maxErrRate: 0 },
  },
  {
    name: 'static-news',
    title: 'Static news feed (cached DB read)',
    url: `${API}/api/static/news`,
    connections: 30, duration: 20,
    slo: { p95: 300, p99: 800, minRps: 100, maxErrRate: 0 },
  },
  {
    name: 'static-visitor',
    title: 'Visitor counter',
    url: `${API}/api/static/visitor-count`,
    connections: 30, duration: 15,
    slo: { p95: 200, p99: 600, minRps: 100, maxErrRate: 0 },
  },
  {
    name: 'captcha',
    title: 'Captcha SVG generation (CPU-bound)',
    url: `${API}/api/captcha/generate`,
    connections: 30, duration: 15,
    slo: { p95: 250, p99: 700, minRps: 150, maxErrRate: 0 },
  },
  {
    name: 'bill-fetch',
    title: 'Bill fetch against preprod EPCCB (heavy)',
    url: `${API}/api/bill/fetch?scno=${encodeURIComponent(SCNO)}`,
    connections: 5, duration: 30,
    heavy: true,
    // Preprod EPCCB bill query ≈ 200ms-8s depending on SCNO due to missing
    // indexes.  We allow up to 12s p99 and still expect 0 errors because the
    // DAO falls back to CMTCONSUMER_M on timeout instead of 5xx.
    slo: { p95: 9000, p99: 12000, minRps: 0.5, maxErrRate: 0.05 },
  },
  {
    name: 'frontend-index',
    title: 'Frontend index.html (nginx static)',
    url: `${WEB}/`,
    connections: 100, duration: 15,
    slo: { p95: 80, p99: 250, minRps: 800, maxErrRate: 0 },
  },
  {
    name: 'frontend-proxy-news',
    title: 'News through nginx reverse proxy',
    url: `${WEB}/api/static/news`,
    connections: 30, duration: 15,
    slo: { p95: 350, p99: 900, minRps: 80, maxErrRate: 0 },
  },
];

function humanise(ms) {
  if (ms < 1000) return `${ms.toFixed(0)} ms`;
  return `${(ms / 1000).toFixed(2)} s`;
}

async function runOne(s) {
  process.stdout.write(`\n▶ ${s.name.padEnd(22)} ${s.title}\n`);
  process.stdout.write(`  → ${s.url}\n`);
  process.stdout.write(`  conns=${s.connections}  duration=${s.duration}s\n`);

  const res = await autocannon({
    url: s.url,
    connections: s.connections,
    duration: s.duration,
    timeout: s.heavy ? 30 : 10,
    pipelining: 1,
  });

  const errors    = (res.errors || 0) + (res.timeouts || 0) + (res.non2xx || 0);
  const errRate   = res.requests.total ? errors / res.requests.total : 0;
  // Some autocannon builds expose percentiles as p97_5/p99 but not p95.
  // Fall back deterministically so SLO grading doesn't turn into NaN.
  const p95 = Number.isFinite(res.latency.p95)   ? res.latency.p95
            : Number.isFinite(res.latency.p97_5) ? res.latency.p97_5
            : Number.isFinite(res.latency.p99)   ? res.latency.p99
            : Number.isFinite(res.latency.p90)   ? res.latency.p90
            : res.latency.p50;
  const p99 = Number.isFinite(res.latency.p99)   ? res.latency.p99 : p95;
  const ok        =
    p95 <= s.slo.p95 &&
    p99 <= s.slo.p99 &&
    res.requests.average >= s.slo.minRps &&
    errRate <= s.slo.maxErrRate;

  const row = {
    name:        s.name,
    title:       s.title,
    url:         s.url,
    connections: s.connections,
    durationSec: s.duration,
    rps:         +res.requests.average.toFixed(1),
    totalReqs:   res.requests.total,
    latency: {
      p50: res.latency.p50,
      p95,
      p99,
      avg: +res.latency.average.toFixed(1),
      max: res.latency.max,
    },
    throughputMBps: +(res.throughput.average / (1024 * 1024)).toFixed(2),
    errors,
    errRate: +(errRate * 100).toFixed(2),
    non2xx:  res.non2xx || 0,
    timeouts: res.timeouts || 0,
    slo: s.slo,
    pass: ok,
  };

  process.stdout.write(
    `  ↳ rps=${row.rps}  p50=${humanise(row.latency.p50)}  p95=${humanise(row.latency.p95)}  p99=${humanise(row.latency.p99)}  err=${row.errRate}%  ${ok ? '✅' : '❌'}\n`,
  );
  return row;
}

function formatMarkdown(rows) {
  const passed = rows.filter(r => r.pass).length;
  const failed = rows.length - passed;

  const header = `# APEPDCL Performance Report

- **Target:**     ${TARGET}
- **Captured:**   ${new Date().toISOString()}
- **Scenarios:**  ${rows.length}  (${passed} pass, ${failed} fail)
- **Bill SCNO:**  \`${SCNO}\` (from runtime fixtures)

## Summary

| # | Scenario | RPS | p50 | p95 | p99 | Err % | SLO p95 | SLO RPS | Result |
|---|----------|----:|----:|----:|----:|------:|--------:|--------:|:------:|
`;

  const body = rows.map((r, i) =>
    `| ${i + 1} | **${r.name}** — ${r.title} | ${r.rps} | ${humanise(r.latency.p50)} | ${humanise(r.latency.p95)} | ${humanise(r.latency.p99)} | ${r.errRate} | ${humanise(r.slo.p95)} | ${r.slo.minRps} | ${r.pass ? '✅ PASS' : '❌ FAIL'} |`,
  ).join('\n');

  const detail = '\n\n## Detailed results\n\n' + rows.map(r => `
### ${r.name} — ${r.title}

- **URL:** \`${r.url}\`
- **Load:** ${r.connections} connections × ${r.durationSec}s
- **Throughput:** ${r.rps} req/s · ${r.throughputMBps} MB/s
- **Latency:** avg ${r.latency.avg}ms · p50 ${r.latency.p50}ms · p95 ${r.latency.p95}ms · p99 ${r.latency.p99}ms · max ${r.latency.max}ms
- **Total requests:** ${r.totalReqs}
- **Errors:** ${r.errors}  (non-2xx: ${r.non2xx}, timeouts: ${r.timeouts})  ⇒ ${r.errRate}%
- **SLO:** p95 ≤ ${humanise(r.slo.p95)}, p99 ≤ ${humanise(r.slo.p99)}, RPS ≥ ${r.slo.minRps}, err ≤ ${(r.slo.maxErrRate * 100).toFixed(1)}%
- **Result:** ${r.pass ? '✅ PASS' : '❌ FAIL'}
`).join('\n');

  const gate = failed === 0
    ? '\n---\n\n✅ **PERFORMANCE GATE: PASSED**  — all scenarios met their SLO.\n'
    : `\n---\n\n❌ **PERFORMANCE GATE: FAILED**  — ${failed} scenario(s) missed SLO. See the "Detailed results" section.\n`;

  return header + body + detail + gate;
}

async function main() {
  const only = process.argv[2];
  const scenarios = only ? SCENARIOS.filter(s => s.name === only) : SCENARIOS;
  if (!scenarios.length) {
    console.error(`No scenario matched '${only}'. Available:`, SCENARIOS.map(s => s.name).join(', '));
    process.exit(2);
  }

  console.log(`APEPDCL perf harness → target=${TARGET}  scenarios=${scenarios.length}\n`);

  const rows = [];
  for (const s of scenarios) {
    try {
      rows.push(await runOne(s));
    } catch (err) {
      console.error(`  ✖ scenario ${s.name} crashed:`, err.message);
      rows.push({
        name: s.name, title: s.title, url: s.url, connections: s.connections,
        durationSec: s.duration, rps: 0, totalReqs: 0,
        latency: { p50: 0, p95: 0, p99: 0, avg: 0, max: 0 },
        throughputMBps: 0, errors: 1, errRate: 100, non2xx: 0, timeouts: 1,
        slo: s.slo, pass: false,
      });
    }
  }

  const reportsDir = path.join(__dirname, '..', 'reports');
  fs.mkdirSync(reportsDir, { recursive: true });
  const ts  = new Date().toISOString().replace(/[:.]/g, '-');
  const md  = path.join(reportsDir, `perf-${ts}.md`);
  const js  = path.join(reportsDir, `perf-${ts}.json`);
  const latest = path.join(reportsDir, 'perf-latest.md');

  const markdown = formatMarkdown(rows);
  fs.writeFileSync(md,     markdown);
  fs.writeFileSync(latest, markdown);
  fs.writeFileSync(js,     JSON.stringify({ target: TARGET, capturedAt: new Date().toISOString(), scnoUsed: SCNO, rows }, null, 2));

  const passed = rows.filter(r => r.pass).length;
  console.log(`\n${'═'.repeat(60)}`);
  console.log(`Perf report  → ${md}`);
  console.log(`Summary      → ${passed}/${rows.length} scenarios passed SLO`);
  console.log('═'.repeat(60));

  process.exit(passed === rows.length ? 0 : 1);
}

main();
