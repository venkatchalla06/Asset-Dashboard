'use strict';

require('dotenv').config();
const db = require('../config/db');

async function run() {
  try {
    await db.initializeDbPools();
    const conn = await db.getConnection('website');
    
    console.log('--- Columns in WSS_USER_SCNOMAP ---');
    const result = await conn.execute(`
      SELECT column_name, data_type FROM user_tab_columns WHERE table_name = 'WSS_USER_SCNOMAP'
    `);
    console.table(result.rows);
    
    await conn.close();
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

run();
