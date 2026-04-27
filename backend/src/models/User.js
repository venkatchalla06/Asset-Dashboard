const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, lowercase: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 8 },

  // APEPDCL roles matching org hierarchy
  role: {
    type: String,
    enum: ['System Admin', 'DEE/IT', 'AEE/IT', 'Team Lead', 'Initiator', 'Auditor'],
    default: 'Initiator'
  },

  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  designation: { type: String, default: null },
  department: { type: String, default: null },
  mobile: { type: String, default: null },

  // VLAN zones this approver is responsible for (empty = all)
  vlanZones: [{ type: Number }],

  // Data centre(s) this user manages
  dataCentres: [{
    type: String,
    enum: ['Main Building - Visakhapatnam', 'DC - Visakhapatnam', 'DR - Vijayawada']
  }],

  isActive: { type: Boolean, default: true },
  lastLogin: { type: Date, default: null },
}, {
  timestamps: true
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

// Role capability helpers (used by frontend for UI decisions)
userSchema.methods.canApproveLevel = function (level) {
  const map = { 'Team Lead': 1, 'AEE/IT': 2, 'DEE/IT': 3, 'System Admin': 3 };
  return (map[this.role] || 0) >= level;
};

module.exports = mongoose.model('User', userSchema);
