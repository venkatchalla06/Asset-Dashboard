import { useState, useEffect } from 'react'
import axios from 'axios'
import { AlertTriangle, Shield, Clock, HardDrive, Calendar, RefreshCw, ChevronDown } from 'lucide-react'

const SECTIONS = [
  { key: 'eolAssets',   label: 'OS / Hardware EOL (within 90 days)', icon: Calendar,      color: 'red',    cols: ['Asset ID','Hostname','VLAN','Location','OS EOL','HW EOL','Criticality','Owner'] },
  { key: 'patchPending',label: 'Patch Stale (>30 days In Progress / Pending)', icon: Shield, color: 'orange', cols: ['Asset ID','Hostname','VLAN','Location','Patch Status','Updated','Criticality','Owner'] },
  { key: 'avMissing',   label: 'Antivirus Missing on Production Servers', icon: AlertTriangle, color: 'red', cols: ['Asset ID','Hostname','VLAN','Location','AV Status','App Type','Criticality','Owner'] },
  { key: 'backupMissing',label: 'Backup Non-Compliant (Production, Backup=No)', icon: HardDrive, color: 'red', cols: ['Asset ID','Hostname','VLAN','Location','Backup Status','App Type','Criticality','Owner'] },
  { key: 'staleRecords',label: 'Stale Records (Not audited in 6 months)',   icon: Clock,     color: 'amber', cols: ['Asset ID','Hostname','VLAN','Location','Last Audited','Criticality','Owner'] },
]

const COLOR = {
  red:   { header:'bg-red-500/10 border-red-500/30 text-red-400',   badge:'bg-red-500/20 text-red-400',   dot:'bg-red-500' },
  orange:{ header:'bg-orange-500/10 border-orange-500/30 text-orange-400', badge:'bg-orange-500/20 text-orange-400', dot:'bg-orange-500' },
  amber: { header:'bg-amber-500/10 border-amber-500/30 text-amber-400',   badge:'bg-amber-500/20 text-amber-400',   dot:'bg-amber-500' },
}

function AlertSection({ section, data }) {
  const [open, setOpen] = useState(true)
  const c = COLOR[section.color] || COLOR.amber
  const count = data?.length || 0

  const fmtDate = d => d ? new Date(d).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'2-digit' }) : '—'

  const getCells = (asset) => {
    switch(section.key) {
      case 'eolAssets':     return [asset.assetId, asset.hostname, `VLAN ${asset.vlan}`, asset.dataCenter, fmtDate(asset.osEolDate), fmtDate(asset.hardwareEolDate), asset.criticality, asset.ownerName || '—']
      case 'patchPending':  return [asset.assetId, asset.hostname, `VLAN ${asset.vlan}`, asset.dataCenter, asset.patchStatus, fmtDate(asset.patchStatusUpdatedAt), asset.criticality, asset.ownerName || '—']
      case 'avMissing':     return [asset.assetId, asset.hostname, `VLAN ${asset.vlan}`, asset.dataCenter, asset.antivirusStatus, asset.applicationType, asset.criticality, asset.ownerName || '—']
      case 'backupMissing': return [asset.assetId, asset.hostname, `VLAN ${asset.vlan}`, asset.dataCenter, asset.backupStatus, asset.applicationType, asset.criticality, asset.ownerName || '—']
      case 'staleRecords':  return [asset.assetId, asset.hostname, `VLAN ${asset.vlan}`, asset.dataCenter, fmtDate(asset.lastAuditDate), asset.criticality, asset.ownerName || '—']
      default: return []
    }
  }

  return (
    <div className="bg-navy-700 border border-navy-600 rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className={`w-full flex items-center gap-3 px-5 py-3 border-b ${open ? c.header : 'border-navy-600 text-gray-300'} transition-colors`}>
        <div className={`w-2 h-2 rounded-full ${c.dot}`} />
        <section.icon className="w-4 h-4 flex-shrink-0" />
        <span className="font-medium text-sm flex-1 text-left">{section.label}</span>
        <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${c.badge}`}>{count}</span>
        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="overflow-x-auto">
          {count === 0 ? (
            <div className="py-8 text-center text-green-400 text-sm font-medium">
              ✓ No issues found — fully compliant
            </div>
          ) : (
            <table className="w-full text-xs">
              <thead className="bg-navy-800">
                <tr>{section.cols.map(col => (
                  <th key={col} className="px-4 py-2.5 text-left text-gray-500 font-medium uppercase tracking-wider whitespace-nowrap">{col}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-navy-600/40">
                {(data || []).map((asset, i) => {
                  const cells = getCells(asset)
                  return (
                    <tr key={i} className="hover:bg-navy-600/30 transition-colors">
                      {cells.map((cell, ci) => (
                        <td key={ci} className={`px-4 py-2.5 ${
                          ci === 0 ? 'font-mono text-teal-400 font-bold' :
                          ci === 5 && section.key === 'eolAssets' ? 'text-red-400 font-medium' :
                          ci === 4 && ['patchPending','avMissing','backupMissing'].includes(section.key) ? 'text-amber-400 font-medium' :
                          'text-gray-300'
                        } whitespace-nowrap`}>{cell}</td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  )
}

export default function ComplianceAlerts() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [lastRefreshed, setLastRefreshed] = useState(null)

  const fetchAlerts = async () => {
    setLoading(true)
    try {
      const res = await axios.get('/assets/alerts')
      setData(res.data.data)
      setLastRefreshed(new Date())
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchAlerts() }, [])

  const totalAlerts = data ? Object.values(data).reduce((sum, arr) => sum + arr.length, 0) : 0

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-bold text-white">Compliance Alerts</h1>
          <p className="text-gray-400 text-sm mt-0.5">
            {loading ? 'Loading...' : `${totalAlerts} active alerts across ${SECTIONS.length} categories`}
            {lastRefreshed && ` · Refreshed ${lastRefreshed.toLocaleTimeString('en-IN')}`}
          </p>
        </div>
        <button onClick={fetchAlerts} disabled={loading}
          className="flex items-center gap-2 px-3 py-2 border border-navy-600 text-gray-400 hover:text-white rounded-lg text-sm transition-colors disabled:opacity-50">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Summary tiles */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        {SECTIONS.map(s => {
          const count = data?.[s.key]?.length || 0
          const c = COLOR[s.color]
          return (
            <div key={s.key} className={`rounded-xl border px-4 py-3 ${count > 0 ? c.header : 'border-navy-600 bg-navy-700'}`}>
              <s.icon className={`w-4 h-4 mb-2 ${count > 0 ? '' : 'text-gray-600'}`} />
              <div className={`text-2xl font-bold ${count > 0 ? '' : 'text-gray-600'}`}>{count}</div>
              <div className="text-xs mt-1 opacity-70 leading-tight">{s.label.split('(')[0].trim()}</div>
            </div>
          )
        })}
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" /></div>
      ) : (
        <div className="space-y-4">
          {SECTIONS.map(s => <AlertSection key={s.key} section={s} data={data?.[s.key]} />)}
        </div>
      )}
    </div>
  )
}
