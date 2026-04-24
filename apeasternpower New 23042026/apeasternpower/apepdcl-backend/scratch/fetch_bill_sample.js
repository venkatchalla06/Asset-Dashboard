'use strict';

require('dotenv').config();
const db = require('../config/db');

async function run() {
  try {
    await db.initializeDbPools();
    const conn = await db.getConnection('website');
    
    const scno = '1421600111000393';
    console.log(`--- Fetching Bill for SCNO: ${scno} ---`);
    
    // Attempt to fetch from MBC.LTCONSLEDGER_T
    try {
      const result = await conn.execute(`
        SELECT SCNO, TOT_BILL_AMT, TO_CHAR(BLISSUE_DT, 'DD-MON-YYYY') as BILL_DATE
        FROM MBC.LTCONSLEDGER_T
        WHERE SCNO = :scno AND ROWNUM = 1
      `, { scno });
      console.table(result.rows);
    } catch (e) {
      console.error('Error fetching bill from MBC:', e.message);
    }
    
    await conn.close();
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

run();
