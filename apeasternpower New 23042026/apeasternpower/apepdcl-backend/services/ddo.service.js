'use strict';

const DdoDAO = require('../dao/ddo.dao');
const logger = require('../utils/logger');

/**
 * DDO Service — business logic for DDO portal
 */
class DdoService {

  /**
   * Get dashboard summary for a DDO office
   */
  static async getDashboard(officeId) {
    if (!officeId) throw { status: 400, message: 'Office ID is required' };
    return await DdoDAO.getDashboardSummary(officeId);
  }

  /**
   * Get office consumption data
   */
  static async getOfficeConsumption(officeId) {
    if (!officeId) throw { status: 400, message: 'Office ID is required' };
    return await DdoDAO.getOfficeConsumption(officeId);
  }

  /**
   * Get exception report for a DDO office
   */
  static async getExceptionReport(officeId) {
    if (!officeId) throw { status: 400, message: 'Office ID is required' };
    return await DdoDAO.getExceptionReport(officeId);
  }

  /**
   * Get street light hourly data
   */
  static async getStreetlightHourly(sectionId) {
    if (!sectionId) throw { status: 400, message: 'Section ID is required' };
    return await DdoDAO.getStreetlightHourly(sectionId);
  }

  /**
   * Get street light exception report
   */
  static async getStreetlightException(sectionId) {
    if (!sectionId) throw { status: 400, message: 'Section ID is required' };
    return await DdoDAO.getStreetlightException(sectionId);
  }

  /**
   * Get connection status summary
   */
  static async getConnectionStatus(officeId) {
    if (!officeId) throw { status: 400, message: 'Office ID is required' };
    return await DdoDAO.getConnectionStatus(officeId);
  }
}

module.exports = DdoService;
