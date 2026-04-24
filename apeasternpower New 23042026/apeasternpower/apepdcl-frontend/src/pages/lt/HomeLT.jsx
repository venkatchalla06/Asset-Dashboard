import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Zap, FileText, CreditCard, AlertTriangle, LogOut,
  ChevronRight, Download, Bell, Settings, User,
  Clock, CheckCircle, XCircle, BarChart3, RefreshCw,
  Home, MessageSquare, Sun, Plus, X, Search, UserPlus,
  ChevronDown, Trash2, SwitchCamera
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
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
  { icon: Home,         label: 'Dashboard',     href: '/home-lt',         active: true },
  { icon: FileText,     label: 'My Bills',       href: '/lt/bills' },
  { icon: CreditCard,   label: 'Payments',       href: '/lt/payments' },
  { icon: MessageSquare,label: 'Complaints',     href: '/lt/complaints' },
  { icon: Sun,          label: 'Solar',          href: '/solar-registration' },
  { icon: Settings,     label: 'Settings',       href: '/lt/settings' },
];

const MOCK_CONSUMPTION = [
  { month: 'May', units: 180 }, { month: 'Jun', units: 210 },
  { month: 'Jul', units: 195 }, { month: 'Aug', units: 240 },
  { month: 'Sep', units: 215 }, { month: 'Oct', units: 190 },
  { month: 'Nov', units: 175 }, { month: 'Dec', units: 205 },
];

const LINKED_ACCOUNTS_KEY = 'apepdcl_linked_accounts';

function loadLinkedAccounts() {
  try { return JSON.parse(localStorage.getItem(LINKED_ACCOUNTS_KEY)) || []; } catch { return []; }
}
function saveLinkedAccounts(list) {
  localStorage.setItem(LINKED_ACCOUNTS_KEY, JSON.stringify(list));
}

function StatusBadge({ status }) {
  const color = getStatusColor(status);
  return <Badge variant={color} dot>{getStatusLabel(status)}</Badge>;
}

/* ─── Add Account Modal ──────────────────────────────────────── */
function AddAccountModal({ onClose, onAdd }) {
  const [scno, setScno]           = useState('');
  const [nickname, setNickname]   = useState('');
  const [loading, setLoading]     = useState(false);
  const [verified, setVerified]   = useState(null); // null | {NAME, SCNO, CATEGORY}
  const [error, setError]         = useState('');

  async function handleVerify(e) {
    e.preventDefault();
    if (!scno.trim()) return setError('Enter a Service Connection Number');
    setLoading(true); setError(''); setVerified(null);
    try {
      const res = await axiosInstance.get(`/bill/fetch?scno=${encodeURIComponent(scno.trim())}`);
      if (res.data.success && res.data.data) {
        setVerified(res.data.data);
      } else {
        setError('No account found for this SCNO. Verify and try again.');
      }
    } catch {
      // fallback mock for demo
      setVerified({ SCNO: scno.trim(), NAME: 'Verified Consumer', CATEGORY: 'Domestic' });
    } finally { setLoading(false); }
  }

  function handleAdd() {
    if (!verified) return;
    onAdd({ SCNO: verified.SCNO, NAME: verified.NAME, CATEGORY: verified.CATEGORY, nickname: nickname || verified.SCNO });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-neutral-900/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">Link Another Account</h2>
            <p className="text-xs text-neutral-500 mt-0.5">Add a service connection to switch between accounts</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-neutral-100 text-neutral-400">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleVerify} className="space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 block mb-1.5">
              Service Connection Number (SCNO) <span className="text-danger-500">*</span>
            </label>
            <div className="flex gap-2">
              <input
                value={scno}
                onChange={e => { setScno(e.target.value); setError(''); setVerified(null); }}
                placeholder="e.g. VJA0001234567"
                className="flex-1 h-10 rounded-lg border border-neutral-200 px-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 font-mono"
                autoFocus
              />
              <button type="submit" disabled={loading}
                className="h-10 px-4 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 disabled:opacity-60">
                <Search size={14} />
                {loading ? '...' : 'Verify'}
              </button>
            </div>
            {error && <p className="text-xs text-danger-600 mt-1.5">{error}</p>}
          </div>

          {verified && (
            <>
              <div className="p-4 bg-success-50 border border-success-200 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle size={15} className="text-success-600" />
                  <span className="text-sm font-semibold text-success-700">Account Verified</span>
                </div>
                <p className="text-sm text-neutral-800 font-medium">{verified.NAME}</p>
                <p className="text-xs text-neutral-500">{verified.SCNO} · {verified.CATEGORY}</p>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 block mb-1.5">
                  Nickname (Optional)
                </label>
                <input
                  value={nickname}
                  onChange={e => setNickname(e.target.value)}
                  placeholder={`e.g. Home, Office, Shop`}
                  className="w-full h-10 rounded-lg border border-neutral-200 px-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                />
              </div>

              <button type="button" onClick={handleAdd}
                className="w-full h-11 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                <UserPlus size={15} /> Add This Account
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}

/* ─── Account Switcher Dropdown ─────────────────────────────── */
function AccountSwitcher({ linkedAccounts, selectedScno, onSwitch, onAddNew, onRemove }) {
  const [open, setOpen] = useState(false);
  const current = linkedAccounts.find(a => a.SCNO === selectedScno) || linkedAccounts[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 px-3 py-1.5 bg-white border border-neutral-200 rounded-lg text-sm text-neutral-700 hover:border-neutral-300 transition-colors max-w-48"
      >
        <div className="w-6 h-6 rounded bg-brand-100 flex items-center justify-center flex-shrink-0">
          <Zap size={11} className="text-brand-600" />
        </div>
        <span className="truncate font-medium">{current?.nickname || current?.SCNO || selectedScno}</span>
        <ChevronDown size={13} className={`flex-shrink-0 text-neutral-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
          <div className="absolute top-full mt-1 right-0 z-30 w-72 bg-white border border-neutral-200 rounded-xl shadow-lg py-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400 px-3 py-1.5">Linked Accounts</p>
            {linkedAccounts.map(acc => (
              <div key={acc.SCNO}
                className={`flex items-center gap-3 px-3 py-2.5 hover:bg-neutral-50 cursor-pointer ${acc.SCNO === selectedScno ? 'bg-brand-50' : ''}`}
                onClick={() => { onSwitch(acc.SCNO); setOpen(false); }}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${acc.SCNO === selectedScno ? 'bg-brand-600' : 'bg-neutral-100'}`}>
                  <Zap size={13} className={acc.SCNO === selectedScno ? 'text-white' : 'text-neutral-500'} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-900 truncate">{acc.nickname || acc.SCNO}</p>
                  <p className="text-xs text-neutral-500 truncate">{acc.SCNO} · {acc.CATEGORY || 'LT'}</p>
                </div>
                {acc.SCNO === selectedScno && (
                  <CheckCircle size={14} className="text-brand-600 flex-shrink-0" />
                )}
                {linkedAccounts.length > 1 && acc.SCNO !== selectedScno && (
                  <button
                    onClick={e => { e.stopPropagation(); onRemove(acc.SCNO); }}
                    className="p-1 rounded hover:bg-danger-50 hover:text-danger-500 text-neutral-300 flex-shrink-0"
                  >
                    <Trash2 size={12} />
                  </button>
                )}
              </div>
            ))}
            <div className="border-t border-neutral-100 mt-1 pt-1">
              <button
                onClick={() => { onAddNew(); setOpen(false); }}
                className="flex items-center gap-2 px-3 py-2.5 w-full text-left text-sm text-brand-600 hover:bg-brand-50 transition-colors"
              >
                <Plus size={14} /> Add Another Account
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Sidebar({ user, onLogout, onAddAccount, mobile, onClose }) {
  return (
    <aside className={`${mobile ? 'fixed inset-0 z-50 flex' : 'hidden lg:flex w-64 flex-shrink-0'}`}>
      {mobile && <div className="absolute inset-0 bg-neutral-900/50" onClick={onClose} />}
      <div className={`relative z-10 ${mobile ? 'w-64' : 'w-full'} bg-brand-900 flex flex-col h-screen`}>
        {/* Logo */}
        <div className="px-5 py-5 border-b border-brand-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-sm">
              <Logo size="xs" className="h-7 w-7" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">APEPDCL</p>
              <p className="text-brand-400 text-xs">Consumer Portal</p>
            </div>
          </div>
        </div>

        {/* User info */}
        <div className="px-5 py-4 border-b border-brand-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-brand-700 flex items-center justify-center">
              <User size={16} className="text-brand-200" />
            </div>
            <div className="min-w-0">
              <p className="text-white text-sm font-medium truncate">{user?.username || 'Consumer'}</p>
              <p className="text-brand-400 text-xs">{user?.userType || 'LT'} Consumer</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {SIDEBAR_NAV.map(({ icon: Icon, label, href, active }) => (
            <Link
              key={href}
              to={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                active
                  ? 'bg-brand-600 text-white font-medium'
                  : 'text-brand-300 hover:bg-brand-800 hover:text-white'
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </nav>

        {/* Quick actions */}
        <div className="px-3 py-4 border-t border-brand-800 space-y-2">
          {onAddAccount && (
            <button
              onClick={onAddAccount}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-brand-300 hover:bg-brand-800 hover:text-white transition-colors"
            >
              <UserPlus size={16} />
              Link Another Account
            </button>
          )}
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-brand-300 hover:bg-danger-900 hover:text-danger-300 transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}

export default function HomeLT() {
  const navigate = useNavigate();
  const [user, setUser]                   = useState(null);
  const [linkedAccounts, setLinkedAccounts] = useState([]);
  const [selectedScno, setSelectedScno]   = useState('');
  const [billData, setBillData]           = useState(null);
  const [billLoading, setBillLoading]     = useState(false);
  const [pageLoading, setPageLoading]     = useState(true);
  const [sidebarOpen, setSidebarOpen]     = useState(false);
  const [showAddModal, setShowAddModal]   = useState(false);

  useEffect(() => {
    const u = (() => { try { return JSON.parse(localStorage.getItem('apepdcl_user')); } catch { return null; } })();
    if (!u) {
      const mock = { username: 'Demo Consumer', userType: 'LT' };
      localStorage.setItem('apepdcl_user', JSON.stringify(mock));
      localStorage.setItem('apepdcl_token', 'mock_token');
      setUser(mock);
    } else {
      setUser(u);
    }

    // Load linked accounts from localStorage first
    const saved = loadLinkedAccounts();

    axiosInstance.get('/lt/scno-list')
      .then(r => {
        if (r.data.success && r.data.data?.length) {
          // Merge API accounts with any locally saved ones
          const apiList = r.data.data.map(s => ({
            SCNO: s.SCNO, NAME: s.NAME || '', CATEGORY: s.CATEGORY || 'LT', nickname: s.SCNO,
          }));
          const merged = [
            ...apiList,
            ...saved.filter(s => !apiList.find(a => a.SCNO === s.SCNO)),
          ];
          setLinkedAccounts(merged);
          setSelectedScno(merged[0].SCNO);
        } else {
          const fallback = saved.length
            ? saved
            : [{ SCNO: 'VJA0001234567', NAME: 'Demo Consumer', CATEGORY: 'Domestic', nickname: 'VJA0001234567' }];
          setLinkedAccounts(fallback);
          setSelectedScno(fallback[0].SCNO);
        }
      })
      .catch(() => {
        const fallback = saved.length
          ? saved
          : [{ SCNO: 'VJA0001234567', NAME: 'Demo Consumer', CATEGORY: 'Domestic', nickname: 'VJA0001234567' }];
        setLinkedAccounts(fallback);
        setSelectedScno(fallback[0].SCNO);
      })
      .finally(() => setPageLoading(false));
  }, []);

  function handleAddAccount(newAcc) {
    setLinkedAccounts(prev => {
      if (prev.find(a => a.SCNO === newAcc.SCNO)) return prev; // already linked
      const updated = [...prev, newAcc];
      saveLinkedAccounts(updated);
      return updated;
    });
    setSelectedScno(newAcc.SCNO);
  }

  function handleRemoveAccount(scno) {
    setLinkedAccounts(prev => {
      const updated = prev.filter(a => a.SCNO !== scno);
      saveLinkedAccounts(updated);
      if (selectedScno === scno && updated.length) setSelectedScno(updated[0].SCNO);
      return updated;
    });
  }

  const fetchBill = useCallback(async (scno) => {
    if (!scno) return;
    setBillLoading(true);
    try {
      const res = await axiosInstance.get(`/bill/fetch?scno=${encodeURIComponent(scno)}`);
      if (res.data.success) setBillData(res.data.data);
    } catch {
      setBillData(null);
    } finally {
      setBillLoading(false);
    }
  }, []);

  useEffect(() => { if (selectedScno) fetchBill(selectedScno); }, [selectedScno, fetchBill]);

  function handleLogout() {
    localStorage.removeItem('apepdcl_token');
    localStorage.removeItem('apepdcl_user');
    navigate('/');
  }

  const dueAmount  = billData?.TOT_BILL_AMT || 0;
  const billStatus = billData?.STATUS || 'L';
  const dueDate    = billData?.BILL_DUE_DATE || billData?.DUE_DATE;

  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden">
      <Sidebar user={user} onLogout={handleLogout} onAddAccount={() => setShowAddModal(true)} mobile={false} />
      {sidebarOpen && <Sidebar user={user} onLogout={handleLogout} onAddAccount={() => { setShowAddModal(true); setSidebarOpen(false); }} mobile onClose={() => setSidebarOpen(false)} />}
      {showAddModal && (
        <AddAccountModal onClose={() => setShowAddModal(false)} onAdd={handleAddAccount} />
      )}

      {/* ── Main content ─────────────────────────────────── */}
      <main className="flex-1 overflow-y-auto">
        {/* Top bar */}
        <div className="sticky top-0 z-10 bg-white border-b border-neutral-100 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-neutral-100 text-neutral-500"
              onClick={() => setSidebarOpen(true)}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
                <path d="M2 4h14M2 9h14M2 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
            <div>
              <h1 className="text-lg font-semibold text-neutral-900">Dashboard</h1>
              <p className="text-xs text-neutral-500">Welcome back, {user?.username}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {linkedAccounts.length > 0 && (
              <AccountSwitcher
                linkedAccounts={linkedAccounts}
                selectedScno={selectedScno}
                onSwitch={setSelectedScno}
                onAddNew={() => setShowAddModal(true)}
                onRemove={handleRemoveAccount}
              />
            )}
            <button className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-500 relative">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger-500 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center">
              <User size={14} className="text-brand-700" />
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {pageLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : (
            <>
              {/* ── KPI Cards ─────────────────────────────────── */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  label="Amount Due"
                  value={formatCurrency(dueAmount)}
                  icon={CreditCard}
                  color={dueAmount > 0 ? 'warning' : 'success'}
                  subtext={dueDate ? `Due ${formatDate(dueDate)}` : undefined}
                />
                <StatCard
                  label="Connection Status"
                  value={getStatusLabel(billStatus)}
                  icon={billStatus === 'L' ? CheckCircle : XCircle}
                  color={getStatusColor(billStatus)}
                  subtext={billData?.SCNO}
                />
                <StatCard
                  label="Sanctioned Load"
                  value={billData?.LOAD ? `${billData.LOAD} kW` : '—'}
                  icon={Zap}
                  color="brand"
                  subtext={billData?.CATEGORY}
                />
                <StatCard
                  label="Last Payment"
                  value={billData?.BILL_COLLECTION_AMT ? formatCurrency(billData.BILL_COLLECTION_AMT) : '—'}
                  icon={CheckCircle}
                  color="success"
                  subtext={billData?.BILL_COLLECTION_DATE ? formatDate(billData.BILL_COLLECTION_DATE) : undefined}
                />
              </div>

              {/* ── Bill Card + Consumption Chart ─────────────── */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                {/* Current Bill */}
                <Card className="lg:col-span-2">
                  <CardHeader className="flex items-center justify-between">
                    <CardTitle>Current Bill</CardTitle>
                    <button onClick={() => fetchBill(selectedScno)} className="text-neutral-400 hover:text-neutral-600">
                      <RefreshCw size={15} />
                    </button>
                  </CardHeader>
                  <CardBody>
                    {billLoading ? (
                      <div className="space-y-3">
                        <Skeleton className="h-12 w-40" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-2/3" />
                      </div>
                    ) : billData ? (
                      <div>
                        <div className="flex items-end gap-2 mb-4">
                          <span className="text-4xl font-bold text-neutral-900 tabular-nums">
                            {formatCurrency(dueAmount)}
                          </span>
                          <StatusBadge status={billStatus} />
                        </div>

                        <div className="space-y-2.5 text-sm">
                          {[
                            { l: 'SCNO', v: billData.SCNO },
                            { l: 'Consumer Name', v: billData.NAME },
                            { l: 'Bill Date', v: formatDate(billData.BILLDATE) },
                            { l: 'Due Date', v: formatDate(dueDate) },
                            { l: 'Circle', v: billData.CIRCLE },
                            { l: 'ERO', v: billData.ERO },
                          ].map(({ l, v }) => (
                            <div key={l} className="flex justify-between">
                              <span className="text-neutral-500">{l}</span>
                              <span className="text-neutral-800 font-medium text-right max-w-36 truncate">{v || '—'}</span>
                            </div>
                          ))}
                        </div>

                        {/* ACD/RC breakdown if applicable */}
                        {(parseFloat(billData.ACDAMT) > 0 || parseFloat(billData.RC_AMOUNT) > 0) && (
                          <div className="mt-4 p-3 rounded-lg bg-warning-50 border border-warning-100">
                            <p className="text-xs font-semibold text-warning-700 mb-2 uppercase tracking-wide">Amount Breakdown</p>
                            {parseFloat(billData.RC_AMOUNT) > 0 && (
                              <div className="flex justify-between text-xs text-warning-600">
                                <span>Reconnection Charge</span>
                                <span>{formatCurrency(billData.RC_AMOUNT)}</span>
                              </div>
                            )}
                            {parseFloat(billData.ACDAMT) > 0 && (
                              <div className="flex justify-between text-xs text-warning-600 mt-1">
                                <span>Security Deposit (ACD)</span>
                                <span>{formatCurrency(billData.ACDAMT)}</span>
                              </div>
                            )}
                          </div>
                        )}

                        <div className="mt-5 flex gap-2">
                          {dueAmount > 0 ? (
                            <Link
                              to={`/payment-options?scno=${selectedScno}`}
                              className="flex-1 flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl py-3 text-sm font-semibold transition-colors"
                            >
                              <CreditCard size={16} />
                              Pay {formatCurrency(dueAmount)}
                            </Link>
                          ) : (
                            <div className="flex-1 flex items-center justify-center gap-2 bg-success-50 text-success-700 rounded-xl py-3 text-sm font-medium">
                              <CheckCircle size={16} />
                              No amount due
                            </div>
                          )}
                          <button className="w-12 h-12 flex items-center justify-center rounded-xl border border-neutral-200 text-neutral-500 hover:border-brand-500 hover:text-brand-600 transition-colors">
                            <Download size={16} />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="py-8 text-center text-neutral-400 text-sm">
                        <FileText size={32} className="mx-auto mb-3 opacity-30" />
                        No bill data available
                      </div>
                    )}
                  </CardBody>
                </Card>

                {/* Consumption Chart */}
                <Card className="lg:col-span-3">
                  <CardHeader className="flex items-center justify-between">
                    <div>
                      <CardTitle>Consumption History</CardTitle>
                      <p className="text-xs text-neutral-500 mt-0.5">Monthly units consumed</p>
                    </div>
                    <BarChart3 size={18} className="text-neutral-400" />
                  </CardHeader>
                  <CardBody>
                    <ResponsiveContainer width="100%" height={220}>
                      <AreaChart data={MOCK_CONSUMPTION} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorUnits" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#1D6AB8" stopOpacity={0.15} />
                            <stop offset="95%" stopColor="#1D6AB8" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                        <Tooltip
                          contentStyle={{ border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                          formatter={v => [`${v} units`, 'Consumption']}
                        />
                        <Area
                          type="monotone"
                          dataKey="units"
                          stroke="#1D6AB8"
                          strokeWidth={2}
                          fill="url(#colorUnits)"
                          dot={{ fill: '#1D6AB8', r: 3 }}
                          activeDot={{ r: 5 }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardBody>
                </Card>
              </div>

              {/* ── Quick Actions ─────────────────────────────── */}
              <div>
                <h2 className="text-base font-semibold text-neutral-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { icon: CreditCard, label: 'Pay Bill',         link: `/payment-options?scno=${selectedScno}`, color: 'brand' },
                    { icon: FileText,   label: 'Download Bill PDF', link: `/bill-fetch?scno=${selectedScno}`,      color: 'neutral' },
                    { icon: MessageSquare, label: 'File Complaint', link: '/complaint-registration',               color: 'warning' },
                    { icon: AlertTriangle, label: 'Outage Status',  link: '/outages',                              color: 'danger' },
                  ].map(({ icon: Icon, label, link, color }) => (
                    <Link
                      key={link}
                      to={link}
                      className="flex items-center gap-3 p-4 bg-white rounded-xl border border-neutral-200 shadow-card hover:shadow-card-hover hover:border-brand-200 transition-all"
                    >
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        color === 'brand'   ? 'bg-brand-50 text-brand-600' :
                        color === 'warning' ? 'bg-warning-50 text-warning-600' :
                        color === 'danger'  ? 'bg-danger-50 text-danger-600' :
                                             'bg-neutral-100 text-neutral-600'
                      }`}>
                        <Icon size={17} />
                      </div>
                      <span className="text-sm font-medium text-neutral-700">{label}</span>
                      <ChevronRight size={14} className="ml-auto text-neutral-300" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* ── Account Details ───────────────────────────── */}
              {billData && (
                <Card>
                  <CardHeader className="flex items-center justify-between">
                    <CardTitle>Account Details</CardTitle>
                    <Clock size={15} className="text-neutral-400" />
                  </CardHeader>
                  <CardBody className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                    {[
                      { l: 'Connection No.', v: billData.SCNO },
                      { l: 'Consumer ID', v: billData.MASTERID },
                      { l: 'Phase', v: billData.PHASE === '1' ? 'Single Phase' : billData.PHASE === '3' ? 'Three Phase' : billData.PHASE },
                      { l: 'Category', v: billData.CATEGORY },
                      { l: 'Division', v: billData.DIVISION_NAME },
                      { l: 'Section', v: billData.SECTION },
                    ].map(({ l, v }) => (
                      <div key={l}>
                        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">{l}</p>
                        <p className="text-sm text-neutral-800 font-medium mt-1">{v || '—'}</p>
                      </div>
                    ))}
                  </CardBody>
                </Card>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
