'use strict';

const AdminDAO = require('../dao/admin.dao');
const CGRFDao = require('../dao/cgrf.dao');
const TenderService = require('./tender.service');
const logger = require('../utils/logger');

/**
 * Admin Service — business logic for admin portal
 */
class AdminService {

  static async getDashboard() {
    return await AdminDAO.getDashboardStats();
  }

  static async getRecentTransactions(limit) {
    return await AdminDAO.getRecentTransactions(limit || 20);
  }

  static async searchTransactions(params) {
    if (!params.payDate && !params.scno) {
      throw { status: 400, message: 'Either payDate or scno is required' };
    }
    return await AdminDAO.searchTransactions(params);
  }

  static async getUsers(userType, limit) {
    return await AdminDAO.getUsers(userType, limit || 50);
  }

  static async getComplaints(status, limit) {
    return await AdminDAO.getComplaints(status, limit || 50);
  }

  static async getSystemHealth() {
    return await AdminDAO.getSystemHealth();
  }

  static async getAlertRules() {
    const rules = await AdminDAO.getAlertRules();
    return rules || {
      enabled: true,
      escalationMinutes: 30,
      highPriorityMinutes: 15,
      channels: { sms: true, email: true, whatsapp: false },
      notifyRoles: ['DivisionOperator', 'CircleOperator'],
    };
  }

  static async saveAlertRules(payload) {
    const escalationMinutes = Math.max(5, Math.min(Number(payload?.escalationMinutes) || 30, 240));
    const highPriorityMinutes = Math.max(1, Math.min(Number(payload?.highPriorityMinutes) || 15, escalationMinutes));
    const channels = {
      sms: payload?.channels?.sms !== false,
      email: payload?.channels?.email !== false,
      whatsapp: !!payload?.channels?.whatsapp,
    };
    const notifyRoles = Array.isArray(payload?.notifyRoles)
      ? payload.notifyRoles.map((r) => String(r || '').trim()).filter(Boolean).slice(0, 10)
      : ['DivisionOperator', 'CircleOperator'];
    const normalized = {
      enabled: payload?.enabled !== false,
      escalationMinutes,
      highPriorityMinutes,
      channels,
      notifyRoles,
      updatedAt: new Date().toISOString(),
    };
    await AdminDAO.saveAlertRules(normalized);
    return normalized;
  }

  static async getIncidentQueue(limit = 50, filters = {}) {
    const rules = await this.getAlertRules();
    const complaints = await AdminDAO.getComplaints(null, Math.max(1, Math.min(Number(limit) || 50, 200)));
    const statusUpdates = await AdminDAO.getRecentIncidentStatusUpdates(1000).catch(() => []);
    const latestStatusByIncident = {};
    for (const s of statusUpdates || []) {
      if (!s.incidentId || latestStatusByIncident[s.incidentId]) continue;
      latestStatusByIncident[s.incidentId] = s;
    }
    const now = Date.now();

    const toMs = (v) => {
      if (!v) return now;
      const t = new Date(v).getTime();
      return Number.isFinite(t) ? t : now;
    };

    const queue = (complaints || []).map((c, idx) => {
      const incidentId = c.COMPLAINT_DAY_ID || c.COMPLAINT_ID || `INC-${idx + 1}`;
      const override = latestStatusByIncident[String(incidentId)] || null;
      const statusRaw = String(override?.status || c.COMPLAINT_STATUS || c.STATUS || 'OPEN').toUpperCase();
      const createdAt = c.REG_DATE || c.COMPLAINT_REG_DT || c.CREATED_AT;
      const createdMs = toMs(createdAt);
      const ageMinutes = Math.max(0, Math.floor((now - createdMs) / 60000));
      const priority = ageMinutes >= rules.highPriorityMinutes ? 'high' : 'normal';
      const breached = rules.enabled && ageMinutes >= rules.escalationMinutes;
      const assignee = c.ASSIGNED_TO || c.ASSIGNEDTO || c.SECTION_NAME || null;
      const autoAssignedTo = assignee || (priority === 'high' ? 'DEE-DUTY' : 'AE-DUTY');
      return {
        id: incidentId,
        scno: c.SCNO || '',
        complainant: c.COMPLAINANT_NAME || c.NAME || '',
        circle: c.CIRCLE_NAME || '',
        section: c.SECTION_NAME || '',
        status: statusRaw,
        ageMinutes,
        priority,
        breached,
        autoAssignedTo,
      };
    });

    const normalizedStatus = String(filters.status || '').trim().toUpperCase();
    const normalizedAssignee = String(filters.assignee || '').trim().toUpperCase();
    const breachedOnly = String(filters.breachedOnly || '').toLowerCase() === 'true';
    const filtered = queue.filter((q) => {
      if (normalizedStatus && String(q.status || '').toUpperCase() !== normalizedStatus) return false;
      if (normalizedAssignee && String(q.autoAssignedTo || '').toUpperCase() !== normalizedAssignee) return false;
      if (breachedOnly && !q.breached) return false;
      return true;
    });

    const breachedCount = filtered.filter((q) => q.breached).length;
    const byAssignee = filtered.reduce((acc, q) => {
      const key = q.autoAssignedTo || 'UNASSIGNED';
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});
    return {
      rules,
      total: filtered.length,
      breachedCount,
      byAssignee,
      data: filtered,
    };
  }

  static async assignIncident(incidentId, assignee, note = '') {
    const id = String(incidentId || '').trim();
    const target = String(assignee || '').trim();
    if (!id) throw { status: 400, message: 'incidentId is required' };
    if (!target) throw { status: 400, message: 'assignee is required' };
    await AdminDAO.saveIncidentAssignment(id, target, note);
    return { success: true, incidentId: id, assignee: target, note: String(note || '') };
  }

  static async exportIncidentQueueCsv(limit = 100) {
    const queue = await this.getIncidentQueue(limit);
    const rows = [['id', 'scno', 'complainant', 'circle', 'section', 'status', 'ageMinutes', 'priority', 'breached', 'autoAssignedTo']];
    for (const q of queue.data || []) {
      rows.push([
        q.id || '',
        q.scno || '',
        q.complainant || '',
        q.circle || '',
        q.section || '',
        q.status || '',
        String(q.ageMinutes ?? ''),
        q.priority || '',
        String(!!q.breached),
        q.autoAssignedTo || '',
      ]);
    }
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    return { success: true, csv };
  }

  static async addIncidentNote(incidentId, note) {
    const id = String(incidentId || '').trim();
    const text = String(note || '').trim();
    if (!id) throw { status: 400, message: 'incidentId is required' };
    if (!text) throw { status: 400, message: 'note is required' };
    await AdminDAO.addIncidentNote(id, text);
    return { success: true, incidentId: id, note: text };
  }

  static async updateIncidentStatus(incidentId, status, note = '') {
    const id = String(incidentId || '').trim();
    const nextStatus = String(status || '').trim().toUpperCase();
    if (!id) throw { status: 400, message: 'incidentId is required' };
    if (!nextStatus) throw { status: 400, message: 'status is required' };
    const allowed = ['OPEN', 'IN_PROGRESS', 'ESCALATED', 'RESOLVED', 'CLOSED', 'REOPENED'];
    if (!allowed.includes(nextStatus)) throw { status: 400, message: `Invalid status. Allowed: ${allowed.join(', ')}` };
    await AdminDAO.saveIncidentStatusUpdate(id, nextStatus, note);
    return { success: true, incidentId: id, status: nextStatus, note: String(note || '') };
  }

  static async getIncidentAuditTrail(incidentId, limit = 20) {
    const id = String(incidentId || '').trim();
    if (!id) throw { status: 400, message: 'incidentId is required' };
    const items = await AdminDAO.getIncidentAuditTrail(id, limit);
    return { success: true, incidentId: id, data: items };
  }

  static async getIncidentAuditReport(filters = {}) {
    const data = await AdminDAO.getIncidentAuditReport(filters);
    const byType = data.reduce((acc, item) => {
      const key = String(item.type || 'UNKNOWN');
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});
    const byActor = data.reduce((acc, item) => {
      const key = String(item.actor || 'SYSTEM');
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});
    return {
      success: true,
      summary: {
        total: data.length,
        byType,
        byActor,
      },
      data,
    };
  }

  /**
   * DISCOM cross-module workflow snapshot: tenders (GMIT) + recent CGRF queue.
   */
  static async getDiscomWorkflowDashboard(cgrfLimit = 15) {
    const [activeTenders, allotted, judicial, blacklist, cgrfRecent] = await Promise.all([
      TenderService.searchTenders({}).catch(() => []),
      TenderService.getAllottedTenders({}).catch(() => []),
      TenderService.getJudicialTenders().catch(() => []),
      TenderService.getBlacklistedContractors().catch(() => []),
      CGRFDao.getRecentComplaintQueue(cgrfLimit).catch(() => []),
    ]);
    const activeArr = Array.isArray(activeTenders) ? activeTenders : [];
    const allotArr = Array.isArray(allotted) ? allotted : [];
    const judArr = Array.isArray(judicial) ? judicial : [];
    const blArr = Array.isArray(blacklist) ? blacklist : [];
    return {
      success: true,
      generatedAt: new Date().toISOString(),
      tenders: {
        activeCount: activeArr.length,
        allottedCount: allotArr.length,
        judicialCount: judArr.length,
        blacklistedCount: blArr.length,
        sampleActive: activeArr.slice(0, 5),
        sampleAllotted: allotArr.slice(0, 5),
      },
      cgrf: {
        recentCount: (cgrfRecent || []).length,
        recent: cgrfRecent || [],
      },
    };
  }
}

module.exports = AdminService;
