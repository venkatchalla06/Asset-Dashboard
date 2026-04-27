import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import {
  Search, Plus, X, ChevronLeft, ChevronRight, Filter,
  Clock, CheckCircle, XCircle, AlertTriangle, Play,
  ChevronDown, RefreshCw, FileText, AlertCircle
} from 'lucide-react'

// ── Constants ──────────────────────────────────────────────────────────────────
const CHANGE_TYPES = ['Standard','Normal','Emergency','Major','Decommission','New Asset Onboarding']
const RISK_LEVELS  = ['Low','Medium','High','Critical']
const URGENCIES    = ['Normal','Urgent','Emergency']

const STATUS_STYLES = {
  'Draft':                    'bg-gray-500/15 text-gray-400 border-gray-500/20',
  'Submitted':                'bg-blue-500/15 text-blue-400 border-blue-500/20',
  'Under Review L1':          'bg-yellow-500/15 text-yellow-400 border-yellow-500/20',
  'Under Review L2':          'bg-yellow-500/15 text-yellow-400 border-yellow-500/20',
  'Under Review L3':          'bg-orange-500/15 text-orange-400 border-orange-500/20',
  'Approved L1':              'bg-teal-500/15 text-teal-400 border-teal-500/20',
  'Approved L2':              'bg-teal-500/15 text-teal-400 border-teal-500/20',
  'Approved':                 'bg-teal-500/15 text-teal-400 border-teal-500/20',
  'Rejected':                 'bg-red-500/15 text-red-400 border-red-500/20',
  'Implementation In Progress': 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  'Implemented':              'bg-amber-500/15 text-amber-400 border-amber-500/20',
  'PIR Pending':              'bg-purple-500/15 text-purple-400 border-purple-500/20',
  'Closed':                   'bg-green-500/15 text-green-400 border-green-500/20',
  'Rolled Back':              'bg-red-500/15 text-red-400 border-red-500/20',
}
const TYPE_STYLES = {
  'Emergency':            'bg-red-500/15 text-red-400',
  'Major':                'bg-orange-500/15 text-orange-400',
  'Normal':               'bg-blue-500/15 text-blue-400',
  'Standard':             'bg-gray-500/15 text-gray-400',
  'Decommission':         'bg-purple-500/15 text-purple-400',
  'New Asset Onboarding': 'bg-teal-500/15 text-teal-400',
}
const RISK_STYLES = {
  Critical: 'text-red-400', High: 'text-orange-400', Medium: 'text-yellow-400', Low: 'text-green-400'
}
const URGENCY_STYLES = {
  Emergency: 'bg-red-500/15 text-red-400', Urgent: 'bg-amber-500/15 text-amber-400', Normal: 'bg-gray-500/15 text-gray-400'
}

// Which roles can approve at which level
const ROLE_LEVEL = { 'Team Lead': 1, 'AEE/IT': 2, 'DEE/IT': 3, 'System Admin': 3 }

// ── Approval Action Modal ──────────────────────────────────────────────────────
function ApproveModal({ change, onClose, onDone }) {
  const [action, setAction] = useState('Approved')
  const [remarks, setRemarks] = useState('')
  const [saving, setSaving] = useState(false)

  const submit = async () => {
    setSaving(true)
    try {
      await axios.post(`/changes/${change._id}/approve`, { action, remarks })
      onDone()
    } catch (err) { alert(err.response?.data?.message || 'Error') }
    finally { setSaving(false) }
  }

  const actions = ['Approved','Rejected','Clarification Requested','Deferred','Escalated']
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-navy-800 border border-navy-600 rounded-2xl w-full max-w-md p-6">
        <div className="flex justify-between mb-5">
          <h3 className="font-semibold text-white">Approval Decision — {change.changeId}</h3>
          <button onClick={onClose}><X className="w-5 h-5 text-gray-400" /></button>
        </div>
        <div className="mb-4">
          <label className="block text-xs text-gray-400 mb-2">Action</label>
          <div className="grid grid-cols-1 gap-2">
            {actions.map(a => (
              <button key={a} onClick={() => setAction(a)}
                className={`px-4 py-2 rounded-lg text-sm text-left transition-colors border ${
                  action === a ? 'border-teal-400 bg-teal-400/10 text-teal-400' : 'border-navy-600 text-gray-400 hover:border-navy-500'
                }`}>{a}</button>
            ))}
          </div>
        </div>
        <div className="mb-5">
          <label className="block text-xs text-gray-400 mb-1">Remarks {action === 'Rejected' ? '(required)' : '(optional)'}</label>
          <textarea value={remarks} onChange={e => setRemarks(e.target.value)} rows={3}
            className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm
              focus:outline-none focus:border-teal-400 resize-none" />
        </div>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2 text-sm text-gray-400 hover:text-white border border-navy-600 rounded-lg transition-colors">Cancel</button>
          <button onClick={submit} disabled={saving || (action === 'Rejected' && !remarks.trim())}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors disabled:opacity-50 ${
              action === 'Rejected' ? 'bg-red-500 text-white hover:bg-red-600' :
              action === 'Approved' ? 'bg-teal-400 text-navy-900 hover:bg-teal-500' :
              'bg-amber-400 text-navy-900 hover:bg-amber-500'
            }`}>
            {saving ? 'Saving...' : 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── PIR Modal ─────────────────────────────────────────────────────────────────
function PIRModal({ change, onClose, onDone }) {
  const [form, setForm] = useState({ implementedSuccessfully:'Yes', rollbackOccurred:false, actualDowntimeMinutes:'', lessonsLearned:'' })
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const submit = async () => {
    setSaving(true)
    try {
      await axios.post(`/changes/${change._id}/pir`, form)
      onDone()
    } catch (err) { alert(err.response?.data?.message || 'Error') }
    finally { setSaving(false) }
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-navy-800 border border-navy-600 rounded-2xl w-full max-w-lg p-6">
        <div className="flex justify-between mb-5">
          <h3 className="font-semibold text-white">Post-Implementation Review — {change.changeId}</h3>
          <button onClick={onClose}><X className="w-5 h-5 text-gray-400" /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1">Implementation Result</label>
            <select value={form.implementedSuccessfully} onChange={e => set('implementedSuccessfully', e.target.value)}
              className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400">
              <option value="Yes">Successful</option>
              <option value="Partial">Partial</option>
              <option value="No">Failed / Not Implemented</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Actual Downtime (minutes)</label>
            <input type="number" value={form.actualDowntimeMinutes} onChange={e => set('actualDowntimeMinutes', e.target.value)}
              className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400"
              placeholder="0" />
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" id="rollback" checked={form.rollbackOccurred} onChange={e => set('rollbackOccurred', e.target.checked)}
              className="rounded border-navy-600" />
            <label htmlFor="rollback" className="text-sm text-gray-300">Rollback occurred</label>
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Lessons Learned</label>
            <textarea value={form.lessonsLearned} onChange={e => set('lessonsLearned', e.target.value)} rows={3}
              className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400 resize-none" />
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 py-2 text-sm text-gray-400 border border-navy-600 rounded-lg">Cancel</button>
          <button onClick={submit} disabled={saving}
            className="flex-1 py-2 text-sm font-semibold bg-teal-400 text-navy-900 rounded-lg hover:bg-teal-500 disabled:opacity-50 transition-colors">
            {saving ? 'Submitting...' : 'Submit PIR & Close'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Create CR Modal ────────────────────────────────────────────────────────────
const BLANK_CR = {
  title:'', description:'', justification:'', changeType:'Normal', urgency:'Normal',
  riskLevel:'Medium', riskDescription:'', rollbackPlan:'',
  raisedByName:'', raisedByDesignation:'', raisedByDepartment:'',
  targetImplementationDate:'', estimatedDowntimeMinutes:0,
  currentState:'', proposedState:'',
  preChecklist: { backupTaken:false, testedInNonProd:false, vendorApproved:false, changeWindowBooked:false, stakeholdersNotified:false },
}

function CRModal({ user, onClose, onSaved }) {
  const [form, setForm] = useState({ ...BLANK_CR, raisedByName:`${user?.firstName||''} ${user?.lastName||''}`.trim(), raisedByDesignation: user?.designation || '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))
  const setCheck = (k, v) => setForm(p => ({ ...p, preChecklist: { ...p.preChecklist, [k]: v } }))

  const submit = async (e) => {
    e.preventDefault(); setError(''); setSaving(true)
    try {
      const payload = { ...form, targetImplementationDate: form.targetImplementationDate ? new Date(form.targetImplementationDate) : null }
      await axios.post('/changes', payload)
      onSaved()
    } catch (err) { setError(err.response?.data?.message || 'Error creating CR') }
    finally { setSaving(false) }
  }

  const isMajorOrHigh = form.changeType === 'Major' || form.riskLevel === 'High' || form.riskLevel === 'Critical'

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-navy-800 border border-navy-600 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-navy-800 border-b border-navy-600 px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">New Change Request</h2>
          <button onClick={onClose}><X className="w-5 h-5 text-gray-400" /></button>
        </div>
        {error && <div className="mx-6 mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">{error}</div>}
        <form onSubmit={submit} className="p-6 space-y-6">
          {/* CR Header */}
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">CR Header</div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Title <span className="text-red-400">*</span></label>
                <input value={form.title} onChange={e => set('title', e.target.value)} required
                  className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400"
                  placeholder="e.g. SAP HANA DB Memory Upgrade – Production" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Change Type <span className="text-red-400">*</span></label>
                  <select value={form.changeType} onChange={e => set('changeType', e.target.value)}
                    className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400">
                    {CHANGE_TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Urgency</label>
                  <select value={form.urgency} onChange={e => set('urgency', e.target.value)}
                    className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400">
                    {URGENCIES.map(u => <option key={u}>{u}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Risk Level <span className="text-red-400">*</span></label>
                  <select value={form.riskLevel} onChange={e => set('riskLevel', e.target.value)}
                    className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400">
                    {RISK_LEVELS.map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Target Date <span className="text-red-400">*</span></label>
                  <input type="datetime-local" value={form.targetImplementationDate} onChange={e => set('targetImplementationDate', e.target.value)} required
                    className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Raised By</label>
                  <input value={form.raisedByName} onChange={e => set('raisedByName', e.target.value)}
                    className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Est. Downtime (mins)</label>
                  <input type="number" value={form.estimatedDowntimeMinutes} onChange={e => set('estimatedDowntimeMinutes', Number(e.target.value))}
                    className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400"
                    placeholder="0 = no downtime" />
                </div>
              </div>
            </div>
          </div>

          {/* Change Details */}
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Change Details</div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Description <span className="text-red-400">*</span></label>
                <textarea value={form.description} onChange={e => set('description', e.target.value)} required rows={3}
                  className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400 resize-none"
                  placeholder="Detailed description of what is being changed..." />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Business Justification <span className="text-red-400">*</span></label>
                <textarea value={form.justification} onChange={e => set('justification', e.target.value)} required rows={2}
                  className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400 resize-none"
                  placeholder="Why is this change needed?" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Current State</label>
                  <textarea value={form.currentState} onChange={e => set('currentState', e.target.value)} rows={2}
                    className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400 resize-none"
                    placeholder="Describe current configuration..." />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Proposed State</label>
                  <textarea value={form.proposedState} onChange={e => set('proposedState', e.target.value)} rows={2}
                    className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400 resize-none"
                    placeholder="Describe target configuration..." />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Risk Description</label>
                <textarea value={form.riskDescription} onChange={e => set('riskDescription', e.target.value)} rows={2}
                  className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400 resize-none" />
              </div>
              {isMajorOrHigh && (
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Rollback Plan <span className="text-red-400">* (required for High/Major)</span></label>
                  <textarea value={form.rollbackPlan} onChange={e => set('rollbackPlan', e.target.value)} rows={2} required={isMajorOrHigh}
                    className="w-full px-3 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400 resize-none"
                    placeholder="Step-by-step rollback procedure if change fails..." />
                </div>
              )}
            </div>
          </div>

          {/* Pre-change Checklist */}
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Pre-Change Checklist</div>
            <div className="space-y-2">
              {[
                ['backupTaken', 'Backup taken before change window'],
                ['testedInNonProd', 'Change tested in non-production environment'],
                ['vendorApproved', 'Vendor / OEM approval obtained (if applicable)'],
                ['changeWindowBooked', 'Change window booked and confirmed'],
                ['stakeholdersNotified', 'Stakeholders notified of scheduled change'],
              ].map(([key, label]) => (
                <label key={key} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" checked={form.preChecklist[key]} onChange={e => setCheck(key, e.target.checked)}
                    className="rounded border-navy-600 text-teal-400 focus:ring-teal-400" />
                  <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-gray-400 hover:text-white text-sm">Cancel</button>
            <button type="submit" disabled={saving}
              className="px-5 py-2 bg-teal-400 text-navy-900 font-semibold rounded-lg hover:bg-teal-500 text-sm disabled:opacity-50 transition-colors">
              {saving ? 'Creating...' : 'Create Change Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ── Main Changes Page ──────────────────────────────────────────────────────────
export default function Changes({ user }) {
  const [changes, setChanges] = useState([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({ page:1, limit:20, total:0, pages:0 })
  const [filters, setFilters] = useState({ status:'', changeType:'', riskLevel:'', urgency:'', search:'' })
  const [showFilters, setShowFilters] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [approveTarget, setApproveTarget] = useState(null)
  const [pirTarget, setPirTarget] = useState(null)
  const [expanded, setExpanded] = useState(null)

  const userLevel = ROLE_LEVEL[user?.role] || 0
  const canApprove = userLevel > 0

  const fetchChanges = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page: pagination.page, limit: pagination.limit })
      Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v) })
      const res = await axios.get(`/changes?${params}`)
      setChanges(res.data.data)
      setPagination(p => ({ ...p, ...res.data.pagination }))
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }, [pagination.page, filters])

  useEffect(() => { fetchChanges() }, [fetchChanges])

  const setFilter = (k, v) => { setFilters(p => ({ ...p, [k]: v })); setPagination(p => ({ ...p, page:1 })) }

  const doAction = async (id, endpoint, payload = {}) => {
    try { await axios.post(`/changes/${id}/${endpoint}`, payload); fetchChanges() }
    catch (err) { alert(err.response?.data?.message || 'Error') }
  }

  const canApproveThis = (change) => {
    if (!canApprove) return false
    return change.status === `Under Review L${userLevel}` || change.status.startsWith('Under Review') && user?.role === 'System Admin'
  }

  const activeFilterCount = Object.values(filters).filter(Boolean).length

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-bold text-white">Change Management</h1>
          <p className="text-gray-400 text-sm mt-0.5">{pagination.total} change requests · Multi-level approval workflow</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-colors ${showFilters || activeFilterCount ? 'bg-teal-400/10 border-teal-400/40 text-teal-400' : 'border-navy-600 text-gray-400 hover:text-white'}`}>
            <Filter className="w-4 h-4" />
            Filters {activeFilterCount > 0 && <span className="bg-teal-400 text-navy-900 text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">{activeFilterCount}</span>}
          </button>
          <button onClick={fetchChanges} className="p-2 border border-navy-600 text-gray-400 hover:text-white rounded-lg transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-teal-400 text-navy-900 font-semibold rounded-lg hover:bg-teal-500 text-sm transition-colors">
            <Plus className="w-4 h-4" />
            Create CR
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input type="text" placeholder="Search by CR ID, title, or requester..."
          value={filters.search} onChange={e => setFilter('search', e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-navy-700 border border-navy-600 rounded-xl text-sm text-white
            placeholder-gray-600 focus:outline-none focus:border-teal-400 transition-colors" />
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-navy-700 border border-navy-600 rounded-xl p-4 mb-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            ['status', 'Status', ['Draft','Submitted','Under Review L1','Under Review L2','Under Review L3','Approved L1','Approved L2','Approved','Rejected','Implementation In Progress','PIR Pending','Closed','Rolled Back']],
            ['changeType', 'Change Type', CHANGE_TYPES],
            ['riskLevel', 'Risk Level', RISK_LEVELS],
            ['urgency', 'Urgency', URGENCIES],
          ].map(([key, label, opts]) => (
            <div key={key}>
              <label className="block text-xs text-gray-500 mb-1">{label}</label>
              <select value={filters[key]} onChange={e => setFilter(key, e.target.value)}
                className="w-full px-3 py-2 bg-navy-800 border border-navy-600 rounded-lg text-white text-sm focus:outline-none focus:border-teal-400">
                <option value="">All</option>
                {opts.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </div>
      )}

      {/* Workflow legend */}
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        {['Draft','Under Review L1','Under Review L2','Under Review L3','Approved','Implementation In Progress','PIR Pending','Closed'].map(s => (
          <span key={s} className={`px-2 py-0.5 text-xs rounded-full border ${STATUS_STYLES[s] || 'bg-gray-500/15 text-gray-400'}`}>{s}</span>
        ))}
      </div>

      {/* Table */}
      <div className="bg-navy-700 border border-navy-600 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-navy-800 border-b border-navy-600">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase w-8"></th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">CR ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title / Requester</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Risk</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Urgency</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Target</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-600/40">
              {loading ? (
                <tr><td colSpan={9} className="py-12 text-center"><div className="flex justify-center"><div className="w-6 h-6 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" /></div></td></tr>
              ) : changes.length === 0 ? (
                <tr><td colSpan={9} className="py-12 text-center text-gray-500 text-sm">No change requests found</td></tr>
              ) : changes.map(cr => (
                <>
                  <tr key={cr._id} className="hover:bg-navy-600/30 transition-colors">
                    <td className="px-4 py-3">
                      <button onClick={() => setExpanded(expanded === cr._id ? null : cr._id)}
                        className="text-gray-500 hover:text-teal-400 transition-colors">
                        <ChevronDown className={`w-4 h-4 transition-transform ${expanded === cr._id ? 'rotate-180' : ''}`} />
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-teal-400 text-xs font-bold">{cr.changeId}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-white text-sm font-medium max-w-[220px] truncate">{cr.title}</div>
                      <div className="text-xs text-gray-500">{cr.raisedByName}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 text-xs rounded-full ${TYPE_STYLES[cr.changeType] || 'bg-gray-500/15 text-gray-400'}`}>{cr.changeType}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold ${RISK_STYLES[cr.riskLevel] || 'text-gray-400'}`}>{cr.riskLevel}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 text-xs rounded-full ${URGENCY_STYLES[cr.urgency] || 'bg-gray-500/15 text-gray-400'}`}>{cr.urgency}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 text-xs rounded-full border ${STATUS_STYLES[cr.status] || 'bg-gray-500/15 text-gray-400'}`}>{cr.status}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-400">
                      {cr.targetImplementationDate ? new Date(cr.targetImplementationDate).toLocaleDateString('en-IN',{day:'2-digit',month:'short'}) : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {cr.status === 'Draft' && cr.createdBy?._id === user?.id && (
                          <button onClick={() => doAction(cr._id, 'submit')}
                            className="px-2.5 py-1 text-xs bg-blue-500/15 text-blue-400 rounded-md hover:bg-blue-500/25 transition-colors">
                            Submit
                          </button>
                        )}
                        {canApproveThis(cr) && (
                          <button onClick={() => setApproveTarget(cr)}
                            className="px-2.5 py-1 text-xs bg-teal-500/15 text-teal-400 rounded-md hover:bg-teal-500/25 transition-colors">
                            Review
                          </button>
                        )}
                        {cr.status === 'Approved' && ['Team Lead','AEE/IT','System Admin'].includes(user?.role) && (
                          <button onClick={() => doAction(cr._id, 'implement', { implementationNotes: 'Implementation started' })}
                            className="px-2.5 py-1 text-xs bg-amber-500/15 text-amber-400 rounded-md hover:bg-amber-500/25 transition-colors">
                            Start Impl.
                          </button>
                        )}
                        {cr.status === 'Implementation In Progress' && (
                          <button onClick={() => doAction(cr._id, 'complete')}
                            className="px-2.5 py-1 text-xs bg-purple-500/15 text-purple-400 rounded-md hover:bg-purple-500/25 transition-colors">
                            Mark Done
                          </button>
                        )}
                        {cr.status === 'PIR Pending' && (
                          <button onClick={() => setPirTarget(cr)}
                            className="px-2.5 py-1 text-xs bg-green-500/15 text-green-400 rounded-md hover:bg-green-500/25 transition-colors">
                            PIR
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                  {/* Expanded detail row */}
                  {expanded === cr._id && (
                    <tr key={`${cr._id}-detail`} className="bg-navy-800/50">
                      <td colSpan={9} className="px-6 py-4">
                        <div className="grid grid-cols-3 gap-6 text-sm">
                          <div>
                            <div className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Description</div>
                            <p className="text-gray-300 text-xs leading-relaxed">{cr.description}</p>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Justification</div>
                            <p className="text-gray-300 text-xs leading-relaxed">{cr.justification}</p>
                            {cr.rollbackPlan && (
                              <>
                                <div className="text-xs text-gray-500 mt-3 mb-1 uppercase tracking-wider">Rollback Plan</div>
                                <p className="text-gray-300 text-xs leading-relaxed">{cr.rollbackPlan}</p>
                              </>
                            )}
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Approval Trail</div>
                            {cr.approvals?.length ? cr.approvals.map((a, i) => (
                              <div key={i} className="flex items-center gap-2 mb-1.5">
                                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${a.status === 'Approved' ? 'bg-teal-400/20 text-teal-400' : a.status === 'Rejected' ? 'bg-red-400/20 text-red-400' : 'bg-gray-400/20 text-gray-400'}`}>
                                  {a.level}
                                </span>
                                <span className="text-xs text-gray-400">{a.role}</span>
                                <span className={`text-xs font-medium ${a.status === 'Approved' ? 'text-teal-400' : a.status === 'Rejected' ? 'text-red-400' : 'text-gray-400'}`}>{a.status}</span>
                                {a.remarks && <span className="text-xs text-gray-600">— {a.remarks}</span>}
                              </div>
                            )) : <span className="text-xs text-gray-600">No approvals yet</span>}

                            {cr.linkedAssets?.length > 0 && (
                              <>
                                <div className="text-xs text-gray-500 mt-3 mb-1 uppercase tracking-wider">Affected Assets ({cr.linkedAssets.length})</div>
                                <div className="flex flex-wrap gap-1">
                                  {cr.linkedAssets.slice(0,5).map(a => (
                                    <span key={a._id || a} className="text-xs px-2 py-0.5 bg-navy-700 text-gray-300 rounded">{a.hostname || a.assetId || '—'}</span>
                                  ))}
                                  {cr.linkedAssets.length > 5 && <span className="text-xs text-gray-500">+{cr.linkedAssets.length-5} more</span>}
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-navy-600 flex items-center justify-between">
          <div className="text-xs text-gray-500">
            {pagination.total === 0 ? 'No results' : `${((pagination.page-1)*pagination.limit)+1}–${Math.min(pagination.page*pagination.limit,pagination.total)} of ${pagination.total} CRs`}
          </div>
          <div className="flex items-center gap-1">
            <button onClick={() => setPagination(p => ({...p, page:p.page-1}))} disabled={pagination.page<=1}
              className="p-1.5 rounded border border-navy-600 text-gray-400 hover:text-white disabled:opacity-30 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs text-gray-400 px-3">Page {pagination.page} / {pagination.pages||1}</span>
            <button onClick={() => setPagination(p => ({...p, page:p.page+1}))} disabled={pagination.page>=pagination.pages}
              className="p-1.5 rounded border border-navy-600 text-gray-400 hover:text-white disabled:opacity-30 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showModal && <CRModal user={user} onClose={() => setShowModal(false)} onSaved={() => { setShowModal(false); fetchChanges() }} />}
      {approveTarget && <ApproveModal change={approveTarget} onClose={() => setApproveTarget(null)} onDone={() => { setApproveTarget(null); fetchChanges() }} />}
      {pirTarget && <PIRModal change={pirTarget} onClose={() => setPirTarget(null)} onDone={() => { setPirTarget(null); fetchChanges() }} />}
    </div>
  )
}
