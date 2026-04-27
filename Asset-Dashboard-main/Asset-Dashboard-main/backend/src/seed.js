require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const { pool } = require('./config/db');

const USERS = [
  { username: 'admin', email: 'admin@apeasternpower.com', password: 'Admin@123', role: 'System Admin', firstName: 'System', lastName: 'Administrator', designation: 'IT Manager', department: 'IT', vlanZones: [], dataCentres: ['Main Building - Visakhapatnam', 'DC - Visakhapatnam', 'DR - Vijayawada'] },
  { username: 'dee_it', email: 'dee_it@apeasternpower.com', password: 'Dee@123456', role: 'DEE/IT', firstName: 'K', lastName: 'Ramakrishna', designation: 'DEE/IT', department: 'IT', vlanZones: [], dataCentres: ['Main Building - Visakhapatnam', 'DC - Visakhapatnam', 'DR - Vijayawada'] },
  { username: 'aee_it1', email: 'aee_it1@apeasternpower.com', password: 'Aee@123456', role: 'AEE/IT', firstName: 'Sateesh', lastName: 'Kumar', designation: 'AE-IT', department: 'IT', vlanZones: [1, 2, 3, 19], dataCentres: ['DC - Visakhapatnam'] },
  { username: 'tl_infra', email: 'tl_infra@apeasternpower.com', password: 'Lead@123456', role: 'Team Lead', firstName: 'Ravi', lastName: 'Shankar', designation: 'Section Officer – IT', department: 'IT', vlanZones: [1, 2, 3], dataCentres: ['DC - Visakhapatnam'] },
  { username: 'initiator1', email: 'jr_it1@apeasternpower.com', password: 'Init@123456', role: 'Initiator', firstName: 'Prasad', lastName: 'Naidu', designation: 'Junior Engineer – IT', department: 'IT', vlanZones: [2, 3], dataCentres: ['DC - Visakhapatnam'] },
  { username: 'auditor', email: 'auditor@apeasternpower.com', password: 'Audit@123456', role: 'Auditor', firstName: 'Internal', lastName: 'Auditor', designation: 'Audit Officer', department: 'Internal Audit', vlanZones: [], dataCentres: [] },
];

const ASSETS = [
  { assetId: 'APEPDCL-2026-00001', ipAddress: '10.2.0.10', hostname: 'SAP-PRD-APP-01', vlan: 2, site: 'DC', dataCenter: 'DC - Visakhapatnam', deviceType: 'Virtual Machine', criticality: 'Critical', environment: 'Production', status: 'Running', patchStatus: 'Up to Date', antivirusStatus: 'Installed', backupStatus: 'Yes', applicationType: 'Production', classification: 'Classified', biaMapped: true },
  { assetId: 'APEPDCL-2026-00002', ipAddress: '10.3.0.11', hostname: 'SAP-PRD-DB-01', vlan: 3, site: 'DC', dataCenter: 'DC - Visakhapatnam', deviceType: 'Database', criticality: 'Critical', environment: 'Production', status: 'Running', patchStatus: 'Pending', antivirusStatus: 'Installed', backupStatus: 'Yes', applicationType: 'Production', classification: 'Classified', biaMapped: true },
  { assetId: 'APEPDCL-2026-00003', ipAddress: '10.19.0.2', hostname: 'DMZ-PROXY-01', vlan: 19, site: 'DC', dataCenter: 'DC - Visakhapatnam', deviceType: 'Proxy Server', criticality: 'High', environment: 'Production', status: 'Running', patchStatus: 'In Progress', antivirusStatus: 'Installed', backupStatus: 'N/A', applicationType: 'Infrastructure', classification: 'Classified', biaMapped: false },
  { assetId: 'APEPDCL-2026-00004', ipAddress: '10.10.0.20', hostname: 'DR-ERP-APP-01', vlan: 10, site: 'DR', dataCenter: 'DR - Vijayawada', deviceType: 'Virtual Machine', criticality: 'High', environment: 'DR', status: 'Running', patchStatus: 'Up to Date', antivirusStatus: 'Installed', backupStatus: 'N/A', applicationType: 'DR', classification: 'Classified', biaMapped: true },
];

const CHANGES = [
  { title: 'Monthly OS Patch – Production Servers VLAN 2', changeType: 'Normal', urgency: 'Normal', riskLevel: 'Medium', description: 'Regular monthly patching for production servers.', justification: 'Security compliance', raisedByName: 'Prasad Naidu', targetImplementationDate: new Date(Date.now() + 2 * 86400000), status: 'Under Review L1' },
  { title: 'Fortigate UTM Firmware Upgrade', changeType: 'Emergency', urgency: 'Emergency', riskLevel: 'High', description: 'Emergency firmware update for perimeter firewall.', justification: 'Critical vulnerability remediation', raisedByName: 'Ravi Shankar', targetImplementationDate: new Date(Date.now() + 1 * 86400000), status: 'Approved' },
];

const seed = async () => {
  try {
    await connectDB();
    console.log('Connected to PostgreSQL');

    await pool.query('TRUNCATE TABLE audit_logs, changes, assets, users RESTART IDENTITY CASCADE');
    console.log('Cleared existing data');

    const userRows = [];
    for (const u of USERS) {
      const hash = await bcrypt.hash(u.password, 10);
      const result = await pool.query(
        `INSERT INTO users
         (username, email, password_hash, role, first_name, last_name, designation, department, vlan_zones, data_centres)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb,$10::jsonb)
         RETURNING *`,
        [u.username, u.email, hash, u.role, u.firstName, u.lastName, u.designation, u.department, JSON.stringify(u.vlanZones || []), JSON.stringify(u.dataCentres || [])]
      );
      userRows.push(result.rows[0]);
    }
    const adminUser = userRows.find((u) => u.role === 'System Admin');
    const initiator = userRows.find((u) => u.role === 'Initiator') || adminUser;
    console.log(`Created ${userRows.length} users`);

    const assetRows = [];
    for (const a of ASSETS) {
      const result = await pool.query(
        `INSERT INTO assets (asset_id, ip_address, hostname, data, created_by, updated_by)
         VALUES ($1,$2,$3,$4::jsonb,$5,$6)
         RETURNING *`,
        [a.assetId, a.ipAddress, a.hostname, JSON.stringify(a), adminUser.id, adminUser.id]
      );
      assetRows.push(result.rows[0]);
    }
    console.log(`Created ${assetRows.length} assets`);

    for (let i = 0; i < CHANGES.length; i += 1) {
      const c = CHANGES[i];
      const changeId = `CR-${new Date().getFullYear()}-${String(i + 1).padStart(4, '0')}`;
      const payload = {
        ...c,
        changeId,
        linkedAssets: assetRows.map((a) => a.id),
        affectedVlans: ASSETS.map((a) => a.vlan),
        affectedLocations: [...new Set(ASSETS.map((a) => a.dataCenter))],
        approvals: [],
        currentApprovalLevel: 1,
        totalApprovalLevels: c.changeType === 'Emergency' ? 1 : 2,
        preChecklist: { backupTaken: true, testedInNonProd: true, vendorApproved: true, changeWindowBooked: true, stakeholdersNotified: true },
      };
      await pool.query(
        `INSERT INTO changes (change_id, title, status, change_type, risk_level, urgency, created_by, updated_by, data)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb)`,
        [changeId, c.title, c.status, c.changeType, c.riskLevel, c.urgency, initiator.id, initiator.id, JSON.stringify(payload)]
      );
    }
    console.log(`Created ${CHANGES.length} change requests`);

    console.log('\nTest Credentials');
    console.log('System Admin: admin / Admin@123');
    console.log('DEE/IT: dee_it / Dee@123456');
    console.log('AEE/IT: aee_it1 / Aee@123456');
    console.log('Team Lead: tl_infra / Lead@123456');
    console.log('Initiator: initiator1 / Init@123456');
    console.log('Auditor: auditor / Audit@123456');

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
};

seed();
