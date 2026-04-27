// filepath: backend/src/middleware/auditLogger.js
const { pool } = require('../config/db');

// Create audit log entry
const createAuditLog = async (data) => {
  try {
    const result = await pool.query(
      `INSERT INTO audit_logs (
        action, entity_type, entity_id, user_id, username, user_role,
        ip_address, user_agent, old_values, new_values, description, metadata
      ) VALUES (
        $1, $2, $3, $4, $5, $6,
        $7, $8, $9::jsonb, $10::jsonb, $11, $12::jsonb
      )
      RETURNING *`,
      [
        data.action,
        data.entityType,
        data.entityId,
        data.userId || null,
        data.username || 'system',
        data.userRole || 'System',
        data.ipAddress || null,
        data.userAgent || null,
        JSON.stringify(data.oldValues ?? null),
        JSON.stringify(data.newValues ?? null),
        data.description || '',
        JSON.stringify(data.metadata || {}),
      ]
    );
    return result.rows[0];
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
            entityId: response._id || response.id || req.params.id || 'N/A',
            userId: user._id || user.id || null,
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