const https = require('https');
const { URL } = require('url');
const fs = require('fs');

const NESSUS_BASE_URL = process.env.NESSUS_BASE_URL || '';
const NESSUS_ACCESS_KEY = process.env.NESSUS_ACCESS_KEY || '';
const NESSUS_SECRET_KEY = process.env.NESSUS_SECRET_KEY || '';
const NESSUS_ALLOW_SELF_SIGNED = String(process.env.NESSUS_ALLOW_SELF_SIGNED || 'true') === 'true';
const NESSUS_TIMEOUT_MS = Number(process.env.NESSUS_TIMEOUT_MS || 30000);
const MAX_RETRIES = 3;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ─── Circuit breaker state ────────────────────────────────────────────────────
const cb = { failures: 0, firstFailure: 0, lastFailure: 0, open: false };
const CB_THRESHOLD = 3;
const CB_WINDOW_MS = 60000;
const CB_RESET_MS = 60000;

const circuitBreakerCheck = () => {
  if (!cb.open) return;
  if (Date.now() - cb.lastFailure > CB_RESET_MS) {
    cb.open = false;
    cb.failures = 0;
    cb.firstFailure = 0;
    console.log('[Nessus] Circuit breaker reset — retrying');
    return;
  }
  throw new Error('Nessus circuit breaker open — too many recent failures');
};

const recordFailure = () => {
  const now = Date.now();
  if (!cb.firstFailure || now - cb.firstFailure > CB_WINDOW_MS) {
    cb.firstFailure = now;
    cb.failures = 0;
  }
  cb.failures += 1;
  cb.lastFailure = now;
  if (cb.failures >= CB_THRESHOLD && now - cb.firstFailure <= CB_WINDOW_MS) {
    cb.open = true;
    console.error('[Nessus] Circuit breaker OPEN — Nessus API unavailable');
  }
};

// ─── Core request function ────────────────────────────────────────────────────
const requestNessus = async (method, endpoint, body, attempt = 1) => {
  if (!NESSUS_BASE_URL || !NESSUS_ACCESS_KEY || !NESSUS_SECRET_KEY) {
    throw new Error('Nessus not configured — set NESSUS_BASE_URL, NESSUS_ACCESS_KEY, NESSUS_SECRET_KEY');
  }
  circuitBreakerCheck();

  const url = new URL(endpoint, NESSUS_BASE_URL);
  const payload = body == null ? null : JSON.stringify(body);

  try {
    const response = await new Promise((resolve, reject) => {
      const req = https.request(
        {
          method,
          hostname: url.hostname,
          port: url.port || 443,
          path: `${url.pathname}${url.search}`,
          timeout: NESSUS_TIMEOUT_MS,
          rejectUnauthorized: !NESSUS_ALLOW_SELF_SIGNED,
          headers: {
            'X-ApiKeys': `accessKey=${NESSUS_ACCESS_KEY}; secretKey=${NESSUS_SECRET_KEY}`,
            'Content-Type': 'application/json',
            ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
          },
        },
        (res) => {
          // Handle rate limiting
          if (res.statusCode === 429) {
            const retryAfter = parseInt(res.headers['retry-after'] || '60', 10);
            const err = new Error(`Nessus rate limited — retry after ${retryAfter}s`);
            err.statusCode = 429;
            err.retryAfter = retryAfter;
            return reject(err);
          }

          let raw = '';
          res.on('data', (chunk) => { raw += chunk; });
          res.on('end', () => {
            const ok = res.statusCode >= 200 && res.statusCode < 300;
            let parsed = {};
            if (raw) {
              try { parsed = JSON.parse(raw); } catch { parsed = { raw }; }
            }
            if (!ok) {
              const err = new Error(`Nessus ${method} ${endpoint} → ${res.statusCode}`);
              err.statusCode = res.statusCode;
              err.details = parsed;
              return reject(err);
            }
            cb.failures = 0;
            cb.firstFailure = 0;
            cb.open = false;
            return resolve(parsed);
          });
        }
      );
      req.on('error', reject);
      req.on('timeout', () => req.destroy(new Error(`Nessus timeout: ${method} ${endpoint}`)));
      if (payload) req.write(payload);
      req.end();
    });
    return response;
  } catch (error) {
    if (error.statusCode === 429 && attempt <= MAX_RETRIES) {
      const delay = (error.retryAfter || 60) * 1000;
      await sleep(delay);
      return requestNessus(method, endpoint, body, attempt + 1);
    }
    if (error.statusCode >= 500 && attempt < MAX_RETRIES) {
      recordFailure();
      const backoffMs = 500 * (2 ** (attempt - 1)) + Math.random() * 200;
      await sleep(backoffMs);
      return requestNessus(method, endpoint, body, attempt + 1);
    }
    if (!error.statusCode) recordFailure();
    console.error('[Nessus] Request error', { method, endpoint, message: error.message, statusCode: error.statusCode });
    throw error;
  }
};

// ─── Public API methods ────────────────────────────────────────────────────────
const getServerStatus = () => requestNessus('GET', '/server/status');
const listScans = () => requestNessus('GET', '/scans');
const listPolicies = () => requestNessus('GET', '/policies');
const getScan = (scanId) => requestNessus('GET', `/scans/${scanId}`);
const launchScan = (scanId) => requestNessus('POST', `/scans/${scanId}/launch`, {});
const getScanners = () => requestNessus('GET', '/scanners');
const createScanExport = (scanId, format = 'nessus') =>
  requestNessus('POST', `/scans/${scanId}/export`, { format });
const getScanExportStatus = (scanId, fileId) =>
  requestNessus('GET', `/scans/${scanId}/export/${fileId}/status`);

const resolveTemplateUuid = async (policyId) => {
  if (!policyId) return null;
  const policies = await listPolicies();
  const policy = (policies?.policies || []).find((p) => String(p.id) === String(policyId));
  return policy?.template_uuid || null;
};

const createScan = async ({ name, policyId, scannerId, targets, enabled = false, startTime = null, templateUuid = null }) => {
  const resolvedTemplateUuid = templateUuid || await resolveTemplateUuid(policyId);
  if (!resolvedTemplateUuid) {
    throw new Error(`Unable to resolve Nessus template UUID for policy ${policyId}`);
  }

  const settings = {
    name,
    text_targets: Array.isArray(targets) ? targets.join(',') : String(targets || ''),
    enabled,
    ...(startTime ? { starttime: startTime } : {}),
    ...(scannerId ? { scanner_id: Number(scannerId) } : {}),
    ...(policyId ? { policy_id: Number(policyId) } : {}),
  };
  return requestNessus('POST', '/scans', {
    uuid: resolvedTemplateUuid,
    settings,
  });
};

const createAndLaunchScan = async ({ name, policyId, scannerId, targets, scheduleAt = null, templateUuid = null }) => {
  const created = await createScan({
    name,
    policyId,
    scannerId,
    targets,
    enabled: Boolean(scheduleAt),
    startTime: scheduleAt || null,
    templateUuid,
  });
  const scanId = created?.scan?.id;
  if (!scanId) throw new Error('Nessus scan creation succeeded but scan id was missing');
  if (!scheduleAt) {
    await requestNessus('POST', `/scans/${scanId}/launch`, {});
  }
  return { scanId, raw: created };
};

const downloadScanExport = async (scanId, fileId, outputPath) => {
  const url = new URL(`/scans/${scanId}/export/${fileId}/download`, NESSUS_BASE_URL);
  await new Promise((resolve, reject) => {
    const req = https.request(
      {
        method: 'GET',
        hostname: url.hostname,
        port: url.port || 443,
        path: `${url.pathname}${url.search}`,
        timeout: NESSUS_TIMEOUT_MS,
        rejectUnauthorized: !NESSUS_ALLOW_SELF_SIGNED,
        headers: { 'X-ApiKeys': `accessKey=${NESSUS_ACCESS_KEY}; secretKey=${NESSUS_SECRET_KEY}` },
      },
      (res) => {
        if (res.statusCode < 200 || res.statusCode >= 300) {
          return reject(new Error(`Nessus download failed with status ${res.statusCode}`));
        }
        const writer = fs.createWriteStream(outputPath);
        res.pipe(writer);
        writer.on('finish', resolve);
        writer.on('error', reject);
      }
    );
    req.on('error', reject);
    req.on('timeout', () => req.destroy(new Error('Nessus download timeout')));
    req.end();
  });
  return outputPath;
};

const getNessusHealth = async () => {
  try {
    const status = await getServerStatus();
    return {
      reachable: true,
      status: status?.status || 'unknown',
      timestamp: new Date().toISOString(),
    };
  } catch (e) {
    return { reachable: false, error: e.message, timestamp: new Date().toISOString() };
  }
};

const isConfigured = () =>
  Boolean(NESSUS_BASE_URL && NESSUS_ACCESS_KEY && NESSUS_SECRET_KEY);

module.exports = {
  listScans, listPolicies, getScan, launchScan, createScan, createAndLaunchScan,
  createScanExport, getScanExportStatus, downloadScanExport, getServerStatus,
  getScanners, getNessusHealth, isConfigured,
};
