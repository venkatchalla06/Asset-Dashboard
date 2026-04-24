'use strict';

const express = require('express');
const router  = express.Router();
const multer  = require('multer');
const { verifyToken } = require('../middleware/auth');
const logger  = require('../utils/logger');
const ServiceDAO = require('../dao/service.dao');
const { generalLimiter } = require('../middleware/rateLimiter');

// Store uploads in memory (hand off to DMS/S3 in production)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB per file
  fileFilter(req, file, cb) {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    cb(null, allowed.includes(file.mimetype));
  },
});

const DOC_FIELDS = ['doc_aadhaar', 'doc_ownership', 'doc_site_plan', 'doc_photo', 'doc_load_letter'].map(f => ({ name: f, maxCount: 1 }));

// ── POST /api/service/new-connection ──────────────────────────
router.post('/new-connection', generalLimiter, upload.fields(DOC_FIELDS), async (req, res) => {
  try {
    const { category, applicantName, mobile, aadhaar, address, district, requestedLoad } = req.body;

    if (!category || !applicantName || !mobile || !aadhaar || !address || !district || !requestedLoad) {
      return res.status(400).json({ success: false, message: 'Required fields missing' });
    }

    // Validate Aadhaar format
    if (!/^\d{12}$/.test(aadhaar)) {
      return res.status(400).json({ success: false, message: 'Invalid Aadhaar number format' });
    }

    // Validate mobile
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return res.status(400).json({ success: false, message: 'Invalid mobile number' });
    }

    const referenceNo = `NC-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    logger.info(`[ServiceRoutes] New connection application: ${referenceNo} | Category: ${category} | District: ${district}`);

    // Persist to Portal DB for tracking
    await ServiceDAO.createRequest({
      requestId: referenceNo,
      requestType: 'NEW_CONNECTION',
      scno: null,
      applicantName: name,
      mobile: mobile,
      district: district,
      payload: { ...req.body, documents: req.files }
    });

    res.json({
      success: true,
      referenceNo,
      message: 'New connection application submitted successfully',
    });
  } catch (err) {
    logger.error(`[ServiceRoutes] new-connection error: ${err.message}`);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
});

// ── POST /api/service/load-change ─────────────────────────────
router.post('/load-change', generalLimiter, verifyToken, upload.fields([{ name: 'doc_application', maxCount: 1 }]), async (req, res) => {
  try {
    const { scno, currentLoad, requestedLoad, reason } = req.body;
    if (!scno || !requestedLoad) {
      return res.status(400).json({ success: false, message: 'SCNO and requested load are required' });
    }
    const referenceNo = `LC-${Date.now()}`;
    logger.info(`[ServiceRoutes] Load change: ${referenceNo} | SCNO: ${scno}`);
    res.json({ success: true, referenceNo, message: 'Load change request submitted' });
  } catch (err) {
    logger.error(`[ServiceRoutes] load-change error: ${err.message}`);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
});

// ── POST /api/service/category-change ─────────────────────────
router.post('/category-change', generalLimiter, upload.fields([{ name: 'document', maxCount: 1 }]), async (req, res) => {
  try {
    const { scno, currentCategory, requestedCategory, reason } = req.body;
    if (!scno || !currentCategory || !requestedCategory || !reason) {
      return res.status(400).json({ success: false, message: 'SCNO, current/requested category and reason are required' });
    }
    const referenceNo = `CC-${Date.now()}`;
    logger.info(`[ServiceRoutes] Category change: ${referenceNo} | SCNO: ${scno} | ${currentCategory} -> ${requestedCategory}`);
    // TODO: Persist to service_requests table and notify downstream
    res.json({ success: true, referenceNo, message: 'Category change request submitted' });
  } catch (err) {
    logger.error(`[ServiceRoutes] category-change error: ${err.message}`);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
});

// ── POST /api/service/solar-registration ──────────────────────
router.post('/solar-registration', generalLimiter, upload.fields([{ name: 'doc_invoice', maxCount: 1 }, { name: 'doc_installation', maxCount: 1 }]), async (req, res) => {
  try {
    const { scno, plantCapacity, inverterDetails } = req.body;
    if (!scno || !plantCapacity) {
      return res.status(400).json({ success: false, message: 'SCNO and plant capacity are required' });
    }
    const referenceNo = `SOL-${Date.now()}`;
    logger.info(`[ServiceRoutes] Solar registration: ${referenceNo} | SCNO: ${scno}`);

    await ServiceDAO.createRequest({
      requestId: referenceNo,
      requestType: 'SOLAR_REGISTRATION',
      scno,
      applicantName: null,
      mobile: null,
      district: null,
      payload: req.body
    });

    res.json({ success: true, referenceNo, message: 'Solar registration submitted' });
  } catch (err) {
    logger.error(`[ServiceRoutes] solar-registration error: ${err.message}`);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
});

// ── GET /api/service/status/:referenceNo ──────────────────────
router.get('/status/:referenceNo', generalLimiter, async (req, res) => {
  try {
    const { referenceNo } = req.params;
    if (!referenceNo || referenceNo.length < 4) {
      return res.status(400).json({ success: false, message: 'Invalid reference number' });
    }
    
    const request = await ServiceDAO.getRequestById(referenceNo);
    if (!request) {
      return res.status(404).json({ success: false, message: 'Record not found' });
    }

    res.json({ 
      success: true, 
      status: request.STATUS, 
      createdAt: request.CREATED_AT,
      type: request.REQUEST_TYPE
    });
  } catch (err) {
    logger.error(`[ServiceRoutes] status lookup error: ${err.message}`);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
});

// ── SCNO Mobile Mapping ───────────────────────────────────────
const VisepdclDao = require('../dao/visepdcl.dao');
const { validateCaptcha } = require('../middleware/captcha');

router.post('/map-scno/verify', generalLimiter, async (req, res) => {
  try {
    const { scno, captcha } = req.body;
    
    if (!validateCaptcha(captcha, req.session)) {
      return res.status(400).json({ success: false, message: 'Invalid CAPTCHA. Please try again.' });
    }
    
    if (!scno) return res.status(400).json({ success: false, message: 'SCNO is required' });

    const details = await VisepdclDao.verifyScnoForMapping(scno);
    if (details) {
      res.json({ success: true, data: details });
    } else {
      res.status(404).json({ success: false, message: 'Consumer not found with this SCNO or account is inactive' });
    }
  } catch (err) {
    logger.error(`[ServiceRoutes] map-scno/verify error: ${err.message}`);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
});

router.post('/map-scno/update', generalLimiter, async (req, res) => {
  try {
    const { scno, mobile, email, otp } = req.body;
    const { verifyOTP } = require('../utils/otp.util');
    
    if (!verifyOTP(req.session, otp)) {
      return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    }
    
    if (!scno || !mobile) {
      return res.status(400).json({ success: false, message: 'SCNO and mobile are required' });
    }

    await VisepdclDao.updateCmtConsumerMobile(scno, mobile, email || null);
    
    res.json({ success: true, message: 'Contact details updated successfully' });
  } catch (err) {
    logger.error(`[ServiceRoutes] map-scno/update error: ${err.message}`);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
});

module.exports = router;
