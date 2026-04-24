'use strict';
require('dotenv').config();
const oracledb = require('oracledb');

(async () => {
  if (process.env.ORACLE_LIB_DIR) { try { oracledb.initOracleClient({ libDir: process.env.ORACLE_LIB_DIR }); } catch {} }
  const c = await oracledb.getConnection({
    user: process.env.ORACLE_WEBSITE_USER,
    password: process.env.ORACLE_WEBSITE_PASS,
    connectString: `${process.env.ORACLE_WEBSITE_HOST}:${process.env.ORACLE_WEBSITE_PORT}/${process.env.ORACLE_WEBSITE_SERVICE}`,
  });
  try {
    const r1 = await c.execute(
      `SELECT OWNER, TABLE_NAME FROM ALL_TABLES WHERE TABLE_NAME LIKE '%SCNO%' ORDER BY OWNER, TABLE_NAME`,
      {}, { outFormat: oracledb.OUT_FORMAT_OBJECT });
    console.log('tables with SCNO in name:', r1.rows);

    const r2 = await c.execute(
      `SELECT OWNER, COLUMN_NAME FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'WSS_USER_SCNOMAP'`,
      {}, { outFormat: oracledb.OUT_FORMAT_OBJECT });
    console.log('WSS_USER_SCNOMAP columns:', r2.rows);

    const r3 = await c.execute(
      `SELECT OWNER, COLUMN_NAME FROM ALL_TAB_COLUMNS WHERE TABLE_NAME = 'WSS_USER' AND OWNER IN (SELECT USER FROM DUAL)`,
      {}, { outFormat: oracledb.OUT_FORMAT_OBJECT });
    console.log('WSS_USER columns (current user):', r3.rows.map(r => r.COLUMN_NAME).join(','));
  } finally { await c.close(); }
})().catch(e => { console.error(e.message); process.exit(1); });
