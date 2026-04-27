const { pool } = require('../config/db');
const { createAuditLog } = require('../middleware/auditLogger');

const APPROVAL_MATRIX = {
  Standard: 1,
  Normal: 2,
  Emergency: 1,
  Major: 3,
  Decommission: 2,
  'New Asset Onboarding': 2,
};

// Role → approval level map
const ROLE_LEVEL = { 'Team Lead': 1, 'AEE/IT': 2, 'DEE/IT': 3, 'System Admin': 3 };

const mapChange = (row) => ({
  _id: row.id,
  id: row.id,
  ...row.data,
  changeId: row.change_id,
  title: row.title,
  status: row.status,
  changeType: row.change_type,
  riskLevel: row.risk_level,
  urgency: row.urgency,
  createdBy: row.created_by,
  updatedBy: row.updated_by,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const mapAsset = (row) => ({
  _id: row.id,
  id: row.id,
  ...row.data,
  assetId: row.asset_id,
  ipAddress: row.ip_address,
  hostname: row.hostname,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const nextChangeId = async () => {
  const year = new Date().getFullYear();
  const count = await pool.query('SELECT COUNT(*)::int AS count FROM changes');
  return `CR-${year}-${String(count.rows[0].count + 1).padStart(4, '0')}`;
};

// ── GET /changes ───────────────────────────────────────────────────────────────
const getChanges = async (req, res) => {
  try {
    const { page = 1, limit = 20, status, changeType, riskLevel, urgency, search, startDate, endDate } = req.query;
    const clauses = [];
    const values = [];
    const add = (sql, v) => { values.push(v); clauses.push(`${sql} $${values.length}`); };
    if (status) add('status =', status);
    if (changeType) add('change_type =', changeType);
    if (riskLevel) add('risk_level =', riskLevel);
    if (urgency) add('urgency =', urgency);
    if (startDate) add('created_at >=', new Date(startDate));
    if (endDate) add('created_at <=', new Date(endDate));
    if (req.user?.role === 'Initiator') add('created_by =', req.user.id);
    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    const rows = await pool.query(`SELECT * FROM changes ${where} ORDER BY created_at DESC`, values);
    let changes = rows.rows.map(mapChange);
    if (search) {
      const s = String(search).toLowerCase();
      changes = changes.filter((c) =>
        String(c.changeId || '').toLowerCase().includes(s)
        || String(c.title || '').toLowerCase().includes(s)
        || String(c.raisedByName || '').toLowerCase().includes(s)
      );
    }
    const total = changes.length;
    const skip = (Number(page) - 1) * Number(limit);
    changes = changes.slice(skip, skip + Number(limit));

    res.json({
      success: true, data: changes,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit || 1)) }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /changes/:id ───────────────────────────────────────────────────────────
const getChangeById = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM changes WHERE id = $1 LIMIT 1', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'CR not found' });
    res.json({ success: true, data: mapChange(result.rows[0]) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── POST /changes ──────────────────────────────────────────────────────────────
const createChange = async (req, res) => {
  try {
    const changeId = await nextChangeId();
    const totalApprovalLevels = APPROVAL_MATRIX[req.body.changeType] || 1;
    // Auto-populate affectedVlans and locations from linked assets
    let affectedVlans = [], affectedLocations = [];
    if (req.body.linkedAssets?.length) {
      const assets = await pool.query('SELECT data FROM assets WHERE id = ANY($1::uuid[])', [req.body.linkedAssets]);
      const mapped = assets.rows.map((r) => r.data || {});
      affectedVlans = [...new Set(mapped.map(a => a.vlan).filter((v) => v != null))];
      affectedLocations = [...new Set(mapped.map(a => a.dataCenter).filter(Boolean))];
    }
    const change = {
      ...req.body,
      changeId,
      affectedVlans,
      affectedLocations,
      createdBy: req.user?.id,
      approvals: [],
      currentApprovalLevel: 1,
      totalApprovalLevels,
      status: 'Draft',
      raisedByName: req.body.raisedByName || `${req.user?.firstName || ''} ${req.user?.lastName || ''}`.trim(),
    };
    const inserted = await pool.query(
      `INSERT INTO changes (
        change_id, title, status, change_type, risk_level, urgency, created_by, updated_by, data
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb)
      RETURNING *`,
      [
        change.changeId,
        change.title,
        change.status,
        change.changeType,
        change.riskLevel,
        change.urgency || 'Normal',
        req.user?.id || null,
        req.user?.id || null,
        JSON.stringify(change),
      ]
    );
    const created = mapChange(inserted.rows[0]);

    await createAuditLog({
      action: 'CHANGE_CREATED', entityType: 'ChangeRequest', entityId: created.changeId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip, description: `Created CR ${created.changeId}: ${created.title}`,
      newValues: { changeId: created.changeId, changeType: created.changeType, riskLevel: created.riskLevel }
    });

    res.status(201).json({ success: true, data: created });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── PUT /changes/:id ───────────────────────────────────────────────────────────
const updateChange = async (req, res) => {
  try {
    const existing = await pool.query('SELECT * FROM changes WHERE id = $1 LIMIT 1', [req.params.id]);
    if (!existing.rows.length) return res.status(404).json({ success: false, message: 'CR not found' });
    const change = mapChange(existing.rows[0]);
    if (!['Draft', 'Submitted'].includes(change.status) && req.user?.role === 'Initiator') {
      return res.status(403).json({ success: false, message: 'Cannot edit a CR that is under review' });
    }
    const merged = { ...change, ...req.body, updatedBy: req.user?.id };
    const updatedRow = await pool.query(
      `UPDATE changes
       SET title = $1, status = $2, change_type = $3, risk_level = $4, urgency = $5, updated_by = $6, updated_at = NOW(), data = $7::jsonb
       WHERE id = $8
       RETURNING *`,
      [merged.title, merged.status, merged.changeType, merged.riskLevel, merged.urgency || 'Normal', req.user?.id || null, JSON.stringify(merged), req.params.id]
    );
    res.json({ success: true, data: mapChange(updatedRow.rows[0]) });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── POST /changes/:id/submit ───────────────────────────────────────────────────
const submitChange = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM changes WHERE id = $1 LIMIT 1', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'CR not found' });
    const change = mapChange(result.rows[0]);
    if (change.status !== 'Draft') {
      return res.status(400).json({ success: false, message: 'Only Draft CRs can be submitted' });
    }
    const nextStatus = change.totalApprovalLevels >= 1 ? 'Under Review L1' : 'Submitted';
    change.status = nextStatus;
    const saved = await pool.query(
      `UPDATE changes SET status = $1, data = $2::jsonb, updated_at = NOW() WHERE id = $3 RETURNING *`,
      [change.status, JSON.stringify({ ...change, status: change.status }), req.params.id]
    );
    const updated = mapChange(saved.rows[0]);

    await createAuditLog({
      action: 'CHANGE_UPDATED', entityType: 'ChangeRequest', entityId: updated.changeId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip, description: `Submitted CR ${updated.changeId} for approval`
    });

    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── POST /changes/:id/approve ──────────────────────────────────────────────────
const approveChange = async (req, res) => {
  try {
    const { action, remarks } = req.body;
    // action: Approved | Rejected | Clarification Requested | Deferred | Escalated
    const result = await pool.query('SELECT * FROM changes WHERE id = $1 LIMIT 1', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'CR not found' });
    const change = mapChange(result.rows[0]);

    const userLevel = ROLE_LEVEL[req.user?.role] || 0;
    if (userLevel < change.currentApprovalLevel && req.user?.role !== 'System Admin') {
      return res.status(403).json({ success: false, message: `Your role cannot approve at level ${change.currentApprovalLevel}` });
    }

    // Record approval entry
    const approvals = Array.isArray(change.approvals) ? [...change.approvals] : [];
    approvals.push({
      level:     change.currentApprovalLevel,
      approverId: req.user?.id,
      role:      req.user?.role,
      status:    action,
      remarks,
      actionAt:  new Date(),
    });
    change.approvals = approvals;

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

    const saved = await pool.query(
      `UPDATE changes
       SET status = $1, data = $2::jsonb, updated_at = NOW()
       WHERE id = $3
       RETURNING *`,
      [change.status, JSON.stringify(change), req.params.id]
    );
    const updated = mapChange(saved.rows[0]);

    const auditAction = action === 'Approved' ? 'CHANGE_APPROVED' : 'CHANGE_REJECTED';
    await createAuditLog({
      action: auditAction, entityType: 'ChangeRequest', entityId: updated.changeId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip,
      description: `${action} CR ${updated.changeId} at level ${change.currentApprovalLevel - (action === 'Approved' ? 1 : 0)}`,
      newValues: { action, remarks, newStatus: updated.status }
    });

    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── POST /changes/:id/implement ────────────────────────────────────────────────
const implementChange = async (req, res) => {
  try {
    const { implementationNotes } = req.body;
    const result = await pool.query('SELECT * FROM changes WHERE id = $1 LIMIT 1', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'CR not found' });
    const change = mapChange(result.rows[0]);
    if (change.status !== 'Approved') {
      return res.status(400).json({ success: false, message: 'Only Approved CRs can be implemented' });
    }
    if (change.changeCategory === 'Asset Update' && change.assetUpdate?.assetDbId && change.assetUpdate?.proposedValues) {
      const assetDbId = change.assetUpdate.assetDbId;
      const oldAssetRows = await pool.query('SELECT * FROM assets WHERE id = $1 LIMIT 1', [assetDbId]);
      if (!oldAssetRows.rows.length) {
        return res.status(404).json({ success: false, message: 'Linked asset not found for this CR' });
      }
      const oldAsset = mapAsset(oldAssetRows.rows[0]);
      const proposed = {
        ...oldAsset,
        ...change.assetUpdate.proposedValues,
        vlan: change.assetUpdate.proposedValues.vlan != null
          ? Number(change.assetUpdate.proposedValues.vlan)
          : oldAsset.vlan,
      };

      await pool.query(
        `UPDATE assets
         SET ip_address = $1, hostname = $2, data = $3::jsonb, updated_by = $4, updated_at = NOW()
         WHERE id = $5`,
        [proposed.ipAddress, proposed.hostname, JSON.stringify(proposed), req.user?.id || null, assetDbId]
      );

      change.assetUpdate.appliedAt = new Date();
      change.assetUpdate.appliedBy = req.user?.id || null;
      change.assetUpdate.applied = true;

      await createAuditLog({
        action: 'ASSET_UPDATED', entityType: 'Asset', entityId: proposed.assetId,
        userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
        ipAddress: req.ip,
        description: `Applied approved asset update via CR ${change.changeId}`,
        oldValues: oldAsset,
        newValues: proposed
      });
    }

    change.status = 'Implementation In Progress';
    change.actualStartTime = new Date();
    change.implementationNotes = implementationNotes;
    const saved = await pool.query(
      `UPDATE changes
       SET status = $1, data = $2::jsonb, updated_at = NOW()
       WHERE id = $3
       RETURNING *`,
      [change.status, JSON.stringify(change), req.params.id]
    );
    const updated = mapChange(saved.rows[0]);

    await createAuditLog({
      action: 'CHANGE_IMPLEMENTED', entityType: 'ChangeRequest', entityId: updated.changeId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip, description: `Started implementation of CR ${updated.changeId}`
    });

    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── POST /changes/:id/complete ─────────────────────────────────────────────────
const completeChange = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM changes WHERE id = $1 LIMIT 1', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'CR not found' });
    const change = mapChange(result.rows[0]);
    if (change.status !== 'Implementation In Progress') {
      return res.status(400).json({ success: false, message: 'CR must be in Implementation In Progress' });
    }
    change.status = 'PIR Pending';
    change.actualEndTime = new Date();
    const saved = await pool.query(
      `UPDATE changes
       SET status = $1, data = $2::jsonb, updated_at = NOW()
       WHERE id = $3
       RETURNING *`,
      [change.status, JSON.stringify(change), req.params.id]
    );
    res.json({ success: true, data: mapChange(saved.rows[0]) });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── POST /changes/:id/pir ──────────────────────────────────────────────────────
const submitPIR = async (req, res) => {
  try {
    const { implementedSuccessfully, rollbackOccurred, rollbackCrId, actualDowntimeMinutes, lessonsLearned } = req.body;
    const result = await pool.query('SELECT * FROM changes WHERE id = $1 LIMIT 1', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'CR not found' });
    const change = mapChange(result.rows[0]);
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
    const saved = await pool.query(
      `UPDATE changes
       SET status = $1, data = $2::jsonb, updated_at = NOW()
       WHERE id = $3
       RETURNING *`,
      [change.status, JSON.stringify(change), req.params.id]
    );
    const updated = mapChange(saved.rows[0]);

    await createAuditLog({
      action: 'CHANGE_CLOSED', entityType: 'ChangeRequest', entityId: updated.changeId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip,
      description: `PIR submitted and CR ${updated.changeId} ${updated.status}`,
      newValues: updated.pir
    });

    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── GET /changes/stats ─────────────────────────────────────────────────────────
const getChangeStats = async (req, res) => {
  try {
    const rows = await pool.query('SELECT * FROM changes ORDER BY created_at DESC');
    const changes = rows.rows.map(mapChange);
    const countStatus = (statuses) => changes.filter((c) => statuses.includes(c.status)).length;
    const total = changes.length;
    const open = countStatus(['Draft', 'Submitted', 'Under Review L1', 'Under Review L2', 'Under Review L3']);
    const pending = countStatus(['Under Review L1', 'Under Review L2', 'Under Review L3']);
    const approved = countStatus(['Approved']);
    const rejected = countStatus(['Rejected']);
    const implemented = countStatus(['Implementation In Progress', 'Implemented', 'PIR Pending']);
    const closed = countStatus(['Closed']);
    const rolledBack = countStatus(['Rolled Back']);
    const group = (key) => changes.reduce((acc, c) => {
      const k = c[key];
      if (!k) return acc;
      acc[k] = (acc[k] || 0) + 1;
      return acc;
    }, {});
    const byType = group('changeType');
    const byRisk = group('riskLevel');
    const byUrgency = group('urgency');
    const recentCRs = changes.slice(0, 10).map((c) => ({
      _id: c._id,
      changeId: c.changeId,
      title: c.title,
      changeType: c.changeType,
      urgency: c.urgency,
      riskLevel: c.riskLevel,
      status: c.status,
      createdAt: c.createdAt,
      raisedByName: c.raisedByName,
      linkedAssets: c.linkedAssets || [],
    }));

    // Pending approvals for logged-in user
    const userLevel = ROLE_LEVEL[req.user?.role] || 0;
    const pendingForMe = userLevel > 0
      ? changes.filter((c) => c.status === `Under Review L${userLevel}`).length
      : 0;

    const successRate = (closed + rolledBack) > 0
      ? ((closed / (closed + rolledBack)) * 100).toFixed(1) : '0.0';

    res.json({
      success: true,
      data: {
        total, open, pending, approved, rejected, implemented, closed, rolledBack,
        successRate, pendingForMe,
        byType,
        byRisk,
        byUrgency,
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
