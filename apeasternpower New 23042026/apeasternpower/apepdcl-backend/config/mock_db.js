'use strict';

const logger = require('../utils/logger');
const bcrypt = require('bcryptjs');

// Pre-hash the password 'WEBSITE' for mock verification
const salt = bcrypt.genSaltSync(10);
const mockedHashedPassword = bcrypt.hashSync('WEBSITE', salt);

const mockData = {
  // --- AUTH ---
  "SELECT ID, USERNAME, USER_TYPE": {
    rows: [{
      ID: 1001,
      USERNAME: 'WEBSITE',
      USER_TYPE: 'LT',
      LOGIN_COUNT: 5,
      IS_PASSWORD_CHANGED: 'Y',
      MOBILE_NO: '9876543210',
      EMAIL_ID: 'consumer@example.com',
      OFFICE_ID: 'VJA01',
      CIRCLE_ID: 'VJA',
      PASSWORD: mockedHashedPassword,
      RECORD_STATUS: 'ACTIVE'
    }]
  },
  
  "SELECT S.SCNO, S.MASTER_ID": {
    rows: [
      { SCNO: 'VJA1234567', MASTER_ID: 'M123', OFFICE_ID: 'VJA01' },
      { SCNO: 'VJA7654321', MASTER_ID: 'M456', OFFICE_ID: 'VJA01' }
    ]
  },

  // --- DASHBOARD DATA ---
  "SELECT SCNO, NAME, ADDRESS_1": {
    rows: [{
      SCNO: 'VJA1234567',
      NAME: 'John Doe',
      ADDRESS_1: 'Plot 42, Murali Nagar',
      ADDRESS_2: 'Visakhapatnam',
      MOBILE_NUM: '9876543210',
      EMAIL: 'consumer@example.com',
      CATEGORY: 'LT-DOMESTIC',
      CONTRACTED_LOAD: '2.5kW',
      PHASE: '1'
    }]
  },

  "SELECT BLISSUE_DT, BILL_AMOUNT": {
    rows: [
      { BLISSUE_DT: '2024-03-01', BILL_AMOUNT: 450.00, BILL_DUE_DATE: '2024-03-15', BILL_COLLECTION_AMT: 450.00, BILL_COLLECTION_DATE: '2024-03-10', ARR_DUE: 0 },
      { BLISSUE_DT: '2024-02-01', BILL_AMOUNT: 420.00, BILL_DUE_DATE: '2024-02-15', BILL_COLLECTION_AMT: 420.00, BILL_COLLECTION_DATE: '2024-02-12', ARR_DUE: 0 }
    ]
  },

  // Matches BILL_FETCH_SINGLE (see sql.queries.js) — used by /api/bill/fetch
  "SELECT /*INDEX*/ DISTINCT CONSID AS MASTERID": {
    rows: [{
      MASTERID: 'M123',
      CIRCLE: 'VIZAG',
      ERO: 'MURALI NAGAR',
      SECTION: 'SEC-01',
      SCNO: 'VJA1234567',
      NAME: 'JOHN DOE',
      CATEGORY: 'DOMESTIC (I)',
      BILLDATE: '01-MAR-2024',
      DUE_DATE: '15-MAR-2024',
      ADDRESS: 'Plot 42, Murali Nagar-Visakhapatnam',
      OFFICE_ID: 'VJA01',
      SECOCDE: 'U001',
      DISC_DATE: '31-MAR-2024',
      TOT_BILL_AMT: 450,
      MOBILE_NUM: '9876543210',
      EMAIL: 'consumer@example.com',
      SUPP_RELEASE_DATE: '01-JAN-2010',
      CAT_ID: '1',
      SCCAT: '1',
      LOAD: '2.5',
      PHASE: '1',
      RC_AMOUNT: 0,
      BLISSUE_DT: '01-MAR-2024',
      BILL_DUE_DATE: '15-MAR-2024',
      DISCONN_DATE: null,
      BILL_AMOUNT: 450,
      BILL_COLLECTION_AMT: 0,
      BILL_COLLECTION_DATE: null,
      ACTUALLY_DISCONN_DATE: null,
      DISCONN_ARR: 0,
      STATUS: 'L',
      ACDAMT: 0,
      TEMP_AMT: 0,
      DIVISION_NAME: 'VIZAG-I',
    }]
  },

  "SELECT TRXID, TO_CHAR(PAY_DATE": {
    rows: [
      { TRXID: 'TXN001', PAY_DATE: '10-MAR-2024', AMOUNT: 450.00, STATUS: 'SUCCESS', PAY_GATEWAY: 'BillDesk' },
      { TRXID: 'TXN002', PAY_DATE: '12-FEB-2024', AMOUNT: 420.00, STATUS: 'SUCCESS', PAY_GATEWAY: 'PayTM' }
    ]
  },

  // --- PUBLIC DATA ---
  "SELECT ID, TITLE, FILE_NAME, UPLOAD_DATE, DESCRIPTION, LINK_URL FROM WSS_UPLOADS": {
    rows: [
      { ID: 1, TITLE: "Modernized Portal Live", FILE_NAME: "news1.jpg", UPLOAD_DATE: new Date(), DESCRIPTION: "Enjoy our new 10-theme design suite.", LINK_URL: "#" },
      { ID: 2, TITLE: "Safety First", FILE_NAME: "news2.jpg", UPLOAD_DATE: new Date(), DESCRIPTION: "New safety guidelines for industrial consumers.", LINK_URL: "#" }
    ]
  },
  
  "SELECT * FROM WSS_HOME_DASHBOARD": {
    rows: [
      { TITLE: "47 Lakh+", SUBTITLE: "TOTAL CONSUMERS", SORT_ORDER: 1 },
      { TITLE: "13", SUBTITLE: "DISTRICTS SERVED", SORT_ORDER: 2 },
      { TITLE: "99.8%", SUBTITLE: "SYSTEM UPTIME", SORT_ORDER: 3 },
      { TITLE: "24/7", SUBTITLE: "CONSUMER SUPPORT", SORT_ORDER: 4 }
    ]
  }
};

async function initializeDbPools() {
  logger.info("[MOCK DB] Mock Pools initialized successfully");
  return { success: ['website', 'epccb', 'tpp'], failed: [] };
}

async function executeQuery(poolName, sql, binds = {}, options = {}) {
  logger.info(`[MOCK DB] Executing on '${poolName}': ${sql.substring(0, 80)}...`);
  
  // Find matching mock data by substring match on the SQL
  const key = Object.keys(mockData).find(k => sql.includes(k));
  if (key) {
    return mockData[key];
  }
  
  logger.warn(`[MOCK DB] No mock data for query: ${sql.substring(0, 100)}`);
  return { rows: [] };
}

async function executeDML(poolName, sql, binds = {}) {
  logger.info(`[MOCK DB] Executing DML on '${poolName}': ${sql.substring(0, 80)}...`);
  return { rowsAffected: 1 };
}

async function executeMysqlQuery(sql, binds = []) {
  logger.info(`[MOCK DB] Executing MySQL: ${sql.substring(0, 80)}...`);
  return [];
}

async function closePools() {
  logger.info("[MOCK DB] Mock Pools closed");
}

module.exports = {
  initializeDbPools,
  executeQuery,
  executeDML,
  executeMysqlQuery,
  closePools,
  oracledb: { OUT_FORMAT_OBJECT: 4002 }
};
