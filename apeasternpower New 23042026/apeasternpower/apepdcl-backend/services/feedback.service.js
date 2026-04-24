'use strict';

const FeedbackDAO = require('../dao/feedback.dao');
const ValidationUtil = require('../utils/validation.util');
const logger = require('../utils/logger');

/**
 * APEPDCL Enterprise Portal — Feedback Service
 * Derived from legacy FeedbackServiceImpl.java
 */
class FeedbackService {

  /**
   * Submit consumer feedback
   * @param {Object} payload { inputrating, other, name, mobileNum, emailId, ipAdd, compRelated }
   * @returns {Object} Result of submission
   */
  static async submitFeedback(payload) {
    if (!payload.inputrating || isNaN(payload.inputrating)) {
      throw { status: 400, message: 'Rating is required and must be a number' };
    }
    
    if (payload.mobileNum && !ValidationUtil.isValidMobile(payload.mobileNum)) {
      throw { status: 400, message: 'Invalid mobile number' };
    }

    if (payload.emailId && !ValidationUtil.isValidEmail(payload.emailId)) {
      throw { status: 400, message: 'Invalid email address' };
    }

    try {
      const sanitizedPayload = {
        ...payload,
        name: ValidationUtil.sanitizeInput(payload.name),
        other: ValidationUtil.sanitizeInput(payload.other),
        compRelated: ValidationUtil.sanitizeInput(payload.compRelated),
      };

      const result = await FeedbackDAO.getSaveFeedBackLevelDataWebPage(sanitizedPayload);
      
      return { 
        success: result === 'yes1',
        message: 'Feedback submitted successfully'
      };
    } catch (err) {
      logger.error(`[FeedbackService] submitFeedback error: ${err.message}`);
      throw { status: 500, message: 'Failed to submit feedback' };
    }
  }

  /**
   * Get Feedback Level Categories (Questions)
   * @param {string} phaseId 
   * @returns {Array} Categories
   */
  static async getFeedbackCategories(phaseId = '1000-211') {
    try {
      return await FeedbackDAO.getFeedBackLevelDataStatic(phaseId);
    } catch (err) {
      logger.error(`[FeedbackService] getFeedbackCategories error: ${err.message}`);
      throw { status: 500, message: 'Failed to fetch feedback categories' };
    }
  }
}

module.exports = FeedbackService;
