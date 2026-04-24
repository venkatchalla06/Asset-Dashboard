import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard, CheckCircle, Clock, XCircle,
  Download, Search, TrendingUp, Calendar, RefreshCw
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Skeleton } from '../../components/ui/Skeleton';
import { formatCurrency, formatDate } from '../../lib/utils';
import axiosInstance from '../../api/axiosInstance';

const MOCK_PAYMENTS = [
  { txnId: 'HTX98231', date: '2025-12-03', amount: 284500, gateway: 'BillDesk',     status: 'success', billRef: 'HT/2025/NOV/001' },
  { txnId: 'HTX87644', date: '2025-11-04', amount: 271200, gateway: 'SBI ePay',     status: 'success', billRef: 'HT/2025/OCT/001' },
  { txnId: 'HTX76543', date: '2025-10-02', amount: 295800, gateway: 'PayU Money',   status: 'success', billRef: 'HT/2025/SEP/001' },
  { txnId: 'HTX65432', date: '2025-09-04', amount: 268000, gateway: 'BillDesk',     status: 'success', billRef: 'HT/2025/AUG/001' },
  { txnId: 'HTX54321', date: '2025-08-03', amount: 312400, gateway: 'Federal Bank', status: 'success', billRef: 'HT/2025/JUL/001' },
  { txnId: 'HTX43210', date: '2025-07-31', amount: 312400, gateway: 'PayU Money',   status: 'failed',  billRef: 'HT/2025/JUL/001', reason: 'Bank timeout' },
];

const TREND_DATA = [
  { month: 'Jul', amount: 312400 }, { month: 'Aug', amount: 268000 },
  { month: 'Sep', amount: 295800 }, { month: 'Oct', amount: 271200 },
  { month: 'Nov', amount: 284500 }, { month: 'Dec', amount: 0 },
];

const STATUS_CFG = {
  success: { label: 'Success', variant: 'success', icon: CheckCircle },
  failed:  { label: 'Failed',  variant: 'danger',  icon: XCircle },
  pending: { label: 'Pending', variant: 'warning', icon: Clock },
};

export default function HTPayments() {
  const user = (() => { try { return JSON.parse(localStorage.getItem('apepdcl_user')); } catch { return null; } })();
  const scno = user?.scno || '';

  const [payments, setPayments] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [filter, setFilter]     = useState('all');

  useEffect(() => {
    axiosInstance.post('/ht/payment-info', { scno })
      .then(r => setPayments(r.data.success ? r.data.data : MOCK_PAYMENTS))
      .catch(() => setPayments(MOCK_PAYMENTS))
      .finally(() => setLoading(false));
  }, [scno]);

  const visible = payments
    .filter(p => filter === 'all' || p.status === filter)
    .filter(p => !search ||
      p.txnId.toLowerCase().includes(search.toLowerCase()) ||
      p.gateway?.toLowerCase().includes(search.toLowerCase())
    );

  const totalPaid    = payments.filter(p => p.status === 'success').reduce((s, p) => s + p.amount, 0);
  const successCount = payments.filter(p => p.status === 'success').length;
  const lastSuccess  = payments.find(p => p.status === 'success');

  return (
    <div className="p-6 space-y-6">

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Summary cards */}
        <div className="space-y-4">
          {[
            { label: 'Total Paid (6 months)', value: formatCurrency(totalPaid), icon: TrendingUp, color: 'text-warning-600 bg-warning-50' },
            { label: 'Successful Transactions', value: successCount.toString(), icon: CheckCircle, color: 'text-success-600 bg-success-50' },
            { label: 'Last Payment', value: lastSuccess ? formatCurrency(lastSuccess.amount) : '—', icon: Calendar, color: 'text-brand-600 bg-brand-50' },
          ].map(({ label, value, icon: Icon, color }) => (
            <Card key={label}>
              <CardBody className="flex items-center gap-4 py-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-xs text-neutral-400">{label}</p>
                  <p className="text-base font-semibold text-neutral-900 tabular-nums">{loading ? '—' : value}</p>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        {/* Payment trend chart */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex items-center justify-between">
            <div>
              <CardTitle>Payment Trend</CardTitle>
              <p className="text-xs text-neutral-500 mt-0.5">Monthly payment amounts (₹)</p>
            </div>
            <Calendar size={16} className="text-neutral-400" />
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={TREND_DATA} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="htPayGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D97706" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#D97706" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false}
                  tickFormatter={v => v ? `${(v / 1000).toFixed(0)}k` : '0'} />
                <Tooltip formatter={v => [formatCurrency(v), 'Amount']}
                  contentStyle={{ borderRadius: 8, fontSize: 12, border: '1px solid #E5E7EB' }} />
                <Area type="monotone" dataKey="amount" stroke="#D97706" strokeWidth={2}
                  fill="url(#htPayGrad)" dot={false} activeDot={{ r: 4, fill: '#D97706' }} />
              </AreaChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      {/* Transactions table */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <CardTitle>Transaction History</CardTitle>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search…"
                className="pl-8 pr-3 h-9 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-warning-500 w-36" />
            </div>
            {['all', 'success', 'failed', 'pending'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 h-9 rounded-lg text-xs font-medium capitalize transition-colors ${
                  filter === f ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}>{f}</button>
            ))}
          </div>
        </CardHeader>
        <CardBody className="p-0">
          {loading ? (
            <div className="p-6 space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : visible.length === 0 ? (
            <div className="py-16 text-center">
              <CreditCard size={32} className="text-neutral-200 mx-auto mb-3" />
              <p className="text-sm text-neutral-400">No transactions found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-neutral-100">
                    {['Transaction ID', 'Bill Reference', 'Date', 'Gateway', 'Amount', 'Status', ''].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-medium text-neutral-500 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-50">
                  {visible.map(p => {
                    const cfg = STATUS_CFG[p.status] || STATUS_CFG.pending;
                    const Icon = cfg.icon;
                    return (
                      <tr key={p.txnId} className="hover:bg-neutral-50 transition-colors">
                        <td className="px-5 py-3.5 font-mono text-xs text-neutral-700 font-medium">{p.txnId}</td>
                        <td className="px-5 py-3.5 text-neutral-600 whitespace-nowrap">{p.billRef || '—'}</td>
                        <td className="px-5 py-3.5 text-neutral-500 whitespace-nowrap">{formatDate(p.date)}</td>
                        <td className="px-5 py-3.5 text-neutral-600 whitespace-nowrap">{p.gateway || '—'}</td>
                        <td className="px-5 py-3.5 font-semibold text-neutral-900 whitespace-nowrap tabular-nums">{formatCurrency(p.amount)}</td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <Badge variant={cfg.variant} dot>{cfg.label}</Badge>
                        </td>
                        <td className="px-5 py-3.5">
                          {p.status === 'success' && (
                            <button className="p-1.5 rounded-lg hover:bg-neutral-100 text-neutral-400 hover:text-neutral-600 transition-colors">
                              <Download size={13} />
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
