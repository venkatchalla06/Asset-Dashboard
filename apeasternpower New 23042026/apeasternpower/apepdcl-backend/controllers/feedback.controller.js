'use strict';

const feedbackDao = require('../dao/feedback.dao');
const logger = require('../utils/logger');
const { classifyDbError } = require('../utils/dbError');

class FeedbackController {

  static async getFeedBackLevelDataStatic(req, res) {
    try {
      const { phaseId } = req.params;
      if (!phaseId) return res.status(400).json({ success: false, message: 'phaseId is required' });
      const data = await feedbackDao.getFeedBackLevelDataStatic(phaseId);
      res.status(200).json({ success: true, data: data.length ? data : [{ dataStatus: 'NO' }] });
    } catch (err) {
      logger.error(`[FeedbackCtrl] getFeedBackLevelDataStatic error: ${err.message}`);
      const { status, message } = classifyDbError(err);
      res.status(status).json({ success: false, message });
    }
  }

  static async getSaveFeedBackLevelDataWebPage(req, res) {
    try {
      const payload = req.body;
      payload.ipAdd = req.headers['x-forwarded-for'] || req.ip;
      const response = await feedbackDao.getSaveFeedBackLevelDataWebPage(payload);
      res.status(200).json({ success: true, response });
    } catch (err) {
      logger.error(`[FeedbackCtrl] getSaveFeedBackLevelDataWebPage error: ${err.message}`);
      const { status, message } = classifyDbError(err);
      res.status(status).json({ success: false, message });
    }
  }

  static async getCategories(req, res) {
    try {
      const phaseId = process.env.FEEDBACK_PHASE_ID || '1000-211';
      const data = await feedbackDao.getFeedBackLevelDataStatic(phaseId);
      res.status(200).json({ success: true, data: data.length ? data : [] });
    } catch (err) {
      logger.error(`[FeedbackCtrl] getCategories error: ${err.message}`);
      const { status, message } = classifyDbError(err);
      res.status(status).json({ success: false, message });
    }
  }

}

module.exports = FeedbackController;
