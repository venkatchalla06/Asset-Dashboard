'use strict';

const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedback.controller');

// Feedback Endpoints mapped from FeedbackDAOImpl
router.get('/level-data/:phaseId', feedbackController.getFeedBackLevelDataStatic);
router.post('/web-page/save', feedbackController.getSaveFeedBackLevelDataWebPage);

// P1-C: Convenience aliases
router.post('/submit', feedbackController.getSaveFeedBackLevelDataWebPage);
router.get('/categories', feedbackController.getCategories);

module.exports = router;
