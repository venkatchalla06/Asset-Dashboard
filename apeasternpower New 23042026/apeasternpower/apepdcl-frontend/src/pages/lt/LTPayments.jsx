import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard, CheckCircle, Clock, XCircle,
  Download, Search, TrendingUp, Calendar, RefreshCw, AlertTriangle
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Skeleton } from '../../components/ui/Skeleton';
import { formatCurrency, formatDate } from '../../lib/utils';

const STATUS_CFG = {
  '0300':  { label: 'Success', variant: 'success', icon: CheckCircle, key: 'success' },
  success: { label: 'Success', variant: 'success', icon: CheckCircle, key: 'success' },
  failed:  { label: 'Failed',  variant: 'danger',  icon: XCircle,     key: 'failed' },
  pending: { label: 'Pending', variant: 'warning', icon: Clock,       key: 'pending' },
};

export default function LTPayments() {
  const user = (() => { try { return JSON.parse(localStorage.getItem('apepdcl_user')); } catch { return null; } })();
  const scno = user?.scno || '';

  const [payments, setPayments] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [filter, setFilter]     = useState('all');
  const [error, setError]       = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    axiosInstance.get('/lt/payment-history', { params: scno ? { scno } : {} })
      .then(r => {
        if (r.data.success && Array.isArray(r.data.data)) {
          setPayments(r.data.data.map(row => ({
            txnId: row.TRXID || row.trxid || '',
            date: row.PAY_DATE || row.payDate || '',
            amount: parseFloat(row.AMOUNT || row.amount) || 0,
            gateway: row.PAY_GATEWAY || row.payGateway || 'Online',
            status: (row.STATUS === '0300' || row.status === '0300') ? 'success' : (row.STATUS || row.status || 'pending'),
            scno: scno,
            rcAmt: parseFloat(row.RC_AMT || 0),
            ccAmt: parseFloat(row.CC_AMT || 0),
            acdAmt: parseFloat(row.ACD_AMT || 0),
          })));
        } else {
          setPayments([]);
        }
      })
      .catch(() => {
        setError('Unable to load payment history.');
        setPayments([]);
      })
      .finally(() => setLoading(false));
  }, [scno]);

  const visible = payments
    .filter(p => filter === 'all' || p.status === filter)
    .filter(p => !search || p.txnId.toLowerCase().includes(search.toLowerCase()) || p.gateway.toLowerCase().includes(search.toLowerCase()));

  const totalPaid = payments.filter(p => p.status === 'success').reduce((s, p) => s + p.amount, 0);
  const successCount = payments.filter(p => p.status === 'success').length;

  // Build trend data from actual payments
  const trendData = (() => {
    const monthMap = {};
    payments.filter(p => p.status === 'success').forEach(p => {
      const d = new Date(p.date);
      const key = d.toLocaleDateString('en-US', { month: 'short' });
      monthMap[key] = (monthMap[key] || 0) + p.amount;
    });
    return Object.entries(monthMap).slice(0, 6).map(([month, amount]) => ({ month, amount }));
  })();

  return (
    <div className="p-6 space-y-6">

      {/* Summary + chart row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* KPIs */}
        <div className="space-y-4">
          {[
            { label: 'Total Paid', value: formatCurrency(totalPaid), icon: TrendingUp, color: 'text-success-600 bg-success-50' },
            { label: 'Successful Transactions', value: `${successCount} payments`, icon: CheckCircle, color: 'text-brand-600 bg-brand-50' },
            { label: 'Last Payment',  value: payments[0] ? formatDate(payments[0].date) : '—', icon: Calendar, color: 'text-neutral-600 bg-neutral-100' },
          ].map(({ label, value, icon: Icon, color }) => (
            <Card key={label}>
              <CardBody className="flex items-center gap-4 py-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-xs text-neutral-400">{label}</p>
                  <p className="text-sm font-semibold text-neutral-900 tabular-nums">{loading ? '—' : value}</p>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        {/* Trend chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Payment Trend</CardTitle>
            <p className="text-xs text-neutral-500 mt-0.5">Monthly bill payments</p>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={trendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="payGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#1D6AB8" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#1D6AB8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false}
                  tickFormatter={v => `₹${(v / 1000).toFixed(1)}k`} />
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12, border: '1px solid #E5E7EB' }}
                  formatter={v => [formatCurrency(v), 'Paid']} />
                <Area type="monotone" dataKey="amount" stroke="#1D6AB8" strokeWidth={2}
                  fill="url(#payGrad)" dot={{ fill: '#1D6AB8', r: 3 }} activeDot={{ r: 5 }} />
              </AreaChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      {/* Error state */}
      {error && (
        <div className="flex items-center gap-3 p-4 bg-danger-50 border border-danger-200 rounded-xl text-danger-700 text-sm">
          <AlertTriangle size={16} className="flex-shrink-0" /> {error}
        </div>
      )}

      {/* Transactions table */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <CardTitle>Transaction History</CardTitle>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Txn ID / gateway…"
                className="pl-8 pr-3 h-9 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 w-44" />
            </div>
            {['all', 'success', 'failed'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                  filter === f ? 'bg-brand-600 text-white' : 'bg-white border border-neutral-200 text-neutral-600 hover:border-neutral-400'
                }`}>
                {f}
              </button>
            ))}
          </div>
        </CardHeader>
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-5 space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-100 bg-neutral-50">
                  {['Transaction ID', 'Date', 'Amount', 'Gateway', 'RC Amt', 'Status', ''].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide text-neutral-400">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map(p => {
                  const cfg = STATUS_CFG[p.status] || STATUS_CFG.pending;
                  const StatusIcon = cfg.icon;
                  return (
                    <tr key={p.txnId} className="border-b border-neutral-50 hover:bg-neutral-50 transition-colors">
                      <td className="px-5 py-3.5">
                        <p className="font-mono text-xs text-neutral-800">{p.txnId}</p>
                      </td>
                      <td className="px-5 py-3.5 text-neutral-500 text-xs">{formatDate(p.date)}</td>
                      <td className="px-5 py-3.5 font-semibold text-neutral-900 tabular-nums">{formatCurrency(p.amount)}</td>
                      <td className="px-5 py-3.5 text-neutral-600 text-xs">{p.gateway}</td>
                      <td className="px-5 py-3.5 text-neutral-600 text-xs tabular-nums">{formatCurrency(p.rcAmt)}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <StatusIcon size={12} className={p.status === 'success' ? 'text-success-600' : p.status === 'failed' ? 'text-danger-600' : 'text-warning-600'} />
                          <Badge variant={cfg.variant}>{cfg.label}</Badge>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        {p.status === 'success' && (
                          <button className="p-1.5 rounded-lg border border-neutral-200 text-neutral-400 hover:text-neutral-600 hover:border-neutral-400 transition-colors">
                            <Download size={13} />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-12 text-center text-neutral-400 text-sm">
                      No transactions found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </Card>
    </div>
  );
}
