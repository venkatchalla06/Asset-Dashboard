'use strict';

const SmartMeterDAO = require('../dao/smartmeter.dao');
const logger = require('../utils/logger');

/**
 * Smart Meter / MDMS Service
 */
class SmartMeterService {

  /**
   * Fetch consumer details to verify smart meter existence
   */
  static async getConsumerDetails(searchTerm) {
    if (!searchTerm) throw { status: 400, message: 'Search term (SCNO/UKSCNO/Meter SNo) is required' };
    
    const results = await SmartMeterDAO.getLoadProfileConsumer(searchTerm);
    if (!results || results.length === 0) {
      throw { status: 404, message: 'No active smart meter found for this consumer' };
    }
    
    return results[0]; // Return the first matched consumer
  }

  /**
   * Fetch interval load profile data (DLP, BLP_SP, etc.)
   */
  static async getLoadProfile(params) {
    const { scno, type, subtype, month, fromDate, toDate, date } = params;
    
    if (!scno || !type || !subtype) {
      throw { status: 400, message: 'scno, type, and subtype are required' };
    }

    // First, lookup the consumer to get the UKSCNO (required by SM API)
    const consumer = await this.getConsumerDetails(scno);
    const ukscno = consumer.UKSCNO;

    const apiParams = {
      type,
      subtype,
      ukscno,
      fld1: '',
      fld2: '',
    };

    if (subtype === 'MONTH') {
      if (!month) throw { status: 400, message: 'month (MM-YYYY) is required for MONTH subtype' };
      apiParams.fld1 = month;
    } else if (subtype === 'RANGE') {
      if (!fromDate || !toDate) throw { status: 400, message: 'fromDate and toDate are required for RANGE subtype' };
      apiParams.fld1 = fromDate;
      apiParams.fld2 = toDate;
    } else if (subtype === 'DAY') {
      if (!date) throw { status: 400, message: 'date is required for DAY subtype' };
      apiParams.fld1 = date;
    } else {
      throw { status: 400, message: 'Invalid subtype. Must be MONTH, RANGE, or DAY' };
    }

    const dataList = await SmartMeterDAO.getLoadProfileData(apiParams);
    
    return {
      consumer,
      intervals: dataList,
      count: dataList.length
    };
  }

  /**
   * Get smart meter installation statistics
   */
  static async getDashboardStats() {
    const [summary, circles] = await Promise.all([
      SmartMeterDAO.getInstallationSummary(),
      SmartMeterDAO.getCircleWiseSummary()
    ]);
    
    return { summary, circles };
  }
}

module.exports = SmartMeterService;
