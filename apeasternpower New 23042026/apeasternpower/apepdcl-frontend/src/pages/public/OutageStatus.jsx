import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Zap, AlertTriangle, Map, BarChart3, ExternalLink,
  Bell, Phone, Download, Clock, CheckCircle, RefreshCw,
  Activity, Shield
} from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import axiosInstance from '../../api/axiosInstance';

const OMS_DASHBOARDS = [
  {
    icon: Activity,
    title: 'District Interruptions',
    desc: 'Real-time power supply status across all 13 districts and 5 operation circles.',
    link: 'https://oms.apeasternpower.com/powersupplystatus',
    color: 'bg-danger-50 text-danger-600',
    badge: 'Live',
    badgeVariant: 'danger',
  },
  {
    icon: BarChart3,
    title: 'Section-wise Performance',
    desc: 'Daily interruption report filtered by individual electrical sections and feeders.',
    link: 'https://oms.apeasternpower.com/performanceDailyReport',
    color: 'bg-brand-50 text-brand-600',
    badge: 'Daily',
    badgeVariant: 'brand',
  },
  {
    icon: Map,
    title: 'Feeder Map (GIS)',
    desc: 'Geographic representation of feeder status, network health, and fault locations.',
    link: 'https://oms.apeasternpower.com/feederMapStatus',
    color: 'bg-success-50 text-success-600',
    badge: 'GIS',
    badgeVariant: 'success',
  },
  {
    icon: Zap,
    title: 'OMS Main Portal',
    desc: 'Centralized dashboard for full Outage Management System and restoration tracking.',
    link: 'https://oms.apeasternpower.com/',
    color: 'bg-warning-50 text-warning-600',
    badge: 'Portal',
    badgeVariant: 'warning',
  },
];

const MOCK_OUTAGES = [
  { district: 'Visakhapatnam', feeder: 'MVP Colony 11kV', type: 'Planned', start: '06:00', end: '14:00', status: 'active', reason: 'Line maintenance & upgradation work' },
  { district: 'Kakinada',      feeder: 'Suryaraopet 33kV', type: 'Fault',   start: '03:45', end: null,    status: 'active', reason: 'Feeder tripped — restoration in progress' },
  { district: 'Vizianagaram',  feeder: 'Nellimarla 11kV',  type: 'Planned', start: '08:00', end: '12:00', status: 'restored', reason: 'HT line stringing work — completed' },
  { district: 'Srikakulam',    feeder: 'Palasa 33kV',      type: 'Planned', start: '10:00', end: '16:00', status: 'upcoming', reason: 'Transformer replacement' },
];

const STATUS_CFG = {
  active:    { label: 'Ongoing',   variant: 'danger',  icon: AlertTriangle },
  restored:  { label: 'Restored',  variant: 'success', icon: CheckCircle },
  upcoming:  { label: 'Scheduled', variant: 'warning', icon: Clock },
};

export default function OutageStatus() {
  const [filter, setFilter] = useState('all');
  const [districtFilter, setDistrictFilter] = useState('all');
  const [feederSearch, setFeederSearch] = useState('');
  const [viewMode, setViewMode] = useState('table');
  const [outages, setOutages] = useState(MOCK_OUTAGES);
  const [summary, setSummary] = useState({ total: 0, byStatus: { active: 0, restored: 0, upcoming: 0 }, districtsCovered: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const q = new URLSearchParams();
        q.set('limit', '100');
        if (filter !== 'all') {
          if (filter === 'planned') q.set('type', 'planned');
          else q.set('status', filter);
        }
        if (districtFilter !== 'all') q.set('district', districtFilter);
        if (feederSearch.trim()) q.set('feeder', feederSearch.trim());
        const res = await axiosInstance.get(`/static/outages?${q.toString()}`);
        const sumRes = await axiosInstance.get(`/static/outages/summary?${q.toString()}`);
        if (!active) return;
        if (res.data?.success && Array.isArray(res.data.data) && res.data.data.length > 0) {
          setOutages(res.data.data);
        } else {
          setOutages(MOCK_OUTAGES);
        }
        if (sumRes.data?.success && sumRes.data?.data) setSummary(sumRes.data.data);
      } catch {
        if (active) setOutages(MOCK_OUTAGES);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [filter, districtFilter, feederSearch]);

  const districts = Array.from(new Set(outages.map((o) => o.district).filter(Boolean))).sort();
  const visible = outages;
  const districtSummary = districts.map((d) => {
    const rows = visible.filter((o) => o.district === d);
    const active = rows.filter((o) => String(o.status || '').toLowerCase() === 'active').length;
    const upcoming = rows.filter((o) => String(o.status || '').toLowerCase() === 'upcoming').length;
    const restored = rows.filter((o) => String(o.status || '').toLowerCase() === 'restored').length;
    const severity = active >= 3 ? 'high' : active > 0 ? 'medium' : 'low';
    return { district: d, total: rows.length, active, upcoming, restored, severity };
  });

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-danger-700 via-danger-600 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-red-200 mb-3">Real-time Operations</p>
          <h1 className="text-3xl font-light text-white mb-3">Outage Management System</h1>
          <p className="text-red-100 text-sm max-w-xl leading-relaxed mb-6">
            Track planned and unplanned power interruptions across all 13 districts in real-time.
            APEPDCL uses smart OMS technology for faster fault detection and restoration.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-2">
              <span className="w-2 h-2 bg-red-300 rounded-full animate-pulse" />
              <span className="text-sm font-medium">OMS Live Monitoring Active</span>
            </div>
            <a href="tel:1912"
              className="flex items-center gap-2 bg-white text-danger-700 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-red-50 transition-colors">
              <Phone size={14} /> Emergency: 1912
            </a>
          </div>
        </div>
      </div>

      {/* OMS Dashboards */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-neutral-900">Live OMS Dashboards</h2>
            <p className="text-sm text-neutral-500 mt-0.5">Direct access to real-time supply monitoring systems</p>
          </div>
          <Badge variant="danger" dot>Live Data</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {OMS_DASHBOARDS.map(({ icon: Icon, title, desc, link, color, badge, badgeVariant }) => (
            <a key={title} href={link} target="_blank" rel="noreferrer"
              className="group bg-white rounded-2xl border border-neutral-200 p-5 hover:shadow-md hover:border-neutral-300 transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>
                  <Icon size={18} />
                </div>
                <div className="flex items-center gap-1.5">
                  <Badge variant={badgeVariant}>{badge}</Badge>
                  <ExternalLink size={13} className="text-neutral-300 group-hover:text-neutral-500 transition-colors" />
                </div>
              </div>
              <h3 className="font-semibold text-neutral-900 text-sm mb-1.5">{title}</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">{desc}</p>
            </a>
          ))}
        </div>

        {/* Current outages table */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl font-semibold text-neutral-900">Current Outages</h2>
              <p className="text-sm text-neutral-500 mt-0.5">Today's planned and fault-related interruptions</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {[
                { v: 'all', l: 'All' },
                { v: 'active', l: 'Ongoing' },
                { v: 'planned', l: 'Planned' },
                { v: 'upcoming', l: 'Scheduled' },
              ].map(({ v, l }) => (
                <button key={v} onClick={() => setFilter(v)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    filter === v ? 'bg-neutral-900 text-white' : 'bg-white border border-neutral-200 text-neutral-600 hover:border-neutral-400'
                  }`}>
                  {l}
                </button>
              ))}
              <select
                value={districtFilter}
                onChange={(e) => setDistrictFilter(e.target.value)}
                className="px-2 py-1.5 rounded-lg text-xs bg-white border border-neutral-200 text-neutral-600"
              >
                <option value="all">All Districts</option>
                {districts.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              <input
                value={feederSearch}
                onChange={(e) => setFeederSearch(e.target.value)}
                placeholder="Feeder search"
                className="px-2 py-1.5 rounded-lg text-xs bg-white border border-neutral-200 text-neutral-600"
              />
              <div className="ml-1 flex rounded-lg border border-neutral-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  className={`px-2 py-1.5 text-xs ${viewMode === 'table' ? 'bg-neutral-900 text-white' : 'bg-white text-neutral-600'}`}
                >
                  Table
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('visual')}
                  className={`px-2 py-1.5 text-xs ${viewMode === 'visual' ? 'bg-neutral-900 text-white' : 'bg-white text-neutral-600'}`}
                >
                  Visual
                </button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            <div className="bg-white rounded-xl border border-neutral-100 p-3"><p className="text-xs text-neutral-500">Total</p><p className="text-lg font-semibold">{summary.total || visible.length}</p></div>
            <div className="bg-white rounded-xl border border-neutral-100 p-3"><p className="text-xs text-neutral-500">Ongoing</p><p className="text-lg font-semibold text-danger-600">{summary.byStatus?.active || 0}</p></div>
            <div className="bg-white rounded-xl border border-neutral-100 p-3"><p className="text-xs text-neutral-500">Scheduled</p><p className="text-lg font-semibold text-warning-600">{summary.byStatus?.upcoming || 0}</p></div>
            <div className="bg-white rounded-xl border border-neutral-100 p-3"><p className="text-xs text-neutral-500">Districts</p><p className="text-lg font-semibold">{summary.districtsCovered || 0}</p></div>
          </div>

          <Card>
            <div className="p-4 border-b border-neutral-100 bg-neutral-50">
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">District Drill-down</p>
            </div>
            {viewMode === 'visual' ? (
              <div className="p-4 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {districtSummary.map((d) => (
                    <button
                      type="button"
                      key={d.district}
                      onClick={() => setDistrictFilter(d.district)}
                      className={`text-left rounded-xl border p-3 transition-colors ${
                        districtFilter === d.district ? 'border-brand-400 bg-brand-50' : 'border-neutral-200 bg-white hover:border-neutral-300'
                      }`}
                    >
                      <p className="text-sm font-semibold text-neutral-800">{d.district}</p>
                      <p className="text-xs text-neutral-500 mt-0.5">{d.total} feeders affected</p>
                      <div className="mt-2 flex items-center gap-1">
                        <span className={`h-2 w-2 rounded-full ${d.severity === 'high' ? 'bg-danger-500' : d.severity === 'medium' ? 'bg-warning-500' : 'bg-success-500'}`} />
                        <span className="text-[11px] text-neutral-500">Active {d.active} | Upcoming {d.upcoming}</span>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="rounded-xl border border-neutral-200 bg-white p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-2">
                    {districtFilter === 'all' ? 'All District Feeders' : `${districtFilter} Feeders`}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {visible.slice(0, 18).map((o, i) => (
                      <div key={`${o.feeder}-${i}`} className="rounded-lg border border-neutral-100 p-2">
                        <p className="text-xs font-medium text-neutral-800">{o.feeder}</p>
                        <p className="text-[11px] text-neutral-500 mt-0.5">{o.district}</p>
                        <div className="mt-1.5 flex items-center gap-1">
                          <Badge variant={o.type === 'Fault' ? 'danger' : 'warning'}>{o.type}</Badge>
                          <Badge variant={STATUS_CFG[o.status]?.variant || 'neutral'}>{STATUS_CFG[o.status]?.label || o.status}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-neutral-100 bg-neutral-50">
                      {['District', 'Feeder / Line', 'Type', 'Time', 'Status', 'Reason'].map(h => (
                        <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide text-neutral-400">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map((o, i) => {
                      const cfg = STATUS_CFG[o.status];
                      const StatusIcon = cfg.icon;
                      return (
                        <tr key={i} className="border-b border-neutral-50 hover:bg-neutral-50 transition-colors">
                          <td className="px-5 py-3.5 font-medium text-neutral-800">{o.district}</td>
                          <td className="px-5 py-3.5 text-neutral-600 font-mono text-xs">{o.feeder}</td>
                          <td className="px-5 py-3.5">
                            <Badge variant={o.type === 'Fault' ? 'danger' : 'warning'}>{o.type}</Badge>
                          </td>
                          <td className="px-5 py-3.5 text-neutral-500 whitespace-nowrap text-xs">
                            {o.start} {o.end ? `– ${o.end}` : '– ongoing'}
                          </td>
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-1.5">
                              <StatusIcon size={13} className={`text-${cfg.variant === 'danger' ? 'danger' : cfg.variant === 'success' ? 'success' : 'warning'}-600`} />
                              <Badge variant={cfg.variant}>{cfg.label}</Badge>
                            </div>
                          </td>
                          <td className="px-5 py-3.5 text-neutral-500 text-xs max-w-xs">{o.reason}</td>
                        </tr>
                      );
                    })}
                    {visible.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-5 py-10 text-center text-neutral-400">
                          <CheckCircle size={24} className="mx-auto mb-2 text-success-400" />
                          No outages matching this filter
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
            <div className="px-5 py-3 border-t border-neutral-100 bg-neutral-50 flex items-center justify-between">
              <p className="text-xs text-neutral-400 flex items-center gap-1.5">
                <RefreshCw size={11} /> {loading ? 'Loading outage feed...' : 'Data refreshed from OMS/live API with fallback'}
              </p>
              <a href="https://oms.apeasternpower.com/" target="_blank" rel="noreferrer"
                className="text-xs font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1">
                Full OMS Dashboard <ExternalLink size={11} />
              </a>
            </div>
          </Card>
        </div>

        {/* Bottom cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-brand-900 rounded-2xl p-6 text-white">
            <Bell size={20} className="text-brand-400 mb-3" />
            <h3 className="font-semibold mb-2">SMS / WhatsApp Alerts</h3>
            <p className="text-sm text-brand-300 leading-relaxed mb-4">
              Register your mobile to receive advance notifications for planned outages in your area.
            </p>
            <Link to="/complaint-registration"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-sm font-medium transition-colors">
              Register Now
            </Link>
          </div>

          <div className="bg-danger-600 rounded-2xl p-6 text-white">
            <Phone size={20} className="text-red-200 mb-3" />
            <h3 className="font-semibold mb-2">Emergency Helpline</h3>
            <p className="text-5xl font-bold my-2">1912</p>
            <p className="text-sm text-red-200">
              For live wire hazards, transformer fires, or sudden supply failures — available 24×7.
            </p>
          </div>

          <Card>
            <CardBody>
              <Download size={18} className="text-neutral-400 mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">Safety During Outages</h3>
              <p className="text-sm text-neutral-500 leading-relaxed mb-4">
                Download the official safety guide for handling power outages safely at home and work.
              </p>
              <a href="https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//customers/ENERGYSAVINGSAFETY/safety_tips/&fileName=Power_Outages.pdf"
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-neutral-200 hover:border-neutral-400 text-neutral-700 rounded-xl text-sm font-medium transition-colors">
                <Download size={13} /> Download PDF
              </a>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
