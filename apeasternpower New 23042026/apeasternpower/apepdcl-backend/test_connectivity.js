'use strict';

const oracledb = require('oracledb');
const mysql = require('mysql2/promise');

// ──────────────────────────────────────────────
// Oracle Thick Mode Configuration
// ──────────────────────────────────────────────
/**
 * Note: NJS-116 error (Supported in Thick mode only) requires Oracle Instant Client.
 * If you have a specific path to the Instant Client, add it below:
 * libDir: 'C:\\path\\to\\instantclient'
 */
const THICK_MODE_CONFIG = {
  libDir: 'C:\\Users\\ACER\\Downloads\\instantclient-basic-windows.x64-23.26.1.0.0\\instantclient_23_0', 
};

try {
  if (THICK_MODE_CONFIG.libDir) {
    oracledb.initOracleClient(THICK_MODE_CONFIG);
    console.log('✅ Thick mode initialized with path:', THICK_MODE_CONFIG.libDir);
  } else {
    // Attempting automatic initialization (looks in PATH)
    oracledb.initOracleClient();
    console.log('✅ Thick mode initialized from system PATH');
  }
} catch (e) {
  console.log('⚠️  Thick mode initialization failed/skipped:', e.message);
  console.log('    (Falling back to Thin mode; Oracle connections may fail with NJS-116 if using older protocols)');
}

const CONFIGS = {
  website: {
    user: 'WEBSITE',
    password: 'WEBSITE',
    connectString: 'preprodnonepdb.apeasternpower.com:1521/TEST_APEPDCL',
  },
  htbill: {
    user: 'VISEPDCL',
    password: 'VIS#EP@DCL',
    connectString: 'preprodepccbdb.apeasternpower.com:1521/TEST_EPCCB',
  },
  visepdcl: {
    user: 'VISEPDCL',
    password: 'VIS#EP@DCL',
    connectString: 'preprodepccbdb.apeasternpower.com:1521/TEST_EPCCB',
  },
  timsmims: {
    user: 'ONLINE_COLLECTION',
    password: 'ONLINE_COLLECTION',
    connectString: 'preprodnonepdb.apeasternpower.com:1521/TEST_TIMSMIMS',
  },
  feedback: {
    user: 'MCCS',
    password: 'FEEDBACK',
    connectString: 'preprodnonepdb.apeasternpower.com:1521/TEST_HRDB',
  },
  smsInsert: {
    user: 'ONLINE_COLLECTION',
    password: 'ONLINE_COLLECTION',
    connectString: 'preprodnonepdb.apeasternpower.com:1521/TEST_TIMSMIMS',
  },
  gmit: {
    user: 'GMITAPEASTERN',
    password: 'GMITAPEASTERN',
    connectString: 'preprodnonepdb.apeasternpower.com:1521/TEST_APEPDCL',
  },
  mysqlMobile: {
    host: '10.150.0.100',
    port: 3306,
    user: 'root',
    password: 'Reset123',
    database: 'apepdcl',
  }
};

async function testOracle(name, config) {
  console.log(`\nTesting Oracle [${name}] to ${config.connectString}...`);
  let connection;
  try {
    connection = await oracledb.getConnection(config);
    console.log(`✅ Success: Oracle [${name}] connected!`);
    const result = await connection.execute('SELECT user FROM dual');
    console.log(`   Connected as: ${result.rows[0][0]}`);
  } catch (err) {
    if (err.message.includes('NJS-116')) {
       console.error(`❌ Blocked: Oracle [${name}] requires Thick Mode (Oracle Instant Client).`);
    } else {
       console.error(`❌ Failed: Oracle [${name}] error: ${err.message}`);
    }
  } finally {
    if (connection) {
      try { await connection.close(); } catch (e) {}
    }
  }
}

async function testMysql(name, config) {
  console.log(`\nTesting MySQL [${name}] to ${config.host}:${config.port}/${config.database}...`);
  let connection;
  try {
    connection = await mysql.createConnection(config);
    console.log(`✅ Success: MySQL [${name}] connected!`);
    await connection.end();
  } catch (err) {
    console.error(`❌ Failed: MySQL [${name}] error: ${err.message}`);
  }
}

async function runTests() {
  console.log('===============================================================');
  console.log('   APEPDCL Comprehensive JDBC Connectivity Verification');
  console.log('===============================================================');
  
  await testOracle('WEBSITE', CONFIGS.website);
  await testOracle('HTBILL', CONFIGS.htbill);
  await testOracle('VISEPDCL', CONFIGS.visepdcl);
  await testOracle('TIMSMIMS', CONFIGS.timsmims);
  await testOracle('FEEDBACK', CONFIGS.feedback);
  await testOracle('SMS_INSERT', CONFIGS.smsInsert);
  await testOracle('GMIT', CONFIGS.gmit);
  await testMysql('MOBILE_APP_MYSQL', CONFIGS.mysqlMobile);
  
  console.log('\n===============================================================');
  console.log('   All tests completed.');
  console.log('===============================================================');
}

runTests();
