import { useState, useEffect } from 'react'
import axios from 'axios'
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js'
import { Doughnut, Bar } from 'react-chartjs-2'
import {
  Server, AlertTriangle, Shield, CheckCircle, Clock, Activity,
  Database, HardDrive, Wifi, Package, TrendingUp, TrendingDown,
  AlertCircle, Calendar, Users, Bell
} from 'lucide-react'

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

// ── Shared chart defaults ──────────────────────────────────────────────────────
const chartFont = { family: 'Inter, sans-serif', size: 11 }
const chartColor = '#94a3b8'

// ── KPI Tile ──────────────────────────────────────────────────────────────────
function KpiTile({ label, value, sub, color, icon: Icon, trend, alert }) {
  const colors = {
    teal:   { text: 'text-teal-400',   bg: 'bg-teal-400/10',   border: 'border-teal-400/20',   bar: 'bg-teal-400' },
    amber:  { text: 'text-amber-400',  bg: 'bg-amber-400/10',  border: 'border-amber-400/20',  bar: 'bg-amber-400' },
    red:    { text: 'text-red-400',    bg: 'bg-red-400/10',    border: 'border-red-400/20',    bar: 'bg-red-500' },
    blue:   { text: 'text-blue-400',   bg: 'bg-blue-400/10',   border: 'border-blue-400/20',   bar: 'bg-blue-400' },
    green:  { text: 'text-green-400',  bg: 'bg-green-400/10',  border: 'border-green-400/20',  bar: 'bg-green-400' },
    orange: { text: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-400/20', bar: 'bg-orange-400' },
  }
  const c = colors[color] || colors.teal
  return (
    <div className={`bg-navy-700 border ${alert ? 'border-red-500/40' : 'border-navy-600'} rounded-xl p-5 card-hover relative overflow-hidden`}>
      <div className={`absolute left-0 top-0 bottom-0 w-[3px] ${c.bar}`} />
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2 rounded-lg ${c.bg}`}>
          <Icon className={`w-4 h-4 ${c.text}`} />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${trend >= 0 ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'}`}>
            {trend >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {Math.abs(trend)}%
          </div>
        )}
        {alert && <AlertCircle className="w-4 h-4 text-red-400 animate-pulse" />}
      </div>
      <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{label}</div>
      <div className={`text-3xl font-bold ${c.text} leading-none mb-1`}>{value ?? '—'}</div>
      {sub && <div className="text-xs text-gray-500 mt-1">{sub}</div>}
    </div>
  )
}

// ── Compliance Bar ─────────────────────────────────────────────────────────────
function ComplianceBar({ label, pct, compliant, total, color }) {
  const colors = { green: 'bg-green-500', amber: 'bg-amber-400', red: 'bg-red-500', blue: 'bg-blue-400', teal: 'bg-teal-400' }
  const pctNum = parseFloat(pct) || 0
  const isGood = pctNum >= 90
  return (
    <div className="flex items-center gap-3">
      <div className="w-32 text-xs text-gray-400 flex-shrink-0">{label}</div>
      <div className="flex-1 bg-navy-800 rounded-full h-2 overflow-hidden">
        <div
          className={`h-2 rounded-full transition-all duration-700 ${isGood ? (colors[color] || 'bg-teal-400') : pctNum >= 70 ? 'bg-amber-400' : 'bg-red-500'}`}
          style={{ width: `${Math.min(pctNum, 100)}%` }}
        />
      </div>
      <div className={`text-xs font-bold w-12 text-right ${isGood ? 'text-green-400' : pctNum >= 70 ? 'text-amber-400' : 'text-red-400'}`}>
        {pct}%
      </div>
      <div className="text-xs text-gray-600 w-20 text-right">{compliant}/{total}</div>
    </div>
  )
}

// ── Alert Row ──────────────────────────────────────────────────────────────────
function AlertRow({ icon: Icon, label, count, color, onClick }) {
  if (!count) return null
  const colors = { red: 'text-red-400 bg-red-400/10', amber: 'text-amber-400 bg-amber-400/10', orange: 'text-orange-400 bg-orange-400/10' }
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-navy-600/50 cursor-pointer transition-colors"
    >
      <div className={`p-1.5 rounded-lg ${colors[color]?.split(' ')[1]}`}>
        <Icon className={`w-3.5 h-3.5 ${colors[color]?.split(' ')[0]}`} />
      </div>
      <span className="text-sm text-gray-300 flex-1">{label}</span>
      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${colors[color]}`}>{count}</span>
    </div>
  )
}

// ── Recent CR Row ──────────────────────────────────────────────────────────────
const CR_STATUS_STYLES = {
  'Draft':                    'bg-gray-500/20 text-gray-400',
  'Submitted':                'bg-blue-500/20 text-blue-400',
  'Under Review L1':          'bg-yellow-500/20 text-yellow-400',
  'Under Review L2':          'bg-yellow-500/20 text-yellow-400',
  'Under Review L3':          'bg-yellow-500/20 text-yellow-400',
  'Approved L1':              'bg-teal-500/20 text-teal-400',
  'Approved L2':              'bg-teal-500/20 text-teal-400',
  'Approved':                 'bg-teal-500/20 text-teal-400',
  'Rejected':                 'bg-red-500/20 text-red-400',
  'Implementation In Progress': 'bg-amber-500/20 text-amber-400',
  'PIR Pending':              'bg-purple-500/20 text-purple-400',
  'Closed':                   'bg-green-500/20 text-green-400',
  'Rolled Back':              'bg-red-500/20 text-red-400',
}
const TYPE_STYLES = {
  'Emergency': 'bg-red-500/20 text-red-400',
  'Major': 'bg-orange-500/20 text-orange-400',
  'Normal': 'bg-blue-500/20 text-blue-400',
  'Standard': 'bg-gray-500/20 text-gray-400',
  'Decommission': 'bg-purple-500/20 text-purple-400',
  'New Asset Onboarding': 'bg-teal-500/20 text-teal-400',
}

export default function Dashboard({ user }) {
  const [assetStats, setAssetStats] = useState(null)
  const [changeStats, setChangeStats] = useState(null)
  const [ticketStats, setTicketStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      axios.get('/assets/stats'),
      axios.get('/changes/stats'),
      axios.get('/vulnerabilities/tickets/stats'),
    ]).then(([a, c, tRes]) => {
      setAssetStats(a.data.data)
      setChangeStats(c.data.data)
      setTicketStats(tRes?.data?.data || {})
    }).catch(console.error).finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
        <span className="text-gray-400 text-sm">Loading dashboard...</span>
      </div>
    </div>
  )

  const s = assetStats || {}
  const c = changeStats || {}
  const t = ticketStats || {}
  const total = s.total || 0

  // ── Chart data ─────────────────────────────────────────────────────────────
  const vlanChartData = {
    labels: (s.byVlan || []).map(v => `VLAN ${v.vlan}`),
    datasets: [{
      data: (s.byVlan || []).map(v => v.count),
      backgroundColor: ['#00d4aa','#f59e0b','#3b82f6','#8b5cf6','#ef4444','#f97316','#22c55e','#06b6d4','#a855f7'],
      borderColor: '#0f2340', borderWidth: 2,
    }]
  }

  const deviceChartData = {
    labels: Object.keys(s.byDeviceType || {}),
    datasets: [{
      label: 'Assets',
      data: Object.values(s.byDeviceType || {}),
      backgroundColor: '#00d4aa88', borderColor: '#00d4aa', borderWidth: 1, borderRadius: 4,
    }]
  }

  const locationChartData = {
    labels: ['DC – Visakhapatnam', 'DR – Vijayawada', 'Main Building'],
    datasets: [{
      data: [s.byLocation?.dc || 0, s.byLocation?.dr || 0, s.byLocation?.main || 0],
      backgroundColor: ['#00d4aa', '#f59e0b', '#3b82f6'],
      borderColor: '#0f2340', borderWidth: 2,
    }]
  }

  const prodVsNonProd = {
    labels: ['Production', 'Non-Production', 'DR'],
    datasets: [{
      data: [s.byEnvironment?.Production || 0, (s.byEnvironment?.UAT || 0) + (s.byEnvironment?.Dev || 0) + (s.byEnvironment?.Staging || 0), s.byEnvironment?.DR || 0],
      backgroundColor: ['#00d4aa', '#f59e0b', '#3b82f6'],
      borderColor: '#0f2340', borderWidth: 2,
    }]
  }

  const donutOptions = {
    responsive: true, maintainAspectRatio: false, cutout: '60%',
    plugins: {
      legend: { position: 'bottom', labels: { color: chartColor, font: chartFont, padding: 12, usePointStyle: true, pointStyle: 'circle' } },
      tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.raw.toLocaleString()}` } }
    }
  }

  const barOptions = {
    responsive: true, maintainAspectRatio: false, indexAxis: 'y',
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => ` ${ctx.raw.toLocaleString()} assets` } } },
    scales: {
      x: { grid: { color: '#1e3a5f55' }, ticks: { color: chartColor, font: chartFont } },
      y: { grid: { display: false }, ticks: { color: chartColor, font: chartFont } }
    }
  }

  return (
    <div className="animate-fadeIn space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Executive Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">
            APEPDCL Asset Inventory · DC-DR Environment · {new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })}
          </p>
        </div>
        {c.pendingForMe > 0 && (
          <div className="flex items-center gap-2 px-4 py-2 bg-amber-400/10 border border-amber-400/30 rounded-xl">
            <Bell className="w-4 h-4 text-amber-400 animate-pulse" />
            <span className="text-sm text-amber-400 font-medium">{c.pendingForMe} approval{c.pendingForMe > 1 ? 's' : ''} awaiting you</span>
          </div>
        )}
      </div>

      {/* ── Row 1: Asset KPIs ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiTile label="Total Assets" value={total.toLocaleString()} sub="Across all 9 VLANs" color="teal" icon={Server} trend={2} />
        <KpiTile label="% Classified" value={`${s.classifiedPct || 0}%`} sub={`${s.classified?.toLocaleString()} classified`} color="amber" icon={Shield} />
        <KpiTile label="% BIA Mapped" value={`${s.biaMappedPct || 0}%`} sub={`${s.biaMapped?.toLocaleString()} with BIA`} color="blue" icon={Database} />
        <KpiTile label="Orphan Assets" value={s.orphan || 0} sub="No owner in CMDB" color="red" icon={AlertTriangle} alert={(s.orphan || 0) > 50} />
      </div>

      {/* ── Row 2B: Ticket Lifecycle ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <KpiTile label="Open Tickets" value={t.open_tickets || 0} sub="Active remediation work" color="blue" icon={AlertCircle} />
        <KpiTile label="Overdue Tickets" value={t.overdue_tickets || 0} sub="Past due date" color="red" icon={Clock} alert={(t.overdue_tickets || 0) > 0} />
        <KpiTile label="Unowned Tickets" value={t.unowned_tickets || 0} sub="Missing owner mapping" color="amber" icon={Users} alert={(t.unowned_tickets || 0) > 0} />
      </div>

      {/* ── Row 2: Status + Compliance KPIs ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiTile label="Running" value={(s.byStatus?.running || 0).toLocaleString()} sub="VM/Server status" color="green" icon={Activity} />
        <KpiTile label="Stopped / Down" value={(s.byStatus?.stopped || 0).toLocaleString()} sub="Needs attention" color="orange" icon={AlertCircle} alert={(s.byStatus?.stopped || 0) > 50} />
        <KpiTile label="EOL Alerts (90d)" value={s.eolAlerts || 0} sub="OS or hardware" color="red" icon={Calendar} alert={(s.eolAlerts || 0) > 0} />
        <KpiTile label="Stale Records" value={s.staleRecords || 0} sub="Not audited in 6 months" color="amber" icon={Clock} alert={(s.staleRecords || 0) > 100} />
      </div>

      {/* ── Row 3: Charts ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* VLAN Distribution Donut */}
        <div className="bg-navy-700 border border-navy-600 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-4 bg-teal-400 rounded-full inline-block" />
            Assets by VLAN
          </h3>
          <div className="h-56"><Doughnut data={vlanChartData} options={donutOptions} /></div>
        </div>

        {/* Location Split */}
        <div className="bg-navy-700 border border-navy-600 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-4 bg-teal-400 rounded-full inline-block" />
            Assets by Location
          </h3>
          <div className="h-56"><Doughnut data={locationChartData} options={donutOptions} /></div>
        </div>

        {/* Prod vs Non-Prod */}
        <div className="bg-navy-700 border border-navy-600 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-4 bg-teal-400 rounded-full inline-block" />
            Production vs Non-Prod
          </h3>
          <div className="h-56"><Doughnut data={prodVsNonProd} options={donutOptions} /></div>
        </div>
      </div>

      {/* ── Row 4: Device Type Bar + Compliance + Alerts ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Device Type Bar */}
        <div className="bg-navy-700 border border-navy-600 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-4 bg-teal-400 rounded-full inline-block" />
            Assets by Device Type
          </h3>
          <div className="h-56"><Bar data={deviceChartData} options={barOptions} /></div>
        </div>

        {/* Compliance Bars */}
        <div className="bg-navy-700 border border-navy-600 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-5 flex items-center gap-2">
            <span className="w-1 h-4 bg-teal-400 rounded-full inline-block" />
            Compliance Metrics
          </h3>
          <div className="space-y-4">
            <ComplianceBar label="Backup" pct={s.backup?.compliancePct || '0.0'} compliant={s.backup?.yes || 0} total={total} color="teal" />
            <ComplianceBar label="Patch" pct={s.patch?.compliancePct || '0.0'} compliant={s.patch?.upToDate || 0} total={total} color="green" />
            <ComplianceBar label="Antivirus" pct={s.antivirus?.compliancePct || '0.0'} compliant={s.antivirus?.installed || 0} total={total} color="blue" />
            <ComplianceBar label="Classified" pct={s.classifiedPct || '0.0'} compliant={s.classified || 0} total={total} color="amber" />
            <ComplianceBar label="BIA Mapped" pct={s.biaMappedPct || '0.0'} compliant={s.biaMapped || 0} total={total} color="teal" />
          </div>
        </div>

        {/* Compliance Alerts */}
        <div className="bg-navy-700 border border-navy-600 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-4 bg-red-400 rounded-full inline-block" />
            Compliance Alerts
          </h3>
          <div className="space-y-1">
            <AlertRow icon={HardDrive} label="Backup non-compliant (Prod)" count={s.backup?.nonCompliantProd} color="red" />
            <AlertRow icon={Shield} label="Patch stale (>30 days)" count={s.patch?.stalePending} color="orange" />
            <AlertRow icon={AlertTriangle} label="AV missing on Prod servers" count={s.antivirus?.missingProd} color="red" />
            <AlertRow icon={Calendar} label="EOL within 90 days" count={s.eolAlerts} color="amber" />
            <AlertRow icon={Clock} label="Stale records (6m)" count={s.staleRecords} color="orange" />
            <AlertRow icon={AlertCircle} label="Orphan assets (no owner)" count={s.orphan} color="orange" />
          </div>

          {/* VLAN summary mini-table */}
          <div className="mt-4 pt-4 border-t border-navy-600">
            <div className="text-xs text-gray-500 mb-2 uppercase tracking-wider">VLAN Asset Counts</div>
            <div className="grid grid-cols-3 gap-1">
              {(s.byVlan || []).map(v => (
                <div key={v.vlan} className="flex justify-between px-2 py-1 bg-navy-800 rounded text-xs">
                  <span className="text-gray-500">VLAN {v.vlan}</span>
                  <span className="text-teal-400 font-bold">{v.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Row 5: Change Mgmt Stats + Recent CRs ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Change Stats */}
        <div className="bg-navy-700 border border-navy-600 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-5 flex items-center gap-2">
            <span className="w-1 h-4 bg-amber-400 rounded-full inline-block" />
            Change Management
          </h3>
          <div className="space-y-3">
            {[
              { label: 'Total CRs', value: c.total || 0, color: 'text-white' },
              { label: 'Open / In-Flight', value: c.open || 0, color: 'text-amber-400' },
              { label: 'Awaiting Approval', value: c.pending || 0, color: 'text-yellow-400' },
              { label: 'Approved', value: c.approved || 0, color: 'text-teal-400' },
              { label: 'Rejected', value: c.rejected || 0, color: 'text-red-400' },
              { label: 'Closed Successfully', value: c.closed || 0, color: 'text-green-400' },
              { label: 'Rolled Back', value: c.rolledBack || 0, color: 'text-orange-400' },
              { label: 'Success Rate', value: `${c.successRate || 0}%`, color: c.successRate >= 90 ? 'text-green-400' : 'text-amber-400' },
            ].map(item => (
              <div key={item.label} className="flex justify-between items-center py-1 border-b border-navy-600/50">
                <span className="text-xs text-gray-400">{item.label}</span>
                <span className={`text-sm font-bold ${item.color}`}>{item.value}</span>
              </div>
            ))}
          </div>

          {c.pendingForMe > 0 && (
            <div className="mt-4 p-3 bg-amber-400/10 border border-amber-400/30 rounded-lg">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-amber-400" />
                <span className="text-xs text-amber-400 font-semibold">{c.pendingForMe} CR{c.pendingForMe > 1 ? 's' : ''} pending your approval</span>
              </div>
            </div>
          )}
        </div>

        {/* Recent Change Requests */}
        <div className="lg:col-span-2 bg-navy-700 border border-navy-600 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-4 bg-amber-400 rounded-full inline-block" />
            Recent Change Requests
          </h3>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-gray-500 border-b border-navy-600">
                  <th className="text-left pb-2 font-medium">CR ID</th>
                  <th className="text-left pb-2 font-medium">Title</th>
                  <th className="text-left pb-2 font-medium">Type</th>
                  <th className="text-left pb-2 font-medium">Status</th>
                  <th className="text-left pb-2 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-600/50">
                {(c.recentCRs || []).map(cr => (
                  <tr key={cr._id} className="hover:bg-navy-600/30 transition-colors">
                    <td className="py-2 text-teal-400 font-mono text-xs">{cr.changeId}</td>
                    <td className="py-2 max-w-[200px]">
                      <span className="text-white text-xs truncate block">{cr.title}</span>
                      <span className="text-gray-600 text-xs">{cr.raisedByName}</span>
                    </td>
                    <td className="py-2">
                      <span className={`px-2 py-0.5 text-xs rounded-full ${TYPE_STYLES[cr.changeType] || 'bg-gray-500/20 text-gray-400'}`}>
                        {cr.changeType}
                      </span>
                    </td>
                    <td className="py-2">
                      <span className={`px-2 py-0.5 text-xs rounded-full ${CR_STATUS_STYLES[cr.status] || 'bg-gray-500/20 text-gray-400'}`}>
                        {cr.status}
                      </span>
                    </td>
                    <td className="py-2 text-gray-500 text-xs">
                      {new Date(cr.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                    </td>
                  </tr>
                ))}
                {!(c.recentCRs?.length) && (
                  <tr><td colSpan={5} className="py-8 text-center text-gray-500 text-sm">No change requests yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
