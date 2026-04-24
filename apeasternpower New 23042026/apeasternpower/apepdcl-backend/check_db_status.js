'use strict';

require('dotenv').config();
const oracledb = require('oracledb');

const LIB_PATH = 'C:\\Users\\ACER\\Downloads\\instantclient-basic-windows.x64-23.26.1.0.0\\instantclient_23_0';

try {
  oracledb.initOracleClient({ libDir: LIB_PATH });
} catch (err) {
  // Client already initialized or path wrong
}

const dbConfigs = {
  website: {
    user: process.env.ORACLE_WEBSITE_USER,
    password: process.env.ORACLE_WEBSITE_PASS,
    connectString: `${process.env.ORACLE_WEBSITE_HOST}:${process.env.ORACLE_WEBSITE_PORT}/${process.env.ORACLE_WEBSITE_SERVICE}`,
  },
  epccb: {
    user: process.env.ORACLE_EPCCB_USER,
    password: process.env.ORACLE_EPCCB_PASS?.replace(/"/g, ''), // remove quotes for manual connection
    connectString: `${process.env.ORACLE_EPCCB_HOST}:${process.env.ORACLE_EPCCB_PORT}/${process.env.ORACLE_EPCCB_SERVICE}`,
  },
  tpp: {
    user: process.env.ORACLE_TPP_USER,
    password: process.env.ORACLE_TPP_PASS,
    connectString: `${process.env.ORACLE_TPP_HOST}:${process.env.ORACLE_TPP_PORT}/${process.env.ORACLE_TPP_SERVICE}`,
  },
  feedback: {
    user: process.env.ORACLE_FEEDBACK_USER,
    password: process.env.ORACLE_FEEDBACK_PASS,
    connectString: `${process.env.ORACLE_FEEDBACK_HOST}:${process.env.ORACLE_FEEDBACK_PORT}/${process.env.ORACLE_FEEDBACK_SERVICE}`,
  },
  gmit: {
    user: process.env.ORACLE_GMIT_USER,
    password: process.env.ORACLE_GMIT_PASS,
    connectString: `${process.env.ORACLE_GMIT_HOST}:${process.env.ORACLE_GMIT_PORT}/${process.env.ORACLE_GMIT_SERVICE}`,
  },
};

async function checkConnections() {
  console.log('--- APEPDCL Database Connectivity Audit ---');
  for (const [name, config] of Object.entries(dbConfigs)) {
    let conn;
    try {
      conn = await oracledb.getConnection(config);
      console.log(`[PASS] ${name.toUpperCase()}: Connection Successful`);
    } catch (err) {
      console.error(`[FAIL] ${name.toUpperCase()}: ${err.message}`);
    } finally {
      if (conn) {
        try { await conn.close(); } catch (e) {}
      }
    }
  }
  console.log('--- Audit Complete ---');
}

checkConnections();
