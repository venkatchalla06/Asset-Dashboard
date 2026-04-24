'use strict';

/**
 * Live DB probe — run with:
 *   node scripts/probe-live-db.js
 *
 * Connects to both Oracle pools (WEBSITE + EPCCB) using backend .env credentials,
 * prints available tables/views and samples real consumer/user rows so we can
 * write correct SQL for the E2E fixture loader.
 */

require('dotenv').config({ path: require('path').join(__dirname, '../../apepdcl-backend/.env') });

const oracledb = require('oracledb');

const LIB_DIR = process.env.ORACLE_LIB_DIR;
if (LIB_DIR) {
  try { oracledb.initOracleClient({ libDir: LIB_DIR }); console.log('[probe] Thick mode OK:', LIB_DIR); }
  catch (e) { console.warn('[probe] Thick mode skip:', e.message); }
}
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

async function probePool(label, user, password, connectString) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`PROBE: ${label}  (${user}@${connectString})`);
  console.log('='.repeat(60));

  let pool;
  try {
    pool = await oracledb.createPool({ user, password, connectString, poolMin: 1, poolMax: 2, poolTimeout: 30 });
    const conn = await pool.getConnection();

    // Tables
    const tbls = await conn.execute(
      `SELECT TABLE_NAME FROM USER_TABLES ORDER BY TABLE_NAME`,
      {}, { maxRows: 80 }
    );
    console.log('\n--- Tables ---');
    tbls.rows.forEach(r => console.log(' ', r.TABLE_NAME));

    // Views
    const vws = await conn.execute(
      `SELECT VIEW_NAME FROM USER_VIEWS ORDER BY VIEW_NAME`,
      {}, { maxRows: 80 }
    );
    console.log('\n--- Views ---');
    vws.rows.forEach(r => console.log(' ', r.VIEW_NAME));

    // Sample from USER_DETAILS or PORTAL_USERS (common WEBSITE table names)
    const candidates = [
      // Auth user table
      { sql: `SELECT USERNAME, USERTYPE, STATUS FROM ROWNUM <= 5`, tag: 'auth-sample' },
      // Try generic ALL_TABLES to discover cross-schema visibility
      { sql: `SELECT TABLE_NAME, OWNER FROM ALL_TABLES WHERE OWNER != 'SYS' AND OWNER != 'SYSTEM' AND ROWNUM <= 30 ORDER BY OWNER`, tag: 'all-tables-sample' },
    ];

    for (const { sql, tag } of candidates) {
      try {
        const r = await conn.execute(sql, {}, { maxRows: 10 });
        console.log(`\n--- ${tag} ---`);
        r.rows.forEach(row => console.log(JSON.stringify(row)));
      } catch (e) {
        console.log(`\n--- ${tag}: ${e.message.split('\n')[0]} ---`);
      }
    }

    await conn.close();
  } catch (err) {
    console.error(`[probe] ${label} FAIL:`, err.message);
  } finally {
    try { if (pool) await pool.close(2); } catch {}
  }
}

(async () => {
  await probePool(
    'WEBSITE (Portal)',
    process.env.ORACLE_WEBSITE_USER,
    process.env.ORACLE_WEBSITE_PASS,
    `${process.env.ORACLE_WEBSITE_HOST}:${process.env.ORACLE_WEBSITE_PORT}/${process.env.ORACLE_WEBSITE_SERVICE}`
  );

  await probePool(
    'EPCCB (Billing)',
    process.env.ORACLE_EPCCB_USER,
    process.env.ORACLE_EPCCB_PASS,
    `${process.env.ORACLE_EPCCB_HOST}:${process.env.ORACLE_EPCCB_PORT}/${process.env.ORACLE_EPCCB_SERVICE}`
  );
})().catch(console.error);
