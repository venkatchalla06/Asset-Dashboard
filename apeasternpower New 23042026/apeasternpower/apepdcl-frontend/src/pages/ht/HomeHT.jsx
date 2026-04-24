import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Zap, FileText, CreditCard, LogOut, ChevronRight,
  Download, Bell, User, CheckCircle, RefreshCw,
  Home, BarChart3, Settings, Activity, TrendingUp, Calendar
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardHeader, CardTitle, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Logo from '../../components/ui/Logo';
import Badge from '../../components/ui/Badge';
import StatCard from '../../components/ui/StatCard';
import { Skeleton, SkeletonCard } from '../../components/ui/Skeleton';
import { formatCurrency, formatDate, getStatusColor, getStatusLabel } from '../../lib/utils';

const SIDEBAR_NAV = [
  { icon: Home,       label: 'Dashboard',      href: '/home-ht',  active: true },
  { icon: FileText,   label: 'Bills & Invoices', href: '/ht/bills' },
  { icon: CreditCard, label: 'Payments',        href: '/ht/payments' },
  { icon: BarChart3,  label: 'Consumption',     href: '/ht/consumption' },
  { icon: Activity,   label: 'Load Profile',    href: '/ht/load-profile' },
  { icon: Settings,   label: 'Settings',        href: '/ht/settings' },
];

const MOCK_MONTHLY = [
  { month: 'May', units: 48200, demand: 320 }, { month: 'Jun', units: 52100, demand: 345 },
  { month: 'Jul', units: 49800, demand: 331 }, { month: 'Aug', units: 55400, demand: 368 },
  { month: 'Sep', units: 51200, demand: 340 }, { month: 'Oct', units: 47600, demand: 316 },
  { month: 'Nov', units: 46100, demand: 307 }, { month: 'Dec', units: 50300, demand: 334 },
];

const MOCK_DEMAND = [
  { time: '00:00', kw: 280 }, { time: '04:00', kw: 260 }, { time: '08:00', kw: 310 },
  { time: '12:00', kw: 355 }, { time: '16:00', kw: 370 }, { time: '20:00', kw: 340 }, { time: '23:59', kw: 295 },
];

export default function HomeHT() {
  const navigate  = useNavigate();
  const [user, setUser]             = useState(null);
  const [billData, setBillData]     = useState(null);
  const [billLoading, setBillLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    const u = (() => { try { return JSON.parse(localStorage.getItem('apepdcl_user')); } catch { return null; } })();
    if (!u) {
      const mock = { username: 'HT Consumer Demo', userType: 'HT', scno: 'HT001234' };
      localStorage.setItem('apepdcl_user', JSON.stringify(mock));
      setUser(mock);
    } else { setUser(u); }

    axiosInstance.get('/ht/home')
      .then(r => { if (r.data.success) setBillData(r.data.data); })
      .catch(() => {
        setBillData({
          SCNO: 'HT001234', NAME: 'Demo Industrial Consumer',
          TOT_BILL_AMT: 284500, STATUS: 'L',
          BILL_DUE_DATE: '2025-12-15', BILLDATE: '2025-11-25',
          LOAD: '500', PHASE: '3', CATEGORY: 'Industrial (III)',
          CIRCLE: 'Vizag Circle', DIVISION_NAME: 'Industrial Division',
          BILL_COLLECTION_AMT: 268000, BILL_COLLECTION_DATE: '2025-11-02',
          POWER_FACTOR: '0.94', MD_RECORDED: '348 kW',
        });
      })
      .finally(() => setPageLoading(false));
  }, []);

  function handleLogout() {
    localStorage.removeItem('apepdcl_token');
    localStorage.removeItem('apepdcl_user');
    navigate('/');
  }

  const dueAmount  = billData ? parseFloat(billData.TOT_BILL_AMT) || 0 : 0;
  const billStatus = billData?.STATUS || 'L';

  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden">
      {/* Sidebar — dark neutral for HT */}
      <aside className="hidden lg:flex w-64 flex-shrink-0 bg-neutral-900 flex-col">
        <div className="px-5 py-5 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-sm ring-1 ring-warning-500/40">
              <Logo size="xs" className="h-7 w-7" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">APEPDCL</p>
              <p className="text-warning-400 text-xs">HT Portal</p>
            </div>
          </div>
        </div>

        <div className="px-5 py-4 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-neutral-700 flex items-center justify-center">
              <User size={16} className="text-neutral-300" />
            </div>
            <div className="min-w-0">
              <p className="text-white text-sm font-medium truncate">{user?.username || 'HT Consumer'}</p>
              <p className="text-warning-400 text-xs">HT Consumer</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {SIDEBAR_NAV.map(({ icon: Icon, label, href, active }) => (
            <Link key={href} to={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                active ? 'bg-warning-600/20 text-warning-400 border border-warning-600/30 font-medium'
                       : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
              }`}>
              <Icon size={16} /> {label}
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
        <div className="sticky top-0 z-10 bg-white border-b border-neutral-100 px-6 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-neutral-900">HT Consumer Dashboard</h1>
            <p className="text-xs text-neutral-500">Welcome, {user?.username}</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100 text-neutral-500">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger-500 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-warning-100 flex items-center justify-center">
              <Zap size={14} className="text-warning-700" />
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {pageLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : (
            <>
              {/* KPIs */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label="Amount Due"       value={formatCurrency(dueAmount)}
                  icon={CreditCard} color={dueAmount > 0 ? 'warning' : 'success'}
                  subtext={billData?.BILL_DUE_DATE ? `Due ${formatDate(billData.BILL_DUE_DATE)}` : undefined} />
                <StatCard label="Sanctioned Load"  value={billData?.LOAD ? `${billData.LOAD} kW` : '—'}
                  icon={Zap} color="brand" subtext={billData?.PHASE === '3' ? 'Three Phase' : 'Single Phase'} />
                <StatCard label="Power Factor"     value={billData?.POWER_FACTOR || '0.94'}
                  icon={Activity} color="success" trend="up" trendValue="Good" />
                <StatCard label="Max Demand"       value={billData?.MD_RECORDED || '—'}
                  icon={TrendingUp} color="neutral" subtext="This billing cycle" />
              </div>

              {/* Bill card + load chart */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <Card className="lg:col-span-2">
                  <CardHeader className="flex items-center justify-between">
                    <CardTitle>Current Bill</CardTitle>
                    <Badge variant={getStatusColor(billStatus)} dot>{getStatusLabel(billStatus)}</Badge>
                  </CardHeader>
                  <CardBody>
                    <div className="mb-5">
                      <p className="text-xs text-neutral-400 mb-1">Total Amount Due</p>
                      <p className="text-4xl font-bold text-neutral-900 tabular-nums">{formatCurrency(dueAmount)}</p>
                    </div>
                    <div className="space-y-2 text-sm mb-5">
                      {[
                        { l: 'SCNO',       v: billData?.SCNO },
                        { l: 'Consumer',   v: billData?.NAME },
                        { l: 'Bill Date',  v: formatDate(billData?.BILLDATE) },
                        { l: 'Due Date',   v: formatDate(billData?.BILL_DUE_DATE) },
                        { l: 'Category',   v: billData?.CATEGORY },
                        { l: 'Circle',     v: billData?.CIRCLE },
                      ].map(({ l, v }) => (
                        <div key={l} className="flex justify-between">
                          <span className="text-neutral-500">{l}</span>
                          <span className="font-medium text-neutral-800 text-right max-w-36 truncate">{v || '—'}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      {dueAmount > 0 ? (
                        <Link to={`/payment-options?scno=${billData?.SCNO}`}
                          className="flex-1 flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl py-3 text-sm font-semibold transition-colors">
                          <CreditCard size={15} /> Pay {formatCurrency(dueAmount)}
                        </Link>
                      ) : (
                        <div className="flex-1 flex items-center justify-center gap-2 bg-success-50 text-success-700 rounded-xl py-3 text-sm font-medium">
                          <CheckCircle size={15} /> No amount due
                        </div>
                      )}
                      <button className="w-11 h-11 flex items-center justify-center rounded-xl border border-neutral-200 text-neutral-500 hover:border-neutral-400 transition-colors">
                        <Download size={15} />
                      </button>
                    </div>
                  </CardBody>
                </Card>

                {/* Consumption */}
                <Card className="lg:col-span-3">
                  <CardHeader className="flex items-center justify-between">
                    <div>
                      <CardTitle>Monthly Consumption</CardTitle>
                      <p className="text-xs text-neutral-500 mt-0.5">Units (kWh) consumed per month</p>
                    </div>
                    <Calendar size={16} className="text-neutral-400" />
                  </CardHeader>
                  <CardBody>
                    <ResponsiveContainer width="100%" height={220}>
                      <BarChart data={MOCK_MONTHLY} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false}
                          tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                        <Tooltip formatter={v => [`${v.toLocaleString('en-IN')} kWh`, 'Consumption']}
                          contentStyle={{ borderRadius: 8, fontSize: 12, border: '1px solid #E5E7EB' }} />
                        <Bar dataKey="units" fill="#1D6AB8" radius={[4, 4, 0, 0]} maxBarSize={32} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardBody>
                </Card>
              </div>

              {/* Demand curve */}
              <Card>
                <CardHeader className="flex items-center justify-between">
                  <div>
                    <CardTitle>Today's Demand Curve</CardTitle>
                    <p className="text-xs text-neutral-500 mt-0.5">kW demand profile (smart meter data)</p>
                  </div>
                  <Activity size={16} className="text-neutral-400" />
                </CardHeader>
                <CardBody>
                  <ResponsiveContainer width="100%" height={180}>
                    <LineChart data={MOCK_DEMAND} margin={{ top: 5, right: 20, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                      <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false}
                        tickFormatter={v => `${v} kW`} />
                      <Tooltip formatter={v => [`${v} kW`, 'Demand']}
                        contentStyle={{ borderRadius: 8, fontSize: 12, border: '1px solid #E5E7EB' }} />
                      <Line type="monotone" dataKey="kw" stroke="#D97706" strokeWidth={2.5}
                        dot={false} activeDot={{ r: 5, fill: '#D97706' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardBody>
              </Card>

              {/* Quick actions */}
              <div>
                <h2 className="text-base font-semibold text-neutral-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { icon: CreditCard, label: 'Pay Bill',            link: `/payment-options?scno=${billData?.SCNO}` },
                    { icon: Download,   label: 'Download Invoice',    link: '#' },
                    { icon: BarChart3,  label: 'Energy Report',       link: '/ht/consumption' },
                    { icon: FileText,   label: 'File Complaint',      link: '/complaint-registration' },
                  ].map(({ icon: Icon, label, link }) => (
                    <Link key={label} to={link}
                      className="flex items-center gap-3 p-4 bg-white rounded-xl border border-neutral-200 shadow-card hover:shadow-card-hover transition-all">
                      <div className="w-9 h-9 rounded-lg bg-warning-50 text-warning-600 flex items-center justify-center flex-shrink-0">
                        <Icon size={16} />
                      </div>
                      <span className="text-sm font-medium text-neutral-700">{label}</span>
                      <ChevronRight size={14} className="ml-auto text-neutral-300" />
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
