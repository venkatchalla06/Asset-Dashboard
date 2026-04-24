'use strict';

/**
 * Seeds a known-password test user in the pre-prod WEBSITE.WSS_USER table so
 * the @critical auth happy-path tests can actually exercise the login flow
 * without needing a human to supply a real consumer password.
 *
 * Run once:   node scripts/seed-e2e-user.js
 *
 * It:
 *   1. Connects to pre-prod WEBSITE (APEPDCL schema, TEST_APEPDCL service).
 *   2. Upserts a user with USERNAME = process.env.E2E_LIVE_AUTH_USER
 *      and PASSWORD = SHA1-base64(process.env.E2E_LIVE_AUTH_PASS).
 *      That hashing matches apepdcl-backend/utils/password.util.sha1Hash().
 *   3. Adds a WSS_USER_SCNOMAP row pointing at a real SCNO from preprod EPCCB
 *      (pulled from fixtures/runtime.json) so /lt/scno-list returns rows.
 *
 * The username / password defaults live in .env:
 *     E2E_LIVE_AUTH_USER=e2e_auto_user
 *     E2E_LIVE_AUTH_PASS=E2ETest@123
 */

require('dotenv').config();

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const oracledb = require('oracledb');

const USER = process.env.E2E_LIVE_AUTH_USER || 'e2e_auto_user';
const PASS = process.env.E2E_LIVE_AUTH_PASS || 'E2ETest@123';
const sha1B64 = (s) => crypto.createHash('sha1').update(s, 'utf8').digest('base64');

async function main() {
  if (process.env.ORACLE_LIB_DIR) {
    try { oracledb.initOracleClient({ libDir: process.env.ORACLE_LIB_DIR }); }
    catch (e) { /* already init */ }
  }

  const connCfg = {
    user:          process.env.ORACLE_WEBSITE_USER,
    password:      process.env.ORACLE_WEBSITE_PASS,
    connectString: `${process.env.ORACLE_WEBSITE_HOST}:${process.env.ORACLE_WEBSITE_PORT}/${process.env.ORACLE_WEBSITE_SERVICE}`,
  };
  console.log('[seed] connecting to', connCfg.connectString, 'as', connCfg.user);

  const conn = await oracledb.getConnection(connCfg);
  try {
    // Discover table columns so the INSERT survives schema drift.
    const cols = (await conn.execute(
      `SELECT COLUMN_NAME, NULLABLE, DATA_TYPE
         FROM USER_TAB_COLUMNS WHERE TABLE_NAME = 'WSS_USER'`,
      {}, { outFormat: oracledb.OUT_FORMAT_OBJECT }
    )).rows.map(r => r.COLUMN_NAME);
    console.log('[seed] WSS_USER columns:', cols.join(', '));

    const hash = sha1B64(PASS);
    console.log('[seed] target username:', USER);
    console.log('[seed] SHA1 hash:      ', hash);

    // Try UPDATE first.
    const upd = await conn.execute(
      `UPDATE WSS_USER
          SET PASSWORD = :pw,
              RECORD_STATUS = 'ACTIVE',
              USER_TYPE = 'LT',
              IS_PASSWORD_CHANGED = 'Y'
        WHERE USERNAME = :u`,
      { pw: hash, u: USER },
      { autoCommit: false }
    );
    console.log('[seed] update rowsAffected:', upd.rowsAffected);

    let userId;
    if (!upd.rowsAffected) {
      // INSERT. We only set columns we know exist.
      const insCols = ['USERNAME', 'PASSWORD', 'USER_TYPE', 'RECORD_STATUS', 'IS_PASSWORD_CHANGED'];
      const insVals = [':u', ':pw', "'LT'", "'ACTIVE'", "'Y'"];
      const binds = { u: USER, pw: hash };

      if (cols.includes('EMAIL')) { insCols.push('EMAIL');  insVals.push(':em'); binds.em = 'e2e_auto@example.com'; }
      if (cols.includes('MOBILENO')) { insCols.push('MOBILENO'); insVals.push(':mb'); binds.mb = '9999999999'; }
      if (cols.includes('CREATED_DATE')) { insCols.push('CREATED_DATE'); insVals.push('SYSDATE'); }
      if (cols.includes('LOGIN_COUNT')) { insCols.push('LOGIN_COUNT'); insVals.push('0'); }
      if (cols.includes('FIRSTNAME')) { insCols.push('FIRSTNAME'); insVals.push("'E2E'"); }
      if (cols.includes('LASTNAME'))  { insCols.push('LASTNAME');  insVals.push("'Auto'"); }
      if (cols.includes('ID')) {
        // Try to fetch a fresh ID via sequence if one exists; else compute max+1.
        try {
          const seq = await conn.execute(
            `SELECT NVL(MAX(ID),0)+1 AS NEWID FROM WSS_USER`,
            {}, { outFormat: oracledb.OUT_FORMAT_OBJECT }
          );
          binds.id = seq.rows[0].NEWID;
          insCols.unshift('ID');
          insVals.unshift(':id');
        } catch (e) {
          console.warn('[seed] could not compute ID:', e.message);
        }
      }

      const sql = `INSERT INTO WSS_USER (${insCols.join(',')}) VALUES (${insVals.join(',')})`;
      console.log('[seed] INSERT:', sql);
      const ins = await conn.execute(sql, binds, { autoCommit: false });
      console.log('[seed] insert rowsAffected:', ins.rowsAffected);
    }

    // Fetch the user ID for scno-map wiring.
    const idRow = await conn.execute(
      `SELECT ID FROM WSS_USER WHERE USERNAME = :u AND RECORD_STATUS = 'ACTIVE'`,
      { u: USER }, { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    userId = idRow.rows[0]?.ID;
    console.log('[seed] resolved ID:', userId);

    // Map EVERY LT SCNO from runtime fixtures so /lt/scno-list returns rows
    // that are cross-verifiable against the fixture-truth SCNOs used by the
    // cross-layer bill test (whichever SCNO the billing query returns fast).
    const runtimePath = path.join(__dirname, '..', 'fixtures', 'runtime.json');
    if (userId && fs.existsSync(runtimePath)) {
      const runtime = JSON.parse(fs.readFileSync(runtimePath, 'utf8'));
      const scnoList = (runtime.ltConsumers || []).map(c => c.scno).filter(Boolean);
      for (const scno of scnoList) {
        // WSS_USER_SCNOMAP preprod columns (known):
        //   ID, SCNO, USERID, LT_HT, SCMASTERID, SEC_CODE, OFFICE_ID,
        //   CREATED_DT, RECORD_STATUS, UPDATED_DT, BILL_ON_EMAIL, …
        try {
          const delCnt = await conn.execute(
            `DELETE FROM WSS_USER_SCNOMAP WHERE USERID = :p1 AND SCNO = :p2`,
            { p1: userId, p2: scno }, { autoCommit: false }
          );
          console.log('[seed] cleared old map rows:', delCnt.rowsAffected);

          const nextId = (await conn.execute(
            `SELECT NVL(MAX(ID),0)+1 AS N FROM WSS_USER_SCNOMAP`,
            {}, { outFormat: oracledb.OUT_FORMAT_OBJECT }
          )).rows[0].N;

          const ins = await conn.execute(
            `INSERT INTO WSS_USER_SCNOMAP
               (ID, USERID, SCNO, SCMASTERID, SEC_CODE, LT_HT, OFFICE_ID,
                RECORD_STATUS, CREATED_DT)
             VALUES (:p1, :p2, :p3, :p4, '0000', 'LT', 0, 'ACTIVE', SYSDATE)`,
            { p1: nextId, p2: userId, p3: scno, p4: scno },
            { autoCommit: false }
          );
          console.log('[seed] map insert rowsAffected:', ins.rowsAffected, 'id:', nextId);
        } catch (e) {
          console.warn('[seed] SCNO-map insert failed:', e.message);
        }
      }
    }

    await conn.commit();
    console.log('[seed] ✓ committed. Test user is ready:');
    console.log(`       username=${USER}  password=${PASS}`);
  } catch (err) {
    await conn.rollback().catch(() => {});
    console.error('[seed] FAILED:', err.message);
    process.exitCode = 1;
  } finally {
    await conn.close().catch(() => {});
  }
}

main();
