'use strict';

/**
 * Thin wrapper around Playwright's `request` fixture.
 *
 * Why not rely on `baseURL`? Because Playwright uses WHATWG URL resolution:
 * when `baseURL = http://host/api` (no trailing slash) and the spec calls
 * `/auth/login`, the resolver produces `http://host/auth/login` — the `/api`
 * prefix is silently dropped. We build the final URL explicitly to make the
 * behaviour obvious and the specs readable with leading-slash paths.
 *
 * We also persist per-call timing samples to `reports/api-timings/w<idx>.jsonl`
 * so the report generator can aggregate API-only p50/p95 across workers
 * (each Playwright worker is a separate Node process).
 */

const fs = require('fs');
const path = require('path');

const samples = []; // in-process only; persisted copy is the source of truth

const API_URL = (process.env.E2E_API_URL || 'http://localhost:4000/api').replace(/\/+$/, '');

const TIMINGS_DIR = path.join(
  process.env.E2E_TIMINGS_DIR || path.resolve(__dirname, '..', 'reports', 'api-timings')
);

let timingsStream = null;
function getTimingsStream() {
  if (timingsStream) return timingsStream;
  try {
    fs.mkdirSync(TIMINGS_DIR, { recursive: true });
    const wid = process.env.TEST_WORKER_INDEX ?? process.pid;
    const filePath = path.join(TIMINGS_DIR, `w${wid}.jsonl`);
    // Append mode — multiple tests within a worker all stream to the same file
    timingsStream = fs.createWriteStream(filePath, { flags: 'a' });
  } catch {
    timingsStream = null; // fail silent — timing is observability, not correctness
  }
  return timingsStream;
}

function resolveUrl(pathOrUrl) {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const p = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${API_URL}${p}`;
}

function recordTiming(route, ms, status) {
  const sample = { route, ms, status, at: Date.now() };
  samples.push(sample);
  const s = getTimingsStream();
  if (s) s.write(JSON.stringify(sample) + '\n');
}

function getTimings() { return samples.slice(); }
function clearTimings() { samples.length = 0; }

/**
 * Wrap a Playwright `request` fixture with token + timing instrumentation.
 */
function wrap(request, { token } = {}) {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  async function call(method, url, opts = {}) {
    const finalUrl = resolveUrl(url);
    const t0 = Date.now();
    const res = await request[method](finalUrl, {
      ...opts,
      headers: { ...headers, ...(opts.headers || {}) },
    });
    const ms = Date.now() - t0;
    // Record path only (strip host + query) so aggregation groups by endpoint
    let route = finalUrl;
    try { route = new URL(finalUrl).pathname; } catch {}
    recordTiming(route, ms, res.status());
    return res;
  }

  return {
    get:    (url, opts) => call('get',    url, opts),
    post:   (url, opts) => call('post',   url, opts),
    put:    (url, opts) => call('put',    url, opts),
    delete: (url, opts) => call('delete', url, opts),
  };
}

module.exports = { wrap, recordTiming, getTimings, clearTimings, resolveUrl, API_URL, TIMINGS_DIR };
