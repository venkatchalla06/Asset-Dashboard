'use strict';

require('dotenv').config();
const db = require('../config/db');

async function run() {
  try {
    await db.initializeDbPools();
    const conn = await db.getConnection('website');
    
    console.log('--- Tables in WEBSITE Schema ---');
    const result = await conn.execute(`
      SELECT table_name FROM user_tables ORDER BY table_name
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
