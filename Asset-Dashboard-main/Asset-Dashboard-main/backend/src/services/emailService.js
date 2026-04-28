const https = require('https');
const { pool } = require('../config/db');

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY || '';
const FROM_EMAIL = process.env.SENDGRID_FROM_EMAIL || 'noreply@apepdcl.com';
const FROM_NAME = process.env.SENDGRID_FROM_NAME || 'APEPDCL Security Team';
const APP_URL = process.env.FRONTEND_URL || 'http://localhost:3000';
const DEDUP_WINDOW_HOURS = 24;

// ─── Raw SendGrid v3 call (no new dependencies) ───────────────────────────────
const sendViaSendGrid = async (to, subject, html) => {
  if (!SENDGRID_API_KEY) {
    console.log(`[EMAIL] No SENDGRID_API_KEY — email suppressed to ${to}: ${subject}`);
    return { simulated: true };
  }
  const recipients = Array.isArray(to) ? to : [to];
  const body = JSON.stringify({
    personalizations: [{ to: recipients.map((e) => ({ email: e })) }],
    from: { email: FROM_EMAIL, name: FROM_NAME },
    subject,
    content: [{ type: 'text/html', value: html }],
  });

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: 'api.sendgrid.com',
        path: '/v3/mail/send',
        method: 'POST',
        headers: {
          Authorization: `Bearer ${SENDGRID_API_KEY}`,
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(body),
        },
        timeout: 15000,
      },
      (res) => {
        let raw = '';
        res.on('data', (c) => { raw += c; });
        res.on('end', () => {
          if (res.statusCode >= 200 && res.statusCode < 300) return resolve({ statusCode: res.statusCode });
          reject(new Error(`SendGrid error ${res.statusCode}: ${raw}`));
        });
      }
    );
    req.on('error', reject);
    req.on('timeout', () => req.destroy(new Error('SendGrid timeout')));
    req.write(body);
    req.end();
  });
};

// ─── Deduplication guard ──────────────────────────────────────────────────────
const isDuplicate = async (triggerType, vulnId, recipientEmail) => {
  try {
    const result = await pool.query(
      `SELECT 1 FROM email_audit_log
       WHERE trigger_type = $1
         AND (vuln_id = $2 OR ($2 IS NULL AND vuln_id IS NULL))
         AND recipient_email = $3
         AND sent_at > NOW() - INTERVAL '${DEDUP_WINDOW_HOURS} hours'
         AND status = 'sent'
       LIMIT 1`,
      [triggerType, vulnId || null, recipientEmail]
    );
    return result.rows.length > 0;
  } catch { return false; }
};

// ─── Audit logging ────────────────────────────────────────────────────────────
const logEmail = async (triggerType, recipientEmail, vulnId, scanJobId, subject, status, errorMsg) => {
  try {
    await pool.query(
      `INSERT INTO email_audit_log (trigger_type, recipient_email, vuln_id, scan_job_id, subject, status, last_error)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [triggerType, recipientEmail, vulnId || null, scanJobId || null, subject, status, errorMsg || null]
    );
  } catch (e) {
    console.error('[EMAIL] Audit log failed:', e.message);
  }
};

// ─── Retry wrapper ────────────────────────────────────────────────────────────
const sendWithRetry = async (to, subject, html, triggerType, vulnId, scanJobId, maxRetries = 3) => {
  const recipients = Array.isArray(to) ? to : [to];
  for (const email of recipients) {
    if (!email) continue;
    if (await isDuplicate(triggerType, vulnId, email)) {
      console.log(`[EMAIL] Dedup skip: ${triggerType} → ${email}`);
      continue;
    }

    let lastError = null;
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        await sendViaSendGrid(email, subject, html);
        await logEmail(triggerType, email, vulnId, scanJobId, subject, 'sent', null);
        break;
      } catch (e) {
        lastError = e.message;
        if (attempt < maxRetries) await new Promise((r) => setTimeout(r, 15 * 60 * 1000));
      }
    }
    if (lastError) {
      await logEmail(triggerType, email, vulnId, scanJobId, subject, 'failed', lastError);
      console.error(`[EMAIL] Failed after ${maxRetries} attempts to ${email}: ${lastError}`);
    }
  }
};

// ─── HTML helpers ─────────────────────────────────────────────────────────────
const severityColor = (s) => ({
  Critical: '#dc2626', High: '#ea580c', Medium: '#d97706', Low: '#3b82f6'
})[s] || '#6b7280';

const baseHtml = (title, body) => `
<!DOCTYPE html><html><head><meta charset="utf-8">
<style>body{font-family:Arial,sans-serif;background:#f3f4f6;margin:0;padding:20px}
.card{background:#fff;border-radius:8px;padding:24px;max-width:600px;margin:0 auto}
.header{background:#1e3a5f;color:#fff;padding:16px 24px;border-radius:8px 8px 0 0;margin:-24px -24px 20px}
.badge{display:inline-block;padding:3px 10px;border-radius:12px;font-size:12px;font-weight:700;color:#fff}
.cta{display:inline-block;background:#0d9488;color:#fff;padding:10px 20px;border-radius:6px;text-decoration:none;font-weight:600;margin-top:16px}
table{width:100%;border-collapse:collapse}td,th{padding:8px 12px;border:1px solid #e5e7eb;text-align:left;font-size:13px}
th{background:#f9fafb;font-weight:600}
</style></head><body>
<div class="card">
  <div class="header"><h2 style="margin:0;font-size:16px">${title}</h2></div>
  ${body}
  <p style="font-size:11px;color:#9ca3af;margin-top:24px;border-top:1px solid #e5e7eb;padding-top:12px">
    APEPDCL Security Operations Centre &bull; This is an automated security notification.
  </p>
</div></body></html>`;

// ─── Trigger 1: Scan completion summary ───────────────────────────────────────
const sendScanCompletionSummary = async (ownerEmail, scanSummary, delta = {}) => {
  if (!ownerEmail) return;
  const { scanName, jobId, totalFindings, criticalFindings, highFindings, mediumFindings, lowFindings, kevCount, scanType } = scanSummary;

  const html = baseHtml('Nessus Scan Completed', `
    <p>A vulnerability scan has completed for assets you own.</p>
    <table>
      <tr><th>Scan Name</th><td>${scanName || 'N/A'}</td></tr>
      <tr><th>Scan Type</th><td>${scanType === 'authenticated' ? '✓ Authenticated (higher fidelity)' : 'Unauthenticated'}</td></tr>
      <tr><th>Critical</th><td style="color:#dc2626;font-weight:700">${criticalFindings || 0} ${delta.critical ? `(▲${delta.critical} new)` : ''}</td></tr>
      <tr><th>High</th><td style="color:#ea580c">${highFindings || 0} ${delta.high ? `(▲${delta.high} new)` : ''}</td></tr>
      <tr><th>Medium</th><td style="color:#d97706">${mediumFindings || 0}</td></tr>
      <tr><th>Low</th><td style="color:#3b82f6">${lowFindings || 0}</td></tr>
      <tr><th>Total Findings</th><td>${totalFindings || 0}</td></tr>
      ${kevCount ? `<tr><th style="color:#7c3aed">CISA KEV</th><td><strong>${kevCount} findings are in the Known Exploited Vulnerabilities catalog</strong></td></tr>` : ''}
    </table>
    <a href="${APP_URL}/vulnerabilities" class="cta">View Full Results →</a>
  `);

  await sendWithRetry(ownerEmail, `[APEPDCL Security] Scan Completed: ${scanName}`, html, 'scan_completion', null, jobId);
};

// ─── Trigger 2: New Critical/High vulnerability ───────────────────────────────
const sendNewCriticalAlert = async (ownerEmail, vuln, enrichment = {}) => {
  if (!ownerEmail) return;
  const isKev = vuln.in_cisa_kev || enrichment.in_cisa_kev;
  const deepLink = `${APP_URL}/vulnerabilities?id=${vuln.id}`;

  const html = baseHtml(
    `${isKev ? '⚠ ACTIVELY EXPLOITED — ' : ''}New ${vuln.severity} Vulnerability Detected`,
    `
    ${isKev ? '<p style="background:#fef3c7;border-left:4px solid #d97706;padding:10px;font-weight:600">⚠ This CVE is actively exploited in the wild (CISA KEV catalog)</p>' : ''}
    <table>
      <tr><th>Asset</th><td>${vuln.host_ip || 'N/A'} / ${vuln.host_fqdn || ''}</td></tr>
      <tr><th>Public Facing</th><td>${vuln.is_public_facing ? '<span style="color:#dc2626">YES</span>' : 'No'}</td></tr>
      <tr><th>CVE</th><td><strong>${vuln.cve || 'N/A'}</strong></td></tr>
      <tr><th>Severity</th><td><span class="badge" style="background:${severityColor(vuln.severity)}">${vuln.severity}</span></td></tr>
      <tr><th>CVSS v3</th><td>${vuln.cvss_v3_base_score || vuln.cvss_score || 'N/A'}</td></tr>
      <tr><th>EPSS Score</th><td>${vuln.epss_score != null ? `${(vuln.epss_score * 100).toFixed(1)}% exploitation probability (${vuln.epss_percentile != null ? Math.round(vuln.epss_percentile * 100) + 'th percentile' : ''})` : 'N/A'}</td></tr>
      <tr><th>VPR Score</th><td>${vuln.vpr_score || 'N/A'}</td></tr>
      <tr><th>Scan Type</th><td>${vuln.scan_type === 'authenticated' ? 'Authenticated scan' : 'Unauthenticated scan — actual exposure may be higher'}</td></tr>
      <tr><th>SLA Deadline</th><td>${vuln.sla_due_date ? new Date(vuln.sla_due_date).toLocaleDateString('en-IN') : 'N/A'} ${vuln.is_public_facing ? '(Public-facing SLA)' : '(Internal SLA)'}</td></tr>
      <tr><th>Port</th><td>${vuln.port || 'N/A'} / ${vuln.protocol || ''}</td></tr>
    </table>
    <p><strong>Description:</strong> ${(vuln.description || '').substring(0, 500)}</p>
    <p><strong>Solution:</strong> ${(vuln.solution || '').substring(0, 300)}</p>
    <a href="${deepLink}" class="cta">Assign &amp; Remediate →</a>
  `
  );

  await sendWithRetry(
    ownerEmail,
    `[APEPDCL Security] ${isKev ? '⚠ CISA KEV — ' : ''}New ${vuln.severity}: ${vuln.title || vuln.cve}`,
    html,
    'new_critical_alert',
    vuln.id,
    vuln.scan_job_id
  );
};

// ─── Trigger 3: Regression alert ──────────────────────────────────────────────
const sendRegressionAlert = async (recipients, vuln, history = {}) => {
  if (!recipients || !recipients.length) return;
  const html = baseHtml('Resolved Vulnerability Has Reappeared', `
    <p style="background:#fee2e2;border-left:4px solid #dc2626;padding:10px;font-weight:600">
      A previously resolved vulnerability has reappeared on ${vuln.host_ip || 'this asset'}.
      The SLA clock has been reset.
    </p>
    <table>
      <tr><th>Asset</th><td>${vuln.host_ip} / ${vuln.host_fqdn || ''}</td></tr>
      <tr><th>CVE</th><td>${vuln.cve || 'N/A'}</td></tr>
      <tr><th>Severity</th><td><span class="badge" style="background:${severityColor(vuln.severity)}">${vuln.severity}</span></td></tr>
      <tr><th>Previously Resolved</th><td>${history.resolved_at ? new Date(history.resolved_at).toLocaleDateString('en-IN') : 'N/A'}</td></tr>
      <tr><th>Resolved By</th><td>${history.resolved_by || 'N/A'}</td></tr>
      <tr><th>New SLA Deadline</th><td>${vuln.sla_due_date ? new Date(vuln.sla_due_date).toLocaleDateString('en-IN') : 'N/A'}</td></tr>
    </table>
    <a href="${APP_URL}/vulnerabilities?id=${vuln.id}" class="cta">View Remediation History →</a>
  `);

  for (const r of recipients.filter(Boolean)) {
    await sendWithRetry(
      r,
      `[APEPDCL Security] REGRESSION: ${vuln.title || vuln.cve} reappeared on ${vuln.host_ip}`,
      html,
      'regression_alert',
      vuln.id,
      null
    );
  }
};

// ─── Trigger 4: SLA due-soon warning ──────────────────────────────────────────
const sendSlaDueSoonWarning = async (recipients, vuln) => {
  if (!recipients || !recipients.length) return;
  const daysLeft = Math.ceil((new Date(vuln.sla_due_date) - Date.now()) / 86400000);
  const html = baseHtml('SLA Deadline Approaching', `
    <p style="background:#fef3c7;border-left:4px solid #d97706;padding:10px;font-weight:600">
      A vulnerability on your assets is due for remediation in ${daysLeft} day(s).
      ${vuln.is_public_facing ? 'This is a PUBLIC-FACING asset — policy violation if not remediated by the deadline.' : ''}
    </p>
    <table>
      <tr><th>Asset</th><td>${vuln.host_ip} / ${vuln.host_fqdn || ''}</td></tr>
      <tr><th>CVE</th><td>${vuln.cve || 'N/A'}</td></tr>
      <tr><th>Severity</th><td><span class="badge" style="background:${severityColor(vuln.severity)}">${vuln.severity}</span></td></tr>
      <tr><th>SLA Due Date</th><td><strong>${new Date(vuln.sla_due_date).toLocaleDateString('en-IN')}</strong></td></tr>
      <tr><th>Days Remaining</th><td style="color:#d97706;font-weight:700">${daysLeft}</td></tr>
    </table>
    <a href="${APP_URL}/vulnerabilities?id=${vuln.id}" class="cta">Update Remediation Status →</a>
  `);

  for (const r of recipients.filter(Boolean)) {
    await sendWithRetry(r, `[APEPDCL Security] SLA Due in ${daysLeft} days: ${vuln.title || vuln.cve}`, html, 'sla_due_soon', vuln.id, null);
  }
};

// ─── Trigger 5: SLA breach ────────────────────────────────────────────────────
const sendSlaBreachAlert = async (recipients, vuln) => {
  if (!recipients || !recipients.length) return;
  const daysOverdue = Math.abs(Math.ceil((new Date(vuln.sla_due_date) - Date.now()) / 86400000));
  const html = baseHtml('SLA BREACHED — Immediate Action Required', `
    <p style="background:#fee2e2;border-left:4px solid #dc2626;padding:10px;font-weight:700">
      SLA BREACH: A vulnerability has exceeded its remediation deadline by ${daysOverdue} day(s).
    </p>
    <table>
      <tr><th>Asset</th><td>${vuln.host_ip} / ${vuln.host_fqdn || ''}</td></tr>
      <tr><th>Public Facing</th><td>${vuln.is_public_facing ? '<span style="color:#dc2626">YES</span>' : 'No'}</td></tr>
      <tr><th>CVE</th><td>${vuln.cve || 'N/A'}</td></tr>
      <tr><th>Severity</th><td><span class="badge" style="background:${severityColor(vuln.severity)}">${vuln.severity}</span></td></tr>
      <tr><th>SLA Was Due</th><td><strong>${new Date(vuln.sla_due_date).toLocaleDateString('en-IN')}</strong></td></tr>
      <tr><th>Days Overdue</th><td style="color:#dc2626;font-weight:700">${daysOverdue}</td></tr>
      <tr><th>Current Status</th><td>${vuln.status}</td></tr>
    </table>
    <p>Escalation: Please remediate this vulnerability immediately or formally accept the risk through the approval workflow.</p>
    <a href="${APP_URL}/vulnerabilities?id=${vuln.id}" class="cta">View Vulnerability →</a>
  `);

  for (const r of recipients.filter(Boolean)) {
    await sendWithRetry(r, `[APEPDCL Security] SLA BREACH: ${vuln.title || vuln.cve} — ${daysOverdue}d overdue`, html, 'sla_breach', vuln.id, null);
  }
};

// ─── Trigger 6: Scan failure ──────────────────────────────────────────────────
const sendScanFailureNotification = async (recipients, scanJob) => {
  if (!recipients || !recipients.length) return;
  const html = baseHtml('Nessus Scan Failed', `
    <p style="background:#fee2e2;border-left:4px solid #dc2626;padding:10px;font-weight:600">
      A vulnerability scan has failed. Please investigate and re-run the scan.
    </p>
    <table>
      <tr><th>Scan Name</th><td>${scanJob.scan_name || 'N/A'}</td></tr>
      <tr><th>Nessus Scan ID</th><td>${scanJob.nessus_scan_id}</td></tr>
      <tr><th>Status</th><td>${scanJob.status}</td></tr>
      <tr><th>Error</th><td style="color:#dc2626">${scanJob.error_message || 'Unknown error'}</td></tr>
      <tr><th>Started At</th><td>${scanJob.started_at ? new Date(scanJob.started_at).toLocaleString('en-IN') : 'N/A'}</td></tr>
    </table>
    <p>To re-run: log into the dashboard and initiate a new scan for the same targets.</p>
    <a href="${APP_URL}/vulnerabilities" class="cta">Go to Scan Dashboard →</a>
  `);

  for (const r of recipients.filter(Boolean)) {
    await sendWithRetry(r, `[APEPDCL Security] Scan Failed: ${scanJob.scan_name}`, html, 'scan_failure', null, scanJob.id);
  }
};

// ─── Trigger 7: Approval request ──────────────────────────────────────────────
const sendApprovalRequest = async (approverEmails, approval) => {
  if (!approverEmails || !approverEmails.length) return;
  const approveUrl = `${APP_URL}/approvals/${approval.id}/approve`;
  const rejectUrl = `${APP_URL}/approvals/${approval.id}/reject`;

  const html = baseHtml('Approval Required', `
    <p>An action requires your approval in the APEPDCL Security platform.</p>
    <table>
      <tr><th>Action</th><td><strong>${approval.action_type}</strong></td></tr>
      <tr><th>Requested By</th><td>${approval.requested_by_name || 'N/A'}</td></tr>
      <tr><th>Entity</th><td>${approval.entity_type}: ${approval.entity_id}</td></tr>
      <tr><th>Reason</th><td>${approval.payload?.reason || 'N/A'}</td></tr>
      <tr><th>Expires</th><td>${approval.expires_at ? new Date(approval.expires_at).toLocaleDateString('en-IN') : '7 days'}</td></tr>
    </table>
    <p>
      <a href="${approveUrl}" class="cta" style="background:#16a34a;margin-right:8px">Approve →</a>
      <a href="${rejectUrl}" class="cta" style="background:#dc2626">Reject →</a>
    </p>
    <p style="font-size:11px;color:#9ca3af">Or log in to the platform: <a href="${APP_URL}/approvals">Approval Queue</a></p>
  `);

  for (const r of approverEmails.filter(Boolean)) {
    await sendWithRetry(r, `[APEPDCL Security] Approval Required: ${approval.action_type}`, html, 'approval_request', null, null);
  }
};

// ─── Trigger 8: Ticket created/updated ───────────────────────────────────────
const sendTicketLifecycleNotification = async (recipientEmail, ticket, vuln, event = 'created') => {
  if (!recipientEmail || !ticket) return;
  const titleMap = {
    created: 'Remediation Ticket Created',
    updated: 'Remediation Ticket Updated',
    resolved: 'Remediation Ticket Resolved',
  };
  const subjectMap = {
    created: `[APEPDCL Security] Ticket Created: ${ticket.ticket_id}`,
    updated: `[APEPDCL Security] Ticket Updated: ${ticket.ticket_id}`,
    resolved: `[APEPDCL Security] Ticket Resolved: ${ticket.ticket_id}`,
  };
  const html = baseHtml(titleMap[event] || titleMap.updated, `
    <p>A remediation ticket has changed in the vulnerability lifecycle workflow.</p>
    <table>
      <tr><th>Ticket</th><td><strong>${ticket.ticket_id}</strong></td></tr>
      <tr><th>Status</th><td>${ticket.status}</td></tr>
      <tr><th>Priority</th><td>${ticket.priority || 'P2'}</td></tr>
      <tr><th>Owner</th><td>${ticket.owner_name || 'N/A'} (${ticket.owner_email || 'N/A'})</td></tr>
      <tr><th>Assignee</th><td>${ticket.assignee_name || 'N/A'} (${ticket.assignee_email || 'N/A'})</td></tr>
      <tr><th>Due Date</th><td>${ticket.due_date ? new Date(ticket.due_date).toLocaleDateString('en-IN') : 'N/A'}</td></tr>
      <tr><th>Vulnerability</th><td>${vuln?.title || ticket.title || 'N/A'}</td></tr>
      <tr><th>CVE</th><td>${vuln?.cve || 'N/A'}</td></tr>
      <tr><th>Asset</th><td>${vuln?.host_ip || 'N/A'} / ${vuln?.host_fqdn || ''}</td></tr>
    </table>
    <a href="${APP_URL}/vulnerabilities" class="cta">Open Vulnerability Dashboard →</a>
  `);
  await sendWithRetry(recipientEmail, subjectMap[event] || subjectMap.updated, html, 'ticket_lifecycle', vuln?.id || null, null);
};

module.exports = {
  sendScanCompletionSummary,
  sendNewCriticalAlert,
  sendRegressionAlert,
  sendSlaDueSoonWarning,
  sendSlaBreachAlert,
  sendScanFailureNotification,
  sendApprovalRequest,
  sendTicketLifecycleNotification,
};
