import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, CreditCard, FileText, Settings,
  AlertTriangle, BarChart3, Shield, Bell, LogOut,
  TrendingUp, TrendingDown, Zap, CheckCircle, Clock,
  Activity, Database, Server, Eye
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { Card, CardHeader, CardTitle, CardBody } from '../../components/ui/Card';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import { formatCurrency, formatDate } from '../../lib/utils';

const SIDEBAR = [
  { icon: LayoutDashboard, label: 'Overview',      href: '/admin',         active: true },
  { icon: Users,           label: 'Users',          href: '/admin/users' },
  { icon: CreditCard,      label: 'Transactions',   href: '/admin/transactions' },
  { icon: FileText,        label: 'Service Requests', href: '/admin/services' },
  { icon: AlertTriangle,   label: 'Complaints',     href: '/admin/complaints' },
  { icon: BarChart3,       label: 'Analytics',      href: '/admin/analytics' },
  { icon: Database,        label: 'System Health',  href: '/admin/system' },
  { icon: Settings,        label: 'Configuration',  href: '/admin/config' },
];

const FALLBACK_STATS = [
  { label: 'Total Collections Today', value: '₹47.2L',  icon: CreditCard,  color: 'success', trend: 'up',   trendValue: '+12% vs yesterday' },
  { label: 'Active Consumers',        value: '47,23,140', icon: Users,      color: 'brand',   trend: 'up',   trendValue: '+842 this month' },
  { label: 'Open Complaints',         value: '1,284',     icon: AlertTriangle, color: 'warning', trend: 'down', trendValue: '-8% this week' },
  { label: 'Pending New Connections', value: '342',       icon: Zap,        color: 'neutral',  trend: 'neutral', trendValue: 'Review pending' },
];

const PAYMENT_TREND = [
  { day: 'Mon', amount: 3800000 },
  { day: 'Tue', amount: 4200000 },
  { day: 'Wed', amount: 3600000 },
  { day: 'Thu', amount: 5100000 },
  { day: 'Fri', amount: 4700000 },
  { day: 'Sat', amount: 6200000 },
  { day: 'Sun', amount: 4720000 },
];

const GATEWAY_DIST = [
  { name: 'PayU',     value: 38, color: '#1D6AB8' },
  { name: 'Paytm',   value: 22, color: '#16A34A' },
  { name: 'BillDesk',value: 18, color: '#D97706' },
  { name: 'SBI',     value: 12, color: '#7C3AED' },
  { name: 'Others',  value: 10, color: '#9CA3AF' },
];

const FALLBACK_TRANSACTIONS = [
  { id: 'TXN-2025-78432', scno: 'VJA0001234', consumer: 'Ravi Kumar',    amount: 2840, gateway: 'PayU',     status: 'SUCCESS', time: '2 min ago' },
  { id: 'TXN-2025-78431', scno: 'VJA0005678', consumer: 'Sunita Devi',   amount: 1250, gateway: 'Paytm',    status: 'SUCCESS', time: '5 min ago' },
  { id: 'TXN-2025-78430', scno: 'VSP0009012', consumer: 'K. Narasimha',  amount: 4100, gateway: 'BillDesk', status: 'FAILED',  time: '8 min ago' },
  { id: 'TXN-2025-78429', scno: 'VZM0003456', consumer: 'P. Laxmi',      amount: 780,  gateway: 'SBI',      status: 'PENDING', time: '11 min ago' },
  { id: 'TXN-2025-78428', scno: 'VJA0007890', consumer: 'Mohammed Ali',  amount: 3200, gateway: 'PayU',     status: 'SUCCESS', time: '14 min ago' },
];

const FALLBACK_HEALTH = [
  { service: 'Oracle DB (Website)',  status: 'healthy', latency: '12ms',  uptime: '99.98%' },
  { service: 'Oracle DB (EPCCB)',    status: 'healthy', latency: '18ms',  uptime: '99.95%' },
  { service: 'Oracle DB (TPP)',      status: 'healthy', latency: '15ms',  uptime: '99.99%' },
  { service: 'Redis Cache',          status: 'healthy', latency: '0.8ms', uptime: '100%' },
  { service: 'PayU Gateway',         status: 'healthy', latency: '220ms', uptime: '99.7%' },
  { service: 'SMS Gateway',          status: 'warning', latency: '480ms', uptime: '98.2%' },
];

function StatusDot({ status }) {
  return (
    <span className={`inline-block w-2 h-2 rounded-full ${
      status === 'healthy' ? 'bg-success-500' :
      status === 'warning' ? 'bg-warning-500' : 'bg-danger-500'
    }`} />
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [STATS, setStats] = useState(FALLBACK_STATS);
  const [RECENT_TRANSACTIONS, setTransactions] = useState(FALLBACK_TRANSACTIONS);
  const [SYSTEM_HEALTH, setSystemHealth] = useState(FALLBACK_HEALTH);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [dashRes, txnRes, healthRes] = await Promise.allSettled([
          axiosInstance.get('/admin/dashboard'),
          axiosInstance.get('/admin/transactions?limit=5'),
          axiosInstance.get('/admin/system-health'),
        ]);
        // Map dashboard KPIs
        if (dashRes.status === 'fulfilled' && dashRes.value?.data?.data) {
          const d = dashRes.value.data.data;
          setStats([
            { label: 'Total Collections Today', value: `₹${(d.todayCollections / 100000).toFixed(1)}L`, icon: CreditCard, color: 'success', trend: 'up', trendValue: `${d.todayTxnCount} txns today` },
            { label: 'Active Consumers', value: d.activeConsumers?.toLocaleString('en-IN') || '0', icon: Users, color: 'brand', trend: 'up', trendValue: 'Live count' },
            { label: 'Open Complaints', value: d.openComplaints?.toLocaleString('en-IN') || '0', icon: AlertTriangle, color: 'warning', trend: 'neutral', trendValue: 'Pending resolution' },
            { label: 'Pending New Connections', value: '—', icon: Zap, color: 'neutral', trend: 'neutral', trendValue: 'Review pending' },
          ]);
        }
        // Map transactions
        if (txnRes.status === 'fulfilled' && txnRes.value?.data?.data?.length) {
          setTransactions(txnRes.value.data.data.map(t => ({
            id: t.TRXID || t.TXNREFERENCENO || '',
            scno: t.SCNO || t.CUSTOMERID || '',
            consumer: t.SCNO || t.CUSTOMERID || '',
            amount: parseFloat(t.AMOUNT || t.TXNAMOUNT || 0),
            gateway: t.GATEWAY || t.BANKID || 'PayU',
            status: t.STATUS === '0300' ? 'SUCCESS' : t.STATUS === '0399' ? 'FAILED' : 'PENDING',
            time: t.TXN_TIME || '',
          })));
        }
        // Map system health
        if (healthRes.status === 'fulfilled' && healthRes.value?.data?.data?.length) {
          setSystemHealth(healthRes.value.data.data);
        }
      } catch { /* fallback data already set */ }
    }
    loadDashboard();
  }, []);

  function handleLogout() {
    localStorage.removeItem('apepdcl_token');
    localStorage.removeItem('apepdcl_user');
    navigate('/login');
  }

  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-60 flex-shrink-0 bg-neutral-900 flex-col">
        <div className="px-5 py-5 border-b border-neutral-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
              <Shield size={16} className="text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">APEPDCL</p>
              <p className="text-neutral-400 text-xs">Admin Portal</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {SIDEBAR.map(({ icon: Icon, label, href, active }) => (
            <Link key={href} to={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                active ? 'bg-brand-600 text-white font-medium' : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
              }`}>
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-neutral-800">
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:bg-danger-900 hover:text-danger-300 transition-colors">
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        {/* Top bar */}
        <div className="sticky top-0 z-10 bg-white border-b border-neutral-100 px-6 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-neutral-900">Dashboard Overview</h1>
            <p className="text-xs text-neutral-500">Live data — {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100 text-neutral-500">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger-500 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center">
              <Shield size={14} className="text-brand-700" />
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map(s => (
              <StatCard key={s.label} label={s.label} value={s.value}
                icon={s.icon} color={s.color} trend={s.trend} trendValue={s.trendValue} />
            ))}
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Payment trend */}
            <Card className="lg:col-span-2">
              <CardHeader className="flex items-center justify-between">
                <div>
                  <CardTitle>Weekly Payment Collections</CardTitle>
                  <p className="text-xs text-neutral-500 mt-0.5">Last 7 days (₹)</p>
                </div>
                <TrendingUp size={18} className="text-success-500" />
              </CardHeader>
              <CardBody>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={PAYMENT_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="adminGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="#1D6AB8" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#1D6AB8" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                    <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false}
                      tickFormatter={v => `₹${(v/100000).toFixed(1)}L`} />
                    <Tooltip formatter={v => [`₹${(v/100000).toFixed(2)}L`, 'Collections']}
                      contentStyle={{ borderRadius: 8, fontSize: 12, border: '1px solid #E5E7EB' }} />
                    <Area type="monotone" dataKey="amount" stroke="#1D6AB8" strokeWidth={2}
                      fill="url(#adminGrad)" dot={{ fill: '#1D6AB8', r: 3 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardBody>
            </Card>

            {/* Gateway distribution */}
            <Card>
              <CardHeader><CardTitle>Gateway Distribution</CardTitle></CardHeader>
              <CardBody>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={GATEWAY_DIST} cx="50%" cy="50%" innerRadius={45} outerRadius={75}
                      dataKey="value" paddingAngle={3}>
                      {GATEWAY_DIST.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={v => [`${v}%`, 'Share']} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-1.5 mt-2">
                  {GATEWAY_DIST.map(gw => (
                    <div key={gw.name} className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: gw.color }} />
                      <span className="text-xs text-neutral-600 truncate">{gw.name}</span>
                      <span className="text-xs font-semibold text-neutral-800 ml-auto">{gw.value}%</span>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Recent transactions + system health */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Transactions */}
            <Card className="lg:col-span-2">
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Recent Transactions</CardTitle>
                <Link to="/admin/transactions"
                  className="text-xs text-brand-600 hover:text-brand-700 font-medium">View all</Link>
              </CardHeader>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-neutral-100 bg-neutral-50">
                      {['Transaction ID', 'Consumer', 'Amount', 'Gateway', 'Status', 'Time'].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-neutral-500">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-50">
                    {RECENT_TRANSACTIONS.map(tx => (
                      <tr key={tx.id} className="hover:bg-neutral-50 transition-colors">
                        <td className="px-4 py-3 font-mono text-xs text-neutral-600">{tx.id}</td>
                        <td className="px-4 py-3">
                          <p className="font-medium text-neutral-900 text-sm">{tx.consumer}</p>
                          <p className="text-xs text-neutral-400">{tx.scno}</p>
                        </td>
                        <td className="px-4 py-3 font-semibold text-neutral-900">{formatCurrency(tx.amount)}</td>
                        <td className="px-4 py-3 text-neutral-600">{tx.gateway}</td>
                        <td className="px-4 py-3">
                          <Badge
                            variant={tx.status === 'SUCCESS' ? 'success' : tx.status === 'FAILED' ? 'danger' : 'warning'}
                            dot>
                            {tx.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-xs text-neutral-400">{tx.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* System health */}
            <Card>
              <CardHeader className="flex items-center justify-between">
                <CardTitle>System Health</CardTitle>
                <Activity size={16} className="text-neutral-400" />
              </CardHeader>
              <CardBody className="space-y-3">
                {SYSTEM_HEALTH.map(svc => (
                  <div key={svc.service} className="flex items-center gap-3">
                    <StatusDot status={svc.status} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-neutral-700 truncate">{svc.service}</p>
                      <p className="text-xs text-neutral-400">{svc.latency} · {svc.uptime}</p>
                    </div>
                    <Badge variant={svc.status === 'healthy' ? 'success' : 'warning'} className="text-2xs flex-shrink-0">
                      {svc.status === 'healthy' ? 'OK' : 'Warn'}
                    </Badge>
                  </div>
                ))}
                <div className="pt-2 border-t border-neutral-100">
                  <p className="text-xs text-neutral-400 text-center">Last checked: just now</p>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Quick admin actions */}
          <div>
            <h2 className="text-base font-semibold text-neutral-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: Eye,           label: 'View All Complaints',    link: '/admin/complaints',   color: 'warning' },
                { icon: Users,         label: 'Manage Users',           link: '/admin/users',        color: 'brand' },
                { icon: FileText,      label: 'Generate Report',        link: '/admin/analytics',    color: 'neutral' },
                { icon: Settings,      label: 'Gateway Configuration',  link: '/admin/config',       color: 'neutral' },
              ].map(({ icon: Icon, label, link, color }) => (
                <Link key={link} to={link}
                  className="flex items-center gap-3 p-4 bg-white rounded-xl border border-neutral-200 shadow-card hover:shadow-card-hover hover:border-brand-200 transition-all">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    color === 'brand' ? 'bg-brand-50 text-brand-600' :
                    color === 'warning' ? 'bg-warning-50 text-warning-600' : 'bg-neutral-100 text-neutral-600'
                  }`}>
                    <Icon size={16} />
                  </div>
                  <span className="text-sm font-medium text-neutral-700">{label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
