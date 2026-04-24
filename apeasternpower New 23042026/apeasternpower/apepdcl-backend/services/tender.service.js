'use strict';

const TenderDAO = require('../dao/tender.dao');
const logger = require('../utils/logger');

/**
 * Tender Service — business logic for tender/GMIT module
 */
class TenderService {

  /**
   * Search active tenders
   */
  static async searchTenders(filters) {
    return await TenderDAO.searchTenders(filters);
  }

  /**
   * Get agencies for a location
   */
  static async getAgenciesByLocation(location) {
    return await TenderDAO.getAgenciesByLocation(location || 'ALL');
  }

  /**
   * Get allotted tenders with filters
   */
  static async getAllottedTenders(filters) {
    return await TenderDAO.getAllottedTenders(filters);
  }

  /**
   * Get blacklisted contractors
   */
  static async getBlacklistedContractors() {
    return await TenderDAO.getBlacklistedContractors();
  }

  /**
   * Get judicial tenders
   */
  static async getJudicialTenders() {
    return await TenderDAO.getJudicialTenders();
  }

  /**
   * Get vendor list by category type
   */
  static async getVendorList(type) {
    if (!type) throw { status: 400, message: 'Vendor category type is required' };
    return await TenderDAO.getVendorList(type);
  }

  /**
   * Get gallery activities
   */
  static async getGalleryActivities() {
    return await TenderDAO.getGalleryActivities();
  }

  /**
   * Get dropdown data for tender filters
   */
  static async getDropdownData() {
    const [locations, types] = await Promise.all([
      TenderDAO.getTenderLocations(),
      TenderDAO.getTenderTypes(),
    ]);
    return { locations, types };
  }
}

module.exports = TenderService;
