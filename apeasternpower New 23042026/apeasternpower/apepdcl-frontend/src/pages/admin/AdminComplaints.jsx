import React, { useEffect, useState } from 'react';
import {
  AlertTriangle, Search, CheckCircle, Clock, XCircle,
  MessageSquare, User, MapPin, ChevronDown, Eye, RefreshCw
} from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { formatDate } from '../../lib/utils';
import axiosInstance from '../../api/axiosInstance';

const MOCK_COMPLAINTS = [
  { id: 'CMP20251228001', date: '2025-12-28', name: 'Ravi Kumar',     scno: 'VJA0001234567', type: 'Billing Dispute',      priority: 'high',   status: 'open',       circle: 'Visakhapatnam', assignedTo: 'AE-VSP-01', lastUpdate: '2025-12-28' },
  { id: 'CMP20251226002', date: '2025-12-26', name: 'Lakshmi Devi',   scno: 'VZM0005678901', type: 'Meter Fault',          priority: 'medium', status: 'in_progress', circle: 'Vizianagaram',  assignedTo: 'AE-VZM-03', lastUpdate: '2025-12-27' },
  { id: 'CMP20251224003', date: '2025-12-24', name: 'Prasad Rao',     scno: 'SKL0009876543', type: 'Supply Interruption',  priority: 'high',   status: 'resolved',    circle: 'Srikakulam',    assignedTo: 'AE-SKL-02', lastUpdate: '2025-12-26' },
  { id: 'CMP20251222004', date: '2025-12-22', name: 'Sai Industries', scno: 'HT001234',      type: 'High Bill Amount',     priority: 'low',    status: 'open',        circle: 'Visakhapatnam', assignedTo: null,        lastUpdate: '2025-12-22' },
  { id: 'CMP20251220005', date: '2025-12-20', name: 'K. Satyanarayana', scno: 'VSP0007788990', type: 'Disconnection Dispute', priority: 'high', status: 'escalated',  circle: 'Visakhapatnam', assignedTo: 'DEE-VSP',   lastUpdate: '2025-12-27' },
  { id: 'CMP20251218006', date: '2025-12-18', name: 'Venkata Rao',    scno: 'EGL0001112233', type: 'New Connection Delay', priority: 'medium', status: 'resolved',    circle: 'Eluru',         assignedTo: 'AE-ELR-01', lastUpdate: '2025-12-23' },
];

const PRIORITY_CFG = {
  high:   { variant: 'danger',  label: 'High' },
  medium: { variant: 'warning', label: 'Medium' },
  low:    { variant: 'neutral', label: 'Low' },
};

const STATUS_CFG = {
  open:        { variant: 'danger',  label: 'Open',        icon: AlertTriangle },
  in_progress: { variant: 'brand',   label: 'In Progress', icon: RefreshCw },
  resolved:    { variant: 'success', label: 'Resolved',    icon: CheckCircle },
  escalated:   { variant: 'warning', label: 'Escalated',   icon: ChevronDown },
  closed:      { variant: 'neutral', label: 'Closed',      icon: CheckCircle },
  reopened:    { variant: 'danger',  label: 'Reopened',    icon: AlertTriangle },
};

const COMPLAINT_TYPES = ['All Types', 'Billing Dispute', 'Meter Fault', 'Supply Interruption', 'High Bill Amount', 'Disconnection Dispute', 'New Connection Delay'];

export default function AdminComplaints() {
  const [search, setSearch]       = useState('');
  const [statusFilter, setStatus] = useState('all');
  const [typeFilter, setType]     = useState('All Types');
  const [expanded, setExpanded]   = useState(null);
  const [incidentQueue, setIncidentQueue] = useState([]);
  const [queueSummary, setQueueSummary] = useState({ total: 0, breachedCount: 0, byAssignee: {} });
  const [assigningId, setAssigningId] = useState('');
  const [queueStatusFilter, setQueueStatusFilter] = useState('all');
  const [queueAssigneeFilter, setQueueAssigneeFilter] = useState('all');
  const [queueBreachedOnly, setQueueBreachedOnly] = useState(false);
  const [auditIncidentId, setAuditIncidentId] = useState('');
  const [auditItems, setAuditItems] = useState([]);
  const [noteDraft, setNoteDraft] = useState('');
  const [auditReportRows, setAuditReportRows] = useState([]);
  const [auditReportSummary, setAuditReportSummary] = useState({ total: 0, byType: {}, byActor: {} });
  const [auditActionType, setAuditActionType] = useState('all');
  const [auditAssignee, setAuditAssignee] = useState('all');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const q = new URLSearchParams({ limit: '50' });
        if (queueStatusFilter !== 'all') q.set('status', queueStatusFilter);
        if (queueAssigneeFilter !== 'all') q.set('assignee', queueAssigneeFilter);
        if (queueBreachedOnly) q.set('breachedOnly', 'true');
        const res = await axiosInstance.get(`/admin/incident-queue?${q.toString()}`);
        const data = res.data?.data || {};
        const rows = data?.data || [];
        if (active && Array.isArray(rows)) {
          setIncidentQueue(rows);
          setQueueSummary({
            total: Number(data.total || rows.length || 0),
            breachedCount: Number(data.breachedCount || 0),
            byAssignee: data.byAssignee || {},
          });
        }
      } catch {
        // Keep page usable when API is not authorized for current user.
      }
    })();
    return () => { active = false; };
  }, [queueStatusFilter, queueAssigneeFilter, queueBreachedOnly]);

  async function quickAssign(incidentId, assignee) {
    setAssigningId(incidentId);
    try {
      await axiosInstance.post(`/admin/incident-queue/${encodeURIComponent(incidentId)}/assign`, { assignee, note: 'Manual override from queue card' });
      setIncidentQueue((rows) => rows.map((r) => (r.id === incidentId ? { ...r, autoAssignedTo: assignee } : r)));
    } catch {
      // No-op for non-admin sessions.
    } finally {
      setAssigningId('');
    }
  }

  async function exportIncidentCsv() {
    const res = await axiosInstance.get('/admin/incident-queue/export?limit=200', { responseType: 'text' });
    const blob = new Blob([res.data], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'incident-queue.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  }

  async function openAudit(incidentId) {
    setAuditIncidentId(incidentId);
    setNoteDraft('');
    try {
      const res = await axiosInstance.get(`/admin/incident-queue/${encodeURIComponent(incidentId)}/audit?limit=10`);
      const rows = res.data?.data?.data || [];
      setAuditItems(Array.isArray(rows) ? rows : []);
    } catch {
      setAuditItems([]);
    }
  }

  async function addNote(incidentId) {
    if (!noteDraft.trim()) return;
    try {
      await axiosInstance.post(`/admin/incident-queue/${encodeURIComponent(incidentId)}/notes`, { note: noteDraft.trim() });
      await openAudit(incidentId);
    } catch {
      // No-op for unauthorized sessions.
    }
  }

  async function updateIncidentStatus(incidentId, status, note) {
    try {
      await axiosInstance.post(`/admin/incident-queue/${encodeURIComponent(incidentId)}/status`, {
        status,
        note: note || '',
      });
      setIncidentQueue((rows) => rows.map((r) => (r.id === incidentId ? { ...r, status } : r)));
      if (auditIncidentId === incidentId) await openAudit(incidentId);
    } catch {
      // No-op for unauthorized sessions.
    }
  }

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const q = new URLSearchParams({ limit: '100' });
        if (auditActionType !== 'all') q.set('actionType', auditActionType);
        if (auditAssignee !== 'all') q.set('assignee', auditAssignee);
        const res = await axiosInstance.get(`/admin/incident-audit-report?${q.toString()}`);
        const payload = res.data?.data || {};
        const rows = payload?.data || [];
        if (!active) return;
        setAuditReportRows(Array.isArray(rows) ? rows : []);
        setAuditReportSummary(payload?.summary || { total: 0, byType: {}, byActor: {} });
      } catch {
        if (!active) return;
        setAuditReportRows([]);
      }
    })();
    return () => { active = false; };
  }, [auditActionType, auditAssignee]);

  const visible = MOCK_COMPLAINTS
    .filter(c => statusFilter === 'all' || c.status === statusFilter)
    .filter(c => typeFilter === 'All Types' || c.type === typeFilter)
    .filter(c => !search || c.id.toLowerCase().includes(search.toLowerCase()) ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.scno.toLowerCase().includes(search.toLowerCase()));

  const counts = MOCK_COMPLAINTS.reduce((acc, c) => {
    acc[c.status] = (acc[c.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="p-6 space-y-6">

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Open',        value: counts.open || 0,        color: 'bg-danger-50 text-danger-700 border border-danger-100' },
          { label: 'In Progress', value: counts.in_progress || 0, color: 'bg-brand-50 text-brand-700 border border-brand-100' },
          { label: 'Escalated',   value: counts.escalated || 0,   color: 'bg-warning-50 text-warning-700 border border-warning-100' },
          { label: 'Resolved',    value: counts.resolved || 0,    color: 'bg-success-50 text-success-700 border border-success-100' },
        ].map(({ label, value, color }) => (
          <div key={label} className={`rounded-2xl p-5 text-center ${color}`}>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-xs mt-0.5 opacity-70">{label}</p>
          </div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <CardTitle>Automated Assignment & SLA Breach Queue</CardTitle>
            <div className="flex items-center gap-2">
              <select
                value={queueStatusFilter}
                onChange={(e) => setQueueStatusFilter(e.target.value)}
                className="px-2 py-1 rounded border border-neutral-200 text-xs text-neutral-700"
              >
                <option value="all">All Status</option>
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="ESCALATED">Escalated</option>
                <option value="RESOLVED">Resolved</option>
                <option value="CLOSED">Closed</option>
                <option value="REOPENED">Reopened</option>
              </select>
              <select
                value={queueAssigneeFilter}
                onChange={(e) => setQueueAssigneeFilter(e.target.value)}
                className="px-2 py-1 rounded border border-neutral-200 text-xs text-neutral-700"
              >
                <option value="all">All Assignees</option>
                {Object.keys(queueSummary.byAssignee || {}).map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
              <label className="text-xs text-neutral-600 flex items-center gap-1">
                <input type="checkbox" checked={queueBreachedOnly} onChange={(e) => setQueueBreachedOnly(e.target.checked)} />
                Breached only
              </label>
            </div>
            <button
              type="button"
              onClick={() => exportIncidentCsv().catch(() => {})}
              className="px-3 py-1.5 rounded border border-neutral-200 text-xs text-neutral-700 hover:border-neutral-400"
            >
              Export CSV
            </button>
          </div>
          <div className="mt-2 flex items-center gap-2 text-xs text-neutral-500">
            <span>Total: {queueSummary.total}</span>
            <span>Breached: {queueSummary.breachedCount}</span>
          </div>
          <div className="mt-1 flex flex-wrap gap-1">
            {Object.entries(queueSummary.byAssignee || {}).slice(0, 6).map(([assignee, count]) => (
              <Badge key={assignee} variant="neutral">{assignee}: {count}</Badge>
            ))}
          </div>
        </CardHeader>
        <CardBody className="space-y-2">
          {incidentQueue.length === 0 ? (
            <p className="text-xs text-neutral-400">No incident queue data available for this session.</p>
          ) : (
            incidentQueue.slice(0, 8).map((i) => (
              <div key={i.id} className="rounded-lg border border-neutral-100 p-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-neutral-800">{i.id} - {i.complainant || i.scno || 'Consumer'}</p>
                  <p className="text-xs text-neutral-500 mt-0.5">{i.circle || '-'} / {i.section || '-'} | Age: {i.ageMinutes} min | Auto: {i.autoAssignedTo}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={i.priority === 'high' ? 'danger' : 'brand'}>{i.priority === 'high' ? 'High' : 'Normal'}</Badge>
                  <Badge variant={(String(i.status || '').toUpperCase() === 'RESOLVED' || String(i.status || '').toUpperCase() === 'CLOSED') ? 'success' : 'warning'}>
                    {String(i.status || 'OPEN').replace(/_/g, ' ')}
                  </Badge>
                  {i.breached ? <Badge variant="warning">SLA Breach</Badge> : <Badge variant="success">Within SLA</Badge>}
                  <button
                    type="button"
                    disabled={assigningId === i.id}
                    onClick={() => quickAssign(i.id, i.priority === 'high' ? 'DEE-DUTY' : 'AE-DUTY')}
                    className="px-2 py-1 rounded border border-neutral-200 text-xs text-neutral-700 hover:border-neutral-400 disabled:opacity-60"
                  >
                    {assigningId === i.id ? 'Assigning...' : 'Assign'}
                  </button>
                  <button
                    type="button"
                    onClick={() => openAudit(i.id)}
                    className="px-2 py-1 rounded border border-neutral-200 text-xs text-neutral-700 hover:border-neutral-400"
                  >
                    Audit
                  </button>
                  <button
                    type="button"
                    onClick={() => updateIncidentStatus(i.id, 'RESOLVED', 'Marked resolved from queue')}
                    className="px-2 py-1 rounded border border-success-200 text-xs text-success-700 hover:border-success-400"
                  >
                    Resolve
                  </button>
                  <button
                    type="button"
                    onClick={() => updateIncidentStatus(i.id, 'REOPENED', 'Reopened from queue')}
                    className="px-2 py-1 rounded border border-danger-200 text-xs text-danger-700 hover:border-danger-400"
                  >
                    Reopen
                  </button>
                </div>
              </div>
            ))
          )}
        </CardBody>
      </Card>

      {auditIncidentId ? (
        <Card>
          <CardHeader><CardTitle>Incident Audit Trail - {auditIncidentId}</CardTitle></CardHeader>
          <CardBody className="space-y-2">
            <div className="flex gap-2">
              <input
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Add operator note..."
                className="flex-1 h-9 px-3 rounded border border-neutral-200 text-sm"
              />
              <button
                type="button"
                onClick={() => addNote(auditIncidentId)}
                className="px-3 py-1.5 rounded bg-brand-600 text-white text-xs"
              >
                Add Note
              </button>
            </div>
            {auditItems.length === 0 ? (
              <p className="text-xs text-neutral-400">No audit entries available.</p>
            ) : auditItems.map((a, idx) => (
              <div key={`${a.createdAt || 'na'}-${idx}`} className="rounded border border-neutral-100 p-2">
                <p className="text-xs text-neutral-500">{a.type} by {a.actor} at {a.createdAt || '-'}</p>
                <p className="text-sm text-neutral-700 mt-1">{a.payload?.note || a.payload?.assignee || 'No details'}</p>
              </div>
            ))}
          </CardBody>
        </Card>
      ) : null}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <CardTitle>Assignment Governance Audit Report</CardTitle>
            <div className="flex items-center gap-2">
              <select
                value={auditActionType}
                onChange={(e) => setAuditActionType(e.target.value)}
                className="px-2 py-1 rounded border border-neutral-200 text-xs text-neutral-700"
              >
                <option value="all">All Actions</option>
                <option value="INCIDENT_ASSIGNMENT">Assignment</option>
                <option value="INCIDENT_NOTE">Note</option>
                <option value="INCIDENT_STATUS_UPDATE">Status Update</option>
              </select>
              <select
                value={auditAssignee}
                onChange={(e) => setAuditAssignee(e.target.value)}
                className="px-2 py-1 rounded border border-neutral-200 text-xs text-neutral-700"
              >
                <option value="all">All Actors</option>
                {Object.keys(auditReportSummary.byActor || {}).slice(0, 20).map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-2 text-xs text-neutral-500">
            <span>Total Actions: {Number(auditReportSummary.total || 0)}</span>
            {Object.entries(auditReportSummary.byType || {}).map(([k, v]) => (
              <span key={k}>{k}: {v}</span>
            ))}
          </div>
        </CardHeader>
        <CardBody className="space-y-2">
          {auditReportRows.length === 0 ? (
            <p className="text-xs text-neutral-400">No governance audit records available.</p>
          ) : (
            auditReportRows.slice(0, 12).map((row, idx) => (
              <div key={`${row.incidentId || 'na'}-${row.createdAt || 'na'}-${idx}`} className="rounded border border-neutral-100 p-2">
                <p className="text-xs text-neutral-500">
                  {row.type} | Incident: {row.incidentId || '-'} | Actor: {row.actor || '-'} | At: {row.createdAt || '-'}
                </p>
                <p className="text-sm text-neutral-700 mt-1">{row.payload?.note || row.payload?.assignee || row.payload?.status || 'No details'}</p>
              </div>
            ))
          )}
        </CardBody>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <CardTitle>Complaint Management</CardTitle>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="ID / name / SCNO…"
                className="pl-8 pr-3 h-9 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 w-44" />
            </div>
            <select value={statusFilter} onChange={e => setStatus(e.target.value)}
              className="h-9 px-3 rounded-lg border border-neutral-200 text-sm bg-white text-neutral-700 focus:outline-none">
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="escalated">Escalated</option>
              <option value="resolved">Resolved</option>
            </select>
            <select value={typeFilter} onChange={e => setType(e.target.value)}
              className="h-9 px-3 rounded-lg border border-neutral-200 text-sm bg-white text-neutral-700 focus:outline-none">
              {COMPLAINT_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
        </CardHeader>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-100 bg-neutral-50">
                {['Complaint ID', 'Consumer', 'Type', 'Priority', 'Circle', 'Assigned To', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide text-neutral-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map(c => {
                const sc = STATUS_CFG[c.status] || STATUS_CFG.open;
                const pc = PRIORITY_CFG[c.priority] || PRIORITY_CFG.low;
                const StatusIcon = sc.icon;
                return (
                  <React.Fragment key={c.id}>
                    <tr className={`border-b border-neutral-50 hover:bg-neutral-50 transition-colors cursor-pointer ${expanded === c.id ? 'bg-neutral-50' : ''}`}
                      onClick={() => setExpanded(expanded === c.id ? null : c.id)}>
                      <td className="px-5 py-3.5">
                        <p className="font-mono text-xs text-neutral-800">{c.id}</p>
                        <p className="text-xs text-neutral-400 mt-0.5">{formatDate(c.date)}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-neutral-800">{c.name}</p>
                        <p className="text-xs font-mono text-neutral-400">{c.scno}</p>
                      </td>
                      <td className="px-5 py-3.5 text-neutral-600 text-xs max-w-32">{c.type}</td>
                      <td className="px-5 py-3.5"><Badge variant={pc.variant}>{pc.label}</Badge></td>
                      <td className="px-5 py-3.5 text-neutral-500 text-xs">{c.circle}</td>
                      <td className="px-5 py-3.5">
                        {c.assignedTo
                          ? <span className="text-xs font-medium text-neutral-700">{c.assignedTo}</span>
                          : <span className="text-xs text-danger-500 font-medium">Unassigned</span>}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <StatusIcon size={12} className={
                            c.status === 'resolved' ? 'text-success-600' :
                            c.status === 'open' ? 'text-danger-600' :
                            c.status === 'escalated' ? 'text-warning-600' : 'text-brand-600'
                          } />
                          <Badge variant={sc.variant}>{sc.label}</Badge>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <button className="p-1.5 rounded hover:bg-neutral-100 text-neutral-400 hover:text-brand-600 transition-colors">
                          <Eye size={13} />
                        </button>
                      </td>
                    </tr>
                    {expanded === c.id && (
                      <tr className="bg-brand-50 border-b border-brand-100">
                        <td colSpan={8} className="px-5 py-4">
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                            <div><p className="text-xs text-neutral-400">Filed On</p><p className="font-medium text-neutral-800">{formatDate(c.date)}</p></div>
                            <div><p className="text-xs text-neutral-400">Last Updated</p><p className="font-medium text-neutral-800">{formatDate(c.lastUpdate)}</p></div>
                            <div><p className="text-xs text-neutral-400">Circle</p><p className="font-medium text-neutral-800">{c.circle}</p></div>
                            <div><p className="text-xs text-neutral-400">Assigned Officer</p><p className="font-medium text-neutral-800">{c.assignedTo || 'Not assigned'}</p></div>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <button className="px-3 py-1.5 bg-brand-600 text-white rounded-lg text-xs font-medium hover:bg-brand-700 transition-colors">
                              Assign Officer
                            </button>
                            {c.status !== 'resolved' && (
                              <button className="px-3 py-1.5 bg-success-600 text-white rounded-lg text-xs font-medium hover:bg-success-700 transition-colors">
                                Mark Resolved
                              </button>
                            )}
                            <button className="px-3 py-1.5 border border-neutral-200 text-neutral-600 rounded-lg text-xs font-medium hover:border-neutral-400 transition-colors">
                              Add Note
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center text-neutral-400 text-sm">
                    <MessageSquare size={28} className="mx-auto mb-2 opacity-30" />
                    No complaints match the current filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-neutral-100 bg-neutral-50 text-xs text-neutral-400">
          {visible.length} of {MOCK_COMPLAINTS.length} complaints
        </div>
      </Card>
    </div>
  );
}
