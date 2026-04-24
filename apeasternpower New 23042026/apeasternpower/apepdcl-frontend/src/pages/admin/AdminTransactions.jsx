import React, { useState } from 'react';
import {
  CreditCard, Search, Download, CheckCircle, XCircle,
  Clock, TrendingUp, RefreshCw, Filter
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { formatCurrency, formatDate } from '../../lib/utils';

const MOCK_TXN = [
  { txnId: 'TXN20251228001', date: '2025-12-28 09:14', amount: 2840, gateway: 'PayU',     scno: 'VJA0001234567', name: 'Ravi Kumar',     status: 'success', type: 'Bill Payment' },
  { txnId: 'TXN20251228002', date: '2025-12-28 09:32', amount: 284500, gateway: 'SBI',   scno: 'HT001234',      name: 'Sai Industries', status: 'success', type: 'HT Bill Payment' },
  { txnId: 'TXN20251228003', date: '2025-12-28 10:05', amount: 1920, gateway: 'BillDesk', scno: 'VZM0005678901', name: 'Lakshmi Devi',  status: 'failed',  type: 'Bill Payment', reason: 'Bank timeout' },
  { txnId: 'TXN20251228004', date: '2025-12-28 10:45', amount: 3210, gateway: 'Paytm',   scno: 'SKL0009876543', name: 'Prasad Rao',    status: 'success', type: 'Bill Payment' },
  { txnId: 'TXN20251228005', date: '2025-12-28 11:20', amount: 5600, gateway: 'Federal', scno: 'EGL0001112233', name: 'Venkata Rao',   status: 'pending', type: 'Bill Payment' },
  { txnId: 'TXN20251228006', date: '2025-12-28 12:01', amount: 18200, gateway: 'PhiCommerce', scno: 'KKD0004455667', name: 'Sri Rama Motors', status: 'success', type: 'Bill Payment' },
  { txnId: 'TXN20251228007', date: '2025-12-28 12:55', amount: 3050, gateway: 'BOB',     scno: 'VSP0007788990', name: 'K. Satyanarayana', status: 'success', type: 'Bill Payment' },
];

const DAILY_DATA = [
  { day: 'Mon', collections: 1240000, txns: 412 },
  { day: 'Tue', collections: 1580000, txns: 523 },
  { day: 'Wed', collections: 1120000, txns: 374 },
  { day: 'Thu', collections: 1890000, txns: 630 },
  { day: 'Fri', collections: 2100000, txns: 700 },
  { day: 'Sat', collections: 2450000, txns: 815 },
  { day: 'Sun', collections: 980000,  txns: 327 },
];

const GATEWAY_COLORS = { PayU: '#1D6AB8', SBI: '#16A34A', BillDesk: '#D97706', Paytm: '#8B5CF6', Federal: '#DC2626', PhiCommerce: '#0891B2', BOB: '#EA580C' };

export default function AdminTransactions() {
  const [search, setSearch]     = useState('');
  const [gateway, setGateway]   = useState('all');
  const [status, setStatus]     = useState('all');
  const [dateRange, setDateRange] = useState('today');

  const visible = MOCK_TXN
    .filter(t => gateway === 'all' || t.gateway === gateway)
    .filter(t => status  === 'all' || t.status  === status)
    .filter(t => !search || t.txnId.toLowerCase().includes(search.toLowerCase()) ||
      t.scno.toLowerCase().includes(search.toLowerCase()) ||
      t.name.toLowerCase().includes(search.toLowerCase()));

  const totalToday = MOCK_TXN.filter(t => t.status === 'success').reduce((s, t) => s + t.amount, 0);
  const successRate = Math.round(MOCK_TXN.filter(t => t.status === 'success').length / MOCK_TXN.length * 100);

  const tooltipStyle = { borderRadius: 8, fontSize: 12, border: '1px solid #E5E7EB' };

  return (
    <div className="p-6 space-y-6">

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Today's Collections", value: formatCurrency(totalToday), sub: `${MOCK_TXN.length} transactions`, color: 'bg-success-600 text-white' },
          { label: 'Success Rate',         value: `${successRate}%`,          sub: 'Payment success',               color: 'bg-brand-600 text-white' },
          { label: 'Pending Verification', value: `${MOCK_TXN.filter(t => t.status === 'pending').length}`, sub: 'Awaiting confirmation', color: 'bg-warning-50 text-warning-700 border border-warning-100' },
          { label: 'Failed Today',          value: `${MOCK_TXN.filter(t => t.status === 'failed').length}`,  sub: 'Require attention',     color: 'bg-danger-50 text-danger-700 border border-danger-100' },
        ].map(({ label, value, sub, color }) => (
          <div key={label} className={`rounded-2xl p-5 ${color}`}>
            <p className="text-xs opacity-70 mb-1">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-xs opacity-60 mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      {/* Weekly chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Collections</CardTitle>
            <p className="text-xs text-neutral-500 mt-0.5">Daily payment volume (₹)</p>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={DAILY_DATA} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="colGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1D6AB8" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#1D6AB8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false}
                  tickFormatter={v => `₹${(v / 100000).toFixed(1)}L`} />
                <Tooltip contentStyle={tooltipStyle} formatter={v => [formatCurrency(v), 'Collections']} />
                <Area type="monotone" dataKey="collections" stroke="#1D6AB8" strokeWidth={2}
                  fill="url(#colGrad)" dot={{ fill: '#1D6AB8', r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Daily Transactions</CardTitle>
            <p className="text-xs text-neutral-500 mt-0.5">Number of transactions per day</p>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={DAILY_DATA} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} formatter={v => [v, 'Transactions']} />
                <Bar dataKey="txns" fill="#0F2744" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      {/* Transactions table */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <CardTitle>Recent Transactions</CardTitle>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="TxnID / SCNO / name…"
                className="pl-8 pr-3 h-9 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 w-52" />
            </div>
            <select value={gateway} onChange={e => setGateway(e.target.value)}
              className="h-9 px-3 rounded-lg border border-neutral-200 text-sm bg-white text-neutral-700 focus:outline-none">
              <option value="all">All Gateways</option>
              {['PayU', 'SBI', 'BillDesk', 'Paytm', 'Federal', 'PhiCommerce', 'BOB'].map(g =>
                <option key={g}>{g}</option>)}
            </select>
            <select value={status} onChange={e => setStatus(e.target.value)}
              className="h-9 px-3 rounded-lg border border-neutral-200 text-sm bg-white text-neutral-700 focus:outline-none">
              <option value="all">All Status</option>
              <option value="success">Success</option>
              <option value="failed">Failed</option>
              <option value="pending">Pending</option>
            </select>
            <button className="flex items-center gap-1.5 h-9 px-4 border border-neutral-200 rounded-lg text-sm text-neutral-600 hover:border-neutral-400 transition-colors">
              <Download size={13} /> Export
            </button>
          </div>
        </CardHeader>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-100 bg-neutral-50">
                {['Transaction ID', 'Date & Time', 'Consumer / SCNO', 'Amount', 'Gateway', 'Type', 'Status'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide text-neutral-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map(t => (
                <tr key={t.txnId} className="border-b border-neutral-50 hover:bg-neutral-50 transition-colors">
                  <td className="px-5 py-3.5 font-mono text-xs text-neutral-800">{t.txnId}</td>
                  <td className="px-5 py-3.5 text-neutral-500 text-xs whitespace-nowrap">{t.date}</td>
                  <td className="px-5 py-3.5">
                    <p className="text-sm font-medium text-neutral-800">{t.name}</p>
                    <p className="text-xs font-mono text-neutral-400">{t.scno}</p>
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-neutral-900 tabular-nums whitespace-nowrap">{formatCurrency(t.amount)}</td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium"
                      style={{ background: (GATEWAY_COLORS[t.gateway] || '#666') + '18', color: GATEWAY_COLORS[t.gateway] || '#666' }}>
                      {t.gateway}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-neutral-500 text-xs">{t.type}</td>
                  <td className="px-5 py-3.5">
                    <Badge variant={t.status === 'success' ? 'success' : t.status === 'failed' ? 'danger' : 'warning'} dot>
                      {t.status}
                    </Badge>
                    {t.reason && <p className="text-xs text-danger-500 mt-0.5">{t.reason}</p>}
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr><td colSpan={7} className="px-5 py-10 text-center text-neutral-400 text-sm">No transactions match the current filters</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-neutral-100 bg-neutral-50 flex justify-between text-xs text-neutral-400">
          <span>{visible.length} transactions shown</span>
          <button className="flex items-center gap-1 hover:text-neutral-600 transition-colors">
            <RefreshCw size={11} /> Refresh
          </button>
        </div>
      </Card>
    </div>
  );
}
