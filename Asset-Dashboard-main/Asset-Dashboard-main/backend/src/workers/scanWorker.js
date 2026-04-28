require('dotenv').config();
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pool } = require('../config/db');
const { createAuditLog } = require('../middleware/auditLogger');
const { scanQueue } = require('../services/scanQueue');
const nessusService = require('../services/nessusService');
const { ingestExportFile } = require('../services/vulnerabilityIngestionService');
const { sendScanCompletionSummary, sendNewCriticalAlert, sendScanFailureNotification } = require('../services/emailService');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const EXPORT_POLL_INTERVAL_MS = 5000;
const EXPORT_MAX_WAIT_MS = 10 * 60 * 1000;
const SCAN_POLL_INTERVAL_MS = 30000;
const SCAN_MAX_POLLS = 240;

const waitForExportReady = async (scanId, fileId) => {
  const deadline = Date.now() + EXPORT_MAX_WAIT_MS;
  while (Date.now() < deadline) {
    const status = await nessusService.getScanExportStatus(scanId, fileId);
    if (status?.status === 'ready') return true;
    if (status?.status === 'error') throw new Error(`Nessus export error for scan ${scanId}`);
    await sleep(EXPORT_POLL_INTERVAL_MS);
  }
  throw new Error(`Export readiness timeout for scan ${scanId}`);
};

const getOwnerEmails = async (assetIds) => {
  if (!assetIds || !assetIds.length) return [];
  try {
    const result = await pool.query(
      `SELECT DISTINCT
         COALESCE(NULLIF(owner_email, ''), NULLIF(data->>'ownerEmail', '')) AS owner_email
       FROM assets
       WHERE id = ANY($1::uuid[])
         AND COALESCE(NULLIF(owner_email, ''), NULLIF(data->>'ownerEmail', '')) IS NOT NULL`,
      [assetIds]
    );
    return result.rows.map((r) => r.owner_email);
  } catch { return []; }
};

scanQueue.process(async (job) => {
  const { jobId, nessusScanId, scanAlreadyCompleted = false } = job.data;
  await pool.query(
    `UPDATE scan_jobs SET status = 'polling', started_at = COALESCE(started_at, NOW()), updated_at = NOW() WHERE id = $1`,
    [jobId]
  );

  const jobRow = await pool.query(`SELECT * FROM scan_jobs WHERE id = $1`, [jobId]);
  const scanJobData = jobRow.rows[0] || {};

  for (let i = 0; i < SCAN_MAX_POLLS; i += 1) {
    let status = 'completed';

    if (!scanAlreadyCompleted) {
      const scan = await nessusService.getScan(nessusScanId);
      status = scan?.info?.status || 'unknown';

      // Alert ops if scan has been queued/pending too long
      if (['queued', 'pending'].includes(status) && i * (SCAN_POLL_INTERVAL_MS / 60000) >= 120) {
        console.warn(`[ScanWorker] Scan ${nessusScanId} has been ${status} for >2 hours`);
      }
    }

    if (status === 'completed' || scanAlreadyCompleted) {
      await pool.query(
        `UPDATE scan_jobs SET status = 'ingesting', updated_at = NOW() WHERE id = $1`,
        [jobId]
      );

      // Request export (prefer .nessus XML for richer data, fall back to CSV)
      let exportRes, format;
      try {
        exportRes = await nessusService.createScanExport(nessusScanId, 'nessus');
        format = 'nessus';
      } catch {
        exportRes = await nessusService.createScanExport(nessusScanId, 'csv');
        format = 'csv';
      }

      const fileId = exportRes?.file;
      if (!fileId) throw new Error(`No export file id returned for scan ${nessusScanId}`);

      await waitForExportReady(nessusScanId, fileId);

      const ext = format === 'nessus' ? '.nessus' : '.csv';
      const tempPath = path.join(os.tmpdir(), `nessus-${nessusScanId}-${fileId}${ext}`);

      // Stream to disk — do not buffer in memory
      await nessusService.downloadScanExport(nessusScanId, fileId, tempPath);

      const completedAt = new Date();
      const summary = await ingestExportFile({
        scanJobId: jobId,
        filePath: tempPath,
        scanType: scanJobData.scan_type || 'unauthenticated',
        scanCompletedAt: completedAt,
      });

      // Clean up temp file
      try { fs.unlinkSync(tempPath); } catch {}

      if (summary.skipped) {
        console.log(`[ScanWorker] Scan ${nessusScanId} skipped (duplicate export hash)`);
        await pool.query(
          `UPDATE scan_jobs SET status = 'completed', completed_at = NOW(), updated_at = NOW() WHERE id = $1`,
          [jobId]
        );
        return summary;
      }

      await pool.query(
        `UPDATE scan_jobs SET status = 'completed', completed_at = $1, updated_at = NOW() WHERE id = $2`,
        [completedAt, jobId]
      );

      await createAuditLog({
        action: 'SCAN_COMPLETED',
        entityType: 'ScanJob',
        entityId: jobId,
        description: `Scan ${nessusScanId} completed — ${summary.totalFindings} findings, ${summary.criticalFindings} critical`,
        newValues: summary,
      });

      // Notifications must not fail the job (status is already "completed" above).
      // Compare timestamps in SQL as timestamptz-to-timestamptz only (avoids PG inferring $N as interval).
      try {
        const assetIds = Array.isArray(scanJobData.asset_ids) ? scanJobData.asset_ids : [];
        const ownerEmails = await getOwnerEmails(assetIds);
        const uniqueOwners = [...new Set([...ownerEmails].filter(Boolean))];

        for (const email of uniqueOwners) {
          sendScanCompletionSummary(email, {
            scanName: scanJobData.scan_name,
            jobId,
            totalFindings: summary.totalFindings,
            criticalFindings: summary.criticalFindings,
            highFindings: summary.highFindings,
            kevCount: 0,
            scanType: scanJobData.scan_type,
          }).catch((e) => console.error('[ScanWorker] Email error:', e.message));
        }

        if (summary.criticalFindings > 0 || summary.highFindings > 0) {
          const since = new Date(completedAt.getTime() - 5 * 60 * 1000);
          const newFindings = await pool.query(
            `SELECT v.*, a.owner_email, a.secondary_owner_email, a.owner_manager_email
             FROM vulnerabilities v
             LEFT JOIN assets a ON a.id = v.asset_id
             WHERE v.scan_job_id = $1
               AND v.severity IN ('Critical','High')
               AND v.first_seen >= $2::timestamptz`,
            [jobId, since]
          );
          for (const f of newFindings.rows) {
            const recipients = [f.owner_email, f.secondary_owner_email].filter(Boolean);
            for (const recipient of recipients) {
              sendNewCriticalAlert(recipient, f).catch(() => {});
            }
          }
        }
      } catch (e) {
        console.error('[ScanWorker] Post-completion notifications skipped:', e.message);
      }

      return summary;
    }

    if (['canceled', 'aborted'].includes(status)) {
      throw new Error(`Scan ${nessusScanId} finished with status: ${status}`);
    }

    if (scanAlreadyCompleted) break;
    await sleep(SCAN_POLL_INTERVAL_MS);
  }

  throw new Error(`Scan polling timed out for scan ${nessusScanId} after ${SCAN_MAX_POLLS} polls`);
});

scanQueue.on('failed', async (job, err) => {
  const { jobId } = job.data || {};
  if (!jobId) return;

  console.error(`[ScanWorker] Job ${jobId} failed: ${err.message}`);
  await pool.query(
    `UPDATE scan_jobs SET status = 'failed', error_message = $2, updated_at = NOW() WHERE id = $1`,
    [jobId, err.message]
  );

  try {
    const jobRow = await pool.query(`SELECT * FROM scan_jobs WHERE id = $1`, [jobId]);
    const scanJob = jobRow.rows[0];
    if (scanJob) {
      const recipients = [];
      if (scanJob.initiated_by) {
        const user = await pool.query(`SELECT email FROM users WHERE id = $1`, [scanJob.initiated_by]);
        if (user.rows[0]?.email) recipients.push(user.rows[0].email);
      }
      const assetIds = Array.isArray(scanJob.asset_ids) ? scanJob.asset_ids : [];
      const ownerEmails = await getOwnerEmails(assetIds);
      recipients.push(...ownerEmails);
      sendScanFailureNotification([...new Set(recipients)], scanJob).catch(() => {});
    }
  } catch {}
});

console.log('[ScanWorker] Started and listening for jobs');
