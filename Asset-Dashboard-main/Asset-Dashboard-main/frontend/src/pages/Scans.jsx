import { useState, useEffect, useCallback, useRef } from 'react'
import axios from 'axios'
import {
  Activity, AlertCircle, AlertTriangle, CheckCircle, ChevronDown,
  ChevronRight, Clock, Link2, Play, Plus, RefreshCw, Search,
  Server, Shield, Wifi, WifiOff, XCircle, Zap,
} from 'lucide-react'

// ─── constants ────────────────────────────────────────────────────────────────
const CAN_INITIATE = ['System Admin', 'DEE/IT', 'AEE/IT', 'Security Analyst']
const ACTIVE_STATUSES = ['launched', 'polling', 'ingesting', 'queued', 'discovered_completed']

const STATUS_CFG = {
  launched:             { label: 'Launched',    color: 'bg-blue-500/20 text-blue-400',   dot: 'bg-blue-400',   pulse: false },
  polling:              { label: 'Polling',     color: 'bg-amber-500/20 text-amber-400', dot: 'bg-amber-400',  pulse: true  },
  ingesting:            { label: 'Ingesting',   color: 'bg-teal-500/20 text-teal-400',   dot: 'bg-teal-400',   pulse: true  },
  completed:            { label: 'Completed',   color: 'bg-green-500/20 text-green-400', dot: 'bg-green-400',  pulse: false },
  discovered_completed: { label: 'Ingesting',   color: 'bg-teal-500/20 text-teal-400',   dot: 'bg-teal-400',   pulse: true  },
  failed:               { label: 'Failed',      color: 'bg-red-500/20 text-red-400',     dot: 'bg-red-400',    pulse: false },
  scheduled:            { label: 'Scheduled',   color: 'bg-gray-500/20 text-gray-400',   dot: 'bg-gray-400',   pulse: false },
}

const SEV_COLOR = {
  Critical: 'text-red-400',
  High:     'text-orange-400',
  Medium:   'text-amber-400',
  Low:      'text-blue-400',
}

// ─── helpers ──────────────────────────────────────────────────────────────────
const fmtDate = (d) =>
  d ? new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }) : '—'

const elapsed = (start, end) => {
  if (!start) return null
  const ms = (end ? new Date(end) : new Date()) - new Date(start)
  if (ms < 60000) return `${Math.round(ms / 1000)}s`
  if (ms < 3600000) return `${Math.round(ms / 60000)}m`
  return `${(ms / 3600000).toFixed(1)}h`
}

// ─── sub-components ───────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const cfg = STATUS_CFG[status] || { label: status, color: 'bg-gray-500/20 text-gray-400', dot: 'bg-gray-400', pulse: false }
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${cfg.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot} ${cfg.pulse ? 'animate-pulse' : ''}`} />
      {cfg.label}
    </span>
  )
}

function KpiCard({ label, value, sub, color, icon: Icon, pulse }) {
  const C = {
    teal:   { text: 'text-teal-400',   bg: 'bg-teal-400/10',   bar: 'bg-teal-400'   },
    amber:  { text: 'text-amber-400',  bg: 'bg-amber-400/10',  bar: 'bg-amber-400'  },
    green:  { text: 'text-green-400',  bg: 'bg-green-400/10',  bar: 'bg-green-400'  },
    red:    { text: 'text-red-400',    bg: 'bg-red-400/10',    bar: 'bg-red-500'    },
    blue:   { text: 'text-blue-400',   bg: 'bg-blue-400/10',   bar: 'bg-blue-400'   },
  }[color] || { text: 'text-teal-400', bg: 'bg-teal-400/10', bar: 'bg-teal-400' }
  return (
    <div className="bg-navy-700 border border-navy-600 rounded-xl p-5 relative overflow-hidden">
      <div className={`absolute left-0 top-0 bottom-0 w-[3px] ${C.bar}`} />
      <div className={`inline-flex p-2 rounded-lg ${C.bg} mb-3`}>
        <Icon className={`w-4 h-4 ${C.text} ${pulse ? 'animate-pulse' : ''}`} />
      </div>
      <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{label}</div>
      <div className={`text-3xl font-bold ${C.text} leading-none`}>{value ?? '—'}</div>
      {sub && <div className="text-xs text-gray-500 mt-1">{sub}</div>}
    </div>
  )
}

function HealthBanner({ health, loading }) {
  if (loading) return (
    <div className="bg-navy-700 border border-navy-600 rounded-xl p-4 flex items-center gap-3">
      <div className="w-4 h-4 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
      <span className="text-sm text-gray-400">Checking Nessus health…</span>
    </div>
  )
  const ok = health?.reachable
  return (
    <div className={`border rounded-xl p-4 flex items-center justify-between gap-4 ${ok ? 'bg-green-500/5 border-green-500/20' : 'bg-red-500/5 border-red-500/20'}`}>
      <div className="flex items-center gap-3">
        {ok
          ? <Wifi className="w-5 h-5 text-green-400 flex-shrink-0" />
          : <WifiOff className="w-5 h-5 text-red-400 flex-shrink-0" />}
        <div>
          <div className={`text-sm font-semibold ${ok ? 'text-green-400' : 'text-red-400'}`}>
            Nessus {ok ? `Reachable — ${health.status || 'ready'}` : 'Unreachable'}
          </div>
          {!ok && health?.error && <div className="text-xs text-gray-500 mt-0.5">{health.error}</div>}
        </div>
      </div>
      <div className="text-xs text-gray-500 text-right flex-shrink-0">
        {health?.lastSuccessfulSync
          ? <>Last sync <span className="text-gray-400">{fmtDate(health.lastSuccessfulSync)}</span></>
          : 'No sync yet'}
      </div>
    </div>
  )
}

// ─── Initiate Scan form ────────────────────────────────────────────────────────
function InitiateForm({ policies, onSuccess, onEssentialsError }) {
  const [form, setForm] = useState({ targets: '', policyId: '', scanName: '', scanType: 'unauthenticated' })
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(null)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    setErr(null)
    setBusy(true)
    try {
      const targetIps = form.targets.split(/[\s,]+/).map(t => t.trim()).filter(Boolean)
      const res = await axios.post('/scans/initiate', {
        targetIps,
        policyId: Number(form.policyId),
        scanName: form.scanName || undefined,
        scanType: form.scanType,
      })
      setForm({ targets: '', policyId: '', scanName: '', scanType: 'unauthenticated' })
      onSuccess(res.data.data)
    } catch (e) {
      const status = e.response?.status
      const msg = e.response?.data?.message || e.message
      if (status === 503) {
        onEssentialsError(msg)
      } else {
        setErr(msg)
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="block text-xs text-gray-400 mb-1.5 font-medium">Target IPs / CIDRs / Hostnames</label>
        <textarea
          value={form.targets}
          onChange={e => set('targets', e.target.value)}
          placeholder="10.0.0.1, 192.168.1.0/24, server.local"
          rows={3}
          className="w-full bg-navy-800 border border-navy-600 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-teal-400 transition-colors resize-none"
          required
        />
        <p className="text-xs text-gray-600 mt-1">Comma or space separated. Supports IPs, CIDR ranges, FQDNs.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-gray-400 mb-1.5 font-medium">Scan Policy</label>
          <select
            value={form.policyId}
            onChange={e => set('policyId', e.target.value)}
            className="w-full bg-navy-800 border border-navy-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
            required
          >
            <option value="">— select policy —</option>
            {policies.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs text-gray-400 mb-1.5 font-medium">Scan Type</label>
          <select
            value={form.scanType}
            onChange={e => set('scanType', e.target.value)}
            className="w-full bg-navy-800 border border-navy-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
          >
            <option value="unauthenticated">Unauthenticated</option>
            <option value="authenticated">Authenticated</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs text-gray-400 mb-1.5 font-medium">Scan Name <span className="text-gray-600">(optional)</span></label>
        <input
          value={form.scanName}
          onChange={e => set('scanName', e.target.value)}
          placeholder={`Asset-Scan-${new Date().toISOString().slice(0, 10)}`}
          className="w-full bg-navy-800 border border-navy-600 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-teal-400 transition-colors"
        />
      </div>

      {err && (
        <div className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-400">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>{err}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={busy}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-500 hover:bg-teal-400 disabled:opacity-50 disabled:cursor-not-allowed text-navy-900 font-semibold text-sm rounded-lg transition-colors"
      >
        {busy
          ? <><div className="w-4 h-4 border-2 border-navy-900 border-t-transparent rounded-full animate-spin" /> Initiating…</>
          : <><Play className="w-4 h-4" /> Initiate Scan</>}
      </button>
    </form>
  )
}

// ─── Link Existing Scan form ──────────────────────────────────────────────────
function LinkForm({ nessusScans, loadingNessus, onRefreshNessus, onSuccess }) {
  const [form, setForm] = useState({ nessusScanId: '', scanType: 'unauthenticated', launch: true })
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(null)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    setErr(null)
    setBusy(true)
    try {
      const res = await axios.post('/scans/link', {
        nessusScanId: Number(form.nessusScanId),
        scanType: form.scanType,
        launch: form.launch,
      })
      setForm({ nessusScanId: '', scanType: 'unauthenticated', launch: true })
      onSuccess(res.data.data)
    } catch (e) {
      const status = e.response?.status
      if (status === 409) {
        const d = e.response.data
        setErr(`Already tracked as job ${d.existingJobId?.slice(0, 8)}… — check scan history below.`)
      } else {
        setErr(e.response?.data?.message || e.message)
      }
    } finally {
      setBusy(false)
    }
  }

  const NESSUS_STATUS_COLOR = {
    running:   'text-amber-400',
    completed: 'text-green-400',
    idle:      'text-gray-400',
    stopped:   'text-gray-500',
    paused:    'text-blue-400',
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="flex items-start gap-2 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-xs text-amber-400">
        <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <span>
          Nessus Essentials restricts scan creation via API. Create your scan in the Nessus UI,
          then select it below to register and track it in this platform.
        </span>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs text-gray-400 font-medium">Nessus Scan</label>
          <button type="button" onClick={onRefreshNessus}
            className="text-xs text-teal-400 hover:text-teal-300 flex items-center gap-1 transition-colors">
            <RefreshCw className={`w-3 h-3 ${loadingNessus ? 'animate-spin' : ''}`} />
            Refresh list
          </button>
        </div>
        {loadingNessus
          ? <div className="bg-navy-800 border border-navy-600 rounded-lg px-3 py-2 text-sm text-gray-500">Loading scans…</div>
          : (
            <select
              value={form.nessusScanId}
              onChange={e => set('nessusScanId', e.target.value)}
              className="w-full bg-navy-800 border border-navy-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
              required
            >
              <option value="">— select a Nessus scan —</option>
              {nessusScans.map(s => (
                <option key={s.id} value={s.id}>
                  [{s.id}] {s.name} — {s.status}
                </option>
              ))}
              {!nessusScans.length && <option disabled>No scans found in Nessus</option>}
            </select>
          )}

        {/* Preview selected scan status */}
        {form.nessusScanId && (() => {
          const sc = nessusScans.find(s => String(s.id) === String(form.nessusScanId))
          if (!sc) return null
          return (
            <div className="mt-2 flex items-center gap-4 text-xs text-gray-500 px-1">
              <span>Status: <span className={NESSUS_STATUS_COLOR[sc.status] || 'text-gray-400'}>{sc.status}</span></span>
              {sc.lastModified && <span>Last modified: {fmtDate(sc.lastModified)}</span>}
              <span>Owner: {sc.owner}</span>
            </div>
          )
        })()}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-gray-400 mb-1.5 font-medium">Scan Type</label>
          <select
            value={form.scanType}
            onChange={e => set('scanType', e.target.value)}
            className="w-full bg-navy-800 border border-navy-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
          >
            <option value="unauthenticated">Unauthenticated</option>
            <option value="authenticated">Authenticated</option>
          </select>
        </div>
        <div className="flex items-end pb-2">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.launch}
              onChange={e => set('launch', e.target.checked)}
              className="w-4 h-4 accent-teal-400"
            />
            <span className="text-sm text-gray-300">Launch scan now</span>
          </label>
        </div>
      </div>

      {err && (
        <div className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-400">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>{err}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={busy || !form.nessusScanId}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-500 hover:bg-teal-400 disabled:opacity-50 disabled:cursor-not-allowed text-navy-900 font-semibold text-sm rounded-lg transition-colors"
      >
        {busy
          ? <><div className="w-4 h-4 border-2 border-navy-900 border-t-transparent rounded-full animate-spin" /> Linking…</>
          : <><Link2 className="w-4 h-4" /> Link & Track Scan</>}
      </button>
    </form>
  )
}

// ─── Scan History Table ────────────────────────────────────────────────────────
function ScanHistoryTable({ jobs, loading, onRefresh, refreshing }) {
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState(null)
  const [boundary, setBoundary] = useState('all')
  const [findingsByJob, setFindingsByJob] = useState({})
  const [findingsLoading, setFindingsLoading] = useState(false)
  const [selectedFinding, setSelectedFinding] = useState(null)

  const fetchFindings = useCallback(async (jobId, b = 'all') => {
    if (!jobId) return
    setFindingsLoading(true)
    try {
      const res = await axios.get(`/scans/${jobId}/findings`, { params: { limit: 1000, boundary: b } })
      setFindingsByJob((prev) => ({
        ...prev,
        [`${jobId}:${b}`]: { data: res.data?.data || [], total: res.data?.pagination?.total || 0 },
      }))
    } catch {
      setFindingsByJob((prev) => ({ ...prev, [`${jobId}:${b}`]: { data: [], total: 0 } }))
    } finally {
      setFindingsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (expanded) fetchFindings(expanded, boundary)
  }, [expanded, boundary, fetchFindings])

  // Keep findings panel fresh without manual refresh
  useEffect(() => {
    if (!expanded) return undefined
    const id = setInterval(() => {
      fetchFindings(expanded, boundary)
    }, 20000)
    return () => clearInterval(id)
  }, [expanded, boundary, fetchFindings])

  const filtered = jobs.filter(j =>
    !search ||
    j.scan_name?.toLowerCase().includes(search.toLowerCase()) ||
    j.nessus_scan_id?.includes(search) ||
    j.status?.includes(search)
  )

  return (
    <div className="bg-navy-700 border border-navy-600 rounded-xl overflow-hidden">
      {/* Table header bar */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-navy-600">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <span className="w-1 h-4 bg-teal-400 rounded-full inline-block" />
          Scan History
          {jobs.some(j => ACTIVE_STATUSES.includes(j.status)) && (
            <span className="flex items-center gap-1 text-xs text-amber-400 font-normal ml-1">
              <Activity className="w-3 h-3 animate-pulse" /> live
            </span>
          )}
        </h3>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Filter scans…"
              className="bg-navy-800 border border-navy-600 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-teal-400 transition-colors w-44"
            />
          </div>
          <button
            onClick={onRefresh}
            disabled={refreshing}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-teal-400 transition-colors px-2 py-1.5 rounded-lg hover:bg-navy-600"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-500 border-b border-navy-600 bg-navy-800/40">
              <th className="text-left px-5 py-3 font-medium w-6" />
              <th className="text-left px-4 py-3 font-medium">Scan Name</th>
              <th className="text-left px-4 py-3 font-medium">Nessus ID</th>
              <th className="text-left px-4 py-3 font-medium">Status</th>
              <th className="text-left px-4 py-3 font-medium">Findings</th>
              <th className="text-left px-4 py-3 font-medium">Type</th>
              <th className="text-left px-4 py-3 font-medium">Started</th>
              <th className="text-left px-4 py-3 font-medium">Duration</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-600/50">
            {loading && !jobs.length && (
              <tr>
                <td colSpan={8} className="py-12 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-6 h-6 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
                    <span className="text-gray-500 text-xs">Loading scan history…</span>
                  </div>
                </td>
              </tr>
            )}
            {!loading && !filtered.length && (
              <tr>
                <td colSpan={8} className="py-12 text-center">
                  <Server className="w-8 h-8 text-navy-600 mx-auto mb-2" />
                  <p className="text-gray-500 text-sm">{search ? 'No matching scans' : 'No scans yet — initiate one above'}</p>
                </td>
              </tr>
            )}
            {filtered.map(job => {
              const isExpanded = expanded === job.id
              const isActive = ACTIVE_STATUSES.includes(job.status)
              const dur = elapsed(job.started_at, job.completed_at)
              const totalFindings = (job.critical_count || 0) + (job.high_count || 0) + (job.medium_count || 0) + (job.low_count || 0)

              return [
                <tr
                  key={job.id}
                  onClick={() => setExpanded(isExpanded ? null : job.id)}
                  className={`cursor-pointer transition-colors hover:bg-navy-600/40 ${isActive ? 'bg-navy-600/20' : ''}`}
                >
                  <td className="px-5 py-3 text-gray-600">
                    {isExpanded
                      ? <ChevronDown className="w-3.5 h-3.5 text-teal-400" />
                      : <ChevronRight className="w-3.5 h-3.5" />}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-white text-sm">{job.scan_name || `Scan ${job.nessus_scan_id}`}</div>
                    <div className="text-xs text-gray-600 font-mono mt-0.5">{job.id?.slice(0, 8)}…</div>
                  </td>
                  <td className="px-4 py-3 text-gray-400 font-mono text-xs">{job.nessus_scan_id}</td>
                  <td className="px-4 py-3"><StatusBadge status={job.status} /></td>
                  <td className="px-4 py-3">
                    {job.status === 'completed' ? (
                      <div className="flex items-center gap-2 flex-wrap">
                        {job.critical_count > 0 && <span className="text-xs font-bold text-red-400">{job.critical_count}C</span>}
                        {job.high_count > 0 && <span className="text-xs font-bold text-orange-400">{job.high_count}H</span>}
                        {job.medium_count > 0 && <span className="text-xs font-bold text-amber-400">{job.medium_count}M</span>}
                        {job.low_count > 0 && <span className="text-xs font-bold text-blue-400">{job.low_count}L</span>}
                        {totalFindings === 0 && <span className="text-xs text-green-400">Clean</span>}
                      </div>
                    ) : isActive ? (
                      <span className="text-xs text-gray-500 italic">pending…</span>
                    ) : (
                      <span className="text-xs text-gray-600">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-gray-400 capitalize">{job.scan_type || '—'}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-400">{fmtDate(job.started_at || job.created_at)}</td>
                  <td className="px-4 py-3 text-xs text-gray-400">
                    {isActive && !job.completed_at
                      ? <span className="text-amber-400">{dur ? `${dur} running` : 'just started'}</span>
                      : dur || '—'}
                  </td>
                </tr>,
                isExpanded && (
                  <tr key={`${job.id}-detail`} className="bg-navy-800/60">
                    <td />
                    <td colSpan={7} className="px-4 py-4">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                        <div>
                          <div className="text-gray-500 mb-1 uppercase tracking-wider">Job ID</div>
                          <div className="font-mono text-gray-300 break-all">{job.id}</div>
                        </div>
                        <div>
                          <div className="text-gray-500 mb-1 uppercase tracking-wider">Targets</div>
                          <div className="text-gray-300">
                            {[...(job.target_ips || []), ...(job.target_hostnames || [])].join(', ') || '—'}
                          </div>
                        </div>
                        <div>
                          <div className="text-gray-500 mb-1 uppercase tracking-wider">Initiated By</div>
                          <div className="text-gray-300">{job.initiated_by_name || 'auto-discovered'}</div>
                        </div>
                        <div>
                          <div className="text-gray-500 mb-1 uppercase tracking-wider">Completed</div>
                          <div className="text-gray-300">{fmtDate(job.completed_at)}</div>
                        </div>
                        {job.error_message && (
                          <div className="col-span-4 mt-2 p-2 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
                            <span className="font-medium">Error: </span>{job.error_message}
                          </div>
                        )}
                        {job.status === 'completed' && (
                          <div className="col-span-4 mt-1">
                            <div className="grid grid-cols-4 gap-3 mb-3">
                              {['critical_count', 'high_count', 'medium_count', 'low_count'].map((k, i) => {
                                const labels = ['Critical', 'High', 'Medium', 'Low']
                                const colors = ['text-red-400', 'text-orange-400', 'text-amber-400', 'text-blue-400']
                                return (
                                  <div key={k} className="bg-navy-700 rounded-lg p-3 text-center">
                                    <div className={`text-2xl font-bold ${colors[i]}`}>{job[k] || 0}</div>
                                    <div className="text-gray-500 text-xs mt-0.5">{labels[i]}</div>
                                  </div>
                                )
                              })}
                            </div>

                            <div className="bg-navy-700 border border-navy-600 rounded-lg overflow-hidden">
                              <div className="flex items-center justify-between px-3 py-2 border-b border-navy-600">
                                <div className="text-xs text-gray-300">
                                  Full scan findings ({findingsByJob[`${job.id}:${boundary}`]?.total ?? 0})
                                </div>
                                <div className="flex items-center gap-1">
                                  {['all', 'internal', 'external'].map((b) => (
                                    <button
                                      key={b}
                                      type="button"
                                      onClick={() => setBoundary(b)}
                                      className={`px-2 py-1 text-[11px] rounded capitalize ${
                                        boundary === b ? 'bg-teal-400 text-navy-900 font-semibold' : 'text-gray-400 hover:text-white'
                                      }`}
                                    >
                                      {b}
                                    </button>
                                  ))}
                                </div>
                              </div>
                              <div className="max-h-56 overflow-y-auto">
                                {findingsLoading ? (
                                  <div className="px-3 py-4 text-gray-500 text-xs">Loading full findings…</div>
                                ) : !(findingsByJob[`${job.id}:${boundary}`]?.data || []).length ? (
                                  <div className="px-3 py-4 text-gray-500 text-xs">No findings for this view.</div>
                                ) : (
                                  <table className="w-full text-xs">
                                    <thead className="bg-navy-800/60">
                                      <tr className="text-gray-500">
                                        <th className="text-left px-3 py-2">Severity</th>
                                        <th className="text-left px-3 py-2">Plugin</th>
                                        <th className="text-left px-3 py-2">Host</th>
                                        <th className="text-left px-3 py-2">CVE</th>
                                        <th className="text-left px-3 py-2">In/Out</th>
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-navy-600/40">
                                      {(findingsByJob[`${job.id}:${boundary}`]?.data || []).slice(0, 200).map((f) => (
                                        <tr
                                          key={f.id}
                                          onClick={() => setSelectedFinding(f)}
                                          className="cursor-pointer hover:bg-navy-600/40 transition-colors"
                                        >
                                          <td className={`px-3 py-2 ${SEV_COLOR[f.severity] || 'text-gray-400'}`}>{f.severity}</td>
                                          <td className="px-3 py-2 text-gray-300">{f.plugin_name || f.title || '—'}</td>
                                          <td className="px-3 py-2 text-gray-400 font-mono">{f.host_ip || f.host_fqdn || '—'}</td>
                                          <td className="px-3 py-2 text-gray-400">{f.cve || '—'}</td>
                                          <td className="px-3 py-2 text-gray-400">{f.is_public_facing ? 'OUT' : 'IN'}</td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              ]
            })}
          </tbody>
        </table>
      </div>

      {selectedFinding && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/50" onClick={() => setSelectedFinding(null)} />
          <div className="w-full max-w-2xl bg-navy-800 border-l border-navy-600 overflow-y-auto">
            <div className="sticky top-0 bg-navy-800 border-b border-navy-600 px-5 py-4 flex items-center justify-between">
              <div>
                <div className={`text-sm font-semibold ${SEV_COLOR[selectedFinding.severity] || 'text-white'}`}>
                  {selectedFinding.severity} {selectedFinding.plugin_name || selectedFinding.title || 'Vulnerability'}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {selectedFinding.asset_hostname || selectedFinding.host_fqdn || selectedFinding.host_ip || 'Unknown host'}
                </div>
              </div>
              <button
                onClick={() => setSelectedFinding(null)}
                className="text-gray-500 hover:text-white text-sm px-2 py-1 rounded hover:bg-navy-700"
              >
                Close
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-navy-700 rounded-lg p-3">
                  <div className="text-gray-500 mb-1">Plugin ID</div>
                  <div className="text-gray-300 font-mono">{selectedFinding.plugin_id || '—'}</div>
                </div>
                <div className="bg-navy-700 rounded-lg p-3">
                  <div className="text-gray-500 mb-1">CVE</div>
                  <div className="text-gray-300">{selectedFinding.cve || '—'}</div>
                </div>
                <div className="bg-navy-700 rounded-lg p-3">
                  <div className="text-gray-500 mb-1">Host</div>
                  <div className="text-gray-300 font-mono">{selectedFinding.host_ip || selectedFinding.host_fqdn || '—'}</div>
                </div>
                <div className="bg-navy-700 rounded-lg p-3">
                  <div className="text-gray-500 mb-1">Port / Protocol</div>
                  <div className="text-gray-300">{selectedFinding.port || '—'} / {selectedFinding.protocol || '—'}</div>
                </div>
                <div className="bg-navy-700 rounded-lg p-3">
                  <div className="text-gray-500 mb-1">Boundary</div>
                  <div className="text-gray-300">{selectedFinding.is_public_facing ? 'External (OUT)' : 'Internal (IN)'}</div>
                </div>
                <div className="bg-navy-700 rounded-lg p-3">
                  <div className="text-gray-500 mb-1">Risk / EPSS / KEV</div>
                  <div className="text-gray-300">
                    {selectedFinding.risk_factor || '—'} | EPSS: {selectedFinding.epss_score ?? '—'} | KEV: {selectedFinding.in_cisa_kev ? 'Yes' : 'No'}
                  </div>
                </div>
              </div>

              <div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Description</div>
                <div className="bg-navy-700 rounded-lg p-3 text-sm text-gray-300 whitespace-pre-wrap">
                  {selectedFinding.description || 'No description available.'}
                </div>
              </div>

              <div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Solution</div>
                <div className="bg-navy-700 rounded-lg p-3 text-sm text-gray-300 whitespace-pre-wrap">
                  {selectedFinding.solution || 'No solution provided.'}
                </div>
              </div>

              <div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">See Also</div>
                <div className="bg-navy-700 rounded-lg p-3 text-sm text-teal-400 whitespace-pre-wrap break-all">
                  {selectedFinding.see_also || '—'}
                </div>
              </div>

              <div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Output</div>
                <div className="bg-navy-900 border border-navy-600 rounded-lg p-3 text-xs text-gray-300 whitespace-pre-wrap font-mono">
                  {selectedFinding.plugin_output || 'No plugin output.'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Main Scans Page ──────────────────────────────────────────────────────────
export default function Scans({ user }) {
  const canInitiate = CAN_INITIATE.includes(user?.role)
  const [tab, setTab] = useState('initiate')     // 'initiate' | 'link'
  const [health, setHealth]       = useState(null)
  const [policies, setPolicies]   = useState([])
  const [nessusScans, setNessusScans] = useState([])
  const [jobs, setJobs]           = useState([])
  const [healthLoading, setHealthLoading] = useState(true)
  const [nessusLoading, setNessusLoading] = useState(false)
  const [historyLoading, setHistoryLoading] = useState(true)
  const [historyRefreshing, setHistoryRefreshing] = useState(false)
  const [toast, setToast]         = useState(null)
  const [csvImporting, setCsvImporting] = useState(false)
  const autoRefTimer = useRef(null)
  const periodicTimer = useRef(null)

  // ── data fetchers ────────────────────────────────────────────────────────────
  const fetchHealth = useCallback(async () => {
    try {
      const r = await axios.get('/scans/health')
      setHealth(r.data.data)
    } catch { setHealth(null) }
    finally { setHealthLoading(false) }
  }, [])

  const fetchPolicies = useCallback(async () => {
    if (!canInitiate) return
    try {
      const r = await axios.get('/scans/policies')
      setPolicies(r.data.data || [])
    } catch {}
  }, [canInitiate])

  const fetchNessusScans = useCallback(async () => {
    if (!canInitiate) return
    setNessusLoading(true)
    try {
      const r = await axios.get('/scans/nessus-list')
      setNessusScans(r.data.data || [])
    } catch {}
    finally { setNessusLoading(false) }
  }, [canInitiate])

  const fetchHistory = useCallback(async (silent = false) => {
    if (!silent) setHistoryLoading(true)
    else setHistoryRefreshing(true)
    try {
      const r = await axios.get('/scans/history?limit=50')
      setJobs(r.data.data || [])
    } catch {}
    finally { setHistoryLoading(false); setHistoryRefreshing(false) }
  }, [])

  // ── mount ───────────────────────────────────────────────────────────────────
  useEffect(() => {
    fetchHealth()
    fetchPolicies()
    fetchNessusScans()
    fetchHistory()
    return () => {
      clearTimeout(autoRefTimer.current)
      clearInterval(periodicTimer.current)
    }
  }, [])

  // ── auto-refresh while active scans exist ────────────────────────────────────
  useEffect(() => {
    clearTimeout(autoRefTimer.current)
    const hasActive = jobs.some(j => ACTIVE_STATUSES.includes(j.status))
    if (hasActive) {
      autoRefTimer.current = setTimeout(() => fetchHistory(true), 20000)
    }
  }, [jobs])

  // Always auto-fetch latest jobs and Nessus list
  useEffect(() => {
    clearInterval(periodicTimer.current)
    periodicTimer.current = setInterval(() => {
      fetchHistory(true)
      fetchNessusScans()
      fetchHealth()
    }, 30000)
    return () => clearInterval(periodicTimer.current)
  }, [fetchHistory, fetchNessusScans, fetchHealth])

  // ── toast helper ─────────────────────────────────────────────────────────────
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 4000)
  }

  const handleScanSuccess = (data) => {
    showToast(`Scan job created — ID ${data.jobId?.slice(0, 8)}…`)
    fetchHistory(true)
  }

  const handleVulnCsvImport = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const form = new FormData()
    form.append('file', file)
    form.append('scanName', `Manual UI CSV Import - ${new Date().toISOString()}`)
    setCsvImporting(true)
    try {
      const res = await axios.post('/vulnerabilities/import', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      showToast(`CSV imported successfully (job ${res.data?.data?.jobId?.slice(0, 8)}...)`)
      fetchHistory(true)
    } catch (e) {
      showToast(e.response?.data?.message || e.message, 'error')
    } finally {
      setCsvImporting(false)
      event.target.value = ''
    }
  }

  const handleEssentialsError = (msg) => {
    setTab('link')
    fetchNessusScans()
    showToast('Switched to Link mode — Nessus Essentials restricts scan creation via API.', 'warn')
  }

  // ── KPI derivations ──────────────────────────────────────────────────────────
  const activeJobs = jobs.filter(j => ACTIVE_STATUSES.includes(j.status))
  const completedJobs = jobs.filter(j => j.status === 'completed')
  const totalCritical = completedJobs.reduce((s, j) => s + (j.critical_count || 0), 0)
  const totalHigh = completedJobs.reduce((s, j) => s + (j.high_count || 0), 0)

  return (
    <div className="animate-fadeIn space-y-6">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-sm font-medium transition-all
          ${toast.type === 'success' ? 'bg-green-500/20 border border-green-500/30 text-green-400'
          : toast.type === 'warn'    ? 'bg-amber-500/20 border border-amber-500/30 text-amber-400'
          :                            'bg-red-500/20 border border-red-500/30 text-red-400'}`}>
          {toast.type === 'success' ? <CheckCircle className="w-4 h-4" />
          : toast.type === 'warn'   ? <AlertTriangle className="w-4 h-4" />
          :                           <XCircle className="w-4 h-4" />}
          {toast.msg}
        </div>
      )}

      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Vulnerability Scans</h1>
          <p className="text-gray-400 text-sm mt-1">Initiate, monitor and ingest Nessus scan results</p>
        </div>
        <div className="flex items-center gap-2">
          <label className={`flex items-center gap-2 px-3 py-2 text-xs rounded-lg border cursor-pointer transition-colors ${csvImporting ? 'border-gray-600 text-gray-500' : 'border-navy-600 text-gray-400 hover:text-teal-400 hover:border-teal-400/40'}`}>
            <Plus className={`w-3.5 h-3.5 ${csvImporting ? 'animate-pulse' : ''}`} />
            {csvImporting ? 'Importing CSV...' : 'Import Vulnerability CSV'}
            <input type="file" accept=".csv" className="hidden" onChange={handleVulnCsvImport} disabled={csvImporting} />
          </label>
          <button
            onClick={() => { fetchHealth(); fetchHistory(true) }}
            className="flex items-center gap-2 px-3 py-2 text-gray-400 hover:text-teal-400 hover:bg-teal-400/10 rounded-lg transition-all text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </button>
        </div>
      </div>

      {/* Health banner */}
      <HealthBanner health={health} loading={healthLoading} />

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Active Scans"     value={activeJobs.length}     sub="Running or ingesting"       color="amber" icon={Activity} pulse={activeJobs.length > 0} />
        <KpiCard label="Completed Scans"  value={completedJobs.length}  sub="Findings ingested"          color="green" icon={CheckCircle} />
        <KpiCard label="Critical Findings" value={totalCritical}         sub="Across all completed scans" color="red"   icon={AlertCircle} />
        <KpiCard label="High Findings"    value={totalHigh}              sub="Requires prompt action"     color="amber" icon={AlertTriangle} />
      </div>

      {/* Initiate / Link panel */}
      {canInitiate && (
        <div className="bg-navy-700 border border-navy-600 rounded-xl overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-navy-600">
            {[
              { key: 'initiate', label: 'Initiate Scan',      icon: Plus  },
              { key: 'link',     label: 'Link Existing Scan',  icon: Link2 },
            ].map(t => (
              <button
                key={t.key}
                onClick={() => { setTab(t.key); if (t.key === 'link') fetchNessusScans() }}
                className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium transition-colors border-b-2 ${
                  tab === t.key
                    ? 'border-teal-400 text-teal-400 bg-teal-400/5'
                    : 'border-transparent text-gray-400 hover:text-white hover:bg-navy-600/40'
                }`}
              >
                <t.icon className="w-4 h-4" />
                {t.label}
              </button>
            ))}
            <div className="flex-1 flex items-center justify-end px-4">
              <span className="text-xs text-gray-600 flex items-center gap-1">
                <Zap className="w-3 h-3 text-amber-500" />
                New Nessus scans are auto-detected every 5 min
              </span>
            </div>
          </div>

          <div className="p-6">
            {tab === 'initiate'
              ? <InitiateForm
                  policies={policies}
                  onSuccess={handleScanSuccess}
                  onEssentialsError={handleEssentialsError}
                />
              : <LinkForm
                  nessusScans={nessusScans}
                  loadingNessus={nessusLoading}
                  onRefreshNessus={fetchNessusScans}
                  onSuccess={handleScanSuccess}
                />}
          </div>
        </div>
      )}

      {/* Read-only note for non-initiators */}
      {!canInitiate && (
        <div className="flex items-center gap-3 p-4 bg-navy-700 border border-navy-600 rounded-xl text-sm text-gray-400">
          <Shield className="w-4 h-4 flex-shrink-0 text-gray-500" />
          Scan initiation requires System Admin, DEE/IT, AEE/IT, or Security Analyst role.
          New scans started in the Nessus UI are auto-discovered every 5 minutes.
        </div>
      )}

      {/* History table */}
      <ScanHistoryTable
        jobs={jobs}
        loading={historyLoading}
        onRefresh={() => fetchHistory(true)}
        refreshing={historyRefreshing}
      />
    </div>
  )
}
