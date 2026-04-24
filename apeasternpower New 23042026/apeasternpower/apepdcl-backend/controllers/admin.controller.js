'use strict';

const adminService = require('../services/admin.service');
const logger = require('../utils/logger');

/**
 * Admin Controller — handles HTTP requests for admin portal
 */
class AdminController {

  /**
   * Dashboard — KPI stats
   */
  static async getDashboard(req, res) {
    try {
      const data = await adminService.getDashboard();
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Admin Ctrl] getDashboard error: ${err.message}`);
      res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Recent transactions for the admin table
   */
  static async getTransactions(req, res) {
    try {
      const { payDate, scno, limit } = req.query;
      let data;
      if (payDate || scno) {
        data = await adminService.searchTransactions({ payDate, scno });
      } else {
        data = await adminService.getRecentTransactions(parseInt(limit) || 20);
      }
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Admin Ctrl] getTransactions error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * User management
   */
  static async getUsers(req, res) {
    try {
      const { userType, limit } = req.query;
      const data = await adminService.getUsers(userType, parseInt(limit) || 50);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Admin Ctrl] getUsers error: ${err.message}`);
      res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Complaint list for admin
   */
  static async getComplaints(req, res) {
    try {
      const { status, limit } = req.query;
      const data = await adminService.getComplaints(status, parseInt(limit) || 50);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Admin Ctrl] getComplaints error: ${err.message}`);
      res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * System health — pool ping latencies
   */
  static async getSystemHealth(req, res) {
    try {
      const data = await adminService.getSystemHealth();
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Admin Ctrl] getSystemHealth error: ${err.message}`);
      res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  /**
   * Analytics stub — returns recent payment aggregation
   */
  static async getAnalytics(req, res) {
    try {
      const data = await adminService.getDashboard();
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Admin Ctrl] getAnalytics error: ${err.message}`);
      res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getAlertRules(req, res) {
    try {
      const data = await adminService.getAlertRules();
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Admin Ctrl] getAlertRules error: ${err.message}`);
      res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async saveAlertRules(req, res) {
    try {
      const data = await adminService.saveAlertRules(req.body || {});
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Admin Ctrl] saveAlertRules error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getIncidentQueue(req, res) {
    try {
      const limit = parseInt(req.query.limit, 10) || 50;
      const status = String(req.query.status || '').trim();
      const assignee = String(req.query.assignee || '').trim();
      const breachedOnly = String(req.query.breachedOnly || '').trim();
      const data = await adminService.getIncidentQueue(limit, { status, assignee, breachedOnly });
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Admin Ctrl] getIncidentQueue error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async assignIncident(req, res) {
    try {
      const incidentId = String(req.params.incidentId || '').trim();
      const assignee = String(req.body?.assignee || '').trim();
      const note = String(req.body?.note || '');
      const data = await adminService.assignIncident(incidentId, assignee, note);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Admin Ctrl] assignIncident error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async exportIncidentQueueCsv(req, res) {
    try {
      const limit = parseInt(req.query.limit, 10) || 100;
      const result = await adminService.exportIncidentQueueCsv(limit);
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="incident-queue.csv"');
      res.status(200).send(result.csv);
    } catch (err) {
      logger.error(`[Admin Ctrl] exportIncidentQueueCsv error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async addIncidentNote(req, res) {
    try {
      const incidentId = String(req.params.incidentId || '').trim();
      const note = String(req.body?.note || '');
      const data = await adminService.addIncidentNote(incidentId, note);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Admin Ctrl] addIncidentNote error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getIncidentAuditTrail(req, res) {
    try {
      const incidentId = String(req.params.incidentId || '').trim();
      const limit = parseInt(req.query.limit, 10) || 20;
      const data = await adminService.getIncidentAuditTrail(incidentId, limit);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Admin Ctrl] getIncidentAuditTrail error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async updateIncidentStatus(req, res) {
    try {
      const incidentId = String(req.params.incidentId || '').trim();
      const status = String(req.body?.status || '').trim();
      const note = String(req.body?.note || '');
      const data = await adminService.updateIncidentStatus(incidentId, status, note);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Admin Ctrl] updateIncidentStatus error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getIncidentAuditReport(req, res) {
    try {
      const filters = {
        limit: parseInt(req.query.limit, 10) || 200,
        actionType: String(req.query.actionType || '').trim(),
        assignee: String(req.query.assignee || '').trim(),
        from: String(req.query.from || '').trim(),
        to: String(req.query.to || '').trim(),
      };
      const data = await adminService.getIncidentAuditReport(filters);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Admin Ctrl] getIncidentAuditReport error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }

  static async getDiscomWorkflowDashboard(req, res) {
    try {
      const lim = parseInt(req.query.cgrfLimit, 10) || 15;
      const data = await adminService.getDiscomWorkflowDashboard(lim);
      res.status(200).json({ success: true, data });
    } catch (err) {
      logger.error(`[Admin Ctrl] getDiscomWorkflowDashboard error: ${err.message}`);
      const status = err.status || 500;
      res.status(status).json({ success: false, message: err.message || 'Internal Server Error' });
    }
  }
}

module.exports = AdminController;
