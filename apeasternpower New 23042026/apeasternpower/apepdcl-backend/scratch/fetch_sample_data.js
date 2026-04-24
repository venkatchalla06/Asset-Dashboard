'use strict';

require('dotenv').config();
const db = require('../config/db');
const logger = require('../utils/logger');

async function run() {
  try {
    console.log('--- Initializing DB Pools ---');
    await db.initializeDbPools();

    console.log('\n--- Fetching Sample Consumer Data (EPCCB) ---');
    try {
      const conn = await db.getConnection('epccb');
      const result = await conn.execute(`
        SELECT SCNO, NAME, CIRCLE_NAME, SECTION_NAME, MOBILE_NUM 
        FROM CMTCONSUMER_M 
        WHERE ROWNUM <= 5
      `);
      console.table(result.rows);
      await conn.close();
    } catch (e) {
      console.error('Error fetching EPCCB data:', e.message);
    }

    console.log('\n--- Fetching Sample Portal Logins (WEBSITE) ---');
    try {
      const conn = await db.getConnection('website');
      const result = await conn.execute(`
        SELECT USERNAME, USER_TYPE, STATUS, TO_CHAR(CREATED_AT, 'YYYY-MM-DD') as CREATED 
        FROM WEBSITE.PORTAL_USERS 
        WHERE ROWNUM <= 5
      `);
      console.table(result.rows);
      await conn.close();
    } catch (e) {
      console.error('Error fetching WEBSITE data:', e.message);
    }

    console.log('\n--- Fetching Recent Payments (TPP) ---');
    try {
      const conn = await db.getConnection('tpp');
      const result = await conn.execute(`
        SELECT SCNO, TXNAMOUNT, AUTHSTATUS, TXNREFERENCENO 
        FROM ONLINE_BILL_PAID 
        WHERE ROWNUM <= 5
        ORDER BY TXNDATE DESC
      `);
      console.table(result.rows);
      await conn.close();
    } catch (e) {
      console.error('Error fetching TPP data:', e.message);
    }

    process.exit(0);
  } catch (err) {
    console.error('Fatal error:', err.message);
    process.exit(1);
  }
}

run();
