const ChangeRequest = require('../models/ChangeRequest');
const Asset = require('../models/Asset');
const { createAuditLog } = require('../middleware/auditLogger');

// Role → approval level map
const ROLE_LEVEL = { 'Team Lead': 1, 'AEE/IT': 2, 'DEE/IT': 3, 'System Admin': 3 };

// ── GET /changes ───────────────────────────────────────────────────────────────
const getChanges = async (req, res) => {
  try {
    const { page = 1, limit = 20, status, changeType, riskLevel, urgency, search, startDate, endDate } = req.query;
    const query = {};
    if (status)     query.status = status;
    if (changeType) query.changeType = changeType;
    if (riskLevel)  query.riskLevel = riskLevel;
    if (urgency)    query.urgency = urgency;
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate)   query.createdAt.$lte = new Date(endDate);
    }
    if (search) {
      query.$or = [
        { changeId: { $regex: search, $options: 'i' } },
        { title: { $regex: search, $options: 'i' } },
        { raisedByName: { $regex: search, $options: 'i' } },
      ];
    }

    // Initiators can only see their own CRs
    if (req.user?.role === 'Initiator') query.createdBy = req.user.id;

    const skip = (Number(page) - 1) * Number(limit);
    const [changes, total] = await Promise.all([
      ChangeRequest.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit))
        .populate('linkedAssets', 'assetId hostname ipAddress vlan dataCenter')
        .populate('createdBy', 'username firstName lastName'),
      ChangeRequest.countDocuments(query),
    ]);

    res.json({
      success: true, data: changes,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /changes/:id ───────────────────────────────────────────────────────────
const getChangeById = async (req, res) => {
  try {
    const change = await ChangeRequest.findById(req.params.id)
      .populate('linkedAssets', 'assetId hostname ipAddress vlan dataCenter deviceType criticality')
      .populate('createdBy', 'username firstName lastName designation')
      .populate('approvals.approverId', 'username firstName lastName designation');
    if (!change) return res.status(404).json({ success: false, message: 'CR not found' });
    res.json({ success: true, data: change });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── POST /changes ──────────────────────────────────────────────────────────────
const createChange = async (req, res) => {
  try {
    // Auto-populate affectedVlans and locations from linked assets
    let affectedVlans = [], affectedLocations = [];
    if (req.body.linkedAssets?.length) {
      const assets = await Asset.find({ _id: { $in: req.body.linkedAssets } }).select('vlan dataCenter');
      affectedVlans = [...new Set(assets.map(a => a.vlan).filter(Boolean))];
      affectedLocations = [...new Set(assets.map(a => a.dataCenter).filter(Boolean))];
    }

    const change = new ChangeRequest({
      ...req.body,
      affectedVlans,
      affectedLocations,
      createdBy: req.user?.id,
      raisedByName: req.body.raisedByName || `${req.user?.firstName || ''} ${req.user?.lastName || ''}`.trim(),
    });
    await change.save();

    await createAuditLog({
      action: 'CHANGE_CREATED', entityType: 'ChangeRequest', entityId: change.changeId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip, description: `Created CR ${change.changeId}: ${change.title}`,
      newValues: { changeId: change.changeId, changeType: change.changeType, riskLevel: change.riskLevel }
    });

    res.status(201).json({ success: true, data: change });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── PUT /changes/:id ───────────────────────────────────────────────────────────
const updateChange = async (req, res) => {
  try {
    const change = await ChangeRequest.findById(req.params.id);
    if (!change) return res.status(404).json({ success: false, message: 'CR not found' });
    if (!['Draft', 'Submitted'].includes(change.status) && req.user?.role === 'Initiator') {
      return res.status(403).json({ success: false, message: 'Cannot edit a CR that is under review' });
    }
    const updated = await ChangeRequest.findByIdAndUpdate(
      req.params.id, { ...req.body, updatedBy: req.user?.id }, { new: true, runValidators: true }
    );
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── POST /changes/:id/submit ───────────────────────────────────────────────────
const submitChange = async (req, res) => {
  try {
    const change = await ChangeRequest.findById(req.params.id);
    if (!change) return res.status(404).json({ success: false, message: 'CR not found' });
    if (change.status !== 'Draft') {
      return res.status(400).json({ success: false, message: 'Only Draft CRs can be submitted' });
    }
    const nextStatus = change.totalApprovalLevels >= 1 ? 'Under Review L1' : 'Submitted';
    change.status = nextStatus;
    await change.save();

    await createAuditLog({
      action: 'CHANGE_UPDATED', entityType: 'ChangeRequest', entityId: change.changeId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip, description: `Submitted CR ${change.changeId} for approval`
    });

    res.json({ success: true, data: change });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── POST /changes/:id/approve ──────────────────────────────────────────────────
const approveChange = async (req, res) => {
  try {
    const { action, remarks } = req.body;
    // action: Approved | Rejected | Clarification Requested | Deferred | Escalated
    const change = await ChangeRequest.findById(req.params.id);
    if (!change) return res.status(404).json({ success: false, message: 'CR not found' });

    const userLevel = ROLE_LEVEL[req.user?.role] || 0;
    if (userLevel < change.currentApprovalLevel && req.user?.role !== 'System Admin') {
      return res.status(403).json({ success: false, message: `Your role cannot approve at level ${change.currentApprovalLevel}` });
    }

    // Record approval entry
    change.approvals.push({
      level:     change.currentApprovalLevel,
      approverId: req.user?.id,
      role:      req.user?.role,
      status:    action,
      remarks,
      actionAt:  new Date(),
    });

    if (action === 'Rejected') {
      change.status = 'Rejected';
    } else if (action === 'Clarification Requested') {
      change.status = 'Submitted'; // returns to initiator
    } else if (action === 'Deferred') {
      change.status = `Under Review L${change.currentApprovalLevel}`; // stays put
    } else if (action === 'Approved') {
      if (change.currentApprovalLevel < change.totalApprovalLevels) {
        // Move to next level
        change.status = `Approved L${change.currentApprovalLevel}`;
        change.currentApprovalLevel++;
        // Set next review state
        const nextStatus = `Under Review L${change.currentApprovalLevel}`;
        change.status = nextStatus;
      } else {
        // Final approval
        change.status = 'Approved';
      }
    } else if (action === 'Escalated') {
      change.status = `Under Review L${Math.min(change.currentApprovalLevel + 1, 3)}`;
      change.currentApprovalLevel = Math.min(change.currentApprovalLevel + 1, 3);
    }

    await change.save();

    const auditAction = action === 'Approved' ? 'CHANGE_APPROVED' : 'CHANGE_REJECTED';
    await createAuditLog({
      action: auditAction, entityType: 'ChangeRequest', entityId: change.changeId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip,
      description: `${action} CR ${change.changeId} at level ${change.currentApprovalLevel - (action === 'Approved' ? 1 : 0)}`,
      newValues: { action, remarks, newStatus: change.status }
    });

    res.json({ success: true, data: change });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── POST /changes/:id/implement ────────────────────────────────────────────────
const implementChange = async (req, res) => {
  try {
    const { implementationNotes } = req.body;
    const change = await ChangeRequest.findById(req.params.id);
    if (!change) return res.status(404).json({ success: false, message: 'CR not found' });
    if (change.status !== 'Approved') {
      return res.status(400).json({ success: false, message: 'Only Approved CRs can be implemented' });
    }
    change.status = 'Implementation In Progress';
    change.actualStartTime = new Date();
    change.implementationNotes = implementationNotes;
    await change.save();

    await createAuditLog({
      action: 'CHANGE_IMPLEMENTED', entityType: 'ChangeRequest', entityId: change.changeId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip, description: `Started implementation of CR ${change.changeId}`
    });

    res.json({ success: true, data: change });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── POST /changes/:id/complete ─────────────────────────────────────────────────
const completeChange = async (req, res) => {
  try {
    const change = await ChangeRequest.findById(req.params.id);
    if (!change) return res.status(404).json({ success: false, message: 'CR not found' });
    if (change.status !== 'Implementation In Progress') {
      return res.status(400).json({ success: false, message: 'CR must be in Implementation In Progress' });
    }
    change.status = 'PIR Pending';
    change.actualEndTime = new Date();
    await change.save();
    res.json({ success: true, data: change });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── POST /changes/:id/pir ──────────────────────────────────────────────────────
const submitPIR = async (req, res) => {
  try {
    const { implementedSuccessfully, rollbackOccurred, rollbackCrId, actualDowntimeMinutes, lessonsLearned } = req.body;
    const change = await ChangeRequest.findById(req.params.id);
    if (!change) return res.status(404).json({ success: false, message: 'CR not found' });
    if (change.status !== 'PIR Pending') {
      return res.status(400).json({ success: false, message: 'CR must be in PIR Pending state' });
    }

    change.pir = {
      implementedSuccessfully,
      rollbackOccurred: rollbackOccurred || false,
      rollbackCrId: rollbackCrId || null,
      actualDowntimeMinutes: actualDowntimeMinutes || 0,
      lessonsLearned,
      closedBy: req.user?.id,
      closedAt: new Date(),
    };

    change.status = rollbackOccurred ? 'Rolled Back' : 'Closed';
    await change.save();

    await createAuditLog({
      action: 'CHANGE_CLOSED', entityType: 'ChangeRequest', entityId: change.changeId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip,
      description: `PIR submitted and CR ${change.changeId} ${change.status}`,
      newValues: change.pir
    });

    res.json({ success: true, data: change });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── GET /changes/stats ─────────────────────────────────────────────────────────
const getChangeStats = async (req, res) => {
  try {
    const [total, open, pending, approved, rejected, implemented, closed, rolledBack] = await Promise.all([
      ChangeRequest.countDocuments(),
      ChangeRequest.countDocuments({ status: { $in: ['Draft', 'Submitted', 'Under Review L1', 'Under Review L2', 'Under Review L3'] } }),
      ChangeRequest.countDocuments({ status: { $in: ['Under Review L1', 'Under Review L2', 'Under Review L3'] } }),
      ChangeRequest.countDocuments({ status: 'Approved' }),
      ChangeRequest.countDocuments({ status: 'Rejected' }),
      ChangeRequest.countDocuments({ status: { $in: ['Implementation In Progress', 'Implemented', 'PIR Pending'] } }),
      ChangeRequest.countDocuments({ status: 'Closed' }),
      ChangeRequest.countDocuments({ status: 'Rolled Back' }),
    ]);

    const [byType, byRisk, byUrgency, recentCRs] = await Promise.all([
      ChangeRequest.aggregate([{ $group: { _id: '$changeType', count: { $sum: 1 } } }]),
      ChangeRequest.aggregate([{ $group: { _id: '$riskLevel', count: { $sum: 1 } } }]),
      ChangeRequest.aggregate([{ $group: { _id: '$urgency', count: { $sum: 1 } } }]),
      ChangeRequest.find().sort({ createdAt: -1 }).limit(10)
        .select('changeId title changeType urgency riskLevel status createdAt raisedByName')
        .populate('linkedAssets', 'assetId hostname'),
    ]);

    // Pending approvals for logged-in user
    const userLevel = ROLE_LEVEL[req.user?.role] || 0;
    const pendingForMe = userLevel > 0 ? await ChangeRequest.countDocuments({
      status: `Under Review L${userLevel}`
    }) : 0;

    const successRate = (closed + rolledBack) > 0
      ? ((closed / (closed + rolledBack)) * 100).toFixed(1) : '0.0';

    res.json({
      success: true,
      data: {
        total, open, pending, approved, rejected, implemented, closed, rolledBack,
        successRate, pendingForMe,
        byType: byType.reduce((a, v) => { a[v._id] = v.count; return a; }, {}),
        byRisk: byRisk.reduce((a, v) => { a[v._id] = v.count; return a; }, {}),
        byUrgency: byUrgency.reduce((a, v) => { a[v._id] = v.count; return a; }, {}),
        recentCRs,
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getChanges, getChangeById, createChange, updateChange,
  submitChange, approveChange, implementChange, completeChange, submitPIR,
  getChangeStats,
};
