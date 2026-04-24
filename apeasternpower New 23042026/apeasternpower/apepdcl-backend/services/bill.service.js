'use strict';

const billDAO = require('../dao/bill.dao');
const ValidationUtil = require('../utils/validation.util');
const PDFDocument = require('pdfkit');

// SCNO format validation: 2-3 uppercase letters + 6-15 digits
const SCNO_REGEX = /^[A-Z0-9]{6,20}$/;
const MOBILE_REGEX = /^[6-9]\d{9}$/;

/**
 * Bill Service — business logic for bill operations
 */

/**
 * Fetch bill for a single SCNO
 */
async function getBillBySCNO(scno, ipAddress) {
  const normalized = scno?.trim().toUpperCase();

  if (!normalized || !SCNO_REGEX.test(normalized)) {
    throw {
      status: 400,
      message: 'Invalid Service Connection Number format. Expected format: 2-3 letters + 6-15 digits (e.g., VJA1234567)',
    };
  }

  const rows = await billDAO.fetchBillBySCNO(normalized);

  if (!rows || rows.length === 0) {
    throw {
      status: 404,
      message: 'No bill found for this Service Connection Number. Please verify the SCNO and try again.',
    };
  }

  // Non-blocking audit
  billDAO.insertBillFetchAudit(normalized, ipAddress, 'WEB').catch(() => {});

  return {
    success: true,
    isMultiple: rows.length > 1,
    data: rows.length > 1 ? rows : rows[0],
    message: rows.length > 1 ? 'Multiple accounts found' : 'Bill fetched successfully',
  };
}

/**
 * Fetch bill by identifier.
 * Supported types: scno, mobile, aadhaar, auto
 */
async function getBillByIdentifier(identifier, type, ipAddress) {
  const normalized = String(identifier || '').trim();
  const requestedType = String(type || 'auto').trim().toLowerCase();

  if (!normalized) {
    throw { status: 400, message: 'Identifier is required' };
  }

  let resolvedType = requestedType;
  if (requestedType === 'auto') {
    if (ValidationUtil.isValidAadhaar(normalized)) {
      resolvedType = 'aadhaar';
    } else if (MOBILE_REGEX.test(normalized)) {
      resolvedType = 'mobile';
    } else {
      resolvedType = 'scno';
    }
  }

  if (resolvedType === 'aadhaar') {
    if (!ValidationUtil.isValidAadhaar(normalized)) {
      throw { status: 400, message: 'Invalid Aadhaar number format' };
    }
    const scno = await billDAO.resolveScnoByAadhaar(normalized);
    if (!scno) {
      throw { status: 404, message: 'No active service connection found for this Aadhaar number' };
    }
    return getBillBySCNO(scno, ipAddress);
  }

  if (resolvedType === 'mobile') {
    if (!MOBILE_REGEX.test(normalized)) {
      throw { status: 400, message: 'Invalid mobile number format. Expected 10 digits starting with 6-9' };
    }
    return getBillBySCNO(normalized, ipAddress);
  }

  if (resolvedType !== 'scno') {
    throw { status: 400, message: 'Invalid identifier type. Allowed: auto, scno, mobile, aadhaar' };
  }

  return getBillBySCNO(normalized, ipAddress);
}

/**
 * Fetch bill for multiple SCNOs (group accounts)
 */
async function getGroupBill(scnoList, ipAddress) {
  if (!Array.isArray(scnoList) || scnoList.length === 0) {
    throw { status: 400, message: 'Please provide at least one SCNO' };
  }

  const normalized = scnoList.map(s => s.trim().toUpperCase()).filter(s => SCNO_REGEX.test(s));

  if (normalized.length === 0) {
    throw { status: 400, message: 'No valid SCNOs provided' };
  }

  const rows = await billDAO.fetchBillGroupBySCNOs(normalized);

  return {
    success: true,
    data: rows,
    count: rows.length,
    message: `${rows.length} bill(s) fetched successfully`,
  };
}

/**
 * Fetch bill + payment history for up to N years.
 */
async function getHistoryByScno(scno, years = 6) {
  const normalized = String(scno || '').trim().toUpperCase();
  if (!normalized || !SCNO_REGEX.test(normalized)) {
    throw { status: 400, message: 'Valid SCNO is required for history fetch' };
  }

  const safeYears = Math.max(1, Math.min(10, Number(years) || 6));
  const [bills, payments] = await Promise.all([
    billDAO.fetchBillHistoryByScno(normalized, safeYears),
    billDAO.fetchPaymentHistoryByScno(normalized, safeYears),
  ]);

  return {
    success: true,
    scno: normalized,
    years: safeYears,
    bills,
    payments,
    totals: {
      bills: bills.length,
      payments: payments.length,
    },
    message: 'History fetched successfully',
  };
}

async function exportHistoryCsvByScno(scno, years = 6) {
  const history = await getHistoryByScno(scno, years);
  const rows = [['Type', 'Date', 'Amount', 'Status', 'Reference', 'Due Date', 'Collection Date', 'Gateway']];

  (history.bills || []).forEach((b) => {
    rows.push([
      'Bill',
      b.BILL_DATE || '',
      b.BILL_AMOUNT || '',
      '',
      '',
      b.DUE_DATE || '',
      b.COLLECTION_DATE || '',
      '',
    ]);
  });

  (history.payments || []).forEach((p) => {
    rows.push([
      'Payment',
      p.PAY_DATE || '',
      p.AMOUNT || '',
      p.STATUS || '',
      p.TRXID || '',
      '',
      '',
      p.PAY_GATEWAY || '',
    ]);
  });

  const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  return { success: true, scno: history.scno, years: history.years, csv };
}

function toMonthBucket(value) {
  const text = String(value || '').trim();
  if (!text) return null;
  const d = new Date(text);
  if (!Number.isNaN(d.getTime())) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }
  const m = text.match(/(\d{1,2})-([A-Za-z]{3})-(\d{4})/);
  if (!m) return null;
  const months = { JAN: '01', FEB: '02', MAR: '03', APR: '04', MAY: '05', JUN: '06', JUL: '07', AUG: '08', SEP: '09', OCT: '10', NOV: '11', DEC: '12' };
  const mm = months[String(m[2]).toUpperCase()];
  if (!mm) return null;
  return `${m[3]}-${mm}`;
}

async function getHistoryTrendByScno(scno, years = 6) {
  const history = await getHistoryByScno(scno, years);
  const byMonth = {};
  (history.bills || []).forEach((b) => {
    const bucket = toMonthBucket(b.BILL_DATE || b.BILLDATE || b.DUE_DATE);
    if (!bucket) return;
    if (!byMonth[bucket]) byMonth[bucket] = { month: bucket, billAmount: 0, paymentAmount: 0, billCount: 0, paymentCount: 0 };
    byMonth[bucket].billAmount += Number(b.BILL_AMOUNT || 0);
    byMonth[bucket].billCount += 1;
  });
  (history.payments || []).forEach((p) => {
    const bucket = toMonthBucket(p.PAY_DATE);
    if (!bucket) return;
    if (!byMonth[bucket]) byMonth[bucket] = { month: bucket, billAmount: 0, paymentAmount: 0, billCount: 0, paymentCount: 0 };
    byMonth[bucket].paymentAmount += Number(p.AMOUNT || 0);
    byMonth[bucket].paymentCount += 1;
  });
  const trend = Object.values(byMonth)
    .sort((a, b) => (a.month < b.month ? -1 : 1))
    .slice(-12)
    .map((row) => ({ ...row, outstanding: Number((row.billAmount - row.paymentAmount).toFixed(2)) }));

  return { success: true, scno: history.scno, years: history.years, months: trend };
}

function renderPdfBuffer(draw) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const chunks = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
    draw(doc);
    doc.end();
  });
}

async function exportLatestBillPdfByScno(scno) {
  const history = await getHistoryByScno(scno, 1);
  const latest = (history.bills || [])[0];
  if (!latest) {
    throw { status: 404, message: 'No bill history found to generate PDF' };
  }
  const buffer = await renderPdfBuffer((doc) => {
    doc.fontSize(18).text('APEPDCL Consumer Bill Statement', { align: 'center' });
    doc.moveDown();
    doc.fontSize(11).text(`SCNO: ${history.scno}`);
    doc.text(`Bill Date: ${latest.BILL_DATE || '-'}`);
    doc.text(`Due Date: ${latest.DUE_DATE || '-'}`);
    doc.text(`Bill Amount: ${latest.BILL_AMOUNT || '-'}`);
    doc.text(`Collection Date: ${latest.COLLECTION_DATE || '-'}`);
    doc.text(`Collection Amount: ${latest.COLLECTION_AMOUNT || '-'}`);
    doc.text(`Generated At: ${new Date().toISOString()}`);
    doc.moveDown();
    doc.fontSize(9).fillColor('#666').text('This is a system-generated statement for consumer self-service downloads.');
  });
  return { success: true, scno: history.scno, fileName: `bill-statement-${history.scno}.pdf`, pdf: buffer };
}

async function exportStatementPackPdfByScno(scno, years = 6) {
  const history = await getHistoryByScno(scno, years);
  const buffer = await renderPdfBuffer((doc) => {
    doc.fontSize(18).text('APEPDCL Statement Pack', { align: 'center' });
    doc.moveDown();
    doc.fontSize(11).text(`SCNO: ${history.scno}`);
    doc.text(`Coverage Years: ${history.years}`);
    doc.text(`Bills: ${history.totals.bills}`);
    doc.text(`Payments: ${history.totals.payments}`);
    doc.moveDown();
    doc.fontSize(12).text('Recent Bills');
    (history.bills || []).slice(0, 20).forEach((b, idx) => {
      doc.fontSize(10).text(`${idx + 1}. ${b.BILL_DATE || '-'} | Amt: ${b.BILL_AMOUNT || '-'} | Due: ${b.DUE_DATE || '-'}`);
    });
    doc.moveDown();
    doc.fontSize(12).text('Recent Payments');
    (history.payments || []).slice(0, 20).forEach((p, idx) => {
      doc.fontSize(10).text(`${idx + 1}. ${p.PAY_DATE || '-'} | Amt: ${p.AMOUNT || '-'} | Ref: ${p.TRXID || '-'}`);
    });
    doc.moveDown();
    doc.fontSize(9).fillColor('#666').text('System-generated pack for records and compliance review.');
  });
  return { success: true, scno: history.scno, fileName: `statement-pack-${history.scno}.pdf`, pdf: buffer };
}

module.exports = {
  getBillBySCNO,
  getBillByIdentifier,
  getGroupBill,
  getHistoryByScno,
  exportHistoryCsvByScno,
  getHistoryTrendByScno,
  exportLatestBillPdfByScno,
  exportStatementPackPdfByScno,
};
