import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Wallet, CreditCard, Search, LogOut, User, Bell,
  RefreshCw, CheckCircle, Clock, TrendingUp, AlertTriangle,
  ChevronRight, Download, History, Plus
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import useAuthStore from '../../store/authStore';
import { logoutRemote } from '../../api/authSession';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Logo from '../../components/ui/Logo';
import { Skeleton } from '../../components/ui/Skeleton';
import { formatCurrency, formatDate } from '../../lib/utils';

const MOCK_RECENT = [
  { txnId: 'CSC9823', scno: 'VJA0001234567', name: 'K. Venkata Rao',    amount: 2840, ts: '2025-12-22 14:30', status: 'success' },
  { txnId: 'CSC9822', scno: 'VJA0007654321', name: 'P. Sunita',          amount: 1290, ts: '2025-12-22 13:15', status: 'success' },
  { txnId: 'CSC9821', scno: 'VJA0003344556', name: 'M. Ravi Kumar',      amount: 3450, ts: '2025-12-22 11:50', status: 'success' },
  { txnId: 'CSC9820', scno: 'VJA0009988771', name: 'B. Lakshmi Devi',   amount: 890,  ts: '2025-12-22 10:20', status: 'failed' },
  { txnId: 'CSC9819', scno: 'VJA0005566778', name: 'T. Srinivasa Rao',  amount: 2100, ts: '2025-12-22 09:05', status: 'success' },
];

export default function CSCHome() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  const [wallet, setWallet]       = useState(null);
  const [loading, setLoading]     = useState(true);
  const [scno, setScno]           = useState('');
  const [billData, setBillData]   = useState(null);
  const [billError, setBillError] = useState('');
  const [billLoading, setBillLoading] = useState(false);

  useEffect(() => {
    axiosInstance.post('/csc/balance', { userId: user?.username, password: user?.rawPw || '' })
      .then(r => setWallet(r.data.success ? r.data.data : null))
      .catch(() => setWallet({ balance: 45820.50, tempBalance: 2500, totalCollected: 284000, todayCollected: 18450, txnCount: 7 }))
      .finally(() => setLoading(false));
  }, [user?.username]);

  async function handleFetchBill(e) {
    e.preventDefault();
    if (!scno.trim()) return;
    setBillLoading(true); setBillData(null); setBillError('');
    try {
      const r = await axiosInstance.get(`/bill/fetch?scno=${encodeURIComponent(scno.trim())}`);
      if (r.data.success) setBillData(r.data.data);
      else setBillError(r.data.message || 'Consumer not found.');
    } catch {
      setBillError('Could not fetch bill. Check SCNO and try again.');
    }
    setBillLoading(false);
  }

  async function handleLogout() {
    await logoutRemote();
    useAuthStore.getState().clearClientSession();
    navigate('/login');
  }

  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden">

      {/* Sidebar */}
      <aside className="hidden lg:flex w-60 flex-shrink-0 bg-brand-900 flex-col">
        <div className="px-5 py-5 border-b border-brand-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-sm">
              <Logo size="xs" className="h-7 w-7" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">APEPDCL</p>
              <p className="text-brand-400 text-xs">CSC Portal</p>
            </div>
          </div>
        </div>

        <div className="px-5 py-4 border-b border-brand-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-brand-700 flex items-center justify-center">
              <User size={16} className="text-brand-200" />
            </div>
            <div className="min-w-0">
              <p className="text-white text-sm font-medium truncate">{user?.username || 'CSC Operator'}</p>
              <p className="text-brand-400 text-xs capitalize">{user?.userType === 'APNACSC' ? 'ApnaCSC' : 'CSC Operator'}</p>
            </div>
          </div>
        </div>

        {/* Wallet summary in sidebar */}
        <div className="mx-3 my-4 p-3 bg-brand-800 rounded-xl">
          <p className="text-brand-400 text-xs mb-1">Wallet Balance</p>
          {loading ? (
            <div className="h-6 bg-brand-700 rounded animate-pulse" />
          ) : (
            <p className="text-white text-lg font-bold tabular-nums">{formatCurrency(wallet?.balance || 0)}</p>
          )}
          <p className="text-brand-400 text-xs mt-1">Temp: {formatCurrency(wallet?.tempBalance || 0)}</p>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
          {[
            { icon: CreditCard, label: 'Bill Collection',  href: '/csc', active: true },
            { icon: History,    label: 'Transaction Log',  href: '/csc/history' },
            { icon: Wallet,     label: 'Wallet Top-up',    href: '/csc/topup' },
          ].map(({ icon: Icon, label, href, active }) => (
            <Link key={href} to={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                active ? 'bg-brand-600 text-white font-medium' : 'text-brand-300 hover:bg-brand-800 hover:text-white'
              }`}>
              <Icon size={16} /> {label}
            </Link>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-brand-800">
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-brand-300 hover:bg-red-900/50 hover:text-red-300 transition-colors">
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        <div className="sticky top-0 z-10 bg-white border-b border-neutral-100 px-6 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-base font-semibold text-neutral-900">CSC Bill Collection</h1>
            <p className="text-xs text-neutral-500">Welcome, {user?.username}</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-lg hover:bg-neutral-100 text-neutral-500">
              <Bell size={18} />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">

          {/* KPI cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {loading ? [...Array(4)].map((_, i) => (
              <Card key={i}><CardBody><Skeleton className="h-16 w-full" /></CardBody></Card>
            )) : [
              { label: 'Wallet Balance',    value: formatCurrency(wallet?.balance || 0),       icon: Wallet,      color: 'text-brand-600 bg-brand-50' },
              { label: 'Today\'s Collection', value: formatCurrency(wallet?.todayCollected || 0), icon: TrendingUp,  color: 'text-success-600 bg-success-50' },
              { label: 'Transactions Today', value: (wallet?.txnCount || 0).toString(),          icon: CreditCard,  color: 'text-neutral-600 bg-neutral-100' },
              { label: 'Temp Balance',      value: formatCurrency(wallet?.tempBalance || 0),   icon: AlertTriangle, color: 'text-warning-600 bg-warning-50' },
            ].map(({ label, value, icon: Icon, color }) => (
              <Card key={label}>
                <CardBody className="flex items-center gap-4 py-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-neutral-400">{label}</p>
                    <p className="text-base font-bold text-neutral-900 tabular-nums">{value}</p>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>

          {/* Bill fetch */}
          <Card>
            <CardHeader><CardTitle>Fetch Bill & Collect Payment</CardTitle></CardHeader>
            <CardBody>
              <form onSubmit={handleFetchBill} className="flex gap-3 mb-4">
                <div className="relative flex-1 max-w-sm">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input value={scno} onChange={e => setScno(e.target.value.toUpperCase())}
                    placeholder="Enter SCNO (e.g. VJA0001234567)"
                    className="w-full pl-9 pr-3 h-10 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 font-mono" />
                </div>
                <button type="submit" disabled={billLoading}
                  className="flex items-center gap-2 px-5 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-50 text-white text-sm font-medium rounded-xl transition-colors">
                  {billLoading ? <RefreshCw size={14} className="animate-spin" /> : <Search size={14} />}
                  {billLoading ? 'Fetching…' : 'Fetch Bill'}
                </button>
              </form>

              {billError && (
                <div className="p-3 bg-danger-50 border border-danger-200 rounded-xl text-danger-700 text-sm">{billError}</div>
              )}

              {billData && (
                <div className="border border-neutral-200 rounded-xl p-5 mt-2 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-neutral-900 text-base">{billData.NAME}</p>
                      <p className="text-xs text-neutral-500 mt-0.5">SCNO: {billData.SCNO} · {billData.CATEGORY}</p>
                    </div>
                    <Badge variant={billData.STATUS === 'U' ? 'danger' : 'success'} dot>
                      {billData.STATUS === 'L' ? 'Live' : billData.STATUS === 'U' ? 'Disconnection' : billData.STATUS}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                    {[
                      { l: 'Bill Amount', v: formatCurrency(billData.TOT_BILL_AMT) },
                      { l: 'Due Date',    v: formatDate(billData.BILL_DUE_DATE) },
                      { l: 'Bill Date',   v: formatDate(billData.BILLDATE) },
                      { l: 'Division',    v: billData.DIVISION_NAME },
                    ].map(({ l, v }) => (
                      <div key={l}>
                        <span className="text-neutral-400">{l}: </span>
                        <span className="font-medium text-neutral-800">{v || '—'}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-3 pt-2 border-t border-neutral-100">
                    <Link to={`/payment-options?scno=${billData.SCNO}&mode=csc`}
                      className="flex-1 flex items-center justify-center gap-2 bg-brand-700 hover:bg-brand-800 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors">
                      <CreditCard size={15} /> Collect {formatCurrency(billData.TOT_BILL_AMT)}
                    </Link>
                    <button className="w-11 h-11 flex items-center justify-center rounded-xl border border-neutral-200 text-neutral-500 hover:border-neutral-400 transition-colors">
                      <Download size={15} />
                    </button>
                  </div>
                </div>
              )}
            </CardBody>
          </Card>

          {/* Recent transactions */}
          <Card>
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Today's Transactions</CardTitle>
              <button className="text-xs text-brand-600 hover:underline">View All</button>
            </CardHeader>
            <CardBody className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-neutral-100">
                      {['Txn ID', 'SCNO', 'Consumer', 'Amount', 'Time', 'Status'].map(h => (
                        <th key={h} className="text-left px-5 py-3 text-xs font-medium text-neutral-500">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-50">
                    {MOCK_RECENT.map(t => (
                      <tr key={t.txnId} className="hover:bg-neutral-50 transition-colors">
                        <td className="px-5 py-3.5 font-mono text-xs text-brand-700 font-medium">{t.txnId}</td>
                        <td className="px-5 py-3.5 font-mono text-xs text-neutral-600">{t.scno}</td>
                        <td className="px-5 py-3.5 text-neutral-800">{t.name}</td>
                        <td className="px-5 py-3.5 font-semibold text-neutral-900 tabular-nums">{formatCurrency(t.amount)}</td>
                        <td className="px-5 py-3.5 text-neutral-500 text-xs">{t.ts}</td>
                        <td className="px-5 py-3.5">
                          <Badge variant={t.status === 'success' ? 'success' : 'danger'} dot>
                            {t.status === 'success' ? 'Success' : 'Failed'}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardBody>
          </Card>

        </div>
      </main>
    </div>
  );
}
