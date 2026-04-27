// Kept for backwards compatibility — delegates to the full emailService.
const emailService = require('./emailService');
const https = require('https');

const SLACK_WEBHOOK_URL = process.env.SLACK_WEBHOOK_URL || '';

const postSlack = async (text) => {
  if (!SLACK_WEBHOOK_URL) return;
  const url = new URL(SLACK_WEBHOOK_URL);
  const body = JSON.stringify({ text });
  return new Promise((resolve) => {
    const req = https.request({
      method: 'POST', hostname: url.hostname, port: url.port || 443,
      path: `${url.pathname}${url.search}`,
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) },
    }, (res) => { res.resume(); resolve(); });
    req.on('error', () => resolve());
    req.write(body);
    req.end();
  });
};

const notifyScanSummary = async ({ scanId, jobId, totalFindings, criticalFindings, ownerEmail }) => {
  const msg = `Nessus scan completed: scan_id=${scanId} findings=${totalFindings} critical=${criticalFindings}`;
  console.log('[NOTIFY]', msg);
  try { await postSlack(msg); } catch {}
  if (ownerEmail) {
    emailService.sendScanCompletionSummary(ownerEmail, {
      scanName: `Scan-${scanId}`, jobId, totalFindings, criticalFindings,
    }).catch(() => {});
  }
};

module.exports = { notifyScanSummary, postSlack };
