const bcrypt = require('bcryptjs');
const { pool } = require('../config/db');
const { generateToken } = require('../middleware/auth');
const { createAuditLog } = require('../middleware/auditLogger');

const mapUser = (row) => ({
  id: row.id,
  _id: row.id,
  username: row.username,
  email: row.email,
  role: row.role,
  firstName: row.first_name,
  lastName: row.last_name,
  designation: row.designation,
  department: row.department,
  mobile: row.mobile,
  vlanZones: row.vlan_zones || [],
  dataCentres: row.data_centres || [],
  isActive: row.is_active,
  lastLogin: row.last_login,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const register = async (req, res) => {
  try {
    const { username, email, password, role, firstName, lastName, designation, department, mobile, vlanZones, dataCentres } = req.body;
    const existing = await pool.query(
      'SELECT id FROM users WHERE username = $1 OR email = $2 LIMIT 1',
      [String(username).toLowerCase(), String(email).toLowerCase()]
    );
    if (existing.rows.length) return res.status(400).json({ success: false, message: 'User already exists' });

    const passwordHash = await bcrypt.hash(password, 10);
    const created = await pool.query(
      `INSERT INTO users (
        username, email, password_hash, role, first_name, last_name,
        designation, department, mobile, vlan_zones, data_centres
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11::jsonb)
      RETURNING *`,
      [
        String(username).toLowerCase(),
        String(email).toLowerCase(),
        passwordHash,
        role || 'Initiator',
        firstName || '',
        lastName || '',
        designation || null,
        department || null,
        mobile || null,
        JSON.stringify(vlanZones || []),
        JSON.stringify(dataCentres || []),
      ]
    );
    const user = mapUser(created.rows[0]);

    await createAuditLog({
      action: 'USER_CREATED', entityType: 'User', entityId: user.id,
      userId: req.user?.id, username: req.user?.username, userRole: req.user?.role,
      ipAddress: req.ip, description: `Created user ${user.username} with role ${user.role}`
    });

    res.status(201).json({ success: true, data: { id: user.id, username: user.username, role: user.role } });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const identifierRaw = (username || email || '').toString().trim().toLowerCase();
    const result = await pool.query(
      'SELECT * FROM users WHERE username = $1 OR email = $1 LIMIT 1',
      [identifierRaw]
    );
    const userRow = result.rows[0];
    const valid = userRow ? await bcrypt.compare(password, userRow.password_hash) : false;

    if (!userRow || !valid) {
      await createAuditLog({
        action: 'LOGIN_FAILED', entityType: 'User', entityId: identifierRaw || 'unknown',
        userId: null, username: identifierRaw || 'unknown', userRole: 'Unknown', ipAddress: req.ip,
        description: `Failed login for ${identifierRaw || 'unknown'}`
      });
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    if (!userRow.is_active) return res.status(401).json({ success: false, message: 'Account disabled' });

    const updated = await pool.query(
      'UPDATE users SET last_login = NOW(), updated_at = NOW() WHERE id = $1 RETURNING *',
      [userRow.id]
    );
    const user = mapUser(updated.rows[0]);
    const owned = await pool.query(
      `SELECT id FROM assets
       WHERE owner_email = $1
          OR secondary_owner_email = $1
          OR ($2::text IS NOT NULL AND business_unit = $2)`,
      [user.email, user.department || null]
    );
    user.ownedAssetIds = owned.rows.map((r) => r.id);

    const token = generateToken(user);

    await createAuditLog({
      action: 'USER_LOGIN', entityType: 'User', entityId: user.id,
      userId: user.id, username: user.username, userRole: user.role,
      ipAddress: req.ip, description: `${user.username} logged in`
    });

    res.json({
      success: true,
      data: {
        user: {
          id: user.id, username: user.username, email: user.email,
          role: user.role, firstName: user.firstName, lastName: user.lastName,
          designation: user.designation, department: user.department,
          ownedAssetIds: user.ownedAssetIds,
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
    const result = await pool.query('SELECT * FROM users WHERE id = $1 LIMIT 1', [req.user.id]);
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: mapUser(result.rows[0]) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, designation, department, mobile } = req.body;
    const result = await pool.query(
      `UPDATE users
       SET first_name = $1, last_name = $2, designation = $3, department = $4, mobile = $5, updated_at = NOW()
       WHERE id = $6
       RETURNING *`,
      [firstName || '', lastName || '', designation || null, department || null, mobile || null, req.user.id]
    );
    res.json({ success: true, data: mapUser(result.rows[0]) });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const result = await pool.query('SELECT * FROM users WHERE id = $1 LIMIT 1', [req.user.id]);
    const userRow = result.rows[0];
    if (!userRow || !(await bcrypt.compare(currentPassword, userRow.password_hash))) {
      return res.status(400).json({ success: false, message: 'Current password incorrect' });
    }
    const newHash = await bcrypt.hash(newPassword, 10);
    await pool.query('UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2', [newHash, req.user.id]);
    res.json({ success: true, message: 'Password changed' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const getUsers = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users ORDER BY role ASC, username ASC');
    res.json({ success: true, data: result.rows.map(mapUser) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { role, vlanZones, dataCentres, isActive } = req.body;
    const result = await pool.query(
      `UPDATE users
       SET role = $1,
           vlan_zones = COALESCE($2::jsonb, vlan_zones),
           data_centres = COALESCE($3::jsonb, data_centres),
           is_active = COALESCE($4, is_active),
           updated_at = NOW()
       WHERE id = $5
       RETURNING *`,
      [
        role,
        vlanZones ? JSON.stringify(vlanZones) : null,
        dataCentres ? JSON.stringify(dataCentres) : null,
        typeof isActive === 'boolean' ? isActive : null,
        req.params.id
      ]
    );
    if (!result.rows.length) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: mapUser(result.rows[0]) });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

module.exports = { register, login, getMe, updateProfile, changePassword, getUsers, updateUser };
