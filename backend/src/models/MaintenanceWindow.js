const mongoose = require('mongoose');

const maintenanceWindowSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String, default: null },
  startDate:   { type: Date, required: true },
  endDate:     { type: Date, required: true },
  affectedVlans: [{ type: Number }],
  affectedLocations: [{ type: String }],
  windowType: { type: String, enum: ['Scheduled', 'Emergency', 'Freeze'], default: 'Scheduled' },
  isFreezeWindow: { type: Boolean, default: false }, // no Normal/Major changes allowed
  recurrence:  { type: String, enum: ['None', 'Monthly', 'Quarterly'], default: 'None' },
  linkedChanges: [{ type: mongoose.Schema.Types.ObjectId, ref: 'ChangeRequest' }],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

maintenanceWindowSchema.index({ startDate: 1, endDate: 1 });

module.exports = mongoose.model('MaintenanceWindow', maintenanceWindowSchema);
