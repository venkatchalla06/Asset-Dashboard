const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'apepdcl-soc-secret-change-in-production';

const generateToken = (user) => {
  return jwt.sign({
    id: user.id || user._id,
    username: user.username,
    email: user.email,
    role: user.role,
    firstName: user.firstName || user.first_name,
    lastName: user.lastName || user.last_name,
    department: user.department || null,
    ownedAssetIds: user.ownedAssetIds || user.owned_asset_ids || [],
    vlanZones: user.vlanZones || user.vlan_zones,
    dataCentres: user.dataCentres || user.data_centres,
  }, JWT_SECRET, { expiresIn: '24h' });
};

const verifyToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'No token provided' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

const normalizeRole = (role) => {
  const text = String(role || '').trim().toLowerCase();
  if (!text) return '';
  const aliases = {
    // R1 — Admin (full access)
    'system admin': 'admin',
    'dee/it':       'admin',
    'admin':        'admin',
    // R2 — Security Manager (full vuln/scan access, no settings)
    'security analyst':  'security_manager',
    'aee/it':            'security_manager',
    'soc analyst':       'security_manager',
    'team lead':         'security_manager',
    'ciso':              'security_manager',
    'auditor':           'security_manager',
    'security manager':  'security_manager',
    'security_manager':  'security_manager',
    // R3 — Sysadmin (scoped to their assets)
    'sysadmin':  'sysadmin',
    // R4 — Telecom (scoped to telecom assets)
    'telecom':   'telecom',
    // R5 — Asset Owner (scoped to owned assets)
    'asset owner':  'asset_owner',
    'asset_owner':  'asset_owner',
    'initiator':    'asset_owner',
  };
  return aliases[text] || text.replace(/\s+/g, '_');
};

const authorize = (...roles) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: 'Authentication required' });
  const required = roles.map(normalizeRole);
  const current = normalizeRole(req.user.role);
  if (!required.includes(current)) {
    return res.status(403).json({ message: 'Insufficient permissions', required: roles, current: req.user.role });
  }
  next();
};

module.exports = { generateToken, verifyToken, authorize, JWT_SECRET, normalizeRole };
