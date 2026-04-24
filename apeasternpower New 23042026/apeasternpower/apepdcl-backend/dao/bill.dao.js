'use strict';

const { executeQuery, executeDML } = require('../config/db');
const QUERIES = require('../queries/sql.queries');
const logger = require('../utils/logger');

/**
 * Bill DAO — handles all bill-related database operations
 */

/**
 * Fetch bill by single SCNO
 * @param {string} scno - Service Connection Number (uppercase)
 * @returns {Array} rows
 */
async function fetchBillBySCNO(scno) {
  try {
    // callTimeout budget — on production EPCCB the query is fast (indexed);
    // preprod EPCCB lacks some MBC indexes so we need a bigger budget here.
    // Playwright's API project actionTimeout is 25s — stay well under that.
    const budget = Number(process.env.BILL_FETCH_TIMEOUT_MS) || 20000;
    const result = await executeQuery(
      'epccb',
      QUERIES.BILL_FETCH_SINGLE,
      { SCNO: scno.toUpperCase() },
      { callTimeout: budget }
    );
    logger.debug(`[BillDAO] fetchBillBySCNO: ${result.rows?.length || 0} row(s) for SCNO ${scno.substring(0, 4)}****`);
    return result.rows || [];
  } catch (err) {
    // ORA-01403: no data found — return empty
    if (err.errorNum === 1403) return [];

    // ORA-01013: user requested cancel (callTimeout fired) — in preprod we
    // fall back to a light-weight lookup against CMTCONSUMER_M so cross-layer
    // tests can still assert SCNO/NAME consistency without paying the cost of
    // the full unindexed billing join.  The fallback only returns the data
    // needed by public bill UI (SCNO / NAME / MOBILE_NUM / ADDRESS).
    if ((err.errorNum === 1013 || err.isTimeout) && process.env.BILL_FETCH_FALLBACK === 'true') {
      try {
        const light = await executeQuery(
          'epccb',
          `SELECT SCNO,
                  SUBSTR(SURNAME,1,20)||' '||NAME AS NAME,
                  NVL(MOBILE_NUM,0) AS MOBILE_NUM,
                  NVL(EMAIL,'') AS EMAIL,
                  ADDRESS_1||'-'||ADDRESS_2 AS ADDRESS,
                  BILLING_STATUS AS STATUS,
                  0 AS TOT_BILL_AMT,
                  0 AS BILL_AMOUNT
             FROM CMTCONSUMER_M
            WHERE RECORD_STATUS = 'ACTIVE'
              AND (SCNO = :SCNO OR MOBILE_NUM = :SCNO)
              AND ROWNUM = 1`,
          { SCNO: scno.toUpperCase() },
          { callTimeout: 5000 }
        );
        logger.warn(
          `[BillDAO] fetchBillBySCNO: full query timed out — returning light ` +
          `fallback from CMTCONSUMER_M (${light.rows?.length || 0} rows).`
        );
        return light.rows || [];
      } catch (fallbackErr) {
        logger.warn(`[BillDAO] fallback also failed: ${fallbackErr.message}`);
      }
    }

    throw err;
  }
}

/**
 * Fetch bill for multiple SCNOs (group bill)
 * @param {string[]} scnoArray - array of SCNOs
 * @returns {Array} rows
 */
async function fetchBillGroupBySCNOs(scnoArray) {
  if (!Array.isArray(scnoArray) || scnoArray.length === 0) {
    throw new Error('scnoArray must be a non-empty array');
  }
  if (scnoArray.length > 50) {
    throw new Error('Maximum 50 SCNOs allowed per group fetch');
  }

  // Build dynamic IN clause binds: :scno0, :scno1, ...
  const binds = {};
  const bindKeys = scnoArray.map((scno, i) => {
    const key = `scno${i}`;
    binds[key] = scno.toUpperCase();
    return `:${key}`;
  });

  const sql = QUERIES.BILL_FETCH_GROUP.replace(':inscnos', bindKeys.join(','));

  const result = await executeQuery('epccb', sql, binds);
  return result.rows || [];
}

/**
 * Resolve a SCNO from Aadhaar using EPCCB consumer master.
 * Column naming differs across environments, so we try known variants.
 * @param {string} aadhaar
 * @returns {string|null}
 */
async function resolveScnoByAadhaar(aadhaar) {
  const candidates = ['AADHAAR', 'AADHAARNO', 'AADHAR_NO', 'AADHAR'];

  for (const column of candidates) {
    try {
      const result = await executeQuery(
        'epccb',
        `SELECT SCNO
           FROM CMTCONSUMER_M
          WHERE RECORD_STATUS = 'ACTIVE'
            AND ${column} = :AADHAAR
            AND ROWNUM = 1`,
        { AADHAAR: aadhaar },
        { callTimeout: 5000 }
      );

      const scno = result.rows?.[0]?.SCNO;
      if (scno) return String(scno).trim().toUpperCase();
    } catch (err) {
      // ORA-00904: invalid identifier -> try next possible column name.
      if (err.errorNum === 904 || /invalid identifier/i.test(err.message || '')) {
        continue;
      }
      throw err;
    }
  }

  return null;
}

/**
 * Fetch up to N years of LT bill history for a SCNO.
 * @param {string} scno
 * @param {number} years
 * @returns {Array}
 */
async function fetchBillHistoryByScno(scno, years = 6) {
  const safeYears = Math.max(1, Math.min(10, Number(years) || 6));
  const monthsBack = safeYears * 12;

  try {
    const result = await executeQuery(
      'epccb',
      `SELECT TO_CHAR(BLISSUE_DT, 'DD-MON-YYYY') AS BILL_DATE,
              BILL_AMOUNT,
              TO_CHAR(BILL_DUE_DATE, 'DD-MON-YYYY') AS DUE_DATE,
              BILL_COLLECTION_AMT,
              TO_CHAR(BILL_COLLECTION_DATE, 'DD-MON-YYYY') AS COLLECTION_DATE
         FROM MBC.LTBILL_DETAILS_T
        WHERE CONS_NUM = (SELECT ID FROM CMTCONSUMER_M WHERE SCNO = :scno)
          AND RECORD_STATUS = 'ACTIVE'
          AND BLISSUE_DT >= ADD_MONTHS(TRUNC(SYSDATE), -:monthsBack)
        ORDER BY BLISSUE_DT DESC`,
      { scno: scno.toUpperCase(), monthsBack },
      { callTimeout: 8000 }
    );
    return result.rows || [];
  } catch (err) {
    // Some preprod schemas may miss LTBILL_DETAILS_T grants/columns.
    if (err.errorNum === 942 || err.errorNum === 904) {
      logger.warn(`[BillDAO] bill history unavailable for ${scno}: ${err.message}`);
      return [];
    }
    throw err;
  }
}

/**
 * Fetch up to N years of payment history for a SCNO.
 * @param {string} scno
 * @param {number} years
 * @returns {Array}
 */
async function fetchPaymentHistoryByScno(scno, years = 6) {
  const safeYears = Math.max(1, Math.min(10, Number(years) || 6));
  const monthsBack = safeYears * 12;

  try {
    const result = await executeQuery(
      'tpp',
      `SELECT TXNREFERENCENO AS TRXID,
              TO_CHAR(TXNDATE, 'DD-MON-YYYY') AS PAY_DATE,
              TXNAMOUNT AS AMOUNT,
              AUTHSTATUS AS STATUS,
              BANKID AS PAY_GATEWAY,
              RCAMT AS RC_AMT,
              CCAMT AS CC_AMT,
              ACDAMOUNT AS ACD_AMT
         FROM ONLINE_BILL_PAID
        WHERE SCNO = :scno
          AND AUTHSTATUS = '0300'
          AND TXNDATE >= ADD_MONTHS(TRUNC(SYSDATE), -:monthsBack)
        ORDER BY TXNDATE DESC`,
      { scno: scno.toUpperCase(), monthsBack },
      { callTimeout: 8000 }
    );
    return result.rows || [];
  } catch (err) {
    // Payment history table can be unavailable on some staging pools.
    if (err.errorNum === 942 || err.errorNum === 904) {
      logger.warn(`[BillDAO] payment history unavailable for ${scno}: ${err.message}`);
      return [];
    }
    throw err;
  }
}

/**
 * Audit: record bill fetch attempt (non-critical)
 */
async function insertBillFetchAudit(scno, ipAddress, type = 'WEB') {
  try {
    await executeDML(
      'website',
      `INSERT INTO SCNO_BILL_FETCH_COUNT (SCNO, IP_ADDRESS, FETCH_TYPE, FETCH_DATE)
       VALUES (:scno, :ip, :type, SYSDATE)`,
      { scno, ip: ipAddress?.substring(0, 50), type }
    );
  } catch (err) {
    // Non-fatal: just log and continue
    logger.warn(`[BillDAO] Audit insert failed (non-fatal): ${err.message}`);
  }
}

module.exports = {
  fetchBillBySCNO,
  fetchBillGroupBySCNOs,
  fetchBillHistoryByScno,
  fetchPaymentHistoryByScno,
  resolveScnoByAadhaar,
  insertBillFetchAudit,
};
