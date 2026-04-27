const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'apepdcl-soc-secret-change-in-production';

const generateToken = (user) => {
  return jwt.sign({
    id: user._id,
    username: user.username,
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

const authorize = (...roles) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: 'Authentication required' });
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: 'Insufficient permissions', required: roles, current: req.user.role });
  }
  next();
};

module.exports = { generateToken, verifyToken, authorize, JWT_SECRET };
