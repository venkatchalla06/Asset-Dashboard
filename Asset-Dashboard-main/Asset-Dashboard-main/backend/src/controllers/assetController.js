const { pool } = require('../config/db');
const { createAuditLog } = require('../middleware/auditLogger');
const { normalizeRole } = require('../middleware/auth');
const XLSX = require('xlsx');

const toInt = (value, fallback = 0) => {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
};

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

const escapeCsv = (value) => {
  if (value == null) return '';
  const text = String(value);
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
};

const SORT_MAP = {
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  hostname: 'hostname',
  ipAddress: 'ip_address',
  vlan: "(data->>'vlan')::int",
  status: "(data->>'status')",
  criticality: "(data->>'criticality')",
};

const buildAssetFilter = (query) => {
  const {
    vlan, site, dataCenter, deviceType, criticality, environment, status,
    backupStatus, patchStatus, antivirusStatus, applicationType, vmStatus, search
  } = query;

  const clauses = [];
  const values = [];
  const add = (sql, value) => {
    values.push(value);
    clauses.push(`${sql} $${values.length}`);
  };

  if (vlan) add("(data->>'vlan')::int =", Number(vlan));
  if (site) add("data->>'site' =", site);
  if (dataCenter) add("data->>'dataCenter' =", dataCenter);
  if (deviceType) add("data->>'deviceType' =", deviceType);
  if (criticality) add("data->>'criticality' =", criticality);
  if (environment) add("data->>'environment' =", environment);
  if (status) add("data->>'status' =", status);
  if (backupStatus) add("data->>'backupStatus' =", backupStatus);
  if (patchStatus) add("data->>'patchStatus' =", patchStatus);
  if (antivirusStatus) add("data->>'antivirusStatus' =", antivirusStatus);
  if (applicationType) add("data->>'applicationType' =", applicationType);
  if (vmStatus) add("data->>'vmStatus' =", vmStatus);

  if (search) {
    values.push(`%${String(search).trim()}%`);
    const idx = values.length;
    clauses.push(`(
      hostname ILIKE $${idx}
      OR asset_id ILIKE $${idx}
      OR ip_address ILIKE $${idx}
      OR COALESCE(data->>'macAddress','') ILIKE $${idx}
      OR COALESCE(data->>'applicationName','') ILIKE $${idx}
      OR COALESCE(data->>'ownerName','') ILIKE $${idx}
      OR COALESCE(data->>'ownerEmail','') ILIKE $${idx}
      OR COALESCE(data->>'serialNumber','') ILIKE $${idx}
      OR COALESCE(data->>'fqdn','') ILIKE $${idx}
    )`);
  }

  return {
    whereClause: clauses.length ? `WHERE ${clauses.join(' AND ')}` : '',
    values,
  };
};

const normalizeText = (v) => (v == null ? '' : String(v).trim());
const parseVlanFromSheet = (sheet) => {
  const m = String(sheet || '').match(/vlan\s*(\d+)/i);
  return m ? Number(m[1]) : null;
};
const readExcelAssetsFromBuffer = (buffer) => {
  const workbook = XLSX.read(buffer, { type: 'buffer', cellDates: true });
  const accepted = [];
  const rejected = [];
  for (const sheetName of workbook.SheetNames) {
    const vlanFromSheet = parseVlanFromSheet(sheetName);
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { defval: null, raw: false });
    for (const row of rows) {
      const ipAddress = normalizeText(row['IP Address'] || row.ipAddress);
      const hostname = normalizeText(row['Host Name'] || row.Hostname || row.hostname);
      if (!ipAddress || !hostname) {
        rejected.push({ sheet: sheetName, ipAddress, reason: 'Missing IP or Hostname' });
        continue;
      }
      const ownerEmail = normalizeText(row['Email ID'] || row['Owner Email'] || row.ownerEmail) || null;
      accepted.push({
        ipAddress,
        hostname,
        vlan: row.VLAN || vlanFromSheet || null,
        ownerName: normalizeText(row['Application Ownership'] || row['Owner Name'] || row.ownerName) || null,
        ownerEmail,
        ownerMobile: normalizeText(row['Mobile No'] || row['Owner Mobile'] || row.ownerMobile) || null,
        secondaryOwnerEmail: normalizeText(row['Secondary Owner Email'] || row.secondary_owner_email) || null,
        businessUnit: normalizeText(row['Business Unit'] || row.business_unit) || null,
        applicationName: normalizeText(row['Application Name'] || row.applicationName) || null,
        applicationType: normalizeText(row['Application Type (Prod/NonPRod)'] || row.applicationType) || null,
        dataCenter: normalizeText(row['Data Center/Location'] || row.dataCenter) || null,
        deviceType: normalizeText(row.DEVICE || row.deviceType) || null,
        patchStatus: normalizeText(row['Patch Status'] || row.patchStatus) || null,
        antivirusStatus: normalizeText(row['Antivirus Status'] || row.antivirusStatus) || null,
        backupStatus: normalizeText(row['Backup Status'] || row.backupStatus) || null,
      });
    }
  }
  return { accepted, rejected };
};

const nextAssetId = async () => {
  const year = new Date().getFullYear();
  const count = await pool.query('SELECT COUNT(*)::int AS count FROM assets');
  return `APEPDCL-${year}-${String(count.rows[0].count + 1).padStart(5, '0')}`;
};

const nextChangeId = async () => {
  const year = new Date().getFullYear();
  const count = await pool.query('SELECT COUNT(*)::int AS count FROM changes');
  return `CR-${year}-${String(count.rows[0].count + 1).padStart(4, '0')}`;
};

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

    const { whereClause, values } = buildAssetFilter({
      vlan, site, dataCenter, deviceType, criticality, environment,
      status, backupStatus, patchStatus, antivirusStatus, applicationType, vmStatus, search
    });
    const role = normalizeRole(req.user?.role);
    const ownerScoped = role === 'asset_owner' || role === 'initiator';
    const clauses = [];
    if (whereClause) clauses.push(whereClause.replace(/^WHERE\s+/i, ''));
    if (ownerScoped && req.user?.email) {
      values.push(req.user.email);
      clauses.push(`(owner_email = $${values.length} OR secondary_owner_email = $${values.length})`);
    }
    const finalWhere = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    const safeSort = SORT_MAP[sortBy] || 'created_at';
    const safeOrder = sortOrder === 'asc' ? 'ASC' : 'DESC';
    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.max(1, Math.min(500, Number(limit) || 25));
    const offset = (pageNum - 1) * limitNum;

    const countSql = `SELECT COUNT(*)::int AS total FROM assets ${finalWhere}`;
    const dataSql = `
      SELECT * FROM assets
      ${finalWhere}
      ORDER BY ${safeSort} ${safeOrder}
      LIMIT $${values.length + 1}
      OFFSET $${values.length + 2}
    `;
    const [countRows, dataRows] = await Promise.all([
      pool.query(countSql, values),
      pool.query(dataSql, [...values, limitNum, offset]),
    ]);

    const total = countRows.rows[0]?.total || 0;
    const assets = dataRows.rows.map(mapAsset);

    res.json({
      success: true, data: assets,
      pagination: { page: pageNum, limit: limitNum, total, pages: Math.ceil(total / limitNum) }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /assets/:id ────────────────────────────────────────────────────────────
const getAssetById = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM assets WHERE id = $1 LIMIT 1', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'Asset not found' });
    res.json({ success: true, data: mapAsset(result.rows[0]) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── POST /assets ───────────────────────────────────────────────────────────────
const createAsset = async (req, res) => {
  try {
    // IP conflict check
    const ipConflict = await pool.query('SELECT id, asset_id, hostname FROM assets WHERE ip_address = $1 LIMIT 1', [req.body.ipAddress]);
    if (ipConflict.rows.length) {
      return res.status(409).json({
        success: false,
        message: `IP conflict: ${req.body.ipAddress} already assigned to ${ipConflict.rows[0].hostname} (${ipConflict.rows[0].asset_id})`
      });
    }
    const assetData = { ...req.body, vlan: req.body.vlan != null ? Number(req.body.vlan) : null };
    const assetId = assetData.assetId || await nextAssetId();
    if (!assetData.patchStatusUpdatedAt && assetData.patchStatus) assetData.patchStatusUpdatedAt = new Date().toISOString();
    const created = await pool.query(
      `INSERT INTO assets (asset_id, ip_address, hostname, data, created_by, updated_by)
       VALUES ($1, $2, $3, $4::jsonb, $5, $6)
       RETURNING *`,
      [assetId, assetData.ipAddress, assetData.hostname, JSON.stringify({ ...assetData, assetId }), req.user?.id || null, req.user?.id || null]
    );
    const asset = mapAsset(created.rows[0]);

    await createAuditLog({
      action: 'ASSET_CREATED', entityType: 'Asset', entityId: asset.assetId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip, description: `Created asset ${asset.assetId} (${asset.hostname})`,
      newValues: asset
    });

    res.status(201).json({ success: true, data: asset });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── PUT /assets/:id ────────────────────────────────────────────────────────────
const updateAsset = async (req, res) => {
  return res.status(403).json({
    success: false,
    message: 'Direct asset updates are disabled. Raise a change request for inventory modifications.'
  });
};

// ── POST /assets/:id/change-request ────────────────────────────────────────────
const createAssetUpdateChangeRequest = async (req, res) => {
  try {
    const oldResult = await pool.query('SELECT * FROM assets WHERE id = $1 LIMIT 1', [req.params.id]);
    if (!oldResult.rows.length) return res.status(404).json({ success: false, message: 'Asset not found' });
    const old = mapAsset(oldResult.rows[0]);

    const proposedIp = req.body.ipAddress || old.ipAddress;
    const ipConflict = await pool.query(
      'SELECT id, asset_id, hostname FROM assets WHERE ip_address = $1 AND id <> $2 LIMIT 1',
      [proposedIp, req.params.id]
    );
    if (ipConflict.rows.length) {
      return res.status(409).json({
        success: false,
        message: `IP conflict: ${proposedIp} already assigned to ${ipConflict.rows[0].hostname} (${ipConflict.rows[0].asset_id})`
      });
    }

    const proposed = {
      ...old,
      ...req.body,
      vlan: req.body.vlan != null ? Number(req.body.vlan) : old.vlan,
    };
    if (proposed.patchStatus && proposed.patchStatus !== old.patchStatus) {
      proposed.patchStatusUpdatedAt = new Date().toISOString();
    }

    const changeId = await nextChangeId();
    const change = {
      changeId,
      title: `Asset inventory update - ${old.assetId} (${old.hostname})`,
      description: req.body.changeDescription || `Requested inventory update for asset ${old.assetId}`,
      justification: req.body.changeJustification || 'Inventory modification requested by user',
      changeType: 'Normal',
      urgency: 'Normal',
      riskLevel: old.criticality || 'Medium',
      raisedByName: `${req.user?.firstName || ''} ${req.user?.lastName || ''}`.trim(),
      linkedAssets: [old._id],
      changeCategory: 'Asset Update',
      status: 'Under Review L1',
      currentApprovalLevel: 1,
      totalApprovalLevels: 2,
      approvals: [],
      assetUpdate: {
        assetDbId: old._id,
        assetId: old.assetId,
        currentValues: old,
        proposedValues: proposed
      },
      createdBy: req.user?.id,
      updatedBy: req.user?.id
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
        change.urgency,
        req.user?.id || null,
        req.user?.id || null,
        JSON.stringify(change)
      ]
    );

    const created = inserted.rows[0];
    await createAuditLog({
      action: 'CHANGE_CREATED', entityType: 'ChangeRequest', entityId: change.changeId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip,
      description: `Created asset update CR ${change.changeId} for ${old.assetId}`,
      oldValues: old,
      newValues: proposed
    });

    return res.status(201).json({
      success: true,
      message: 'Change request created and submitted for approval',
      data: {
        id: created.id,
        changeId: change.changeId,
        status: change.status
      }
    });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

// ── DELETE /assets/:id ─────────────────────────────────────────────────────────
const deleteAsset = async (req, res) => {
  try {
    const deleted = await pool.query('DELETE FROM assets WHERE id = $1 RETURNING *', [req.params.id]);
    if (!deleted.rows.length) return res.status(404).json({ success: false, message: 'Asset not found' });
    const asset = mapAsset(deleted.rows[0]);

    await createAuditLog({
      action: 'ASSET_DELETED', entityType: 'Asset', entityId: asset.assetId,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip, description: `Deleted asset ${asset.assetId}`,
      oldValues: asset
    });

    res.json({ success: true, message: 'Asset deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── POST /assets/import ────────────────────────────────────────────────────────
const importAssets = async (req, res) => {
  try {
    // Multipart Excel upload mode
    if (req.file?.buffer) {
      const { accepted, rejected } = readExcelAssetsFromBuffer(req.file.buffer);
      let imported = 0;
      for (const raw of accepted) {
        const existing = await pool.query('SELECT asset_id FROM assets WHERE ip_address = $1 LIMIT 1', [raw.ipAddress]);
        const assetId = existing.rows[0]?.asset_id || await nextAssetId();
        const payload = {
          ...raw,
          assetId,
          environment: raw.applicationType === 'Production' ? 'Production' : 'UAT',
          status: 'Running',
          criticality: 'Medium',
        };
        await pool.query(
          `INSERT INTO assets (
             asset_id, ip_address, hostname, data, owner_email, secondary_owner_email, business_unit, created_by, updated_by
           ) VALUES ($1,$2,$3,$4::jsonb,$5,$6,$7,$8,$8)
           ON CONFLICT (ip_address) DO UPDATE
             SET hostname = EXCLUDED.hostname,
                 data = EXCLUDED.data,
                 owner_email = EXCLUDED.owner_email,
                 secondary_owner_email = EXCLUDED.secondary_owner_email,
                 business_unit = EXCLUDED.business_unit,
                 updated_at = NOW()`,
          [
            assetId,
            payload.ipAddress,
            payload.hostname,
            JSON.stringify(payload),
            payload.ownerEmail || null,
            payload.secondaryOwnerEmail || null,
            payload.businessUnit || null,
            req.user?.id || null,
          ]
        );
        imported += 1;
      }
      await pool.query(
        `INSERT INTO asset_import_logs (source, filename, rows_imported, rows_rejected, notes, imported_by)
         VALUES ($1,$2,$3,$4,$5,$6)`,
        ['excel-upload', req.file.originalname || 'upload.xlsx', imported, rejected.length, 'Multipart Excel import', req.user?.id || null]
      );
      return res.status(201).json({
        success: true,
        data: {
          created: imported,
          skipped: 0,
          errors: rejected.slice(0, 200),
          rejectedCount: rejected.length,
        }
      });
    }

    const { assets: incoming } = req.body;
    if (!Array.isArray(incoming) || !incoming.length) {
      return res.status(400).json({ success: false, message: 'No assets provided' });
    }

    const results = { created: 0, skipped: 0, errors: [] };

    for (const raw of incoming) {
      try {
        // Deduplicate by IP + MAC
        const exists = await pool.query('SELECT id FROM assets WHERE ip_address = $1 LIMIT 1', [raw.ipAddress]);
        if (exists.rows.length) { results.skipped++; continue; }

        const assetId = raw.assetId || await nextAssetId();
        const payload = { ...raw, assetId };
        await pool.query(
          `INSERT INTO assets (asset_id, ip_address, hostname, data, created_by, updated_by)
           VALUES ($1, $2, $3, $4::jsonb, $5, $6)`,
          [assetId, payload.ipAddress, payload.hostname, JSON.stringify(payload), req.user?.id || null, req.user?.id || null]
        );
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
    await pool.query(
      `INSERT INTO asset_import_logs (source, filename, rows_imported, rows_rejected, notes, imported_by)
       VALUES ($1,$2,$3,$4,$5,$6)`,
      ['json-api', null, results.created, results.skipped + results.errors.length, 'JSON bulk import', req.user?.id || null]
    );

    res.status(201).json({ success: true, data: results });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const getAssetImportLogs = async (req, res) => {
  try {
    const rows = await pool.query(
      `SELECT l.*, u.username, u.first_name, u.last_name
       FROM asset_import_logs l
       LEFT JOIN users u ON u.id = l.imported_by
       ORDER BY l.created_at DESC
       LIMIT 100`
    );
    return res.json({ success: true, data: rows.rows });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /assets/stats ──────────────────────────────────────────────────────────
const getAssetStats = async (req, res) => {
  try {
    const role = normalizeRole(req.user?.role);
    const ownerScoped = role === 'asset_owner' || role === 'initiator';
    const rows = ownerScoped && req.user?.email
      ? await pool.query('SELECT * FROM assets WHERE owner_email = $1 OR secondary_owner_email = $1', [req.user.email])
      : await pool.query('SELECT * FROM assets');
    const assets = rows.rows.map(mapAsset);
    const total = assets.length;
    const countBy = (fn) => assets.filter(fn).length;
    const group = (keyFn) => assets.reduce((acc, item) => {
      const key = keyFn(item);
      if (key == null || key === '') return acc;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

    const running = countBy((a) => a.status === 'Running');
    const stopped = countBy((a) => a.status === 'Stopped');
    const decommissioned = countBy((a) => a.status === 'Decommissioned');
    const dcAssets = countBy((a) => a.site === 'DC');
    const drAssets = countBy((a) => a.site === 'DR');
    const mainAssets = countBy((a) => a.site === 'Main');
    const classified = countBy((a) => a.classification === 'Classified');
    const biaMapped = countBy((a) => !!a.biaMapped);
    const orphan = countBy((a) => !a.ownerName);
    const backupYes = countBy((a) => a.backupStatus === 'Yes');
    const backupNo = countBy((a) => a.backupStatus === 'No' && a.applicationType === 'Production');
    const patchUpToDate = countBy((a) => a.patchStatus === 'Up to Date');
    const patchPending = countBy((a) => a.patchStatus === 'Pending');
    const patchInProgress = countBy((a) => a.patchStatus === 'In Progress');
    const avInstalled = countBy((a) => a.antivirusStatus === 'Installed');
    const avNotInstalled = countBy((a) => a.antivirusStatus === 'Not Installed');
    const avExpired = countBy((a) => a.antivirusStatus === 'Expired');
    const byVlanObj = group((a) => a.vlan);
    const byDevice = group((a) => a.deviceType);
    const byEnv = group((a) => a.applicationType);
    const byCriticality = group((a) => a.criticality);
    const byDataCentre = group((a) => a.dataCenter);
    const byVlan = Object.entries(byVlanObj)
      .map(([k, v]) => ({ vlan: toInt(k), count: v }))
      .sort((a, b) => a.vlan - b.vlan);
    const newLast7 = countBy((a) => a.createdAt && new Date(a.createdAt).getTime() >= Date.now() - (7 * 86400000));

    // EOL alerts (within 90 days)
    const eolWindow = new Date(Date.now() + 90 * 86400000);
    const eolAssets = countBy((a) => {
      const os = a.osEolDate ? new Date(a.osEolDate) : null;
      const hw = a.hardwareEolDate ? new Date(a.hardwareEolDate) : null;
      return (os && os <= eolWindow && os >= new Date()) || (hw && hw <= eolWindow && hw >= new Date());
    });

    // Stale records (not audited in 6 months)
    const staleWindow = new Date(Date.now() - 180 * 86400000);
    const staleAssets = countBy((a) => !a.lastAuditDate || new Date(a.lastAuditDate) <= staleWindow);

    // Patch stale in-progress (>30 days)
    const patchStaleWindow = new Date(Date.now() - 30 * 86400000);
    const patchStalePending = countBy((a) =>
      ['In Progress', 'Pending'].includes(a.patchStatus) &&
      (!a.patchStatusUpdatedAt || new Date(a.patchStatusUpdatedAt) <= patchStaleWindow)
    );

    const backupNonCompliant = countBy((a) => a.applicationType === 'Production' && a.backupStatus === 'No');
    const avMissingProd = countBy((a) => a.applicationType === 'Production' && a.antivirusStatus === 'Not Installed');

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
        byVlan,
        byDeviceType: byDevice,
        byEnvironment: byEnv,
        byCriticality,
        byDataCentre,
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

    const role = normalizeRole(req.user?.role);
    const ownerScoped = role === 'asset_owner' || role === 'initiator';
    const rows = ownerScoped && req.user?.email
      ? await pool.query('SELECT * FROM assets WHERE owner_email = $1 OR secondary_owner_email = $1', [req.user.email])
      : await pool.query('SELECT * FROM assets');
    const assets = rows.rows.map(mapAsset);
    const pick = (a, fields) => fields.reduce((acc, k) => ({ ...acc, [k]: a[k] ?? null }), { _id: a._id });

    const eolAssets = assets
      .filter((a) => {
        const os = a.osEolDate ? new Date(a.osEolDate) : null;
        const hw = a.hardwareEolDate ? new Date(a.hardwareEolDate) : null;
        return (os && os <= eolWindow && os >= now) || (hw && hw <= eolWindow && hw >= now);
      })
      .slice(0, 50)
      .map((a) => pick(a, ['assetId', 'hostname', 'vlan', 'dataCenter', 'osEolDate', 'hardwareEolDate', 'criticality', 'ownerName', 'ownerEmail']));

    const patchPending = assets
      .filter((a) => ['In Progress', 'Pending'].includes(a.patchStatus) && (!a.patchStatusUpdatedAt || new Date(a.patchStatusUpdatedAt) <= patchWindow))
      .slice(0, 50)
      .map((a) => pick(a, ['assetId', 'hostname', 'vlan', 'dataCenter', 'patchStatus', 'patchStatusUpdatedAt', 'criticality', 'ownerName', 'ownerEmail']));

    const avMissing = assets
      .filter((a) => a.applicationType === 'Production' && ['Not Installed', 'Expired'].includes(a.antivirusStatus))
      .slice(0, 50)
      .map((a) => pick(a, ['assetId', 'hostname', 'vlan', 'dataCenter', 'antivirusStatus', 'applicationType', 'criticality', 'ownerName', 'ownerEmail']));

    const staleRecords = assets
      .filter((a) => !a.lastAuditDate || new Date(a.lastAuditDate) <= staleWindow)
      .slice(0, 50)
      .map((a) => pick(a, ['assetId', 'hostname', 'vlan', 'dataCenter', 'lastAuditDate', 'criticality', 'ownerName', 'ownerEmail']));

    const backupMissing = assets
      .filter((a) => a.applicationType === 'Production' && a.backupStatus === 'No')
      .slice(0, 50)
      .map((a) => pick(a, ['assetId', 'hostname', 'vlan', 'dataCenter', 'backupStatus', 'applicationType', 'criticality', 'ownerName', 'ownerEmail']));

    res.json({
      success: true,
      data: { eolAssets, patchPending, avMissing, staleRecords, backupMissing }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const assessAssetVulnerability = (asset) => {
  const reasons = [];
  let severityScore = 0;
  const now = new Date();
  const eolSoon = new Date(now.getTime() + 90 * 86400000);
  const patchStaleWindow = new Date(now.getTime() - 30 * 86400000);

  const isProd = asset.applicationType === 'Production';
  const isPatchWeak = ['Pending', 'In Progress'].includes(asset.patchStatus);
  const patchStale = isPatchWeak && (!asset.patchStatusUpdatedAt || new Date(asset.patchStatusUpdatedAt) <= patchStaleWindow);
  const avMissing = isProd && ['Not Installed', 'Expired'].includes(asset.antivirusStatus);
  const backupMissing = isProd && asset.backupStatus === 'No';
  const noOwner = !asset.ownerName || !String(asset.ownerName).trim();

  const osEol = asset.osEolDate ? new Date(asset.osEolDate) : null;
  const hwEol = asset.hardwareEolDate ? new Date(asset.hardwareEolDate) : null;
  const eolExpired = (osEol && osEol < now) || (hwEol && hwEol < now);
  const eol90 = (osEol && osEol >= now && osEol <= eolSoon) || (hwEol && hwEol >= now && hwEol <= eolSoon);

  if (patchStale) { reasons.push('Patch stale >30 days'); severityScore += 3; }
  else if (isPatchWeak) { reasons.push('Patch not up to date'); severityScore += 2; }
  if (avMissing) { reasons.push('Antivirus missing/expired on production'); severityScore += 3; }
  if (backupMissing) { reasons.push('Backup non-compliant on production'); severityScore += 2; }
  if (eolExpired) { reasons.push('OS/Hardware EOL expired'); severityScore += 3; }
  else if (eol90) { reasons.push('OS/Hardware EOL within 90 days'); severityScore += 2; }
  if (noOwner) { reasons.push('No asset owner assigned'); severityScore += 1; }
  if (asset.criticality === 'Critical') severityScore += 1;

  const isVulnerable = reasons.length > 0;
  const severity = severityScore >= 7
    ? 'Critical'
    : severityScore >= 5
      ? 'High'
      : severityScore >= 3
        ? 'Medium'
        : 'Low';

  return {
    isVulnerable,
    severity,
    severityScore,
    reasons,
    flags: { patchStale, isPatchWeak, avMissing, backupMissing, eolExpired, eol90, noOwner }
  };
};

// ── GET /assets/vulnerability-dashboard ────────────────────────────────────────
const getVulnerabilityDashboard = async (req, res) => {
  try {
    const role = normalizeRole(req.user?.role);
    const ownerScoped = role === 'asset_owner' || role === 'initiator';
    const rows = ownerScoped && req.user?.email
      ? await pool.query('SELECT * FROM assets WHERE owner_email = $1 OR secondary_owner_email = $1', [req.user.email])
      : await pool.query('SELECT * FROM assets');
    const assets = rows.rows.map(mapAsset);
    const assetByIp = assets.reduce((acc, asset) => {
      if (asset.ipAddress) acc[asset.ipAddress] = asset;
      return acc;
    }, {});

    const severityBuckets = { Critical: 0, High: 0, Medium: 0, Low: 0 };
    const byVlan = {};
    const topAssets = [];

    let vulnerableAssets = 0;
    let patchPendingOrInProgress = 0;
    let patchStale = 0;
    let avMissingProd = 0;
    let backupNonCompliantProd = 0;
    let eolExpired = 0;
    let eol90Days = 0;
    let ownerMissing = 0;
    let criticalAssetsAtRisk = 0;

    for (const asset of assets) {
      const result = assessAssetVulnerability(asset);
      const flags = result.flags;

      if (flags.isPatchWeak) patchPendingOrInProgress++;
      if (flags.patchStale) patchStale++;
      if (flags.avMissing) avMissingProd++;
      if (flags.backupMissing) backupNonCompliantProd++;
      if (flags.eolExpired) eolExpired++;
      if (flags.eol90) eol90Days++;
      if (flags.noOwner) ownerMissing++;

      if (!result.isVulnerable) continue;
      vulnerableAssets++;
      severityBuckets[result.severity] = (severityBuckets[result.severity] || 0) + 1;
      if (asset.criticality === 'Critical') criticalAssetsAtRisk++;

      if (asset.vlan != null) {
        byVlan[asset.vlan] = (byVlan[asset.vlan] || 0) + 1;
      }

      topAssets.push({
        _id: asset._id,
        assetId: asset.assetId,
        hostname: asset.hostname,
        ipAddress: asset.ipAddress,
        vlan: asset.vlan,
        dataCenter: asset.dataCenter,
        criticality: asset.criticality || 'Medium',
        severity: result.severity,
        severityScore: result.severityScore,
        reasons: result.reasons
      });
    }

    topAssets.sort((a, b) => b.severityScore - a.severityScore);

    const totalAssets = assets.length;
    const vulnerabilityRate = totalAssets ? ((vulnerableAssets / totalAssets) * 100).toFixed(1) : '0.0';
    const byVlanRows = Object.entries(byVlan)
      .map(([vlan, count]) => ({ vlan: Number(vlan), count }))
      .sort((a, b) => b.count - a.count);

    const nessusRows = await pool.query(`
      SELECT * FROM vulnerability_findings
      WHERE source = 'nessus' AND status <> 'Closed'
    `);
    const nessusFindings = nessusRows.rows;
    const nessusSeverity = { Critical: 0, High: 0, Medium: 0, Low: 0, Info: 0 };
    const byIp = {};
    const cveCounts = {};
    const ownerCounts = {};
    const topFindings = [];

    for (const row of nessusFindings) {
      const sev = row.severity || 'Low';
      nessusSeverity[sev] = (nessusSeverity[sev] || 0) + 1;
      if (row.host_ip) byIp[row.host_ip] = (byIp[row.host_ip] || 0) + 1;
      const matchedAsset = row.host_ip ? assetByIp[row.host_ip] : null;
      const ownerName = matchedAsset?.ownerName || 'Unassigned';
      ownerCounts[ownerName] = (ownerCounts[ownerName] || 0) + 1;
      if (row.cve) {
        const keys = String(row.cve).split(/[,\s;]+/).map((x) => x.trim()).filter(Boolean);
        for (const key of keys) cveCounts[key] = (cveCounts[key] || 0) + 1;
      }
      topFindings.push({
        id: row.id,
        pluginName: row.plugin_name,
        severity: row.severity,
        cve: row.cve,
        hostIp: row.host_ip,
        hostName: row.host_name,
        cvssScore: row.cvss_score,
        status: row.status,
        ownerName,
        ownerEmail: matchedAsset?.ownerEmail || null,
        ownerMobile: matchedAsset?.ownerMobile || null,
        assetId: matchedAsset?.assetId || null,
        vlan: matchedAsset?.vlan ?? null,
      });
    }

    const topCves = Object.entries(cveCounts)
      .map(([cve, count]) => ({ cve, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
    const topScannedHosts = Object.entries(byIp)
      .map(([ip, count]) => ({ ip, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
    const ownerSummary = Object.entries(ownerCounts)
      .map(([ownerName, count]) => ({ ownerName, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 15);

    return res.json({
      success: true,
      data: {
        totalAssets,
        vulnerableAssets,
        vulnerabilityRate,
        severity: severityBuckets,
        metrics: {
          patchPendingOrInProgress,
          patchStale,
          avMissingProd,
          backupNonCompliantProd,
          eolExpired,
          eol90Days,
          ownerMissing,
          criticalAssetsAtRisk
        },
        byVlan: byVlanRows,
        topAssets: topAssets.slice(0, 15),
        nessus: {
          openFindings: nessusFindings.length,
          severity: nessusSeverity,
          ownerSummary,
          topCves,
          topScannedHosts,
          topFindings: topFindings
            .sort((a, b) => (Number(b.cvssScore || 0) - Number(a.cvssScore || 0)))
            .slice(0, 20),
        }
      }
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /assets/check-ip ───────────────────────────────────────────────────────
const checkIpConflict = async (req, res) => {
  try {
    const { ip, excludeId } = req.query;
    const result = excludeId
      ? await pool.query('SELECT * FROM assets WHERE ip_address = $1 AND id <> $2 LIMIT 1', [ip, excludeId])
      : await pool.query('SELECT * FROM assets WHERE ip_address = $1 LIMIT 1', [ip]);
    res.json({ success: true, conflict: result.rows.length ? mapAsset(result.rows[0]) : null });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── GET /assets/export ──────────────────────────────────────────────────────────
const exportAssets = async (req, res) => {
  try {
    const { whereClause, values } = buildAssetFilter(req.query);
    const safeSort = SORT_MAP[req.query.sortBy] || 'created_at';
    const safeOrder = req.query.sortOrder === 'asc' ? 'ASC' : 'DESC';
    const rows = await pool.query(
      `SELECT * FROM assets ${whereClause} ORDER BY ${safeSort} ${safeOrder}`,
      values
    );
    const assets = rows.rows.map(mapAsset);
    const headers = [
      'assetId', 'hostname', 'ipAddress', 'vlan', 'site', 'dataCenter', 'deviceType',
      'osType', 'osVersion', 'status', 'patchStatus', 'backupStatus', 'antivirusStatus',
      'criticality', 'applicationName', 'applicationType', 'ownerName', 'ownerEmail', 'createdAt'
    ];
    const lines = [
      headers.join(','),
      ...assets.map((a) => headers.map((h) => escapeCsv(a[h])).join(',')),
    ];
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="assets-export-${Date.now()}.csv"`);
    return res.status(200).send(lines.join('\n'));
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getAssets, getAssetById, createAsset, updateAsset, deleteAsset,
  importAssets, getAssetStats, getAlerts, checkIpConflict, exportAssets, createAssetUpdateChangeRequest,
  getVulnerabilityDashboard, getAssetImportLogs,
};
