// filepath: backend/src/models/AuditLog.js
const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  action: {
    type: String,
    required: true,
    enum: [
      'ASSET_CREATED', 'ASSET_UPDATED', 'ASSET_DELETED', 'ASSET_VIEWED',
      'CHANGE_CREATED', 'CHANGE_UPDATED', 'CHANGE_APPROVED', 'CHANGE_REJECTED',
      'CHANGE_IMPLEMENTED', 'CHANGE_CLOSED', 'CHANGE_FAILED', 'CHANGE_ROLLED_BACK',
      'USER_LOGIN', 'USER_LOGOUT', 'USER_CREATED', 'USER_UPDATED',
      'LOGIN_FAILED', 'PERMISSION_DENIED', 'EXPORT_GENERATED'
    ]
  },
  entityType: {
    type: String,
    enum: ['Asset', 'ChangeRequest', 'User', 'System'],
    required: true
  },
  entityId: {
    type: String,
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  username: {
    type: String,
    required: true
  },
  userRole: {
    type: String,
    required: true
  },
  ipAddress: {
    type: String,
    default: null
  },
  userAgent: {
    type: String,
    default: null
  },
  oldValues: {
    type: mongoose.Schema.Types.Mixed,
    default: null
  },
  newValues: {
    type: mongoose.Schema.Types.Mixed,
    default: null
  },
  description: {
    type: String,
    required: true
  },
  complianceTags: [{
    type: String
  }],
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }
}, {
  timestamps: true
});

// Index for efficient querying
auditLogSchema.index({ entityType: 1, entityId: 1 });
auditLogSchema.index({ userId: 1, createdAt: -1 });
auditLogSchema.index({ action: 1, createdAt: -1 });
auditLogSchema.index({ createdAt: -1 });

// Prevent updates to audit logs (immutable)
auditLogSchema.pre('updateOne', function() {
  throw new Error('Audit logs are immutable and cannot be modified');
});

auditLogSchema.pre('findOneAndUpdate', function() {
  throw new Error('Audit logs are immutable and cannot be modified');
});

module.exports = mongoose.model('AuditLog', auditLogSchema);