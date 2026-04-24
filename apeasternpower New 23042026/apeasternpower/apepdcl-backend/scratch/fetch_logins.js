'use strict';

require('dotenv').config();
const db = require('../config/db');

async function run() {
  try {
    await db.initializeDbPools();
    const conn = await db.getConnection('website');
    
    console.log('--- Sample Portal Logins (WSS_USER) ---');
    const result = await conn.execute(`
      SELECT ID, USERNAME, USER_TYPE, MOBILENO, TO_CHAR(CRATEDATE, 'YYYY-MM-DD') as CREATED
      FROM WSS_USER 
      WHERE ROWNUM <= 5
    `);
    console.table(result.rows);
    
    console.log('\n--- Sample SCNO Mappings ---');
    const mapping = await conn.execute(`
      SELECT USERID, SCNO, CREATED_DT 
      FROM WSS_USER_SCNOMAP 
      WHERE ROWNUM <= 5
    `);
    console.table(mapping.rows);

    await conn.close();
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

run();
