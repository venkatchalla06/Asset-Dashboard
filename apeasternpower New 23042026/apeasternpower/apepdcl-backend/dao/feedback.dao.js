'use strict';

const db = require('../config/db');
const { v4: uuidv4 } = require('uuid');

class FeedbackDAO {

  static async getFeedBackLevelDataStatic(phaseId) {
    const sql = `
      SELECT DISTINCT LEVEL_ID, LEVEL_NAME, MIN_RATING 
      FROM LEVEL_MASTER 
      WHERE RECORD_STATUS = 'ACTIVE' AND PHASE_ID = :phaseId
    `;
    const result = await db.executeQuery('feedback', sql, { phaseId: phaseId.trim() });
    return result.rows.map(r => ({
      levelId: r.LEVEL_ID || '',
      levelName: r.LEVEL_NAME || '',
      minRating: r.MIN_RATING || '',
      phaseId: phaseId.trim(),
      dataStatus: 'YES'
    }));
  }

  static async getSaveFeedBackLevelDataWebPage(payload) {
    const { inputrating, other, name, mobileNum, emailId, ipAdd, compRelated } = payload;
    const id = uuidv4().replace(/-/g, '').substring(0, 16); // Mimicking ByteBuffer UUID to long
    
    const sql = `
      INSERT INTO MccsFeeBackWebPortal 
      (ID, FEEDBACK_TAKEN_ON, IP_ADDRESS, OTHERS, RATING, NAME, COMPLAINT_RELATED, USER_EAMIL_ID, MOBILE_NUM, CREATE_DATE) 
      VALUES 
      (:id, 'Y', :ipAdd, :other, :inputrating, :name, :compRelated, :emailId, :mobileNum, SYSDATE)
    `;

    await db.executeDML('feedback', sql, {
      id,
      ipAdd,
      other: other.trim(),
      inputrating,
      name,
      compRelated,
      emailId,
      mobileNum: parseInt(mobileNum, 10) || null
    });

    return 'yes1';
  }

}

module.exports = FeedbackDAO;
