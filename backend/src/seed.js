// APEPDCL Asset Inventory Seed — realistic data matching actual Excel workbook
const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Asset = require('./models/Asset');
const ChangeRequest = require('./models/ChangeRequest');
const MaintenanceWindow = require('./models/MaintenanceWindow');

// ── Helpers ────────────────────────────────────────────────────────────────────
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const pct = (p) => Math.random() < p;
const addDays = (d, n) => new Date(d.getTime() + n * 86400000);

const SEED_YEAR = 2025;
let assetIdSeq = 0;
const nextAssetId = () => `APEPDCL-${SEED_YEAR}-${String(++assetIdSeq).padStart(5, '0')}`;
let crIdSeq = 0;
const nextCrId = () => `CR-${SEED_YEAR}-${String(++crIdSeq).padStart(4, '0')}`;

// ── APEPDCL Reference Data ─────────────────────────────────────────────────────
const DC_MAIN   = 'Main Building - Visakhapatnam';
const DC_VIZAG  = 'DC - Visakhapatnam';
const DR_VIJAYA = 'DR - Vijayawada';

const OWNERS = [
  { name: 'Sateesh Kumar', designation: 'AE-IT', email: 'aee_it1@apeasternpower.com', mobile: '9849XXXXXX', dept: 'IT' },
  { name: 'K Ramakrishna', designation: 'DEE/IT', email: 'dee_it@apeasternpower.com', mobile: '9848XXXXXX', dept: 'IT' },
  { name: 'P Venkateswara Rao', designation: 'DEE/Telecom', email: 'dee_tc@apeasternpower.com', mobile: '9000XXXXXX', dept: 'Telecom' },
  { name: 'N Suresh Babu', designation: 'AEE/IT', email: 'aee_it2@apeasternpower.com', mobile: '9701XXXXXX', dept: 'IT' },
  { name: 'SAP BASIS Team', designation: 'SAP Basis', email: 'sap_basis@apeasternpower.com', mobile: null, dept: 'ERP' },
  { name: 'Network Operations', designation: 'Network NOC', email: 'noc@apeasternpower.com', mobile: '9440XXXXXX', dept: 'IT' },
];

const SERVER_MAKES = [
  { make: 'HPE', model: 'ProLiant DL380 Gen10' },
  { make: 'HPE', model: 'ProLiant DL360 Gen10' },
  { make: 'HPE', model: 'ProLiant BL460c Gen10' },
  { make: 'IBM', model: 'System x3650 M5' },
  { make: 'Dell', model: 'PowerEdge R740' },
  { make: 'Dell', model: 'PowerEdge R640' },
  { make: 'VMware', model: 'ESXi Host (Virtual)' },
];

const SWITCH_MAKES = [
  { make: 'Cisco', model: 'Catalyst 9300' },
  { make: 'Cisco', model: 'Catalyst 3850' },
  { make: 'Cisco', model: 'Nexus 9000' },
  { make: 'HPE', model: 'Aruba 2540' },
  { make: 'Juniper', model: 'EX4300' },
];

const STORAGE_MAKES = [
  { make: 'HPE', model: '3PAR StoreServ 8200' },
  { make: 'NetApp', model: 'AFF A300' },
  { make: 'EMC', model: 'VNX 5300' },
  { make: 'IBM', model: 'Storwize V7000' },
];

const SAP_APPS = [
  'SAP ERP – Production', 'SAP ERP – Development', 'SAP ERP – Quality',
  'SAP HANA DB – Production', 'SAP HANA DB – Development', 'SAP HANA DB – QA',
  'SAP BW/BI', 'SAP Solution Manager', 'SAP Fiori Launchpad', 'SAP Web Dispatcher',
  'SAP Transport System', 'SAP Message Server', 'SAP Enqueue Server',
  'SAP PI/PO – Integration', 'SAP GRC', 'SAP MDM',
];

const PROD_APPS = [
  'MBC Portal', 'RAPDRP Billing System', 'Consumer Web Portal', 'Payment Gateway',
  'GIS Mapping System', 'SCADA Server', 'SMS Gateway', 'Email Server',
  'Proxy Server', 'DNS / AD Server', 'NTP Server', 'SIEM', 'Anti-Virus Server',
  'Data Protector Backup', 'Veeam Backup', 'Network Management System (NMS)',
  'BSNL NMS', 'iBot Server', 'CCTV NVR', 'Video Conference MCU',
];

// ── VLAN Configuration ─────────────────────────────────────────────────────────
// Based on actual APEPDCL network design
const VLAN_CONFIG = {
  0:  { name: 'Management',   defaultDC: DC_MAIN,   site: 'Main', types: ['Network Switch','UTM/Firewall','Physical Server'] },
  1:  { name: 'Server LAN',   defaultDC: DC_VIZAG,  site: 'DC',   types: ['Physical Server','Virtual Machine','Storage Array'] },
  2:  { name: 'Production',   defaultDC: DC_VIZAG,  site: 'DC',   types: ['Physical Server','Virtual Machine','Storage Array','PDU','SAN Switch','Tape Backup Server'] },
  3:  { name: 'ERP/SAP',      defaultDC: DC_VIZAG,  site: 'DC',   types: ['Virtual Machine','Physical Server'] },
  9:  { name: 'DR LAN',       defaultDC: DR_VIJAYA, site: 'DR',   types: ['Physical Server','Virtual Machine','Network Switch'] },
  10: { name: 'DR Production', defaultDC: DR_VIJAYA, site: 'DR',  types: ['Physical Server','Virtual Machine','Storage Array'] },
  19: { name: 'DMZ',          defaultDC: DC_VIZAG,  site: 'DC',   types: ['UTM/Firewall','Proxy Server','DNS Server','IIS Server'] },
  20: { name: 'Telecom',      defaultDC: DC_MAIN,   site: 'Main', types: ['Telecom','Physical Server','Network Switch'] },
  26: { name: 'CCTV/Physical',defaultDC: DC_MAIN,   site: 'Main', types: ['CCTV','Video Conference','Physical Server'] },
};

// Asset counts per VLAN matching real Excel data
const VLAN_COUNTS = { 0: 18, 1: 68, 2: 231, 3: 992, 9: 42, 10: 28, 19: 14, 20: 22, 26: 9 };

// ── OS per device type ─────────────────────────────────────────────────────────
const OS_BY_TYPE = {
  'Virtual Machine':    ['Linux SUSE', 'Windows Server 2019', 'Windows Server 2022', 'Linux RHEL', 'Linux Ubuntu', 'Linux CentOS'],
  'Physical Server':    ['Linux SUSE', 'Windows Server 2019', 'VMware ESXi', 'Windows Server 2016', 'HPE-UX', 'Linux RHEL'],
  'Network Switch':     ['Cisco IOS', 'Cisco NX-OS', 'Juniper JunOS'],
  'UTM/Firewall':       ['Fortinet FortiOS'],
  'Storage Array':      ['N/A'],
  'SAN Switch':         ['N/A'],
  'Proxy Server':       ['Linux Ubuntu', 'Linux CentOS'],
  'DNS Server':         ['Windows Server 2019', 'Linux RHEL'],
  'IIS Server':         ['Windows Server 2019', 'Windows Server 2022'],
  'Tape Backup Server': ['Linux RHEL', 'Windows Server 2016'],
  'PDU':                ['N/A'],
  'CCTV':               ['N/A'],
  'Video Conference':   ['N/A'],
  'Telecom':            ['N/A'],
  'Application':        ['N/A'],
  'Database':           ['Linux RHEL', 'Linux SUSE'],
};

// ── Generate realistic IP per VLAN ─────────────────────────────────────────────
const ipCounters = {};
const genIp = (vlan) => {
  if (!ipCounters[vlan]) ipCounters[vlan] = 1;
  const n = ipCounters[vlan]++;
  const subnet = Math.floor((n - 1) / 254);
  const octet4 = ((n - 1) % 254) + 1;
  return `10.${vlan}.${subnet}.${octet4}`;
};

const genMac = () => {
  const hex = Array.from({ length: 6 }, () =>
    Math.floor(Math.random() * 256).toString(16).padStart(2, '0')
  ).join(':');
  return hex.toUpperCase();
};

// ── Build asset record ─────────────────────────────────────────────────────────
let assetSeq = 1;
const buildAsset = (vlan, adminUserId, overrides = {}) => {
  const cfg = VLAN_CONFIG[vlan];
  const deviceType = pick(cfg.types);
  const osType = pick(OS_BY_TYPE[deviceType] || ['N/A']);
  const owner = pick(OWNERS);
  const isVlan3 = vlan === 3;
  const isDR    = cfg.site === 'DR';
  const isProd  = !isDR && pct(0.65);
  const appType = isDR ? 'DR' : isProd ? 'Production' : 'Non-Production';

  // SAP-specific handling for VLAN 3
  const appName = isVlan3
    ? pick(SAP_APPS)
    : deviceType === 'Virtual Machine' || deviceType === 'Physical Server'
      ? pick(PROD_APPS)
      : null;

  const hwEntry = ['Physical Server'].includes(deviceType) ? pick(SERVER_MAKES) :
                  ['Network Switch'].includes(deviceType) ? pick(SWITCH_MAKES) :
                  ['Storage Array', 'SAN Switch'].includes(deviceType) ? pick(STORAGE_MAKES) :
                  { make: null, model: null };

  const now = new Date('2025-02-14');
  const commDate = addDays(now, -Math.floor(Math.random() * 2190));
  const lastAudit = pct(0.7) ? addDays(now, -Math.floor(Math.random() * 300)) : null;

  // Patch status – many assets in "In Progress" as per PRD note
  const patchStatus = pct(0.40) ? 'In Progress' : pct(0.25) ? 'Pending' : pct(0.05) ? 'Not Applicable' : 'Up to Date';
  const patchUpdatedAt = pct(0.6) ? addDays(now, -Math.floor(Math.random() * 60)) : null;

  // AV gap in VLAN 2 is significant
  const avStatus = (vlan === 2 && pct(0.3)) ? 'Not Installed' :
                   pct(0.05) ? 'Expired' :
                   ['CCTV','PDU','Network Switch','UTM/Firewall','Storage Array','SAN Switch','Video Conference','Telecom'].includes(deviceType) ? 'N/A' :
                   'Installed';

  const backupStatus = isProd && deviceType !== 'Network Switch'
    ? (pct(0.85) ? 'Yes' : 'No')
    : 'N/A';

  // EOL dates – a fraction approaching EOL
  const osEol = pct(0.15) ? addDays(now, Math.floor(Math.random() * 180) - 30) : null;
  const hwEol = pct(0.10) ? addDays(now, Math.floor(Math.random() * 180) - 30) : null;

  const seq = String(assetSeq++).padStart(5, '0');
  const hostname = isVlan3
    ? `SAP-${appType === 'Production' ? 'PRD' : appType === 'DR' ? 'DR' : 'DEV'}-${seq}`
    : `${cfg.name.replace(/\s+/g, '').slice(0, 5).toUpperCase()}-${String(vlan).padStart(2,'0')}-${seq}`;

  return {
    assetId: nextAssetId(),
    hostname,
    ipAddress: genIp(vlan),
    macAddress: ['Network Switch','UTM/Firewall','Physical Server','Proxy Server','DNS Server'].includes(deviceType) ? genMac() : null,
    vlan,
    dataCenter: cfg.defaultDC,
    site: cfg.site,
    deviceType,
    osType: osType !== 'N/A' ? osType : 'N/A',
    osVersion: osType !== 'N/A' ? pick(['Latest SP', 'SP3', 'SP2', '23H2', '21H2', '15.2(7)E']) : null,
    serverMake: hwEntry.make,
    serverModel: hwEntry.model,
    cpu: ['Physical Server','Virtual Machine'].includes(deviceType) ? pick(['Intel Xeon Gold 6230 (20C)', 'Intel Xeon E5-2690 v4 (14C)', 'Intel Xeon Silver 4210 (10C)', '2× Intel Xeon E5-2670 (8C each)']) : null,
    ram: ['Physical Server','Virtual Machine'].includes(deviceType) ? pick([16,32,64,128,256]) : null,
    storageCapacity: ['Storage Array','SAN Switch','Tape Backup Server'].includes(deviceType) ? pick([10,20,50,100,200,400]) : null,
    diskType: ['Physical Server','Virtual Machine'].includes(deviceType) ? pick(['SAS','SSD','HDD']) : null,
    vmStatus: deviceType === 'Virtual Machine' ? pick(['Running','Running','Running','Stopped','Decommissioned']) : 'N/A',
    vmCreationDate: deviceType === 'Virtual Machine' ? commDate : null,
    devLanguage: appName && pct(0.5) ? pick(['Java','ABAP','Python','.NET','PHP','N/A']) : null,
    applicationName: appName,
    applicationType: appName ? appType : 'N/A',
    applicationCategory: appName ? pick(['Web','API','Database','Infrastructure','ERP']) : 'N/A',
    applicationUrl: appName && isProd ? `http://${hostname.toLowerCase()}.apeasternpower.com` : null,
    natApplicationUrl: appName && isProd && pct(0.3) ? `https://epcc${hostname.toLowerCase().slice(0,5)}.apeasternpower.com` : null,
    ownerName: owner.name,
    ownerDesignation: owner.designation,
    ownerEmail: owner.email,
    ownerMobile: owner.mobile,
    department: owner.dept,
    backupStatus,
    patchStatus,
    patchStatusUpdatedAt: patchUpdatedAt,
    antivirusStatus: avStatus,
    osEolDate: osEol,
    hardwareEolDate: hwEol,
    criticality: isVlan3 && isProd ? pick(['Critical','Critical','High','High','Medium']) :
                 isProd ? pick(['High','High','Medium','Critical']) :
                 isDR   ? pick(['High','Medium','Medium']) :
                          pick(['Medium','Low','Low']),
    classification: pct(0.92) ? 'Classified' : 'Unclassified',
    biaMapped: pct(0.78),
    environment: appType === 'Production' ? 'Production' : appType === 'DR' ? 'DR' : pick(['UAT','Dev','Staging']),
    status: deviceType === 'Virtual Machine'
      ? (pct(0.85) ? 'Running' : pct(0.5) ? 'Stopped' : 'Decommissioned')
      : 'Running',
    assetCommissionedDate: commDate,
    lastAuditDate: lastAudit,
    serialNumber: hwEntry.make ? `${hwEntry.make.slice(0,3).toUpperCase()}${Math.floor(Math.random()*9000000+1000000)}` : null,
    assetTag: `APEPDCL-${vlan}-${seq}`,
    comments: pct(0.2) ? pick(['Scheduled for EOL review', 'Patch pending vendor approval', 'Under capacity upgrade', 'Legacy system – migration planned Q3']) : null,
    createdBy: adminUserId,
    ...overrides,
  };
};

// ── Seed ───────────────────────────────────────────────────────────────────────
const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/apepdcl_inventory');
    console.log('Connected to MongoDB');

    await Promise.all([
      User.deleteMany({}), Asset.deleteMany({}),
      ChangeRequest.deleteMany({}), MaintenanceWindow.deleteMany({}),
    ]);
    console.log('Cleared existing data');

    // ── Users ──────────────────────────────────────────────────────────────────
    const users = await User.create([
      {
        username: 'admin',    email: 'admin@apeasternpower.com',
        password: 'Admin@123', role: 'System Admin',
        firstName: 'System',  lastName: 'Administrator',
        designation: 'IT Manager', department: 'IT',
        dataCentres: [DC_MAIN, DC_VIZAG, DR_VIJAYA],
      },
      {
        username: 'dee_it',   email: 'dee_it@apeasternpower.com',
        password: 'Dee@123456', role: 'DEE/IT',
        firstName: 'K',       lastName: 'Ramakrishna',
        designation: 'DEE/IT', department: 'IT',
        dataCentres: [DC_MAIN, DC_VIZAG, DR_VIJAYA],
      },
      {
        username: 'aee_it1',  email: 'aee_it1@apeasternpower.com',
        password: 'Aee@123456', role: 'AEE/IT',
        firstName: 'Sateesh', lastName: 'Kumar',
        designation: 'AE-IT', department: 'IT',
        vlanZones: [1, 2, 3, 19], dataCentres: [DC_VIZAG],
      },
      {
        username: 'aee_it2',  email: 'aee_it2@apeasternpower.com',
        password: 'Aee@234567', role: 'AEE/IT',
        firstName: 'N Suresh', lastName: 'Babu',
        designation: 'AEE/IT', department: 'IT',
        vlanZones: [9, 10, 20, 26], dataCentres: [DC_MAIN, DR_VIJAYA],
      },
      {
        username: 'tl_infra', email: 'tl_infra@apeasternpower.com',
        password: 'Lead@123456', role: 'Team Lead',
        firstName: 'Ravi',    lastName: 'Shankar',
        designation: 'Section Officer – IT', department: 'IT',
        vlanZones: [1, 2, 3], dataCentres: [DC_VIZAG],
      },
      {
        username: 'initiator1', email: 'jr_it1@apeasternpower.com',
        password: 'Init@123456', role: 'Initiator',
        firstName: 'Prasad',  lastName: 'Naidu',
        designation: 'Junior Engineer – IT', department: 'IT',
        vlanZones: [2, 3], dataCentres: [DC_VIZAG],
      },
      {
        username: 'auditor',  email: 'auditor@apeasternpower.com',
        password: 'Audit@123456', role: 'Auditor',
        firstName: 'Internal', lastName: 'Auditor',
        designation: 'Audit Officer', department: 'Internal Audit',
      },
      {
        username: 'dee_tc',   email: 'dee_tc@apeasternpower.com',
        password: 'Tc@1234567', role: 'Team Lead',
        firstName: 'P Venkateswara', lastName: 'Rao',
        designation: 'DEE/Telecom', department: 'Telecom',
        vlanZones: [20, 26, 0], dataCentres: [DC_MAIN],
      },
    ]);
    const adminId = users[0]._id;
    console.log(`Created ${users.length} users`);

    // ── Assets ─────────────────────────────────────────────────────────────────
    const assets = [];
    for (const [vlan, count] of Object.entries(VLAN_COUNTS)) {
      for (let i = 0; i < count; i++) {
        assets.push(buildAsset(Number(vlan), adminId));
      }
    }

    // Batch insert in chunks of 500
    const chunks = [];
    for (let i = 0; i < assets.length; i += 500) chunks.push(assets.slice(i, i + 500));
    const createdAssets = [];
    for (const chunk of chunks) {
      const res = await Asset.insertMany(chunk, { ordered: false }).catch(e => {
        console.warn('Some assets skipped (duplicate IP):', e.writeErrors?.length || 0);
        return e.insertedDocs || [];
      });
      createdAssets.push(...res);
    }
    console.log(`Created ${createdAssets.length} assets across ${Object.keys(VLAN_COUNTS).length} VLANs`);

    // ── Change Requests ────────────────────────────────────────────────────────
    const now = new Date('2025-02-14');
    const crTitles = [
      'Monthly OS Patch – Production Servers VLAN 2',
      'SAP HANA DB Memory Upgrade – VLAN 3',
      'Fortigate UTM Firmware Upgrade',
      'Network Switch Firmware Update – VLAN 1',
      'SAN Storage Capacity Expansion – DC Vizag',
      'Antivirus Signature Update – All Prod VMs',
      'SSL Certificate Renewal – MBC Portal',
      'Backup Policy Reconfiguration – Data Protector',
      'DNS Server Migration – VLAN 19',
      'SAP ERP Production Downtime – Kernel Upgrade',
      'Decommission Legacy IBM Server',
      'New VM Onboarding – SAP QA Environment',
      'Firewall Rule Addition – Payment Gateway',
      'SCADA Server OS Migration',
      'DR Vijayawada – Network Path Failover Test',
      'Emergency Patch – Critical CVE-2024-XXXX',
    ];

    const changeStatuses = [
      'Draft','Submitted','Under Review L1','Approved L1','Under Review L2',
      'Approved','Rejected','Implementation In Progress','PIR Pending','Closed','Rolled Back'
    ];

    const changes = [];
    for (let i = 0; i < 60; i++) {
      const changeType = pick(['Standard','Normal','Emergency','Major','Decommission','New Asset Onboarding']);
      const randomAssetSample = createdAssets.slice(
        Math.floor(Math.random() * Math.max(1, createdAssets.length - 5)),
        Math.floor(Math.random() * Math.max(1, createdAssets.length - 5)) + 3
      );
      const status = pick(changeStatuses);
      const title = crTitles[i % crTitles.length] + (i >= crTitles.length ? ` (Round ${Math.floor(i/crTitles.length)+1})` : '');
      const creator = pick(users.filter(u => ['Initiator','Team Lead'].includes(u.role)));
      const targetDate = addDays(now, Math.floor(Math.random() * 30) - 5);

      const approvals = [];
      if (!['Draft','Submitted'].includes(status)) {
        approvals.push({
          level: 1, approverId: users.find(u => u.role === 'Team Lead')?._id,
          role: 'Team Lead',
          status: status === 'Rejected' ? 'Rejected' : 'Approved',
          remarks: 'Reviewed and approved at L1',
          actionAt: addDays(now, -2),
        });
      }
      if (['Under Review L2','Approved L2','Under Review L3','Approved','Implementation In Progress','PIR Pending','Closed','Rolled Back'].includes(status)) {
        approvals.push({
          level: 2, approverId: users.find(u => u.role === 'AEE/IT')?._id,
          role: 'AEE/IT',
          status: status === 'Rejected' ? 'Rejected' : 'Approved',
          remarks: 'AEE/IT approval granted',
          actionAt: addDays(now, -1),
        });
      }

      const pirData = ['Closed','Rolled Back'].includes(status) ? {
        implementedSuccessfully: status === 'Closed' ? 'Yes' : 'No',
        rollbackOccurred: status === 'Rolled Back',
        actualDowntimeMinutes: Math.floor(Math.random() * 120),
        lessonsLearned: 'Implementation completed. No major issues observed.',
        closedAt: now,
      } : null;

      changes.push({
        changeId: nextCrId(),
        title,
        changeType,
        urgency: pick(['Normal','Normal','Normal','Urgent','Emergency']),
        riskLevel: pick(['Low','Medium','Medium','High','Critical']),
        description: `${title} — This change involves updating critical infrastructure components to maintain security and operational compliance with APEPDCL IT policy.`,
        justification: 'Required for security compliance, vendor EOL policy, and APEPDCL IS Policy 2024 adherence.',
        raisedByName: `${creator.firstName} ${creator.lastName}`,
        raisedByDesignation: creator.designation,
        raisedByDepartment: creator.department,
        targetImplementationDate: targetDate,
        estimatedDowntimeMinutes: pick([0,30,60,120,240]),
        linkedAssets: randomAssetSample.map(a => a._id),
        affectedVlans: [...new Set(randomAssetSample.map(a => a.vlan).filter(Boolean))],
        affectedLocations: [...new Set(randomAssetSample.map(a => a.dataCenter).filter(Boolean))],
        currentState: 'Existing configuration as per last audit',
        proposedState: 'Updated configuration per change specification',
        riskDescription: 'Risk mitigated through testing in non-prod environment prior to execution.',
        rollbackPlan: 'Restore from backup taken immediately before change window. RTO: 2 hours.',
        preChecklist: {
          backupTaken: pct(0.8),
          testedInNonProd: changeType !== 'Emergency' ? pct(0.75) : false,
          vendorApproved: pct(0.6),
          changeWindowBooked: !['Draft','Submitted'].includes(status),
          stakeholdersNotified: !['Draft','Submitted'].includes(status),
        },
        totalApprovalLevels: changeType === 'Standard' ? 1 : changeType === 'Major' ? 3 : 2,
        currentApprovalLevel: status.startsWith('Under Review L3') ? 3 :
                              status.startsWith('Under Review L2') || status.startsWith('Approved L1') ? 2 : 1,
        approvals,
        status,
        implementationNotes: ['Implementation In Progress','PIR Pending','Closed'].includes(status) ? 'Change implemented as per plan. All systems nominal.' : null,
        actualStartTime: ['Implementation In Progress','PIR Pending','Closed','Rolled Back'].includes(status) ? addDays(targetDate, 0) : null,
        actualEndTime: ['PIR Pending','Closed','Rolled Back'].includes(status) ? addDays(targetDate, 0) : null,
        pir: pirData,
        createdBy: creator._id,
        createdAt: addDays(now, -Math.floor(Math.random() * 60)),
      });
    }

    await ChangeRequest.insertMany(changes);
    console.log(`Created ${changes.length} change requests`);

    // ── Maintenance Windows ────────────────────────────────────────────────────
    await MaintenanceWindow.insertMany([
      {
        title: 'Monthly Maintenance Window – February 2025',
        description: 'Scheduled monthly maintenance for all production systems',
        startDate: new Date('2025-02-22T22:00:00+05:30'),
        endDate: new Date('2025-02-23T06:00:00+05:30'),
        affectedVlans: [1, 2, 3],
        affectedLocations: [DC_VIZAG],
        windowType: 'Scheduled',
        isFreezeWindow: false,
        createdBy: adminId,
      },
      {
        title: 'Billing Cycle Freeze – March 2025 (1st–5th)',
        description: 'No infrastructure changes permitted during billing cycle closure',
        startDate: new Date('2025-03-01T00:00:00+05:30'),
        endDate: new Date('2025-03-05T23:59:00+05:30'),
        affectedVlans: [1, 2, 3, 19],
        affectedLocations: [DC_VIZAG, DR_VIJAYA],
        windowType: 'Freeze',
        isFreezeWindow: true,
        createdBy: adminId,
      },
      {
        title: 'DR Failover Drill – Q1 2025',
        description: 'Quarterly DR failover drill to DR-Vijayawada',
        startDate: new Date('2025-03-15T06:00:00+05:30'),
        endDate: new Date('2025-03-15T18:00:00+05:30'),
        affectedVlans: [9, 10],
        affectedLocations: [DR_VIJAYA],
        windowType: 'Scheduled',
        isFreezeWindow: false,
        createdBy: adminId,
      },
    ]);
    console.log('Created maintenance windows');

    console.log('\n✅ APEPDCL Seed completed successfully!\n');
    console.log('┌─────────────────────────────────────────────────────────┐');
    console.log('│  Test Credentials                                       │');
    console.log('├──────────────────────┬──────────────────────────────────┤');
    console.log('│  System Admin        │  admin / Admin@123               │');
    console.log('│  DEE/IT              │  dee_it / Dee@123456             │');
    console.log('│  AEE/IT (DC)         │  aee_it1 / Aee@123456           │');
    console.log('│  AEE/IT (DR/Main)    │  aee_it2 / Aee@234567           │');
    console.log('│  Team Lead           │  tl_infra / Lead@123456          │');
    console.log('│  Initiator           │  initiator1 / Init@123456        │');
    console.log('│  Auditor             │  auditor / Audit@123456          │');
    console.log('│  DEE/Telecom         │  dee_tc / Tc@1234567             │');
    console.log('└──────────────────────┴──────────────────────────────────┘');
    console.log(`\n  Total assets seeded: ${createdAssets.length}`);
    Object.entries(VLAN_COUNTS).forEach(([v, c]) =>
      console.log(`  VLAN ${String(v).padStart(2)}: ${c} assets`)
    );

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
};

seed();
