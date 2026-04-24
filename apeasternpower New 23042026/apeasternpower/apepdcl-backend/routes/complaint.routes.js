'use strict';

const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaint.controller');

// Complaint Endpoints mapped from ComplaintDAOImpl
router.post('/check-scno', complaintController.scnoCheckData);
router.get('/types', complaintController.getComplaintTypeList);
router.get('/sub-types/:typeId', complaintController.getComplaintSubTypeList);
router.post('/outage-check', complaintController.getOutageOfScnoData);
router.post('/status', complaintController.getComplaintStatusData);
router.post('/history', complaintController.getComplaintHistory);
router.post('/register', complaintController.complaintRegistration);

// Oracle GD_COMPLAINT_DETAILS endpoints
router.post('/save', complaintController.saveOracleComplaint);
router.get('/status/:id', complaintController.getOracleComplaintStatus);

module.exports = router;
