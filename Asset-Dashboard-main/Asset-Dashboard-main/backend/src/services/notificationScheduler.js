const cron = require('node-cron');
const { pool } = require('../config/db');
const { sendSlaDueSoonWarning, sendSlaBreachAlert } = require('./emailService');

const getFallbackSecurityRecipients = async () => {
  const rows = await pool.query(
    `SELECT email
     FROM users
     WHERE role IN ('Security Analyst', 'System Admin', 'DEE/IT')
       AND is_active = TRUE
       AND COALESCE(email,'') <> ''`
  );
  return rows.rows.map((r) => r.email);
};

const runDueSoonSweep = async () => {
  const rows = await pool.query(
    `SELECT v.*, a.owner_email, a.secondary_owner_email, a.owner_manager_email
     FROM vulnerabilities v
     LEFT JOIN assets a ON a.id = v.asset_id
     WHERE v.status NOT IN ('resolved','accepted_risk')
       AND v.sla_due_date BETWEEN NOW() AND NOW() + INTERVAL '1 day'`
  );
  const fallback = await getFallbackSecurityRecipients();
  for (const vuln of rows.rows) {
    const recipients = [vuln.owner_email, vuln.secondary_owner_email].filter(Boolean);
    await sendSlaDueSoonWarning(recipients.length ? recipients : fallback, vuln);
  }
  return rows.rows.length;
};

const runBreachSweep = async () => {
  const rows = await pool.query(
    `SELECT v.*, a.owner_email, a.secondary_owner_email, a.owner_manager_email
     FROM vulnerabilities v
     LEFT JOIN assets a ON a.id = v.asset_id
     WHERE v.status NOT IN ('resolved','accepted_risk')
       AND v.sla_due_date < NOW()`
  );
  const fallback = await getFallbackSecurityRecipients();
  for (const vuln of rows.rows) {
    const recipients = [
      vuln.owner_email,
      vuln.secondary_owner_email,
      vuln.owner_manager_email,
    ].filter(Boolean);
    await sendSlaBreachAlert(recipients.length ? recipients : fallback, vuln);
  }
  return rows.rows.length;
};

const startNotificationScheduler = () => {
  // Daily at 09:00 local server time
  cron.schedule('0 9 * * *', async () => {
    try {
      const count = await runDueSoonSweep();
      console.log(`[NotifyScheduler] SLA due-soon sweep complete: ${count}`);
    } catch (e) {
      console.error('[NotifyScheduler] SLA due-soon sweep failed:', e.message);
    }
  });

  // Daily at 10:00 local server time
  cron.schedule('0 10 * * *', async () => {
    try {
      const count = await runBreachSweep();
      console.log(`[NotifyScheduler] SLA breach sweep complete: ${count}`);
    } catch (e) {
      console.error('[NotifyScheduler] SLA breach sweep failed:', e.message);
    }
  });
};

module.exports = {
  startNotificationScheduler,
  runDueSoonSweep,
  runBreachSweep,
};

