const User = require('../models/User');
const { generateToken } = require('../middleware/auth');
const { createAuditLog } = require('../middleware/auditLogger');

const register = async (req, res) => {
  try {
    const { username, email, password, role, firstName, lastName, designation, department, mobile, vlanZones, dataCentres } = req.body;
    const existing = await User.findOne({ $or: [{ username }, { email }] });
    if (existing) return res.status(400).json({ success: false, message: 'User already exists' });

    const user = await User.create({ username, email, password, role, firstName, lastName, designation, department, mobile, vlanZones, dataCentres });

    await createAuditLog({
      action: 'USER_CREATED', entityType: 'User', entityId: user._id.toString(),
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip, description: `Created user ${user.username} with role ${user.role}`
    });

    res.status(201).json({ success: true, data: { id: user._id, username: user.username, role: user.role } });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user || !(await user.comparePassword(password))) {
      await createAuditLog({
        action: 'LOGIN_FAILED', entityType: 'User', entityId: username,
        userId: null, username, userRole: 'Unknown', ipAddress: req.ip,
        description: `Failed login for ${username}`
      });
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    if (!user.isActive) return res.status(401).json({ success: false, message: 'Account disabled' });

    user.lastLogin = new Date();
    await user.save();

    const token = generateToken(user);

    await createAuditLog({
      action: 'USER_LOGIN', entityType: 'User', entityId: user._id.toString(),
      userId: user._id, username: user.username, userRole: user.role,
      ipAddress: req.ip, description: `${user.username} logged in`
    });

    res.json({
      success: true,
      data: {
        user: {
          id: user._id, username: user.username, email: user.email,
          role: user.role, firstName: user.firstName, lastName: user.lastName,
          designation: user.designation, department: user.department,
          vlanZones: user.vlanZones, dataCentres: user.dataCentres,
        },
        token
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, designation, department, mobile } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id, { firstName, lastName, designation, department, mobile },
      { new: true, runValidators: true }
    ).select('-password');
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id);
    if (!(await user.comparePassword(currentPassword))) {
      return res.status(400).json({ success: false, message: 'Current password incorrect' });
    }
    user.password = newPassword;
    await user.save();
    res.json({ success: true, message: 'Password changed' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ role: 1, username: 1 });
    res.json({ success: true, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { role, vlanZones, dataCentres, isActive } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id, { role, vlanZones, dataCentres, isActive }, { new: true }
    ).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

module.exports = { register, login, getMe, updateProfile, changePassword, getUsers, updateUser };
