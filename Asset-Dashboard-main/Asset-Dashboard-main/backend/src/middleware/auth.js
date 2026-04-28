const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'apepdcl-soc-secret-change-in-production';

const generateToken = (user) => {
  return jwt.sign({
    id: user._id,
    username: user.username,
    email: user.email,
    role: user.role,
    firstName: user.firstName,
    lastName: user.lastName,
    vlanZones: user.vlanZones,
    dataCentres: user.dataCentres,
  }, JWT_SECRET, { expiresIn: '12h' });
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
    'security analyst': 'security_analyst',
    'soc analyst': 'soc_analyst',
    'system admin': 'admin',
    'dee/it': 'admin',
    'aee/it': 'security_analyst',
    'team lead': 'soc_analyst',
    'ciso': 'ciso',
    'auditor': 'auditor',
    'initiator': 'initiator',
    'asset owner': 'asset_owner',
    'asset_owner': 'asset_owner',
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
