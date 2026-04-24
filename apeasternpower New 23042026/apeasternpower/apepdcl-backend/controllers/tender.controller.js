'use strict';

const tenderService = require('../services/tender.service');
const logger = require('../utils/logger');
const { classifyDbError } = require('../utils/dbError');

/**
 * Tender Controller — handles HTTP requests for tender/GMIT module
 * All DB errors are now routed through classifyDbError for proper 503 responses.
 */
class TenderController {

  static async searchTenders(req, res) {
    try {
      const { location, issuDate, tendertype, subDate } = req.query;
      const data = await tenderService.searchTenders({ location, issuDate, tendertype, subDate });
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Tender Ctrl] searchTenders error: ${err.message}`);
      const { status, message } = classifyDbError(err);
      res.status(status).json({ success: false, message });
    }
  }

  static async getActiveTenders(req, res) {
    try {
      const data = await tenderService.searchTenders({});
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Tender Ctrl] getActiveTenders error: ${err.message}`);
      const { status, message } = classifyDbError(err);
      res.status(status).json({ success: false, message });
    }
  }

  static async getAgencies(req, res) {
    try {
      const { location } = req.query;
      const data = await tenderService.getAgenciesByLocation(location);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Tender Ctrl] getAgencies error: ${err.message}`);
      const { status, message } = classifyDbError(err);
      res.status(status).json({ success: false, message });
    }
  }

  static async getAllottedTenders(req, res) {
    try {
      const { location, issuDate, agencyName } = req.query;
      const data = await tenderService.getAllottedTenders({ location, issuDate, agencyName });
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Tender Ctrl] getAllottedTenders error: ${err.message}`);
      const { status, message } = classifyDbError(err);
      res.status(status).json({ success: false, message });
    }
  }

  static async getBlacklisted(req, res) {
    try {
      const data = await tenderService.getBlacklistedContractors();
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Tender Ctrl] getBlacklisted error: ${err.message}`);
      const { status, message } = classifyDbError(err);
      res.status(status).json({ success: false, message });
    }
  }

  static async getJudicialTenders(req, res) {
    try {
      const data = await tenderService.getJudicialTenders();
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Tender Ctrl] getJudicialTenders error: ${err.message}`);
      const { status, message } = classifyDbError(err);
      res.status(status).json({ success: false, message });
    }
  }

  static async getDropdowns(req, res) {
    try {
      const data = await tenderService.getDropdownData();
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Tender Ctrl] getDropdowns error: ${err.message}`);
      const { status, message } = classifyDbError(err);
      res.status(status).json({ success: false, message });
    }
  }

  // Convenience aliases used by Tenders.jsx
  static async getTenderTypes(req, res) {
    try {
      const data = await tenderService.getTenderTypes();
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Tender Ctrl] getTenderTypes error: ${err.message}`);
      const { status, message } = classifyDbError(err);
      res.status(status).json({ success: false, message });
    }
  }

  static async getTenderLocations(req, res) {
    try {
      const data = await tenderService.getTenderLocations();
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Tender Ctrl] getTenderLocations error: ${err.message}`);
      const { status, message } = classifyDbError(err);
      res.status(status).json({ success: false, message });
    }
  }

  static async getVendors(req, res) {
    try {
      const { type } = req.query;
      const data = await tenderService.getVendorList(type);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Tender Ctrl] getVendors error: ${err.message}`);
      const { status, message } = classifyDbError(err);
      res.status(status).json({ success: false, message });
    }
  }
}

module.exports = TenderController;
