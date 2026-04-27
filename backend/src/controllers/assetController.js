const Asset = require('../models/Asset');
const { createAuditLog } = require('../middleware/auditLogger');

// ── GET /assets ────────────────────────────────────────────────────────────────
const getAssets = async (req, res) => {
  try {
    const {
      page = 1, limit = 25,
      vlan, site, dataCenter, deviceType,
      criticality, environment, status,
      backupStatus, patchStatus, antivirusStatus,
      applicationType, vmStatus,
      search, sortBy = 'createdAt', sortOrder = 'desc'
    } = req.query;

    const query = {};
    if (vlan)            query.vlan = Number(vlan);
    if (site)            query.site = site;
    if (dataCenter)      query.dataCenter = dataCenter;
    if (deviceType)      query.deviceType = deviceType;
    if (criticality)     query.criticality = criticality;
    if (environment)     query.environment = environment;
    if (status)          query.status = status;
    if (backupStatus)    query.backupStatus = backupStatus;
    if (patchStatus)     query.patchStatus = patchStatus;
    if (antivirusStatus) query.antivirusStatus = antivirusStatus;
    if (applicationType) query.applicationType = applicationType;
    if (vmStatus)        query.vmStatus = vmStatus;

    if (search) {
      query.$or = [
        { hostname: { $regex: search, $options: 'i' } },
        { assetId: { $regex: search, $options: 'i' } },
        { ipAddress: { $regex: search, $options: 'i' } },
        { macAddress: { $regex: search, $options: 'i' } },
        { applicationName: { $regex: search, $options: 'i' } },
        { ownerName: { $regex: search, $options: 'i' } },
        { ownerEmail: { $regex: search, $options: 'i' } },
        { serialNumber: { $regex: search, $options: 'i' } },
        { fqdn: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

    const [assets, total] = await Promise.all([
      Asset.find(query).sort(sort).skip(skip).limit(Number(limit))
        .populate('createdBy', 'username firstName lastName'),
      Asset.countDocuments(query),
    ]);

    res.json({
      success: true, data: assets,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /assets/:id ────────────────────────────────────────────────────────────
const getAssetById = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id)
      .populate('createdBy', 'username firstName lastName designation')
      .populate('updatedBy', 'username firstName lastName');
    if (!asset) return res.status(404).json({ success: false, message: 'Asset not found' });
    res.json({ success: true, data: asset });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── POST /assets ───────────────────────────────────────────────────────────────
const createAsset = async (req, res) => {
  try {
    // IP conflict check
    const ipConflict = await Asset.findOne({ ipAddress: req.body.ipAddress });
    if (ipConflict) {
      return res.status(409).json({
        success: false,
        message: `IP conflict: ${req.body.ipAddress} already assigned to ${ipConflict.hostname} (${ipConflict.assetId})`
      });
    }

    const asset = new Asset({ ...req.body, createdBy: req.user?.id });
    await asset.save();

    await createAuditLog({
      action: 'ASSET_CREATED', entityType: 'Asset', entityId: asset.assetId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip, description: `Created asset ${asset.assetId} (${asset.hostname})`,
      newValues: asset.toObject()
    });

    res.status(201).json({ success: true, data: asset });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── PUT /assets/:id ────────────────────────────────────────────────────────────
const updateAsset = async (req, res) => {
  try {
    const old = await Asset.findById(req.params.id);
    if (!old) return res.status(404).json({ success: false, message: 'Asset not found' });

    // Track patch status timestamp
    if (req.body.patchStatus && req.body.patchStatus !== old.patchStatus) {
      req.body.patchStatusUpdatedAt = new Date();
    }

    const asset = await Asset.findByIdAndUpdate(
      req.params.id, { ...req.body, updatedBy: req.user?.id },
      { new: true, runValidators: true }
    );

    await createAuditLog({
      action: 'ASSET_UPDATED', entityType: 'Asset', entityId: asset.assetId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip, description: `Updated asset ${asset.assetId}`,
      oldValues: old.toObject(), newValues: asset.toObject()
    });

    res.json({ success: true, data: asset });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── DELETE /assets/:id ─────────────────────────────────────────────────────────
const deleteAsset = async (req, res) => {
  try {
    const asset = await Asset.findByIdAndDelete(req.params.id);
    if (!asset) return res.status(404).json({ success: false, message: 'Asset not found' });

    await createAuditLog({
      action: 'ASSET_DELETED', entityType: 'Asset', entityId: asset.assetId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip, description: `Deleted asset ${asset.assetId}`,
      oldValues: asset.toObject()
    });

    res.json({ success: true, message: 'Asset deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── POST /assets/import ────────────────────────────────────────────────────────
const importAssets = async (req, res) => {
  try {
    const { assets: incoming } = req.body;
    if (!Array.isArray(incoming) || !incoming.length) {
      return res.status(400).json({ success: false, message: 'No assets provided' });
    }

    const results = { created: 0, skipped: 0, errors: [] };

    for (const raw of incoming) {
      try {
        // Deduplicate by IP + MAC
        const exists = await Asset.findOne({
          $or: [
            { ipAddress: raw.ipAddress },
            ...(raw.macAddress ? [{ macAddress: raw.macAddress }] : [])
          ]
        });
        if (exists) { results.skipped++; continue; }

        const asset = new Asset({ ...raw, createdBy: req.user?.id });
        await asset.save();
        results.created++;
      } catch (e) {
        results.errors.push({ ip: raw.ipAddress, error: e.message });
      }
    }

    await createAuditLog({
      action: 'ASSET_CREATED', entityType: 'Asset', entityId: 'IMPORT',
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip,
      description: `Bulk import: ${results.created} created, ${results.skipped} skipped`
    });

    res.status(201).json({ success: true, data: results });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── GET /assets/stats ──────────────────────────────────────────────────────────
const getAssetStats = async (req, res) => {
  try {
    const total = await Asset.countDocuments();

    const [
      running, stopped, decommissioned,
      dcAssets, drAssets, mainAssets,
      classified, biaMapped, orphan,
      backupYes, backupNo,
      patchUpToDate, patchPending, patchInProgress,
      avInstalled, avNotInstalled, avExpired,
      byVlan, byDevice, byEnv, byCriticality, byDataCentre,
      newLast7,
    ] = await Promise.all([
      Asset.countDocuments({ status: 'Running' }),
      Asset.countDocuments({ status: 'Stopped' }),
      Asset.countDocuments({ status: 'Decommissioned' }),
      Asset.countDocuments({ site: 'DC' }),
      Asset.countDocuments({ site: 'DR' }),
      Asset.countDocuments({ site: 'Main' }),
      Asset.countDocuments({ classification: 'Classified' }),
      Asset.countDocuments({ biaMapped: true }),
      Asset.countDocuments({ $or: [{ ownerName: null }, { ownerName: '' }, { ownerName: { $exists: false } }] }),
      Asset.countDocuments({ backupStatus: 'Yes' }),
      Asset.countDocuments({ backupStatus: 'No', applicationType: 'Production' }),
      Asset.countDocuments({ patchStatus: 'Up to Date' }),
      Asset.countDocuments({ patchStatus: 'Pending' }),
      Asset.countDocuments({ patchStatus: 'In Progress' }),
      Asset.countDocuments({ antivirusStatus: 'Installed' }),
      Asset.countDocuments({ antivirusStatus: 'Not Installed' }),
      Asset.countDocuments({ antivirusStatus: 'Expired' }),
      Asset.aggregate([{ $group: { _id: '$vlan', count: { $sum: 1 } } }, { $sort: { _id: 1 } }]),
      Asset.aggregate([{ $group: { _id: '$deviceType', count: { $sum: 1 } } }]),
      Asset.aggregate([{ $group: { _id: '$applicationType', count: { $sum: 1 } } }]),
      Asset.aggregate([{ $group: { _id: '$criticality', count: { $sum: 1 } } }]),
      Asset.aggregate([{ $group: { _id: '$dataCenter', count: { $sum: 1 } } }]),
      Asset.countDocuments({ createdAt: { $gte: new Date(Date.now() - 7 * 86400000) } }),
    ]);

    // EOL alerts (within 90 days)
    const eolWindow = new Date(Date.now() + 90 * 86400000);
    const eolAssets = await Asset.countDocuments({
      $or: [
        { osEolDate: { $lte: eolWindow, $gte: new Date() } },
        { hardwareEolDate: { $lte: eolWindow, $gte: new Date() } }
      ]
    });

    // Stale records (not audited in 6 months)
    const staleWindow = new Date(Date.now() - 180 * 86400000);
    const staleAssets = await Asset.countDocuments({
      $or: [{ lastAuditDate: { $lte: staleWindow } }, { lastAuditDate: null }]
    });

    // Patch stale in-progress (>30 days)
    const patchStaleWindow = new Date(Date.now() - 30 * 86400000);
    const patchStalePending = await Asset.countDocuments({
      patchStatus: { $in: ['In Progress', 'Pending'] },
      $or: [{ patchStatusUpdatedAt: { $lte: patchStaleWindow } }, { patchStatusUpdatedAt: null }]
    });

    const backupNonCompliant = await Asset.countDocuments({
      applicationType: 'Production', backupStatus: 'No'
    });
    const avMissingProd = await Asset.countDocuments({
      applicationType: 'Production', antivirusStatus: 'Not Installed'
    });

    res.json({
      success: true,
      data: {
        total,
        byStatus: { running, stopped, decommissioned },
        byLocation: { dc: dcAssets, dr: drAssets, main: mainAssets },
        classified, classifiedPct: total ? ((classified / total) * 100).toFixed(1) : 0,
        biaMapped, biaMappedPct: total ? ((biaMapped / total) * 100).toFixed(1) : 0,
        orphan,
        backup: {
          yes: backupYes, no: backupNo,
          compliancePct: total ? ((backupYes / total) * 100).toFixed(1) : 0,
          nonCompliantProd: backupNonCompliant
        },
        patch: {
          upToDate: patchUpToDate, pending: patchPending, inProgress: patchInProgress,
          compliancePct: total ? ((patchUpToDate / total) * 100).toFixed(1) : 0,
          stalePending: patchStalePending
        },
        antivirus: {
          installed: avInstalled, notInstalled: avNotInstalled, expired: avExpired,
          compliancePct: total ? ((avInstalled / total) * 100).toFixed(1) : 0,
          missingProd: avMissingProd
        },
        eolAlerts: eolAssets,
        staleRecords: staleAssets,
        byVlan: byVlan.map(v => ({ vlan: v._id, count: v.count })),
        byDeviceType: byDevice.reduce((a, v) => { a[v._id] = v.count; return a; }, {}),
        byEnvironment: byEnv.reduce((a, v) => { a[v._id] = v.count; return a; }, {}),
        byCriticality: byCriticality.reduce((a, v) => { a[v._id] = v.count; return a; }, {}),
        byDataCentre: byDataCentre.reduce((a, v) => { a[v._id] = v.count; return a; }, {}),
        newLast7Days: newLast7,
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /assets/alerts ─────────────────────────────────────────────────────────
const getAlerts = async (req, res) => {
  try {
    const now = new Date();
    const eolWindow    = new Date(now.getTime() + 90 * 86400000);
    const staleWindow  = new Date(now.getTime() - 180 * 86400000);
    const patchWindow  = new Date(now.getTime() - 30 * 86400000);

    const [eolAssets, patchPending, avMissing, staleRecords, backupMissing] = await Promise.all([
      Asset.find({ $or: [{ osEolDate: { $lte: eolWindow, $gte: now } }, { hardwareEolDate: { $lte: eolWindow, $gte: now } }] })
        .select('assetId hostname vlan dataCenter osEolDate hardwareEolDate criticality ownerName ownerEmail').limit(50),

      Asset.find({ patchStatus: { $in: ['In Progress', 'Pending'] }, $or: [{ patchStatusUpdatedAt: { $lte: patchWindow } }, { patchStatusUpdatedAt: null }] })
        .select('assetId hostname vlan dataCenter patchStatus patchStatusUpdatedAt criticality ownerName ownerEmail').limit(50),

      Asset.find({ applicationType: 'Production', antivirusStatus: { $in: ['Not Installed', 'Expired'] } })
        .select('assetId hostname vlan dataCenter antivirusStatus applicationType criticality ownerName ownerEmail').limit(50),

      Asset.find({ $or: [{ lastAuditDate: { $lte: staleWindow } }, { lastAuditDate: null }] })
        .select('assetId hostname vlan dataCenter lastAuditDate criticality ownerName ownerEmail').limit(50),

      Asset.find({ applicationType: 'Production', backupStatus: 'No' })
        .select('assetId hostname vlan dataCenter backupStatus applicationType criticality ownerName ownerEmail').limit(50),
    ]);

    res.json({
      success: true,
      data: { eolAssets, patchPending, avMissing, staleRecords, backupMissing }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /assets/check-ip ───────────────────────────────────────────────────────
const checkIpConflict = async (req, res) => {
  try {
    const { ip, excludeId } = req.query;
    const q = { ipAddress: ip };
    if (excludeId) q._id = { $ne: excludeId };
    const conflict = await Asset.findOne(q).select('assetId hostname ipAddress');
    res.json({ success: true, conflict: conflict || null });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getAssets, getAssetById, createAsset, updateAsset, deleteAsset,
  importAssets, getAssetStats, getAlerts, checkIpConflict,
};
