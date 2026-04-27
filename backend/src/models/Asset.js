const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema({
  // ── Identity ──────────────────────────────────────────────────────────────
  assetId: { type: String, unique: true, index: true },
  serialNumber: { type: String, default: null },
  assetTag: { type: String, default: null },

  // ── Network ───────────────────────────────────────────────────────────────
  ipAddress: { type: String, required: true, index: true },
  macAddress: { type: String, default: null },
  natIp: { type: String, default: null },
  hostname: { type: String, required: true },
  fqdn: { type: String, default: null },
  vlan: {
    type: Number,
    enum: [0, 1, 2, 3, 9, 10, 19, 20, 26],
    required: true,
    index: true
  },

  // ── Location ──────────────────────────────────────────────────────────────
  dataCenter: {
    type: String,
    enum: ['Main Building - Visakhapatnam', 'DC - Visakhapatnam', 'DR - Vijayawada'],
    required: true
  },
  // shorthand for quick filtering
  site: { type: String, enum: ['DC', 'DR', 'Main'], required: true },

  // ── Hardware ──────────────────────────────────────────────────────────────
  deviceType: {
    type: String,
    enum: [
      'Virtual Machine', 'Physical Server', 'Network Switch', 'UTM/Firewall',
      'Storage Array', 'SAN Switch', 'Proxy Server', 'DNS Server', 'IIS Server',
      'Tape Backup Server', 'PDU', 'CCTV', 'Video Conference', 'Telecom',
      'Application', 'Database'
    ],
    required: true
  },
  serverMake: { type: String, default: null },
  serverModel: { type: String, default: null },
  cpu: { type: String, default: null },
  ram: { type: Number, default: null },           // GB
  storageCapacity: { type: Number, default: null }, // TB
  diskType: { type: String, enum: ['SAS', 'SSD', 'HDD', 'NVMe', 'N/A', null], default: null },

  // ── Software / OS ─────────────────────────────────────────────────────────
  osType: {
    type: String,
    enum: [
      'Linux SUSE', 'Linux RHEL', 'Linux Ubuntu', 'Linux CentOS',
      'Windows Server 2019', 'Windows Server 2022', 'Windows Server 2016',
      'VMware ESXi', 'Fortinet FortiOS', 'HPE-UX', 'AIX',
      'Cisco IOS', 'Cisco NX-OS', 'Juniper JunOS',
      'Windows 10', 'Windows 11', 'N/A', 'Other'
    ],
    default: null
  },
  osVersion: { type: String, default: null },
  vmCreationDate: { type: Date, default: null },
  vmStatus: { type: String, enum: ['Running', 'Stopped', 'Decommissioned', 'N/A'], default: 'N/A' },
  devLanguage: { type: String, default: null },

  // ── Application ───────────────────────────────────────────────────────────
  applicationName: { type: String, default: null },
  applicationType: { type: String, enum: ['Production', 'Non-Production', 'DR', 'N/A'], default: 'N/A' },
  applicationCategory: { type: String, enum: ['Web', 'API', 'Mobile', 'Database', 'Infrastructure', 'ERP', 'N/A'], default: 'N/A' },
  applicationUrl: { type: String, default: null },       // internal URL
  natApplicationUrl: { type: String, default: null },    // public URL

  // ── Ownership ─────────────────────────────────────────────────────────────
  ownerName: { type: String, default: null },
  ownerDesignation: { type: String, default: null },
  ownerEmail: { type: String, default: null },
  ownerMobile: { type: String, default: null },
  department: { type: String, default: null },

  // ── Compliance & Operations ───────────────────────────────────────────────
  backupStatus: { type: String, enum: ['Yes', 'No', 'In Progress', 'N/A'], default: 'N/A' },
  patchStatus: { type: String, enum: ['Up to Date', 'In Progress', 'Pending', 'Not Applicable'], default: 'Pending' },
  antivirusStatus: { type: String, enum: ['Installed', 'Not Installed', 'Expired', 'N/A'], default: 'N/A' },
  patchStatusUpdatedAt: { type: Date, default: null },  // to detect stale "In Progress"
  osEolDate: { type: Date, default: null },
  hardwareEolDate: { type: Date, default: null },

  // ── Criticality / Classification ──────────────────────────────────────────
  criticality: { type: String, enum: ['Critical', 'High', 'Medium', 'Low'], default: 'Medium' },
  classification: { type: String, enum: ['Classified', 'Unclassified'], default: 'Unclassified' },
  biaMapped: { type: Boolean, default: false },
  environment: { type: String, enum: ['Production', 'UAT', 'Dev', 'Staging', 'DR'], default: 'Production' },
  status: { type: String, enum: ['Running', 'Stopped', 'Decommissioned', 'Maintenance'], default: 'Running' },

  // ── Lifecycle ─────────────────────────────────────────────────────────────
  assetCommissionedDate: { type: Date, default: null },
  lastAuditDate: { type: Date, default: null },

  // ── DR Pairing ────────────────────────────────────────────────────────────
  drPairAssetId: { type: String, default: null },

  // ── Comments / Tags ───────────────────────────────────────────────────────
  comments: { type: String, default: null },
  tags: [{ type: String }],

  // ── Audit ─────────────────────────────────────────────────────────────────
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, {
  timestamps: true
});

// Indexes for dashboard aggregations
assetSchema.index({ vlan: 1, dataCenter: 1 });
assetSchema.index({ backupStatus: 1, applicationType: 1 });
assetSchema.index({ patchStatus: 1 });
assetSchema.index({ antivirusStatus: 1 });
assetSchema.index({ osEolDate: 1 });
assetSchema.index({ hardwareEolDate: 1 });
assetSchema.index({ lastAuditDate: 1 });

// Auto-generate asset ID
assetSchema.pre('save', async function (next) {
  if (!this.assetId) {
    const count = await mongoose.model('Asset').countDocuments();
    const year = new Date().getFullYear();
    this.assetId = `APEPDCL-${year}-${String(count + 1).padStart(5, '0')}`;
  }
  if (!this.patchStatusUpdatedAt && this.patchStatus) {
    this.patchStatusUpdatedAt = new Date();
  }
  next();
});

// Text search index
assetSchema.index({
  hostname: 'text', ipAddress: 'text', macAddress: 'text',
  applicationName: 'text', ownerName: 'text', ownerEmail: 'text',
  serialNumber: 'text', assetTag: 'text', fqdn: 'text'
});

module.exports = mongoose.model('Asset', assetSchema);
