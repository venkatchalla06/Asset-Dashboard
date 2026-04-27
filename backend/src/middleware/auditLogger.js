// filepath: backend/src/middleware/auditLogger.js
const AuditLog = require('../models/AuditLog');

// Create audit log entry
const createAuditLog = async (data) => {
  try {
    const auditLog = new AuditLog(data);
    await auditLog.save();
    return auditLog;
  } catch (error) {
    console.error('Audit log error:', error);
    // Don't throw error - audit logging should not break main flow
  }
};

// Middleware to auto-log actions
const auditMiddleware = (action, entityType) => {
  return async (req, res, next) => {
    // Store original send function
    const originalSend = res.send;
    
    res.send = async function(body) {
      try {
        const response = typeof body === 'string' ? JSON.parse(body) : body;
        
        // Only log successful operations
        if (res.statusCode >= 200 && res.statusCode < 300) {
          const user = req.user || { _id: 'system', username: 'system', role: 'System' };
          
          await createAuditLog({
            action: action,
            entityType: entityType,
            entityId: response._id || req.params.id || 'N/A',
            userId: user._id,
            username: user.username,
            userRole: user.role,
            ipAddress: req.ip || req.connection.remoteAddress,
            userAgent: req.get('user-agent'),
            description: `${action} performed on ${entityType}`,
            newValues: response
          });
        }
      } catch (error) {
        console.error('Audit middleware error:', error);
      }
      
      return originalSend.call(this, body);
    };
    
    next();
  };
};

module.exports = {
  createAuditLog,
  auditMiddleware
};