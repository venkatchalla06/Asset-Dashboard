import React, { useMemo, useState, useEffect } from 'react';
import { Search, Filter, CheckCircle, Clock, XCircle, Eye } from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import axiosInstance from '../../api/axiosInstance';

const STATUS_CFG = {
  OPEN:          { label: 'Open',          variant: 'warning' },
  IN_PROGRESS:   { label: 'In Progress',   variant: 'info' },
  ESCALATED:     { label: 'Escalated',     variant: 'danger' },
  RESOLVED:      { label: 'Resolved',      variant: 'success' },
  CLOSED:        { label: 'Closed',        variant: 'neutral' },
  REOPENED:      { label: 'Reopened',      variant: 'warning' },
  UNDER_REVIEW:  { label: 'Under Review',  variant: 'info' },
  APPROVED:      { label: 'Approved',      variant: 'success' },
  PENDING_DOCS:  { label: 'Pending Docs',  variant: 'warning' },
  COMPLETED:     { label: 'Completed',     variant: 'neutral' },
  REJECTED:      { label: 'Rejected',      variant: 'danger' },
};

export default function AdminServices() {
  const [search, setSearch]   = useState('');
  const [statusFilter, setStatus] = useState('All');
  const [workflow, setWorkflow] = useState(null);
  const [incidentRows, setIncidentRows] = useState([]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [wfRes, incidentRes] = await Promise.all([
          axiosInstance.get('/admin/discom-workflow-dashboard?cgrfLimit=8'),
          axiosInstance.get('/admin/incident-queue?limit=120'),
        ]);
        const payload = wfRes.data?.data || {};
        const incidents = Array.isArray(incidentRes.data?.data?.data) ? incidentRes.data.data.data : [];
        if (active) {
          setWorkflow(payload);
          setIncidentRows(incidents.map((r) => ({
            refNo: String(r.id || ''),
            type: 'Consumer Incident',
            applicant: r.complainant || '—',
            division: r.section || r.circle || '—',
            submitted: '',
            status: String(r.status || 'OPEN').toUpperCase(),
            priority: r.priority === 'high' ? 'High' : 'Normal',
            ageMinutes: Number(r.ageMinutes || 0),
            scno: r.scno || '',
          })));
        }
      } catch {
        if (active) {
          setWorkflow(null);
          setIncidentRows([]);
        }
      }
    })();
    return () => { active = false; };
  }, []);

  const visible = useMemo(() => incidentRows.filter(r => {
    const matchStatus = statusFilter === 'All' || r.status === statusFilter;
    const matchSearch = !search || r.refNo.toLowerCase().includes(search.toLowerCase()) ||
                        r.applicant.toLowerCase().includes(search.toLowerCase()) ||
                        r.scno.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  }), [incidentRows, search, statusFilter]);

  const counts = useMemo(() => ({
    total: incidentRows.length,
    pending: incidentRows.filter(r => ['OPEN', 'IN_PROGRESS', 'ESCALATED', 'UNDER_REVIEW', 'PENDING_DOCS', 'REOPENED'].includes(r.status)).length,
    completed: incidentRows.filter(r => ['RESOLVED', 'CLOSED', 'COMPLETED', 'APPROVED'].includes(r.status)).length,
    rejected: incidentRows.filter(r => ['REJECTED'].includes(r.status)).length,
  }), [incidentRows]);

  return (
    <div className="p-6 space-y-6">

      <div>
        <h2 className="text-base font-semibold text-neutral-900">Service Requests</h2>
        <p className="text-xs text-neutral-500 mt-0.5">Manage and track all consumer service applications</p>
      </div>

      {workflow?.tenders ? (
        <Card>
          <CardHeader><CardTitle>DISCOM Workflow — Tenders &amp; CGRF</CardTitle></CardHeader>
          <CardBody className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
              <div className="rounded-lg border border-neutral-100 p-2">
                <p className="font-semibold text-neutral-800">{Number(workflow.tenders.activeCount || 0)}</p>
                <p className="text-neutral-500">Active tenders</p>
              </div>
              <div className="rounded-lg border border-neutral-100 p-2">
                <p className="font-semibold text-neutral-800">{Number(workflow.tenders.allottedCount || 0)}</p>
                <p className="text-neutral-500">Allotted</p>
              </div>
              <div className="rounded-lg border border-neutral-100 p-2">
                <p className="font-semibold text-neutral-800">{Number(workflow.tenders.judicialCount || 0)}</p>
                <p className="text-neutral-500">Judicial</p>
              </div>
              <div className="rounded-lg border border-neutral-100 p-2">
                <p className="font-semibold text-neutral-800">{Number(workflow.tenders.blacklistedCount || 0)}</p>
                <p className="text-neutral-500">Blacklisted</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-neutral-600 mb-1">Recent CGRF submissions</p>
              {(workflow.cgrf?.recent || []).length === 0 ? (
                <p className="text-xs text-neutral-400">No CGRF rows or data unavailable.</p>
              ) : (
                <ul className="text-xs text-neutral-700 space-y-1">
                  {workflow.cgrf.recent.map((r) => (
                    <li key={r.complaintId} className="flex justify-between gap-2 border-b border-neutral-50 pb-1">
                      <span>{r.complaintId} · {r.scno || r.complainant}</span>
                      <span className="text-neutral-500 shrink-0">{r.registeredAt || ''}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </CardBody>
        </Card>
      ) : null}

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Requests', value: counts.total,     color: 'text-brand-600 bg-brand-50' },
          { label: 'Pending',        value: counts.pending,   color: 'text-warning-600 bg-warning-50' },
          { label: 'Completed',      value: counts.completed, color: 'text-success-600 bg-success-50' },
          { label: 'Rejected',       value: counts.rejected,  color: 'text-danger-600 bg-danger-50' },
        ].map(({ label, value, color }) => (
          <Card key={label}>
            <CardBody className="text-center py-4">
              <p className={`text-2xl font-bold tabular-nums ${color.split(' ')[0]}`}>{value}</p>
              <p className="text-xs text-neutral-500 mt-1">{label}</p>
            </CardBody>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <CardTitle>All Service Requests</CardTitle>
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search ref / name / SCNO…"
                className="pl-8 pr-3 h-9 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 w-48" />
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Filter size={13} className="text-neutral-400" />
            {['All', 'OPEN', 'IN_PROGRESS', 'ESCALATED', 'RESOLVED', 'CLOSED', 'REOPENED', 'REJECTED'].map(s => (
              <button key={s} onClick={() => setStatus(s)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors ${
                  statusFilter === s ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}>{s === 'All' ? 'All Status' : (STATUS_CFG[s]?.label || s)}</button>
            ))}
          </div>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-100">
                  {['Incident ID', 'Type', 'Applicant', 'Section / Circle', 'Age', 'Priority', 'Status', ''].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-medium text-neutral-500 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-50">
                {visible.map(r => {
                  const cfg = STATUS_CFG[r.status] || { label: r.status, variant: 'neutral' };
                  return (
                    <tr key={r.refNo} className="hover:bg-neutral-50 transition-colors">
                      <td className="px-5 py-3.5 font-mono text-xs text-brand-700 font-medium whitespace-nowrap">{r.refNo}</td>
                      <td className="px-5 py-3.5 text-neutral-800 whitespace-nowrap">{r.type}</td>
                      <td className="px-5 py-3.5 text-neutral-700 whitespace-nowrap">{r.applicant}</td>
                      <td className="px-5 py-3.5 text-neutral-500 whitespace-nowrap">{r.division}</td>
                      <td className="px-5 py-3.5 text-neutral-500 whitespace-nowrap">{r.ageMinutes ? `${r.ageMinutes} min` : '—'}</td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                          r.priority === 'High' ? 'bg-danger-50 text-danger-700' :
                          r.priority === 'Low'  ? 'bg-neutral-100 text-neutral-500' :
                          'bg-brand-50 text-brand-700'
                        }`}>{r.priority}</span>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <Badge variant={cfg.variant}>{cfg.label}</Badge>
                      </td>
                      <td className="px-5 py-3.5">
                        <button className="p-1.5 rounded-lg hover:bg-neutral-100 text-neutral-400 hover:text-neutral-700 transition-colors">
                          <Eye size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {visible.length === 0 && (
              <div className="py-16 text-center text-sm text-neutral-400">No incident rows match your filters.</div>
            )}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
