'use strict';

const billService = require('../services/bill.service');
const logger = require('../utils/logger');
const { validateCaptcha } = require('../middleware/captcha');

function getClientIP(req) {
  return req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.ip || 'unknown';
}

/**
 * GET /api/bill/fetch/:scno
 * Public — no authentication required
 */
async function fetchBill(req, res) {
  try {
    const identifierRaw = req.params.scno || req.query.scno || req.query.identifier || '';
    const identifier = String(identifierRaw).trim();
    const type = String(req.query.type || (req.params.scno ? 'scno' : 'auto')).trim().toLowerCase();
    const captcha = req.query.captcha;

    if (!identifier) {
      return res.status(400).json({ success: false, message: 'Identifier is required (SCNO, Mobile, or Aadhaar)' });
    }

    if (!validateCaptcha(captcha || '', req.session)) {
      return res.status(400).json({ success: false, message: 'Invalid CAPTCHA' });
    }

    const result = await billService.getBillByIdentifier(identifier, type, getClientIP(req));
    return res.status(200).json(result);
  } catch (err) {
    const statusCode = err.status || 500;
    logger.warn(`[BillController] fetchBill error (${statusCode}): ${err.message}`);
    return res.status(statusCode).json({ success: false, message: err.message });
  }
}

/**
 * POST /api/bill/group
 * Fetch bills for multiple SCNOs
 */
async function fetchGroupBill(req, res) {
  try {
    const { scnos } = req.body;

    if (!scnos) {
      return res.status(400).json({ success: false, message: 'scnos field is required (array or comma-separated string)' });
    }

    const scnoArray = Array.isArray(scnos)
      ? scnos
      : String(scnos).split(',').map(s => s.trim()).filter(Boolean);

    const result = await billService.getGroupBill(scnoArray, getClientIP(req));
    return res.status(200).json(result);
  } catch (err) {
    const statusCode = err.status || 500;
    return res.status(statusCode).json({ success: false, message: err.message });
  }
}

/**
 * GET /api/bill/history?scno=...&years=6
 * Export-ready history payload for bills + payments.
 */
async function fetchHistory(req, res) {
  try {
    const scno = String(req.query.scno || '').trim();
    const years = Number(req.query.years || 6);

    if (!scno) {
      return res.status(400).json({ success: false, message: 'SCNO is required' });
    }

    const result = await billService.getHistoryByScno(scno, years);
    return res.status(200).json(result);
  } catch (err) {
    const statusCode = err.status || 500;
    logger.warn(`[BillController] fetchHistory error (${statusCode}): ${err.message}`);
    return res.status(statusCode).json({ success: false, message: err.message });
  }
}

async function exportHistoryCsv(req, res) {
  try {
    const scno = String(req.query.scno || '').trim();
    const years = Number(req.query.years || 6);
    if (!scno) {
      return res.status(400).json({ success: false, message: 'SCNO is required' });
    }
    const result = await billService.exportHistoryCsvByScno(scno, years);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="bill-history-${result.scno}.csv"`);
    return res.status(200).send(result.csv);
  } catch (err) {
    const statusCode = err.status || 500;
    logger.warn(`[BillController] exportHistoryCsv error (${statusCode}): ${err.message}`);
    return res.status(statusCode).json({ success: false, message: err.message });
  }
}

async function fetchHistoryTrend(req, res) {
  try {
    const scno = String(req.query.scno || '').trim();
    const years = Number(req.query.years || 6);
    if (!scno) {
      return res.status(400).json({ success: false, message: 'SCNO is required' });
    }
    const result = await billService.getHistoryTrendByScno(scno, years);
    return res.status(200).json(result);
  } catch (err) {
    const statusCode = err.status || 500;
    logger.warn(`[BillController] fetchHistoryTrend error (${statusCode}): ${err.message}`);
    return res.status(statusCode).json({ success: false, message: err.message });
  }
}

async function exportLatestBillPdf(req, res) {
  try {
    const scno = String(req.query.scno || '').trim();
    if (!scno) {
      return res.status(400).json({ success: false, message: 'SCNO is required' });
    }
    const result = await billService.exportLatestBillPdfByScno(scno);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${result.fileName}"`);
    return res.status(200).send(result.pdf);
  } catch (err) {
    const statusCode = err.status || 500;
    logger.warn(`[BillController] exportLatestBillPdf error (${statusCode}): ${err.message}`);
    return res.status(statusCode).json({ success: false, message: err.message });
  }
}

async function exportStatementPackPdf(req, res) {
  try {
    const scno = String(req.query.scno || '').trim();
    const years = Number(req.query.years || 6);
    if (!scno) {
      return res.status(400).json({ success: false, message: 'SCNO is required' });
    }
    const result = await billService.exportStatementPackPdfByScno(scno, years);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${result.fileName}"`);
    return res.status(200).send(result.pdf);
  } catch (err) {
    const statusCode = err.status || 500;
    logger.warn(`[BillController] exportStatementPackPdf error (${statusCode}): ${err.message}`);
    return res.status(statusCode).json({ success: false, message: err.message });
  }
}

module.exports = {
  fetchBill,
  fetchGroupBill,
  fetchHistory,
  exportHistoryCsv,
  fetchHistoryTrend,
  exportLatestBillPdf,
  exportStatementPackPdf,
};
