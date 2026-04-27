'use strict';

const { generateToken } = require('../../middleware/auth');

// Pre-built mock user rows (password_hash = bcrypt of "password123")
const MOCK_USERS = {
  admin: {
    id: 'uuid-admin-001',
    username: 'sysadmin',
    email: 'admin@apepdcl.com',
    password_hash: '$2b$10$abcdefghijklmnopqrstuuVpJm6MqDXPaFnhXC5oXzfIkzTUFMaXi',
    role: 'System Admin',
    first_name: 'System',
    last_name: 'Admin',
    designation: 'IT Manager',
    department: 'IT',
    mobile: null,
    vlan_zones: [],
    data_centres: [],
    is_active: true,
    last_login: null,
    created_at: new Date('2024-01-01'),
    updated_at: new Date('2024-01-01'),
  },
  analyst: {
    id: 'uuid-analyst-001',
    username: 'analyst1',
    email: 'analyst@apepdcl.com',
    password_hash: '$2b$10$abcdefghijklmnopqrstuuVpJm6MqDXPaFnhXC5oXzfIkzTUFMaXi',
    role: 'Security Analyst',
    first_name: 'Security',
    last_name: 'Analyst',
    designation: null,
    department: 'Security',
    mobile: null,
    vlan_zones: [],
    data_centres: [],
    is_active: true,
    last_login: null,
    created_at: new Date('2024-01-01'),
    updated_at: new Date('2024-01-01'),
  },
  auditor: {
    id: 'uuid-auditor-001',
    username: 'auditor1',
    email: 'auditor@apepdcl.com',
    password_hash: '$2b$10$abcdefghijklmnopqrstuuVpJm6MqDXPaFnhXC5oXzfIkzTUFMaXi',
    role: 'Auditor',
    first_name: 'John',
    last_name: 'Auditor',
    designation: null,
    department: 'Compliance',
    mobile: null,
    vlan_zones: [],
    data_centres: [],
    is_active: true,
    last_login: null,
    created_at: new Date('2024-01-01'),
    updated_at: new Date('2024-01-01'),
  },
  ciso: {
    id: 'uuid-ciso-001',
    username: 'ciso1',
    email: 'ciso@apepdcl.com',
    password_hash: '$2b$10$abcdefghijklmnopqrstuuVpJm6MqDXPaFnhXC5oXzfIkzTUFMaXi',
    role: 'CISO',
    first_name: 'Chief',
    last_name: 'CISO',
    designation: null,
    department: 'Security',
    mobile: null,
    vlan_zones: [],
    data_centres: [],
    is_active: true,
    last_login: null,
    created_at: new Date('2024-01-01'),
    updated_at: new Date('2024-01-01'),
  },
};

// Generate tokens for each role
const TOKENS = Object.fromEntries(
  Object.entries(MOCK_USERS).map(([k, u]) => [
    k,
    generateToken({ _id: u.id, username: u.username, role: u.role, vlanZones: [], dataCentres: [] }),
  ])
);

module.exports = { MOCK_USERS, TOKENS };
