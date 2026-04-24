import React, { useState } from 'react';
import {
  Users, Search, Filter, UserPlus, MoreVertical,
  CheckCircle, XCircle, Clock, Shield, Eye, Lock, Unlock
} from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { formatDate } from '../../lib/utils';

const MOCK_USERS = [
  { id: 1, username: 'VJA0001234567', name: 'Ravi Kumar',       type: 'LT',    status: 'active',   lastLogin: '2025-12-28', scno: 'VJA0001234567', circle: 'Visakhapatnam', registered: '2023-04-12' },
  { id: 2, username: 'HT001234',      name: 'Sai Industries',   type: 'HT',    status: 'active',   lastLogin: '2025-12-27', scno: 'HT001234',      circle: 'Visakhapatnam', registered: '2022-08-01' },
  { id: 3, username: 'VZM0005678901', name: 'Lakshmi Devi',     type: 'LT',    status: 'active',   lastLogin: '2025-12-25', scno: 'VZM0005678901', circle: 'Vizianagaram',  registered: '2024-01-15' },
  { id: 4, username: 'csc_vsp_01',    name: 'CSC Visakhapatnam', type: 'CSC',   status: 'active',   lastLogin: '2025-12-28', scno: null,            circle: 'Visakhapatnam', registered: '2021-06-20' },
  { id: 5, username: 'SKL0009876543', name: 'Prasad Rao',       type: 'LT',    status: 'locked',   lastLogin: '2025-11-10', scno: 'SKL0009876543', circle: 'Srikakulam',    registered: '2023-09-03' },
  { id: 6, username: 'ddo_egz_02',    name: 'DDO East Godavari', type: 'DDO',   status: 'active',   lastLogin: '2025-12-26', scno: null,            circle: 'East Godavari', registered: '2022-03-11' },
  { id: 7, username: 'EGL0001112233', name: 'Venkata Rao',      type: 'LT',    status: 'inactive', lastLogin: '2025-08-05', scno: 'EGL0001112233', circle: 'Eluru',         registered: '2023-12-01' },
  { id: 8, username: 'admin_vzm',     name: 'Vizianagaram Admin', type: 'ADMIN', status: 'active',  lastLogin: '2025-12-28', scno: null,            circle: 'Vizianagaram',  registered: '2020-01-01' },
];

const TYPE_CFG = {
  LT:    { variant: 'brand',   label: 'LT Consumer' },
  HT:    { variant: 'warning', label: 'HT Consumer' },
  CSC:   { variant: 'success', label: 'CSC Operator' },
  DDO:   { variant: 'neutral', label: 'DDO' },
  ADMIN: { variant: 'danger',  label: 'Admin' },
};

const STATUS_CFG = {
  active:   { variant: 'success', icon: CheckCircle },
  locked:   { variant: 'danger',  icon: Lock },
  inactive: { variant: 'neutral', icon: Clock },
};

const CIRCLES = ['All Circles', 'Visakhapatnam', 'Vizianagaram', 'Srikakulam', 'East Godavari', 'Eluru'];

export default function AdminUsers() {
  const [search, setSearch]   = useState('');
  const [typeFilter, setType] = useState('all');
  const [circleFilter, setCircle] = useState('All Circles');
  const [selected, setSelected] = useState(new Set());

  const visible = MOCK_USERS.filter(u => {
    const matchSearch = !search || u.username.toLowerCase().includes(search.toLowerCase()) ||
      u.name.toLowerCase().includes(search.toLowerCase());
    const matchType   = typeFilter === 'all' || u.type === typeFilter;
    const matchCircle = circleFilter === 'All Circles' || u.circle === circleFilter;
    return matchSearch && matchType && matchCircle;
  });

  function toggleAll() {
    if (selected.size === visible.length) setSelected(new Set());
    else setSelected(new Set(visible.map(u => u.id)));
  }

  const counts = MOCK_USERS.reduce((acc, u) => {
    acc[u.type] = (acc[u.type] || 0) + 1;
    acc.total = (acc.total || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="p-6 space-y-6">

      {/* Summary tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {[
          { label: 'Total Users', value: counts.total || 0, color: 'bg-neutral-900 text-white' },
          { label: 'LT Consumers', value: counts.LT || 0, color: 'bg-brand-50 text-brand-700' },
          { label: 'HT Consumers', value: counts.HT || 0, color: 'bg-warning-50 text-warning-700' },
          { label: 'CSC / DDO',    value: (counts.CSC || 0) + (counts.DDO || 0), color: 'bg-success-50 text-success-700' },
          { label: 'Admins',       value: counts.ADMIN || 0, color: 'bg-danger-50 text-danger-700' },
        ].map(({ label, value, color }) => (
          <div key={label} className={`${color} rounded-xl p-4 text-center`}>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-xs mt-0.5 opacity-70">{label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <CardTitle>User Management</CardTitle>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search users…"
                className="pl-8 pr-3 h-9 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 w-44" />
            </div>
            <select value={typeFilter} onChange={e => setType(e.target.value)}
              className="h-9 px-3 rounded-lg border border-neutral-200 text-sm text-neutral-700 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500">
              <option value="all">All Types</option>
              {Object.keys(TYPE_CFG).map(t => <option key={t} value={t}>{TYPE_CFG[t].label}</option>)}
            </select>
            <select value={circleFilter} onChange={e => setCircle(e.target.value)}
              className="h-9 px-3 rounded-lg border border-neutral-200 text-sm text-neutral-700 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500">
              {CIRCLES.map(c => <option key={c}>{c}</option>)}
            </select>
            <button className="flex items-center gap-1.5 h-9 px-4 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-medium transition-colors">
              <UserPlus size={14} /> Add User
            </button>
          </div>
        </CardHeader>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-100 bg-neutral-50">
                <th className="px-4 py-3 w-10">
                  <input type="checkbox" checked={selected.size === visible.length && visible.length > 0}
                    onChange={toggleAll}
                    className="rounded border-neutral-300 text-brand-600 focus:ring-brand-500" />
                </th>
                {['User / SCNO', 'Name', 'Type', 'Circle', 'Last Login', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wide text-neutral-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map(u => {
                const typeCfg   = TYPE_CFG[u.type] || TYPE_CFG.LT;
                const statusCfg = STATUS_CFG[u.status] || STATUS_CFG.inactive;
                const StatusIcon = statusCfg.icon;
                return (
                  <tr key={u.id} className={`border-b border-neutral-50 hover:bg-neutral-50 transition-colors ${selected.has(u.id) ? 'bg-brand-50' : ''}`}>
                    <td className="px-4 py-3">
                      <input type="checkbox" checked={selected.has(u.id)}
                        onChange={() => setSelected(s => { const n = new Set(s); n.has(u.id) ? n.delete(u.id) : n.add(u.id); return n; })}
                        className="rounded border-neutral-300 text-brand-600 focus:ring-brand-500" />
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-mono text-xs text-neutral-800">{u.username}</p>
                      {u.scno && <p className="text-xs text-neutral-400 mt-0.5">{u.scno}</p>}
                    </td>
                    <td className="px-4 py-3 font-medium text-neutral-800">{u.name}</td>
                    <td className="px-4 py-3"><Badge variant={typeCfg.variant}>{typeCfg.label}</Badge></td>
                    <td className="px-4 py-3 text-neutral-500 text-xs">{u.circle}</td>
                    <td className="px-4 py-3 text-neutral-400 text-xs">{formatDate(u.lastLogin)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <StatusIcon size={12} className={u.status === 'active' ? 'text-success-600' : u.status === 'locked' ? 'text-danger-600' : 'text-neutral-400'} />
                        <Badge variant={statusCfg.variant} className="capitalize">{u.status}</Badge>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button title="View" className="p-1.5 rounded hover:bg-neutral-100 text-neutral-400 hover:text-brand-600 transition-colors">
                          <Eye size={13} />
                        </button>
                        <button title={u.status === 'locked' ? 'Unlock' : 'Lock'} className="p-1.5 rounded hover:bg-neutral-100 text-neutral-400 hover:text-warning-600 transition-colors">
                          {u.status === 'locked' ? <Unlock size={13} /> : <Lock size={13} />}
                        </button>
                        <button title="More" className="p-1.5 rounded hover:bg-neutral-100 text-neutral-400 transition-colors">
                          <MoreVertical size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-neutral-400 text-sm">
                    <Users size={28} className="mx-auto mb-2 opacity-30" />
                    No users match the current filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-neutral-100 bg-neutral-50 flex items-center justify-between text-xs text-neutral-400">
          <span>{selected.size > 0 ? `${selected.size} selected` : `${visible.length} of ${MOCK_USERS.length} users`}</span>
          <span>Page 1 of 1</span>
        </div>
      </Card>
    </div>
  );
}
