import React, { useState, useEffect } from 'react';
import {
  MessageSquare, Plus, ChevronDown, Send, RefreshCw,
  CheckCircle, Clock, XCircle, AlertTriangle, Search, X
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Skeleton } from '../../components/ui/Skeleton';
import { formatDate } from '../../lib/utils';

const STATUS_CFG = {
  O: { label: 'Open',       variant: 'warning', icon: Clock },
  P: { label: 'Pending',    variant: 'warning', icon: Clock },
  R: { label: 'Resolved',   variant: 'success', icon: CheckCircle },
  C: { label: 'Closed',     variant: 'neutral', icon: CheckCircle },
  X: { label: 'Rejected',   variant: 'danger',  icon: XCircle },
};



export default function LTComplaints() {
  const user = (() => { try { return JSON.parse(localStorage.getItem('apepdcl_user')); } catch { return null; } })();
  const scno = user?.scno || '';

  const [showForm, setShowForm]     = useState(false);
  const [types, setTypes]           = useState([]);
  const [subTypes, setSubTypes]     = useState([]);
  const [history, setHistory]       = useState([]);
  const [histLoading, setHistLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess]       = useState('');
  const [error, setError]           = useState('');
  const [search, setSearch]         = useState('');
  const [expandedId, setExpandedId] = useState('');
  const [trackingById, setTrackingById] = useState({});

  const [form, setForm] = useState({
    typeId: '', typeName: '', subTypeId: '', subTypeName: '',
    description: '', outageCheck: false,
  });

  useEffect(() => {
    axiosInstance.get('/complaint/types')
      .then(r => { if (r.data.success) setTypes(r.data.data || []); })
      .catch(() => setTypes([
        { typeId: '1', typeName: 'No Power Supply' },
        { typeId: '2', typeName: 'Voltage Fluctuation' },
        { typeId: '3', typeName: 'Billing Issue' },
        { typeId: '4', typeName: 'Meter Complaint' },
        { typeId: '5', typeName: 'Street Light' },
      ]));

    axiosInstance.get('/lt/complaint-history')
      .then(r => {
        if (r.data.success && Array.isArray(r.data.data)) {
          setHistory(r.data.data.map(row => ({
            compId: row.COMPLAINT_DAY_ID || row.compId || '',
            compType: row.COMPLAINT_TYPE_DESC || row.compType || '',
            subType: row.COMPLAINT_SUB_TYPE_DESC || row.subType || '',
            regDate: row.COMPLAINT_REG_DT || row.regDate || '',
            status: row.COMPLAINT_STATUS === 'CLS' || row.COMPLAINT_STATUS === 'COM' ? 'R' :
                    row.COMPLAINT_STATUS === 'PWA' || row.COMPLAINT_STATUS === 'PWD' ||
                    row.COMPLAINT_STATUS === 'BRT' || row.COMPLAINT_STATUS === 'ESC1' || row.COMPLAINT_STATUS === 'ESC2' ? 'P' :
                    row.status || 'O',
            remarks: row.COMPLETED_DT || row.remarks || '',
          })));
        } else {
          setHistory([]);
        }
      })
      .catch(() => setHistory([]))
      .finally(() => setHistLoading(false));
  }, [scno]);

  function handleTypeChange(typeId) {
    const found = types.find(t => t.typeId === typeId);
    setForm(f => ({ ...f, typeId, typeName: found?.typeName || '', subTypeId: '', subTypeName: '' }));
    setSubTypes([]);
    if (!typeId) return;
    axiosInstance.get(`/complaint/sub-types/${typeId}`)
      .then(r => setSubTypes(r.data.success ? r.data.data : []))
      .catch(() => setSubTypes([
        { subTypeId: `${typeId}1`, subTypeName: 'General' },
        { subTypeId: `${typeId}2`, subTypeName: 'Urgent' },
      ]));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.typeId || !form.description.trim()) { setError('Please select a complaint type and describe the issue.'); return; }
    setSubmitting(true); setError('');
    try {
      const r = await axiosInstance.post('/complaint/register', {
        scno, typeId: form.typeId, subTypeId: form.subTypeId,
        description: form.description,
      });
      if (r.data.success) {
        setSuccess(`Complaint registered! ID: ${r.data.data?.compId || 'CMP' + Date.now()}`);
        setShowForm(false);
        setForm({ typeId: '', typeName: '', subTypeId: '', subTypeName: '', description: '' });
        // refresh history
        axiosInstance.post('/complaint/history', { scno })
          .then(r2 => { if (r2.data.success) setHistory(r2.data.data); })
          .catch(() => {});
      } else { setError(r.data.message || 'Registration failed.'); }
    } catch { setError('Could not submit complaint. Please try again.'); }
    finally { setSubmitting(false); }
  }

  const visible = history.filter(c =>
    !search || c.compId.toLowerCase().includes(search.toLowerCase()) ||
    c.compType?.toLowerCase().includes(search.toLowerCase())
  );

  async function toggleTracking(compId) {
    if (!compId) return;
    if (expandedId === compId) {
      setExpandedId('');
      return;
    }
    setExpandedId(compId);
    if (trackingById[compId]) return;
    try {
      const r = await axiosInstance.get(`/lt/complaint-tracking/${encodeURIComponent(compId)}`);
      if (r.data?.success && r.data?.data) {
        setTrackingById((prev) => ({ ...prev, [compId]: r.data.data }));
      }
    } catch {
      setTrackingById((prev) => ({ ...prev, [compId]: { error: 'Tracking details unavailable for this complaint' } }));
    }
  }

  return (
    <div className="p-6 space-y-6">

      {/* Header row */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-neutral-900">Complaints</h2>
          <p className="text-xs text-neutral-500 mt-0.5">Register and track your service complaints</p>
        </div>
        <button onClick={() => { setShowForm(v => !v); setError(''); setSuccess(''); }}
          className="flex items-center gap-2 px-4 py-2 bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium rounded-xl transition-colors">
          {showForm ? <X size={15} /> : <Plus size={15} />}
          {showForm ? 'Cancel' : 'New Complaint'}
        </button>
      </div>

      {success && (
        <div className="flex items-center gap-3 p-4 bg-success-50 border border-success-200 rounded-xl text-success-700 text-sm">
          <CheckCircle size={16} className="flex-shrink-0" /> {success}
        </div>
      )}

      {/* New complaint form */}
      {showForm && (
        <Card>
          <CardHeader><CardTitle>Register New Complaint</CardTitle></CardHeader>
          <CardBody>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-600 mb-1.5">Complaint Type *</label>
                  <div className="relative">
                    <select value={form.typeId} onChange={e => handleTypeChange(e.target.value)}
                      className="w-full appearance-none h-10 pl-3 pr-8 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white">
                      <option value="">Select type…</option>
                      {types.map(t => <option key={t.typeId} value={t.typeId}>{t.typeName}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-600 mb-1.5">Sub-Type</label>
                  <div className="relative">
                    <select value={form.subTypeId}
                      onChange={e => { const f = subTypes.find(s => s.subTypeId === e.target.value); setForm(v => ({ ...v, subTypeId: e.target.value, subTypeName: f?.subTypeName || '' })); }}
                      disabled={!form.typeId || subTypes.length === 0}
                      className="w-full appearance-none h-10 pl-3 pr-8 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white disabled:opacity-50">
                      <option value="">Select sub-type…</option>
                      {subTypes.map(s => <option key={s.subTypeId} value={s.subTypeId}>{s.subTypeName}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-600 mb-1.5">Description *</label>
                <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="Describe your issue in detail…"
                  rows={4}
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none" />
              </div>

              <div className="flex items-center gap-2 text-xs text-neutral-500">
                <AlertTriangle size={13} className="text-warning-500 flex-shrink-0" />
                Complaint will be registered for SCNO: <strong className="text-neutral-700">{scno || 'N/A'}</strong>
              </div>

              {error && <p className="text-xs text-danger-600">{error}</p>}

              <div className="flex justify-end">
                <button type="submit" disabled={submitting}
                  className="flex items-center gap-2 px-5 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-50 text-white text-sm font-medium rounded-xl transition-colors">
                  {submitting ? <RefreshCw size={14} className="animate-spin" /> : <Send size={14} />}
                  {submitting ? 'Submitting…' : 'Submit Complaint'}
                </button>
              </div>
            </form>
          </CardBody>
        </Card>
      )}

      {/* History */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <CardTitle>Complaint History</CardTitle>
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search…"
              className="pl-8 pr-3 h-9 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 w-44" />
          </div>
        </CardHeader>
        <CardBody className="p-0">
          {histLoading ? (
            <div className="p-6 space-y-3">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : visible.length === 0 ? (
            <div className="py-16 text-center">
              <MessageSquare size={32} className="text-neutral-200 mx-auto mb-3" />
              <p className="text-sm text-neutral-400">No complaints found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-neutral-100">
                    {['Complaint ID', 'Type', 'Sub-Type', 'Registered On', 'Status', 'Remarks'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-medium text-neutral-500 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-50">
                  {visible.map(c => {
                    const cfg = STATUS_CFG[c.status] || STATUS_CFG.O;
                    const track = trackingById[c.compId];
                    return (
                      <React.Fragment key={c.compId}>
                        <tr
                          className="hover:bg-neutral-50 transition-colors cursor-pointer"
                          onClick={() => toggleTracking(c.compId)}
                        >
                          <td className="px-5 py-3.5 font-mono text-xs text-brand-700 font-medium whitespace-nowrap">{c.compId}</td>
                          <td className="px-5 py-3.5 text-neutral-800 whitespace-nowrap">{c.compType || '—'}</td>
                          <td className="px-5 py-3.5 text-neutral-500 whitespace-nowrap">{c.subType || '—'}</td>
                          <td className="px-5 py-3.5 text-neutral-500 whitespace-nowrap">{formatDate(c.regDate)}</td>
                          <td className="px-5 py-3.5 whitespace-nowrap">
                            <Badge variant={cfg.variant} dot>{cfg.label}</Badge>
                          </td>
                          <td className="px-5 py-3.5 text-neutral-500 max-w-xs truncate">{c.remarks || '—'}</td>
                        </tr>
                        {expandedId === c.compId && (
                          <tr className="bg-neutral-50 border-b border-neutral-100">
                            <td colSpan={6} className="px-5 py-4">
                              {track?.error ? (
                                <p className="text-xs text-danger-600">{track.error}</p>
                              ) : !track ? (
                                <p className="text-xs text-neutral-400">Loading tracking details...</p>
                              ) : (
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                                  <div className="lg:col-span-2">
                                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-2">Timeline</p>
                                    <div className="space-y-2">
                                      {(track.timeline || []).map((t) => (
                                        <div key={t.key} className="flex items-start gap-2 text-xs">
                                          <span className={`mt-0.5 h-2 w-2 rounded-full ${t.done ? 'bg-success-500' : 'bg-neutral-300'}`} />
                                          <div>
                                            <p className="font-medium text-neutral-700">{t.label}</p>
                                            <p className="text-neutral-500">{t.at ? formatDate(t.at) : 'Pending'}</p>
                                            {t.note ? <p className="text-neutral-400 mt-0.5">{t.note}</p> : null}
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                  <div>
                                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-2">SLA</p>
                                    <div className="rounded-lg border border-neutral-200 bg-white p-3">
                                      <p className="text-xs text-neutral-500">Target</p>
                                      <p className="text-sm font-semibold text-neutral-800">{track.sla?.hours || 0} hours</p>
                                      <p className="text-xs text-neutral-500 mt-2">Remaining</p>
                                      <p className={`text-sm font-semibold ${(track.sla?.breached || (track.sla?.remainingMinutes ?? 0) < 0) ? 'text-danger-600' : 'text-success-700'}`}>
                                        {(track.sla?.remainingMinutes ?? 0) < 0 ? `${Math.abs(track.sla.remainingMinutes)} min overdue` : `${track.sla?.remainingMinutes ?? 0} min left`}
                                      </p>
                                      <p className="text-xs text-neutral-400 mt-1">{track.sla?.dueAt ? `Due by ${formatDate(track.sla.dueAt)}` : 'Due date unavailable'}</p>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
