import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import {
  Building2, CreditCard, FileText, LogOut, User, Bell,
  Search, RefreshCw, Download, CheckCircle, Clock, AlertTriangle,
  Lightbulb, BarChart2, Zap, Menu, X
} from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { formatCurrency, formatDate } from '../../lib/utils';
import axiosInstance from '../../api/axiosInstance';
import useAuthStore from '../../store/authStore';
import { logoutRemote } from '../../api/authSession';

const MOCK_PENDING = [
  { ddNo: 'DD2025120011', scno: 'VJA0001234567', name: 'Govt. High School Bheemunipatnam', amount: 18400, dueDate: '2026-01-05', circle: 'Vizag' },
  { ddNo: 'DD2025120009', scno: 'VJA0007654321', name: 'PHC Anakapalli',                   amount: 9200,  dueDate: '2026-01-05', circle: 'Vizag' },
  { ddNo: 'DD2025110034', scno: 'EAS0003344556', name: 'Municipal Office Rajam',            amount: 24100, dueDate: '2025-12-31', circle: 'Rajam' },
  { ddNo: 'DD2025110021', scno: 'EAS0009988771', name: 'Govt. Polytechnic Srikakulam',      amount: 31500, dueDate: '2025-12-28', circle: 'Srikakulam' },
];

const MOCK_STREET_LIGHTS = [
  { feeder: 'Feeder-01 (Beach Road)',     total: 240, working: 228, faults: 12, lastChecked: '2026-01-20' },
  { feeder: 'Feeder-02 (Main Bazaar)',    total: 180, working: 174, faults: 6,  lastChecked: '2026-01-20' },
  { feeder: 'Feeder-03 (Hospital Road)',  total: 120, working: 119, faults: 1,  lastChecked: '2026-01-19' },
  { feeder: 'Feeder-04 (Colony Area)',    total: 200, working: 186, faults: 14, lastChecked: '2026-01-18' },
];

const MOCK_HOURLY = [
  { hour: '00:00', units: 42.1 }, { hour: '02:00', units: 38.4 }, { hour: '04:00', units: 35.2 },
  { hour: '06:00', units: 58.7 }, { hour: '08:00', units: 89.3 }, { hour: '10:00', units: 96.1 },
  { hour: '12:00', units: 102.5 },{ hour: '14:00', units: 98.7 }, { hour: '16:00', units: 88.4 },
  { hour: '18:00', units: 110.2 },{ hour: '20:00', units: 118.6 },{ hour: '22:00', units: 78.3 },
];

const MOCK_EXCEPTIONS = [
  { scno: 'VJA0001234567', name: 'Govt. High School', type: 'High Consumption', month: 'Dec-25', units: 8420, avgUnits: 3200, flag: 'danger' },
  { scno: 'EAS0003344556', name: 'Municipal Office',  type: 'No Consumption',   month: 'Dec-25', units: 0,    avgUnits: 1100, flag: 'warning' },
  { scno: 'VJA0009988771', name: 'PHC Chinagadili',   type: 'Meter Stopped',    month: 'Nov-25', units: 0,    avgUnits: 680,  flag: 'warning' },
];

const NAV = [
  { icon: Building2,  label: 'Dashboard',      id: 'dashboard' },
  { icon: CreditCard, label: 'DD Processing',  id: 'process' },
  { icon: Lightbulb,  label: 'Street Lights',  id: 'streetlights' },
  { icon: BarChart2,  label: 'Hourly Report',  id: 'hourly' },
  { icon: AlertTriangle, label: 'Exceptions',  id: 'exceptions' },
  { icon: FileText,   label: 'Reports',        id: 'reports' },
];

export default function DDOHome() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  const [activeView, setActiveView] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scno, setScno]             = useState('');
  const [billData, setBillData]     = useState(null);
  const [billError, setBillError]   = useState('');
  const [billLoading, setBillLoading] = useState(false);
  const [dashStats, setDashStats]   = useState(null);
  const [streetLights, setStreetLights] = useState(MOCK_STREET_LIGHTS);
  const [hourlyData, setHourlyData] = useState(MOCK_HOURLY);
  const [exceptions, setExceptions] = useState(MOCK_EXCEPTIONS);
  const [pendingDD, setPendingDD]   = useState(MOCK_PENDING);

  useEffect(() => {
    const officeId = user?.officeId || user?.circle || '';
    async function loadDDO() {
      try {
        const [dashRes, slRes, hourRes, excRes, connRes] = await Promise.allSettled([
          axiosInstance.get(`/ddo/dashboard?officeId=${encodeURIComponent(officeId)}`),
          axiosInstance.get(`/ddo/streetlight-hourly?officeId=${encodeURIComponent(officeId)}`),
          axiosInstance.get(`/ddo/office-consumption?officeId=${encodeURIComponent(officeId)}`),
          axiosInstance.get(`/ddo/exception-report?officeId=${encodeURIComponent(officeId)}`),
          axiosInstance.get(`/ddo/connection-status?officeId=${encodeURIComponent(officeId)}`),
        ]);
        if (dashRes.status === 'fulfilled' && dashRes.value?.data?.data) {
          setDashStats(dashRes.value.data.data);
        }
        if (slRes.status === 'fulfilled' && slRes.value?.data?.data?.length) {
          setStreetLights(slRes.value.data.data);
        }
        if (hourRes.status === 'fulfilled' && hourRes.value?.data?.data?.length) {
          setHourlyData(hourRes.value.data.data.map(r => ({ hour: r.HOUR || r.HR, units: parseFloat(r.UNITS || r.KWH || 0) })));
        }
        if (excRes.status === 'fulfilled' && excRes.value?.data?.data?.length) {
          setExceptions(excRes.value.data.data);
        }
        if (connRes.status === 'fulfilled' && connRes.value?.data?.data?.length) {
          setPendingDD(connRes.value.data.data);
        }
      } catch { /* fallback mock data already set */ }
    }
    loadDDO();
  }, [user?.officeId, user?.circleId]);

  async function handleFetch(e) {
    e.preventDefault();
    if (!scno.trim()) return;
    setBillLoading(true); setBillData(null); setBillError('');
    try {
      const r = await axiosInstance.get(`/bill/fetch?scno=${encodeURIComponent(scno.trim())}`);
      if (r.data.success) setBillData(r.data.data);
      else setBillError(r.data.message || 'Consumer not found.');
    } catch { setBillError('Could not fetch bill. Try again.'); }
    setBillLoading(false);
  }

  async function handleLogout() {
    await logoutRemote();
    useAuthStore.getState().clearClientSession();
    navigate('/login');
  }

  function Sidebar({ mobile }) {
    return (
      <aside className={mobile ? 'fixed inset-0 z-50 flex' : 'hidden lg:flex w-60 flex-shrink-0'}>
        {mobile && <div className="absolute inset-0 bg-neutral-900/50" onClick={() => setMobileOpen(false)} />}
        <div className={`relative z-10 ${mobile ? 'w-60' : 'w-full'} bg-brand-900 flex flex-col h-screen`}>
          <div className="px-5 py-5 border-b border-brand-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center">
                <Building2 size={18} className="text-white" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">APEPDCL</p>
                <p className="text-brand-400 text-xs">DDO Portal</p>
              </div>
            </div>
            {mobile && <button onClick={() => setMobileOpen(false)} className="text-brand-300 hover:text-white"><X size={18} /></button>}
          </div>
          <div className="px-5 py-4 border-b border-brand-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-brand-700 flex items-center justify-center">
                <User size={16} className="text-brand-200" />
              </div>
              <div className="min-w-0">
                <p className="text-white text-sm font-medium truncate">{user?.username || 'DDO Officer'}</p>
                <p className="text-brand-400 text-xs">Demand Draft Officer</p>
              </div>
            </div>
          </div>
          <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
            {NAV.map(({ icon: Icon, label, id }) => (
              <button key={id} onClick={() => { setActiveView(id); setMobileOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  activeView === id ? 'bg-brand-600 text-white font-medium' : 'text-brand-300 hover:bg-brand-800 hover:text-white'
                }`}>
                <Icon size={16} /> {label}
              </button>
            ))}
          </nav>
          <div className="px-3 py-4 border-t border-brand-800">
            <button onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-brand-300 hover:bg-red-900/50 hover:text-red-300 transition-colors">
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        </div>
      </aside>
    );
  }

  const currentLabel = NAV.find(n => n.id === activeView)?.label || 'Dashboard';

  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden">
      <Sidebar />
      {mobileOpen && <Sidebar mobile />}

      <main className="flex-1 overflow-y-auto">
        <div className="sticky top-0 z-10 bg-white border-b border-neutral-100 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 rounded-lg hover:bg-neutral-100 text-neutral-500" onClick={() => setMobileOpen(true)}>
              <Menu size={18} />
            </button>
            <div>
              <h1 className="text-base font-semibold text-neutral-900">{currentLabel}</h1>
              <p className="text-xs text-neutral-500">Government department bill management</p>
            </div>
          </div>
          <button className="relative p-2 rounded-lg hover:bg-neutral-100 text-neutral-500"><Bell size={18} /></button>
        </div>

        <div className="p-6 space-y-6">

          {/* ── Dashboard ── */}
          {activeView === 'dashboard' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Pending DDs',       value: MOCK_PENDING.length.toString(), icon: Clock,         color: 'text-warning-600 bg-warning-50' },
                  { label: 'Total Due',          value: formatCurrency(MOCK_PENDING.reduce((s, d) => s + d.amount, 0)), icon: AlertTriangle, color: 'text-danger-600 bg-danger-50' },
                  { label: 'Cleared This Month', value: '₹1,24,500', icon: CheckCircle, color: 'text-success-600 bg-success-50' },
                ].map(({ label, value, icon: Icon, color }) => (
                  <Card key={label}><CardBody className="flex items-center gap-4 py-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}><Icon size={18} /></div>
                    <div><p className="text-xs text-neutral-400">{label}</p><p className="text-lg font-bold text-neutral-900 tabular-nums">{value}</p></div>
                  </CardBody></Card>
                ))}
              </div>

              <Card>
                <CardHeader><CardTitle>Fetch Government Consumer Bill</CardTitle></CardHeader>
                <CardBody>
                  <form onSubmit={handleFetch} className="flex gap-3 mb-4">
                    <div className="relative flex-1 max-w-sm">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                      <input value={scno} onChange={e => setScno(e.target.value.toUpperCase())} placeholder="Enter SCNO"
                        className="w-full pl-9 pr-3 h-10 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 font-mono" />
                    </div>
                    <button type="submit" disabled={billLoading}
                      className="flex items-center gap-2 px-5 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-50 text-white text-sm font-medium rounded-xl transition-colors">
                      {billLoading ? <RefreshCw size={14} className="animate-spin" /> : <Search size={14} />}
                      {billLoading ? 'Fetching…' : 'Fetch Bill'}
                    </button>
                  </form>
                  {billError && <div className="p-3 bg-danger-50 border border-danger-200 rounded-xl text-danger-700 text-sm mb-3">{billError}</div>}
                  {billData && (
                    <div className="border border-neutral-200 rounded-xl p-5 space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-neutral-900">{billData.NAME}</p>
                          <p className="text-xs text-neutral-500 mt-0.5">SCNO: {billData.SCNO} · {billData.CATEGORY}</p>
                        </div>
                        <p className="text-2xl font-bold text-neutral-900">{formatCurrency(billData.TOT_BILL_AMT)}</p>
                      </div>
                      <div className="flex gap-3">
                        <Link to={`/payment-options?scno=${billData.SCNO}&mode=ddo`}
                          className="flex-1 flex items-center justify-center gap-2 bg-brand-700 hover:bg-brand-800 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors">
                          <CreditCard size={15} /> Process DD Payment
                        </Link>
                        <button className="w-11 h-11 flex items-center justify-center rounded-xl border border-neutral-200 text-neutral-500 hover:border-neutral-400 transition-colors">
                          <Download size={15} />
                        </button>
                      </div>
                    </div>
                  )}
                </CardBody>
              </Card>

              <Card>
                <CardHeader><CardTitle>Pending Demand Drafts</CardTitle></CardHeader>
                <CardBody className="p-0">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-neutral-100">
                        {['DD Number', 'SCNO', 'Institution', 'Circle', 'Due Date', 'Amount', ''].map(h => (
                          <th key={h} className="text-left px-5 py-3 text-xs font-medium text-neutral-500 whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-50">
                      {pendingDD.map(d => (
                        <tr key={d.ddNo} className="hover:bg-neutral-50 transition-colors">
                          <td className="px-5 py-3.5 font-mono text-xs text-brand-700 font-medium">{d.ddNo}</td>
                          <td className="px-5 py-3.5 font-mono text-xs text-neutral-600">{d.scno}</td>
                          <td className="px-5 py-3.5 text-neutral-800">{d.name}</td>
                          <td className="px-5 py-3.5 text-neutral-500">{d.circle}</td>
                          <td className="px-5 py-3.5 text-neutral-500">{formatDate(d.dueDate)}</td>
                          <td className="px-5 py-3.5 font-semibold text-neutral-900 tabular-nums">{formatCurrency(d.amount)}</td>
                          <td className="px-5 py-3.5">
                            <Link to={`/payment-options?scno=${d.scno}&mode=ddo`} className="text-xs text-brand-600 hover:underline font-medium">Pay</Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardBody>
              </Card>
            </>
          )}

          {/* ── DD Processing ── */}
          {activeView === 'process' && (
            <Card>
              <CardHeader><CardTitle>DD Payment Processing</CardTitle></CardHeader>
              <CardBody>
                <p className="text-sm text-neutral-500 mb-5">Process Demand Draft payments for government department electricity bills. Enter SCNO to fetch bill and proceed to payment.</p>
                <form onSubmit={handleFetch} className="flex gap-3 mb-5">
                  <div className="relative flex-1 max-w-sm">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input value={scno} onChange={e => setScno(e.target.value.toUpperCase())} placeholder="Enter SCNO"
                      className="w-full pl-9 pr-3 h-10 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 font-mono" />
                  </div>
                  <button type="submit" disabled={billLoading}
                    className="flex items-center gap-2 px-5 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-50 text-white text-sm font-medium rounded-xl transition-colors">
                    {billLoading ? <RefreshCw size={14} className="animate-spin" /> : <Search size={14} />}
                    Fetch
                  </button>
                </form>
                {billError && <div className="p-3 bg-danger-50 border border-danger-200 rounded-xl text-danger-700 text-sm mb-3">{billError}</div>}
                {billData && (
                  <div className="border border-neutral-200 rounded-xl p-5">
                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                      {[
                        { l: 'Consumer Name', v: billData.NAME },
                        { l: 'SCNO', v: billData.SCNO },
                        { l: 'Category', v: billData.CATEGORY },
                        { l: 'Total Due', v: formatCurrency(billData.TOT_BILL_AMT) },
                      ].map(({ l, v }) => (
                        <div key={l}><p className="text-xs text-neutral-400 mb-0.5">{l}</p><p className="font-semibold text-neutral-900">{v}</p></div>
                      ))}
                    </div>
                    <Link to={`/payment-options?scno=${billData.SCNO}&mode=ddo`}
                      className="w-full flex items-center justify-center gap-2 bg-brand-700 hover:bg-brand-800 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors">
                      <CreditCard size={15} /> Proceed to DD Payment
                    </Link>
                  </div>
                )}
              </CardBody>
            </Card>
          )}

          {/* ── Street Lights ── */}
          {activeView === 'streetlights' && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Total Points', value: streetLights.reduce((s, f) => s + f.total, 0), color: 'bg-neutral-900 text-white' },
                  { label: 'Working',      value: streetLights.reduce((s, f) => s + f.working, 0), color: 'bg-success-600 text-white' },
                  { label: 'Faults',       value: streetLights.reduce((s, f) => s + f.faults, 0),  color: 'bg-danger-600 text-white' },
                  { label: 'Efficiency',   value: `${((streetLights.reduce((s, f) => s + f.working, 0) / streetLights.reduce((s, f) => s + f.total, 0)) * 100).toFixed(1)}%`, color: 'bg-brand-700 text-white' },
                ].map(s => (
                  <div key={s.label} className={`${s.color} rounded-2xl p-5 text-center`}>
                    <p className="text-2xl font-bold mb-1">{s.value}</p>
                    <p className="text-xs opacity-80">{s.label}</p>
                  </div>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Feeder-wise Street Light Status</CardTitle>
                    <button className="flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-700 border border-neutral-200 px-3 py-1.5 rounded-lg">
                      <Download size={12} /> Export
                    </button>
                  </div>
                </CardHeader>
                <CardBody className="p-0">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-neutral-100 bg-neutral-50">
                        {['Feeder', 'Total Points', 'Working', 'Faults', 'Efficiency', 'Last Checked'].map(h => (
                          <th key={h} className="text-left px-5 py-3 text-xs font-medium text-neutral-500">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-50">
                      {streetLights.map(f => {
                        const eff = ((f.working / f.total) * 100).toFixed(1);
                        return (
                          <tr key={f.feeder} className="hover:bg-neutral-50 transition-colors">
                            <td className="px-5 py-3.5 font-medium text-neutral-900">{f.feeder}</td>
                            <td className="px-5 py-3.5 text-neutral-700">{f.total}</td>
                            <td className="px-5 py-3.5 text-success-700 font-semibold">{f.working}</td>
                            <td className="px-5 py-3.5">
                              <Badge variant={f.faults > 10 ? 'danger' : f.faults > 0 ? 'warning' : 'success'} dot>{f.faults}</Badge>
                            </td>
                            <td className="px-5 py-3.5">
                              <div className="flex items-center gap-2">
                                <div className="flex-1 h-1.5 bg-neutral-100 rounded-full max-w-[80px]">
                                  <div className="h-1.5 bg-success-500 rounded-full" style={{ width: `${eff}%` }} />
                                </div>
                                <span className="text-xs text-neutral-600">{eff}%</span>
                              </div>
                            </td>
                            <td className="px-5 py-3.5 text-neutral-400 text-xs">{f.lastChecked}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </CardBody>
              </Card>
            </>
          )}

          {/* ── Hourly Report ── */}
          {activeView === 'hourly' && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Hourly Consumption Report — Today</CardTitle>
                  <button className="flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-700 border border-neutral-200 px-3 py-1.5 rounded-lg">
                    <Download size={12} /> Export CSV
                  </button>
                </div>
              </CardHeader>
              <CardBody>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  {[
                    { l: 'Peak Units', v: `${Math.max(...hourlyData.map(h => h.units))} kWh`, c: 'text-danger-600' },
                    { l: 'Total Today', v: `${hourlyData.reduce((s, h) => s + h.units, 0).toFixed(1)} kWh`, c: 'text-brand-700' },
                    { l: 'Off-Peak Avg', v: '38.5 kWh', c: 'text-success-600' },
                    { l: 'Peak Hour', v: '8 PM – 10 PM', c: 'text-warning-600' },
                  ].map(s => (
                    <div key={s.l} className="bg-neutral-50 rounded-xl p-4">
                      <p className="text-xs text-neutral-400 mb-1">{s.l}</p>
                      <p className={`text-lg font-bold ${s.c}`}>{s.v}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-neutral-50 rounded-xl p-4">
                  <div className="flex items-end gap-1.5 h-40">
                    {hourlyData.map(h => {
                      const pct = (h.units / 120) * 100;
                      return (
                        <div key={h.hour} className="flex-1 flex flex-col items-center gap-1">
                          <div className="w-full bg-brand-600 rounded-t" style={{ height: `${pct}%`, minHeight: '4px' }} title={`${h.units} kWh`} />
                          <span className="text-[9px] text-neutral-400 rotate-45 origin-left whitespace-nowrap">{h.hour}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <table className="w-full text-sm mt-5">
                  <thead>
                    <tr className="border-b border-neutral-100">
                      {['Hour', 'Units (kWh)', 'Status'].map(h => (
                        <th key={h} className="text-left px-3 py-2 text-xs font-medium text-neutral-500">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-50">
                    {hourlyData.map(h => (
                      <tr key={h.hour} className="hover:bg-neutral-50">
                        <td className="px-3 py-2.5 font-mono text-xs text-neutral-700">{h.hour}</td>
                        <td className="px-3 py-2.5 font-semibold text-neutral-900">{h.units}</td>
                        <td className="px-3 py-2.5">
                          <Badge variant={h.units > 100 ? 'danger' : h.units > 70 ? 'warning' : 'neutral'} dot>
                            {h.units > 100 ? 'High' : h.units > 70 ? 'Normal' : 'Low'}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardBody>
            </Card>
          )}

          {/* ── Exceptions ── */}
          {activeView === 'exceptions' && (
            <Card>
              <CardHeader><CardTitle>Exception Report — Anomalous Consumers</CardTitle></CardHeader>
              <CardBody>
                <p className="text-sm text-neutral-500 mb-5">Flagged government connections with unusual consumption patterns requiring field inspection.</p>
                <div className="space-y-3">
                  {exceptions.map(ex => (
                    <div key={ex.scno} className={`border rounded-xl p-5 ${ex.flag === 'danger' ? 'border-danger-200 bg-danger-50' : 'border-warning-200 bg-warning-50'}`}>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant={ex.flag} dot>{ex.type}</Badge>
                            <span className="text-xs text-neutral-500">{ex.month}</span>
                          </div>
                          <p className="font-semibold text-neutral-900">{ex.name}</p>
                          <p className="text-xs text-neutral-500 font-mono">{ex.scno}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-xs text-neutral-400">Recorded</p>
                          <p className={`text-lg font-bold ${ex.flag === 'danger' ? 'text-danger-700' : 'text-warning-700'}`}>{ex.units} kWh</p>
                          <p className="text-xs text-neutral-400">Avg: {ex.avgUnits} kWh</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          )}

          {/* ── Reports ── */}
          {activeView === 'reports' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { icon: FileText,   title: 'Monthly Consumption Report',    desc: 'Month-wise consumption for all government connections.', color: 'bg-brand-50 text-brand-600' },
                { icon: Lightbulb,  title: 'Street Light Monthly Report',   desc: 'Feeder-wise street light operational summary.',           color: 'bg-amber-50 text-amber-600' },
                { icon: BarChart2,  title: 'Demand Draft Settlement Report',desc: 'Monthly DD clearance vs outstanding summary.',            color: 'bg-success-50 text-success-600' },
                { icon: AlertTriangle, title: 'Exception & Anomaly Report', desc: 'Flagged consumers with abnormal usage patterns.',        color: 'bg-danger-50 text-danger-600' },
                { icon: Zap,        title: 'Load Profile Report',           desc: '30-minute interval demand data for MDI tracking.',       color: 'bg-purple-50 text-purple-600' },
                { icon: Download,   title: 'Connection Status Report',      desc: 'Active, disconnected, and surrendered connections.',      color: 'bg-neutral-100 text-neutral-600' },
              ].map(r => (
                <div key={r.title} className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-card flex items-start gap-4 hover:shadow-md transition-shadow cursor-pointer group">
                  <div className={`w-10 h-10 rounded-xl ${r.color} flex items-center justify-center flex-shrink-0`}>
                    <r.icon size={18} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-neutral-900 text-sm group-hover:text-brand-700 transition-colors">{r.title}</h3>
                    <p className="text-xs text-neutral-500 mt-1 leading-relaxed">{r.desc}</p>
                  </div>
                  <Download size={14} className="text-neutral-300 group-hover:text-brand-500 transition-colors flex-shrink-0 mt-1" />
                </div>
              ))}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
