'use strict';

const express = require('express');
const router = express.Router();
const ebillController = require('../controllers/ebill.controller');

router.post('/register', ebillController.register);
router.post('/verify-otp', ebillController.verifyOtp);
router.put('/update', ebillController.update);
router.get('/preferences', ebillController.getNotificationPreferences);
router.put('/preferences', ebillController.saveNotificationPreferences);
router.get('/preferences/history', ebillController.getNotificationPreferenceHistory);
router.get('/preferences/history/export', ebillController.exportNotificationPreferenceHistoryCsv);
router.get('/preferences/outage-preview', ebillController.getOutagePreview);
router.get('/preferences/delivery-status', ebillController.getNotificationDeliveryStatus);
router.post('/preferences/subscription-confirm', ebillController.confirmNotificationSubscription);
router.get('/preferences/subscription-history', ebillController.getSubscriptionConfirmationHistory);

module.exports = router;
