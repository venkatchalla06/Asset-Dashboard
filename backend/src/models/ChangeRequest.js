const mongoose = require('mongoose');

// Approval levels required per change type
const APPROVAL_MATRIX = {
  'Standard':           1,   // Team Lead only
  'Normal':             2,   // TL + AEE/IT
  'Emergency':          1,   // AEE/IT fast-track
  'Major':              3,   // TL + AEE/IT + DEE/IT
  'Decommission':       2,   // AEE/IT + Asset Owner confirmation
  'New Asset Onboarding': 2, // AEE/IT
};

const approvalEntrySchema = new mongoose.Schema({
  level:      { type: Number, required: true },       // 1, 2, 3
  approverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  role:       { type: String },
  status:     { type: String, enum: ['Pending', 'Approved', 'Rejected', 'Clarification Requested', 'Deferred', 'Escalated'], default: 'Pending' },
  remarks:    { type: String, default: null },
  actionAt:   { type: Date, default: null },
}, { _id: false });

const pirSchema = new mongoose.Schema({
  implementedSuccessfully: { type: String, enum: ['Yes', 'Partial', 'No'], default: null },
  rollbackOccurred: { type: Boolean, default: false },
  rollbackCrId: { type: String, default: null },
  actualDowntimeMinutes: { type: Number, default: 0 },
  lessonsLearned: { type: String, default: null },
  closedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  closedAt: { type: Date, default: null },
}, { _id: false });

const changeRequestSchema = new mongoose.Schema({
  // ── CR Header ──────────────────────────────────────────────────────────────
  changeId: { type: String, unique: true, index: true },
  title:    { type: String, required: true },
  raisedByName:        { type: String, required: true },
  raisedByDesignation: { type: String, default: null },
  raisedByDepartment:  { type: String, default: null },
  targetImplementationDate: { type: Date, required: true },
  estimatedDowntimeMinutes: { type: Number, default: 0 },
  urgency:    { type: String, enum: ['Normal', 'Urgent', 'Emergency'], default: 'Normal' },
  changeType: {
    type: String,
    enum: ['Standard', 'Normal', 'Emergency', 'Major', 'Decommission', 'New Asset Onboarding'],
    required: true
  },

  // ── Affected Assets ────────────────────────────────────────────────────────
  linkedAssets: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Asset' }],
  affectedVlans: [{ type: Number }],
  affectedLocations: [{ type: String }],
  currentState:  { type: String, default: null },
  proposedState: { type: String, default: null },

  // ── Change Details ─────────────────────────────────────────────────────────
  description:   { type: String, required: true },
  justification: { type: String, required: true },
  riskLevel:     { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], required: true },
  riskDescription: { type: String, default: null },
  rollbackPlan:  { type: String, default: null },

  // Pre-change checklist
  preChecklist: {
    backupTaken:       { type: Boolean, default: false },
    testedInNonProd:   { type: Boolean, default: false },
    vendorApproved:    { type: Boolean, default: false },
    changeWindowBooked:{ type: Boolean, default: false },
    stakeholdersNotified: { type: Boolean, default: false },
  },

  // ── Approval Workflow ──────────────────────────────────────────────────────
  totalApprovalLevels: { type: Number, default: 1 },
  currentApprovalLevel: { type: Number, default: 1 },
  approvals: [approvalEntrySchema],

  // ── Status ─────────────────────────────────────────────────────────────────
  status: {
    type: String,
    enum: [
      'Draft', 'Submitted',
      'Under Review L1', 'Approved L1',
      'Under Review L2', 'Approved L2',
      'Under Review L3',
      'Approved', 'Rejected',
      'Implementation In Progress', 'Implemented',
      'PIR Pending', 'Closed', 'Rolled Back'
    ],
    default: 'Draft'
  },

  // ── Implementation ─────────────────────────────────────────────────────────
  implementationNotes: { type: String, default: null },
  actualStartTime:     { type: Date, default: null },
  actualEndTime:       { type: Date, default: null },

  // ── PIR ────────────────────────────────────────────────────────────────────
  pir: { type: pirSchema, default: null },

  // ── SLA Tracking ───────────────────────────────────────────────────────────
  slaDeadlines: {
    l1: { type: Date, default: null },
    l2: { type: Date, default: null },
    l3: { type: Date, default: null },
  },

  // ── Metadata ───────────────────────────────────────────────────────────────
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, {
  timestamps: true
});

// Auto-generate CR number
changeRequestSchema.pre('save', async function (next) {
  if (!this.changeId) {
    const year = new Date().getFullYear();
    const count = await mongoose.model('ChangeRequest').countDocuments();
    this.changeId = `CR-${year}-${String(count + 1).padStart(4, '0')}`;
  }
  // Set total approval levels from matrix
  if (this.isNew) {
    this.totalApprovalLevels = APPROVAL_MATRIX[this.changeType] || 1;
    // Set SLA deadlines
    const now = new Date();
    if (this.changeType === 'Emergency') {
      this.slaDeadlines.l1 = new Date(now.getTime() + 2 * 60 * 60 * 1000); // 2 hours
    } else if (this.changeType === 'Major') {
      this.slaDeadlines.l1 = new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000);
      this.slaDeadlines.l2 = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000);
      this.slaDeadlines.l3 = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
    } else {
      this.slaDeadlines.l1 = new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000);
      this.slaDeadlines.l2 = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000);
    }
  }
  next();
});

changeRequestSchema.index({ status: 1, createdAt: -1 });
changeRequestSchema.index({ changeType: 1 });
changeRequestSchema.index({ 'approvals.approverId': 1, 'approvals.status': 1 });

module.exports = mongoose.model('ChangeRequest', changeRequestSchema);
module.exports.APPROVAL_MATRIX = APPROVAL_MATRIX;
