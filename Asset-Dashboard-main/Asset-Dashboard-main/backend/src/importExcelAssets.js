require('dotenv').config();
const path = require('path');
const XLSX = require('xlsx');
const connectDB = require('./config/db');
const { pool } = require('./config/db');

const fileArg = process.argv[2];
if (!fileArg) {
  console.error('Usage: node src/importExcelAssets.js "<absolute-path-to-xlsx>"');
  process.exit(1);
}
const dryRun = process.argv.includes('--dry-run');
const replaceMode = process.argv.includes('--replace');

const workbookPath = path.resolve(fileArg);
const rejectedPath = path.resolve(process.cwd(), `rejected-assets-${Date.now()}.csv`);

const DATA_CENTER_MAP = {
  'main building': 'Main Building - Visakhapatnam',
  'telecom - main building': 'Main Building - Visakhapatnam',
  dc: 'DC - Visakhapatnam',
  'data center': 'DC - Visakhapatnam',
  'dc-vishakapatnam': 'DC - Visakhapatnam',
  'dc-vishakapatnam ': 'DC - Visakhapatnam',
  'dc - visakhapatnam': 'DC - Visakhapatnam',
  'dr - vijayawada': 'DR - Vijayawada',
  'dr-vijayawada': 'DR - Vijayawada',
};

const DEVICE_TYPE_MAP = {
  server: 'Physical Server',
  'physical server': 'Physical Server',
  vm: 'Virtual Machine',
  'virtual machine': 'Virtual Machine',
  switch: 'Network Switch',
  firewall: 'UTM/Firewall',
  utm: 'UTM/Firewall',
  'proxy server': 'Proxy Server',
  proxy: 'Proxy Server',
  dns: 'DNS Server',
  'dns server': 'DNS Server',
  iis: 'IIS Server',
  'iis server': 'IIS Server',
  storage: 'Storage Array',
  'storage array': 'Storage Array',
  san: 'SAN Switch',
  'san switch': 'SAN Switch',
  telecom: 'Telecom',
  cctv: 'CCTV',
  'video conference': 'Video Conference',
  application: 'Application',
  database: 'Database',
  'bsnl nms': 'Application',
};

const allowedVlans = new Set([0, 1, 2, 3, 9, 10, 19, 20, 26]);
const allowedDeviceTypes = new Set([
  'Virtual Machine',
  'Physical Server',
  'Network Switch',
  'UTM/Firewall',
  'Storage Array',
  'SAN Switch',
  'Proxy Server',
  'DNS Server',
  'IIS Server',
  'Tape Backup Server',
  'PDU',
  'CCTV',
  'Video Conference',
  'Telecom',
  'Application',
  'Database',
]);

const parseNumber = (v) => {
  if (v == null || v === '') return null;
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  const cleaned = String(v).replace(/[^\d.]+/g, '');
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
};

const normalizeText = (v) => (v == null ? '' : String(v).trim());

const normalizeStatus = (value, allowed, fallback) => {
  const raw = normalizeText(value).toLowerCase();
  if (!raw) return fallback;
  for (const item of allowed) {
    if (item.toLowerCase() === raw) return item;
  }
  if (raw.includes('inprogress') || raw.includes('in progress')) return 'In Progress';
  if (raw.includes('uptodate') || raw.includes('up to date') || raw.includes('updated')) return 'Up to Date';
  if (raw.includes('not installed')) return 'Not Installed';
  if (raw === 'no') return 'No';
  if (raw === 'yes') return 'Yes';
  if (raw.includes('running')) return 'Running';
  if (raw.includes('stop')) return 'Stopped';
  return fallback;
};

const inferDataCenter = (raw, siteHint) => {
  const key = normalizeText(raw).toLowerCase();
  if (DATA_CENTER_MAP[key]) return DATA_CENTER_MAP[key];
  if (siteHint === 'DR') return 'DR - Vijayawada';
  if (siteHint === 'Main') return 'Main Building - Visakhapatnam';
  return 'DC - Visakhapatnam';
};

const inferSite = (vlan, dataCenter) => {
  if (vlan === 9 || vlan === 10) return 'DR';
  if (dataCenter === 'Main Building - Visakhapatnam') return 'Main';
  if (dataCenter === 'DR - Vijayawada') return 'DR';
  return 'DC';
};

const inferDeviceType = (deviceRaw, appNameRaw) => {
  const key = normalizeText(deviceRaw).toLowerCase();
  if (DEVICE_TYPE_MAP[key]) return DEVICE_TYPE_MAP[key];
  for (const [k, mapped] of Object.entries(DEVICE_TYPE_MAP)) {
    if (key.includes(k)) return mapped;
  }
  const appName = normalizeText(appNameRaw).toLowerCase();
  if (appName.includes('db') || appName.includes('database') || appName.includes('hana')) return 'Database';
  if (appName) return 'Application';
  return 'Physical Server';
};

const sheetToVlan = (sheetName) => {
  const match = String(sheetName).match(/vlan\s*(\d+)/i);
  if (!match) return null;
  const vlan = Number(match[1]);
  return allowedVlans.has(vlan) ? vlan : null;
};

const shouldSkipRow = (ip, hostname) => {
  const ipText = normalizeText(ip);
  const host = normalizeText(hostname).toLowerCase();
  if (!ipText) return true;
  if (host === 'gateway' || host === 'gateway ip' || host === 'default gateway') return true;
  if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(ipText)) return true;
  return false;
};

const run = async () => {
  await connectDB();
  const workbook = XLSX.readFile(workbookPath, { cellDates: true });

  const allRows = [];
  const skipped = [];

  for (const sheetName of workbook.SheetNames) {
    const vlan = sheetToVlan(sheetName);
    if (vlan == null) continue;
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { defval: null, raw: false });

    for (const row of rows) {
      const ipAddress = normalizeText(row['IP Address']);
      const hostname = normalizeText(row['Host Name']);
      if (shouldSkipRow(ipAddress, hostname)) {
        skipped.push({ sheet: sheetName, ip: ipAddress, reason: 'invalid/gateway/empty row' });
        continue;
      }

      const dataCenter = inferDataCenter(row['Data Center/Location'], vlan === 9 || vlan === 10 ? 'DR' : undefined);
      const site = inferSite(vlan, dataCenter);
      const deviceType = inferDeviceType(row.DEVICE, row['Application Name']);
      const safeDeviceType = allowedDeviceTypes.has(deviceType) ? deviceType : 'Physical Server';

      const patchStatus = normalizeStatus(
        row['Patch Status'],
        ['Up to Date', 'In Progress', 'Pending', 'Not Applicable'],
        'Pending'
      );
      const antivirusStatus = normalizeStatus(
        row['Antivirus Status'],
        ['Installed', 'Not Installed', 'Expired', 'N/A'],
        'N/A'
      );
      const backupStatus = normalizeStatus(
        row['Backup Status'],
        ['Yes', 'No', 'In Progress', 'N/A'],
        'N/A'
      );
      const vmStatus = normalizeStatus(
        row['VM Status'],
        ['Running', 'Stopped', 'Decommissioned', 'N/A'],
        'N/A'
      );
      const applicationType = normalizeStatus(
        row['Application Type (Prod/NonPRod)'],
        ['Production', 'Non-Production', 'DR', 'N/A'],
        'N/A'
      );

      allRows.push({
        vlan,
        ipAddress,
        hostname,
        macAddress: normalizeText(row['MAC Address']) || null,
        site,
        dataCenter,
        deviceType: safeDeviceType,
        osType: normalizeText(row['Type of OS']) || 'N/A',
        osVersion: normalizeText(row['OS Version']) || null,
        cpu: normalizeText(row['Processor (CPU) Details']) || null,
        ram: parseNumber(row['Ram Size in GB'] ?? row['Ram Size']),
        storageCapacity: parseNumber(row['Storage Capacity']),
        diskType: normalizeText(row['Disk Type']) || null,
        serverMake: normalizeText(row['Server Make& Model']) || null,
        serverModel: normalizeText(row['Server Make& Model']) || null,
        applicationName: normalizeText(row['Application Name']) || null,
        applicationType,
        applicationCategory: normalizeText(row['Application Type (Web/API/Mobile)']) || 'N/A',
        applicationUrl: normalizeText(row['Internal Application URL'] ?? row['Application URL']) || null,
        natApplicationUrl: normalizeText(row.PublicApplicationURL ?? row.NatedIP ?? row['Nated IP']) || null,
        ownerName: normalizeText(row['Application Ownership']) || null,
        ownerEmail: normalizeText(row['Email ID']) || null,
        secondaryOwnerEmail: normalizeText(row['Secondary Owner Email']) || null,
        businessUnit: normalizeText(row['Business Unit']) || null,
        ownerMobile: normalizeText(row['Mobile No']) || null,
        department: null,
        backupStatus,
        patchStatus,
        patchStatusUpdatedAt: new Date().toISOString(),
        antivirusStatus,
        criticality: 'Medium',
        classification: 'Unclassified',
        biaMapped: false,
        environment: applicationType === 'Production' ? 'Production' : applicationType === 'DR' ? 'DR' : 'UAT',
        status: vmStatus === 'N/A' ? 'Running' : vmStatus,
        vmStatus,
        comments: normalizeText(row['Comments/Remarks']) || null,
      });
    }
  }

  const seenIp = new Set();
  const deduped = [];
  for (const row of allRows) {
    if (seenIp.has(row.ipAddress)) continue;
    seenIp.add(row.ipAddress);
    deduped.push(row);
  }

  if (!dryRun) {
    if (replaceMode) {
      await pool.query('TRUNCATE TABLE assets RESTART IDENTITY CASCADE');
    }
    const existingCountRow = await pool.query('SELECT COUNT(*)::int AS count FROM assets');
    const existingCount = existingCountRow.rows[0]?.count || 0;

    for (let i = 0; i < deduped.length; i += 1) {
      const record = deduped[i];
      const assetId = `APEPDCL-${new Date().getFullYear()}-${String(existingCount + i + 1).padStart(5, '0')}`;
      const payload = { ...record, assetId };
      await pool.query(
        `INSERT INTO assets (asset_id, ip_address, hostname, data, owner_email, secondary_owner_email, business_unit, created_by, updated_by)
         VALUES ($1, $2, $3, $4::jsonb, $5, $6, $7, NULL, NULL)
         ON CONFLICT (ip_address) DO UPDATE
           SET hostname = EXCLUDED.hostname,
               data = EXCLUDED.data,
               owner_email = EXCLUDED.owner_email,
               secondary_owner_email = EXCLUDED.secondary_owner_email,
               business_unit = EXCLUDED.business_unit,
               updated_at = NOW()`,
        [assetId, record.ipAddress, record.hostname, JSON.stringify(payload), record.ownerEmail || null, record.secondaryOwnerEmail || null, record.businessUnit || null]
      );
    }
  }

  const rejectedCsv = [
    'sheet,ip,reason',
    ...skipped.map((r) => `${JSON.stringify(r.sheet)},${JSON.stringify(r.ip)},${JSON.stringify(r.reason)}`)
  ].join('\n');
  require('fs').writeFileSync(rejectedPath, rejectedCsv, 'utf8');

  if (dryRun) {
    console.log('DRY RUN ONLY - no DB changes applied');
    console.log(`Rows ready for import: ${deduped.length}`);
  } else {
    console.log(`Imported/updated assets: ${deduped.length}`);
    console.log(replaceMode ? 'Mode: replace assets (assets table truncated first)' : 'Mode: safe upsert by IP address');
  }
  console.log(`Skipped rows: ${skipped.length}`);
  console.log(`Rejected rows report: ${rejectedPath}`);
};

run()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Import failed:', err.message);
    process.exit(1);
  });
