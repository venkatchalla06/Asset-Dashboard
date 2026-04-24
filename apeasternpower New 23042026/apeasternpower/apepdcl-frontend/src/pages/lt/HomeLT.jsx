import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Zap, FileText, CreditCard, MessageSquare,
  Download, Plus, X, Search, UserPlus,
  CheckCircle, Trash2, ChevronDown,
  TrendingUp, TrendingDown, AlertCircle,
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import axiosInstance from '../../api/axiosInstance';
import useAuthStore from '../../store/authStore';
import { Card, CardHeader, CardTitle, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { Skeleton, SkeletonCard } from '../../components/ui/Skeleton';
import { formatCurrency, formatDate, getStatusColor, getStatusLabel } from '../../lib/utils';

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

/* ── KPI stat tile ────────────────────────────────────────────── */
function KpiCard({ label, value, sub, tone, icon: Icon }) {
  const toneMap = {
    brand:   'text-brand-600 bg-brand-50',
    success: 'text-success-600 bg-success-50',
    warning: 'text-warning-600 bg-warning-50',
    danger:  'text-danger-600 bg-danger-50',
    neutral: 'text-neutral-500 bg-neutral-100',
  };
  const iconStyle = toneMap[tone] || toneMap.brand;
  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-5 flex items-start gap-4">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${iconStyle}`}>
        <Icon size={18} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-0.5">{label}</p>
        <p className="text-xl font-bold text-neutral-900 leading-tight truncate">{value}</p>
        {sub && <p className="text-xs text-neutral-400 mt-0.5 truncate">{sub}</p>}
      </div>
    </div>
  );
}

/* ── Add Account Modal ─────────────────────────────────────────── */
function AddAccountModal({ onClose, onAdd }) {
  const [scno, setScno]           = useState('');
  const [nickname, setNickname]   = useState('');
  const [loading, setLoading]     = useState(false);
  const [verified, setVerified]   = useState(null);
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
      setError('Unable to verify SCNO. Please check and try again.');
    } finally { setLoading(false); }
  }

  function handleAdd() {
    if (!verified) return;
    onAdd({ SCNO: verified.SCNO, NAME: verified.NAME, CATEGORY: verified.CATEGORY, nickname: nickname || verified.SCNO });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-neutral-900/50" onClick={onClose} />
      <div className="relative bg-white rounded-xl border border-neutral-200 shadow-lg w-full max-w-md">
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100">
          <div>
            <h2 className="text-base font-semibold text-neutral-900">Link Another Account</h2>
            <p className="text-xs text-neutral-500 mt-0.5">Verify and link a service connection</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-md hover:bg-neutral-100 text-neutral-400">
            <X size={16} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <form onSubmit={handleVerify} className="space-y-3">
            <label className="block text-xs font-semibold uppercase tracking-wide text-neutral-600">
              Service Connection Number <span className="text-danger-500">*</span>
            </label>
            <div className="flex gap-2">
              <input
                value={scno}
                onChange={e => { setScno(e.target.value); setError(''); setVerified(null); }}
                placeholder="e.g. VJA0001234567"
                className="flex-1 h-10 rounded-md border border-neutral-200 px-3 text-sm font-mono text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
                autoFocus
              />
              <Button type="submit" size="sm" loading={loading} leftIcon={<Search size={13} />}>
                {!loading && 'Verify'}
              </Button>
            </div>
            {error && <p className="text-xs text-danger-600">{error}</p>}
          </form>

          {verified && (
            <div className="space-y-3">
              <div className="p-4 bg-success-50 border border-success-200 rounded-lg">
                <div className="flex items-center gap-2 mb-1.5">
                  <CheckCircle size={14} className="text-success-600" />
                  <span className="text-sm font-semibold text-success-700">Account Verified</span>
                </div>
                <p className="text-sm font-medium text-neutral-800">{verified.NAME}</p>
                <p className="text-xs text-neutral-500">{verified.SCNO} · {verified.CATEGORY}</p>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold uppercase tracking-wide text-neutral-600">
                  Nickname (Optional)
                </label>
                <input
                  value={nickname}
                  onChange={e => setNickname(e.target.value)}
                  placeholder="e.g. Home, Office, Shop"
                  className="w-full h-10 rounded-md border border-neutral-200 px-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
                />
              </div>

              <Button onClick={handleAdd} fullWidth leftIcon={<UserPlus size={14} />}>
                Add This Account
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Account Switcher ──────────────────────────────────────────── */
function AccountSwitcher({ accounts, selectedScno, onSwitch, onAddNew, onRemove }) {
  const [open, setOpen] = useState(false);
  const current = accounts.find(a => a.SCNO === selectedScno) || accounts[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 h-9 px-3 bg-white border border-neutral-200 rounded-lg text-sm text-neutral-700 hover:border-neutral-300 transition-colors"
      >
        <div className="w-5 h-5 rounded bg-brand-100 flex items-center justify-center">
          <Zap size={10} className="text-brand-600" />
        </div>
        <span className="max-w-[140px] truncate font-medium">{current?.nickname || current?.SCNO || selectedScno}</span>
        <ChevronDown size={13} className={`text-neutral-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
          <div className="absolute top-full mt-1.5 left-0 z-30 w-72 bg-white border border-neutral-200 rounded-xl shadow-lg py-1.5">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 px-3 py-1.5">Linked Accounts</p>
            {accounts.map(acc => (
              <div
                key={acc.SCNO}
                className={`flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-neutral-50 ${acc.SCNO === selectedScno ? 'bg-brand-50' : ''}`}
                onClick={() => { onSwitch(acc.SCNO); setOpen(false); }}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${acc.SCNO === selectedScno ? 'bg-brand-600' : 'bg-neutral-100'}`}>
                  <Zap size={13} className={acc.SCNO === selectedScno ? 'text-white' : 'text-neutral-500'} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-900 truncate">{acc.nickname || acc.SCNO}</p>
                  <p className="text-xs text-neutral-500 truncate">{acc.SCNO} · {acc.CATEGORY || 'LT'}</p>
                </div>
                {acc.SCNO === selectedScno && <CheckCircle size={13} className="text-brand-600" />}
                {accounts.length > 1 && acc.SCNO !== selectedScno && (
                  <button
                    onClick={e => { e.stopPropagation(); onRemove(acc.SCNO); }}
                    className="p-1 rounded hover:bg-danger-50 hover:text-danger-600 text-neutral-300"
                  >
                    <Trash2 size={11} />
                  </button>
                )}
              </div>
            ))}
            <div className="border-t border-neutral-100 mt-1 pt-1 px-2">
              <button
                onClick={() => { onAddNew(); setOpen(false); }}
                className="w-full flex items-center gap-2 px-2 py-2 rounded-md text-sm text-brand-600 hover:bg-brand-50 transition-colors"
              >
                <Plus size={13} /> Link another account
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ── Quick Actions ─────────────────────────────────────────────── */
const QUICK_ACTIONS = [
  { icon: CreditCard,   label: 'Pay Bill',      href: '/lt/payments',  tone: 'brand' },
  { icon: Download,     label: 'Download Bill', href: '#download',     tone: 'neutral' },
  { icon: MessageSquare,label: 'New Complaint', href: '/lt/complaints', tone: 'warning' },
  { icon: FileText,     label: 'E-Bill',        href: '/lt/ebill',     tone: 'success' },
];

/* ─────────────────────────────────────────────────────────────── */
export default function HomeLT() {
  const user = useAuthStore((s) => s.user);

  const [linkedAccounts, setLinkedAccounts] = useState([]);
  const [selectedScno, setSelectedScno]     = useState('');
  const [billData, setBillData]             = useState(null);
  const [billLoading, setBillLoading]       = useState(false);
  const [pageLoading, setPageLoading]       = useState(true);
  const [showAddModal, setShowAddModal]     = useState(false);
  const [consumptionData, setConsumptionData] = useState([]);

  /* ── Load accounts on mount ───────────────────────────────── */
  useEffect(() => {
    const saved = loadLinkedAccounts();

    axiosInstance.get('/lt/scno-list')
      .then(r => {
        if (r.data.success && r.data.data?.length) {
          const apiList = r.data.data.map(s => ({
            SCNO: s.SCNO, NAME: s.NAME || '', CATEGORY: s.CATEGORY || 'LT', nickname: s.SCNO,
          }));
          const merged = [
            ...apiList,
            ...saved.filter(s => !apiList.find(a => a.SCNO === s.SCNO)),
          ];
          setLinkedAccounts(merged);
          setSelectedScno(merged[0].SCNO);
        } else if (saved.length) {
          setLinkedAccounts(saved);
          setSelectedScno(saved[0].SCNO);
        }
      })
      .catch(() => {
        if (saved.length) { setLinkedAccounts(saved); setSelectedScno(saved[0].SCNO); }
      })
      .finally(() => setPageLoading(false));
  }, []);

  /* ── Fetch bill when SCNO changes ─────────────────────────── */
  useEffect(() => {
    if (!selectedScno) return;
    setBillLoading(true);
    setBillData(null);

    axiosInstance.get(`/lt/download-bill?scno=${encodeURIComponent(selectedScno)}`)
      .then(r => {
        if (r.data.success && r.data.data) {
          const d = r.data.data;
          setBillData(d);
          // Build consumption sparkline from bill history if available
          if (Array.isArray(d.history)) {
            setConsumptionData(d.history.slice(-8).map(h => ({
              month: h.MONTH || h.month || '',
              units: Number(h.UNITS || h.units || 0),
            })));
          }
        }
      })
      .catch(() => { /* silent */ })
      .finally(() => setBillLoading(false));
  }, [selectedScno]);

  function handleAddAccount(acc) {
    const updated = [...linkedAccounts.filter(a => a.SCNO !== acc.SCNO), acc];
    setLinkedAccounts(updated);
    saveLinkedAccounts(updated);
    setSelectedScno(acc.SCNO);
  }

  function handleRemoveAccount(scno) {
    const updated = linkedAccounts.filter(a => a.SCNO !== scno);
    setLinkedAccounts(updated);
    saveLinkedAccounts(updated);
    if (selectedScno === scno && updated.length) setSelectedScno(updated[0].SCNO);
  }

  const dueAmt  = billData?.TOT_BILL_AMT ?? billData?.BILL_AMOUNT ?? null;
  const dueDate = billData?.DUE_DATE ?? null;
  const units   = billData?.ENERGY_CHARGE_UNITS ?? billData?.UNITS ?? null;
  const status  = billData?.PAYMENT_STATUS ?? billData?.STATUS ?? null;
  const isOverdue = status === 'OVERDUE';

  if (pageLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-3">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-9 w-48 rounded-lg" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <SkeletonCard key={i} className="h-28" />)}
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <SkeletonCard className="xl:col-span-2 h-64" />
          <SkeletonCard className="h-64" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-6 animate-fade-in">

      {/* ── Header row ──────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-lg font-semibold text-neutral-900">Dashboard</h2>
          <p className="text-xs text-neutral-500">Logged in as <strong className="text-neutral-700">{user?.username}</strong></p>
        </div>
        {linkedAccounts.length > 0 && (
          <div className="flex items-center gap-2">
            <AccountSwitcher
              accounts={linkedAccounts}
              selectedScno={selectedScno}
              onSwitch={setSelectedScno}
              onAddNew={() => setShowAddModal(true)}
              onRemove={handleRemoveAccount}
            />
            <Button size="sm" variant="outline" leftIcon={<Plus size={13} />} onClick={() => setShowAddModal(true)}>
              Link Account
            </Button>
          </div>
        )}
      </div>

      {/* ── KPI strip ────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Amount Due"
          value={billLoading ? '—' : dueAmt != null ? formatCurrency(dueAmt) : '₹ —'}
          sub={dueDate ? `Due: ${formatDate(dueDate)}` : undefined}
          tone={isOverdue ? 'danger' : dueAmt > 0 ? 'warning' : 'success'}
          icon={isOverdue ? AlertCircle : CreditCard}
        />
        <KpiCard
          label="Units Consumed"
          value={billLoading ? '—' : units != null ? `${units} kWh` : '— kWh'}
          sub={billData ? `Bill: ${formatDate(billData.BLISSUE_DT || billData.BILL_DATE)}` : undefined}
          tone="brand"
          icon={Zap}
        />
        <KpiCard
          label="Service No."
          value={selectedScno || '—'}
          sub={linkedAccounts.find(a => a.SCNO === selectedScno)?.CATEGORY || 'LT Domestic'}
          tone="neutral"
          icon={FileText}
        />
        <KpiCard
          label="Status"
          value={billLoading ? '—' : status ? getStatusLabel(status) : 'Current'}
          sub="Bill payment status"
          tone={isOverdue ? 'danger' : 'success'}
          icon={isOverdue ? TrendingDown : TrendingUp}
        />
      </div>

      {/* ── Main content grid ────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Consumption chart */}
        <Card className="xl:col-span-2">
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Consumption History</CardTitle>
            <Badge variant="neutral" className="text-xs">Last 8 months</Badge>
          </CardHeader>
          <CardBody>
            {consumptionData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={consumptionData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="consGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#19559f" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#19559f" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 12 }}
                    labelStyle={{ color: '#374151', fontWeight: 600 }}
                  />
                  <Area type="monotone" dataKey="units" stroke="#19559f" strokeWidth={2} fill="url(#consGrad)" dot={{ r: 3, fill: '#19559f' }} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[200px] flex items-center justify-center text-neutral-400 text-sm">
                {billLoading ? 'Loading data…' : 'Consumption history not available'}
              </div>
            )}
          </CardBody>
        </Card>

        {/* Quick actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardBody className="p-4">
            <div className="grid grid-cols-2 gap-2">
              {QUICK_ACTIONS.map(({ icon: Icon, label, href, tone }) => {
                const toneClass = {
                  brand:   'border-brand-200 bg-brand-50 text-brand-700 hover:bg-brand-100',
                  neutral: 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100',
                  warning: 'border-warning-200 bg-warning-50 text-warning-700 hover:bg-warning-100',
                  success: 'border-success-200 bg-success-50 text-success-700 hover:bg-success-100',
                }[tone] || 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100';

                return (
                  <Link
                    key={label}
                    to={href}
                    className={`flex flex-col items-center justify-center gap-2 p-4 rounded-lg border text-center text-xs font-medium transition-colors ${toneClass}`}
                  >
                    <Icon size={18} />
                    {label}
                  </Link>
                );
              })}
            </div>
          </CardBody>
        </Card>
      </div>

      {/* ── Bill summary + account info ──────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Current bill */}
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Current Bill</CardTitle>
            {status && <StatusBadge status={status} />}
          </CardHeader>
          <CardBody>
            {billLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ) : billData ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-neutral-500 uppercase tracking-wide font-medium">Consumer</span>
                  <span className="text-sm font-semibold text-neutral-900">{billData.NAME || '—'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-neutral-500 uppercase tracking-wide font-medium">Bill Amount</span>
                  <span className="text-lg font-bold text-neutral-900">{dueAmt != null ? formatCurrency(dueAmt) : '—'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-neutral-500 uppercase tracking-wide font-medium">Due Date</span>
                  <span className={`text-sm font-medium ${isOverdue ? 'text-danger-600' : 'text-neutral-700'}`}>
                    {dueDate ? formatDate(dueDate) : '—'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-neutral-500 uppercase tracking-wide font-medium">Units</span>
                  <span className="text-sm font-medium text-neutral-700">{units ?? '—'} kWh</span>
                </div>
                <div className="pt-3 border-t border-neutral-100">
                  <Link to="/lt/payments">
                    <Button fullWidth leftIcon={<CreditCard size={14} />}>
                      Pay Now
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <FileText size={32} className="text-neutral-200 mb-3" />
                <p className="text-sm text-neutral-500">No bill data available</p>
                <p className="text-xs text-neutral-400 mt-1">Select or link an account to view bills</p>
              </div>
            )}
          </CardBody>
        </Card>

        {/* Linked accounts */}
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Linked Accounts</CardTitle>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1 text-xs text-brand-600 hover:text-brand-700 font-medium"
            >
              <Plus size={13} /> Add
            </button>
          </CardHeader>
          <CardBody className="p-0">
            {linkedAccounts.length > 0 ? (
              <ul className="divide-y divide-neutral-100">
                {linkedAccounts.map(acc => (
                  <li
                    key={acc.SCNO}
                    className={`flex items-center gap-3 px-5 py-3 cursor-pointer hover:bg-neutral-50 transition-colors ${acc.SCNO === selectedScno ? 'bg-brand-50' : ''}`}
                    onClick={() => setSelectedScno(acc.SCNO)}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${acc.SCNO === selectedScno ? 'bg-brand-600' : 'bg-neutral-100'}`}>
                      <Zap size={13} className={acc.SCNO === selectedScno ? 'text-white' : 'text-neutral-500'} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-neutral-900 truncate">{acc.nickname || acc.SCNO}</p>
                      <p className="text-xs text-neutral-500 truncate">{acc.SCNO} · {acc.CATEGORY || 'LT'}</p>
                    </div>
                    {acc.SCNO === selectedScno && (
                      <span className="text-[10px] font-semibold text-brand-600 bg-brand-50 border border-brand-100 rounded px-1.5 py-0.5">Active</span>
                    )}
                    {linkedAccounts.length > 1 && acc.SCNO !== selectedScno && (
                      <button
                        onClick={e => { e.stopPropagation(); handleRemoveAccount(acc.SCNO); }}
                        className="p-1 rounded hover:bg-danger-50 hover:text-danger-600 text-neutral-300 transition-colors"
                      >
                        <Trash2 size={12} />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center px-6">
                <UserPlus size={28} className="text-neutral-200 mb-3" />
                <p className="text-sm text-neutral-500 mb-4">No linked accounts</p>
                <Button size="sm" variant="secondary" onClick={() => setShowAddModal(true)} leftIcon={<Plus size={13} />}>
                  Link Account
                </Button>
              </div>
            )}
          </CardBody>
        </Card>
      </div>

      {/* Modal */}
      {showAddModal && (
        <AddAccountModal onClose={() => setShowAddModal(false)} onAdd={handleAddAccount} />
      )}
    </div>
  );
}
