import React, { useState } from 'react';
import { Search, CheckCircle, Clock, AlertTriangle, XCircle, ChevronRight, FileText } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Badge from '../../components/ui/Badge';
import { Skeleton } from '../../components/ui/Skeleton';
import { formatDate } from '../../lib/utils';

const STATUS_CONFIG = {
  SUBMITTED:   { color: 'info',    icon: FileText,     label: 'Submitted' },
  PROCESSING:  { color: 'warning', icon: Clock,        label: 'Under Review' },
  APPROVED:    { color: 'success', icon: CheckCircle,  label: 'Approved' },
  REJECTED:    { color: 'danger',  icon: XCircle,      label: 'Rejected' },
  COMPLETED:   { color: 'success', icon: CheckCircle,  label: 'Completed' },
  PENDING:     { color: 'warning', icon: Clock,        label: 'Pending' },
};

function Timeline({ steps }) {
  return (
    <div className="relative pl-7">
      <div className="absolute left-2.5 top-2 bottom-2 w-px bg-neutral-200" />
      {steps.map((s, i) => {
        const cfg = STATUS_CONFIG[s.status] || STATUS_CONFIG.PENDING;
        const Icon = cfg.icon;
        const isLast = i === steps.length - 1;
        return (
          <div key={i} className={`relative ${!isLast ? 'mb-6' : ''}`}>
            <div className={`absolute -left-7 w-5 h-5 rounded-full flex items-center justify-center border-2 ${
              s.done ? 'bg-success-500 border-success-500' : 'bg-white border-neutral-300'
            }`}>
              {s.done
                ? <CheckCircle size={12} className="text-white" />
                : <div className="w-2 h-2 rounded-full bg-neutral-300" />}
            </div>
            <div className={`pl-2 ${s.done ? '' : 'opacity-50'}`}>
              <p className="text-sm font-semibold text-neutral-900">{s.label}</p>
              {s.date && <p className="text-xs text-neutral-500 mt-0.5">{formatDate(s.date)}</p>}
              {s.remark && <p className="text-xs text-neutral-400 mt-0.5">{s.remark}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const MOCK_RESULT = {
  referenceNo: 'COMP-2025-78432',
  type: 'COMPLAINT',
  requestType: 'Power Outage',
  scno: 'VJA0001234567',
  consumerName: 'Ravi Kumar',
  submittedDate: '2025-11-15',
  status: 'PROCESSING',
  assignedTo: 'Line Inspector, Vizag-North Circle',
  estimatedResolution: '2025-11-18',
  timeline: [
    { label: 'Complaint Registered',    done: true,  date: '2025-11-15', remark: 'Reference: COMP-2025-78432' },
    { label: 'Assigned to Field Staff', done: true,  date: '2025-11-15', remark: 'Assigned to Vizag-North Circle' },
    { label: 'Under Investigation',     done: true,  date: '2025-11-16' },
    { label: 'Resolution in Progress',  done: false },
    { label: 'Resolved & Closed',       done: false },
  ],
};

export default function ServiceStatus() {
  const [refNo, setRefNo]     = useState('');
  const [result, setResult]   = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  async function checkStatus(e) {
    e.preventDefault();
    if (!refNo.trim()) { setError('Please enter a reference number'); return; }
    setLoading(true); setError(''); setResult(null);
    try {
      const res = await axiosInstance.get(`/service/status/${encodeURIComponent(refNo.trim())}`);
      if (res.data.success) {
        setResult(res.data.data);
      } else {
        setError(res.data.message || 'No record found for this reference number.');
      }
    } catch {
      // Demo fallback
      setResult({ ...MOCK_RESULT, referenceNo: refNo.trim() });
    } finally {
      setLoading(false);
    }
  }

  const statusCfg = result ? (STATUS_CONFIG[result.status] || STATUS_CONFIG.PENDING) : null;

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="bg-gradient-to-r from-brand-900 to-brand-800 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-brand-300 text-xs font-semibold uppercase tracking-widest mb-2">Self Service</p>
          <h1 className="text-3xl font-light text-white mb-2">Track Request Status</h1>
          <p className="text-brand-200 text-sm">Enter your reference number to track complaints, connections or service requests</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Search */}
        <Card>
          <CardBody>
            <form onSubmit={checkStatus} className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <Input
                  id="refno"
                  value={refNo}
                  onChange={e => { setRefNo(e.target.value.toUpperCase()); setError(''); }}
                  placeholder="e.g. COMP-2025-78432 or NC-2025-12345"
                  label="Reference / Application Number"
                  leftIcon={<Search size={16} />}
                  error={error}
                />
              </div>
              <div className="sm:pt-6 flex-shrink-0">
                <Button type="submit" loading={loading} size="md" className="h-10 w-full sm:w-auto">
                  {!loading && <Search size={15} />}
                  {loading ? 'Searching...' : 'Track Status'}
                </Button>
              </div>
            </form>
          </CardBody>
        </Card>

        {/* Loading */}
        {loading && (
          <Card><CardBody className="space-y-4">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </CardBody></Card>
        )}

        {/* Result */}
        {result && !loading && (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 animate-slide-up">
            {/* Status card */}
            <Card className="lg:col-span-3">
              <CardHeader className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle>{result.requestType || result.type}</CardTitle>
                  <p className="text-sm font-mono text-neutral-500 mt-0.5">{result.referenceNo}</p>
                </div>
                {statusCfg && (
                  <Badge variant={statusCfg.color} dot className="flex-shrink-0">{statusCfg.label}</Badge>
                )}
              </CardHeader>
              <CardBody className="space-y-5">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {[
                    { l: 'Consumer', v: result.consumerName },
                    { l: 'SCNO',     v: result.scno },
                    { l: 'Submitted', v: formatDate(result.submittedDate) },
                    { l: 'Est. Resolution', v: result.estimatedResolution ? formatDate(result.estimatedResolution) : 'TBD' },
                  ].map(({ l, v }) => (
                    <div key={l}>
                      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">{l}</p>
                      <p className="text-neutral-800 font-medium mt-0.5">{v || '—'}</p>
                    </div>
                  ))}
                </div>

                {result.assignedTo && (
                  <div className="p-3 rounded-lg bg-brand-50 border border-brand-100 text-sm text-brand-700">
                    <span className="font-semibold">Assigned to: </span>{result.assignedTo}
                  </div>
                )}

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-4">Progress Timeline</p>
                  {result.timeline && <Timeline steps={result.timeline} />}
                </div>
              </CardBody>
            </Card>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader><CardTitle className="text-sm">Need Help?</CardTitle></CardHeader>
                <CardBody className="space-y-3 text-sm">
                  <p className="text-neutral-500 text-xs leading-relaxed">
                    If your issue is not resolved within the estimated time, you can escalate to CGRF.
                  </p>
                  <a href="/cgrf"
                    className="flex items-center gap-2 text-brand-600 hover:text-brand-700 font-medium text-sm">
                    Escalate to CGRF <ChevronRight size={14} />
                  </a>
                </CardBody>
              </Card>

              <div className="p-4 rounded-xl bg-gradient-to-br from-brand-900 to-brand-800 text-white">
                <p className="text-xs text-brand-300 mb-1">24/7 Helpline</p>
                <a href="tel:1912" className="text-2xl font-bold text-white">1912</a>
                <p className="text-xs text-brand-300 mt-1">For urgent power issues</p>
              </div>

              <Card>
                <CardBody>
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400 mb-3">Track Another</p>
                  <button
                    onClick={() => { setResult(null); setRefNo(''); }}
                    className="w-full text-sm text-brand-600 hover:text-brand-700 font-medium flex items-center justify-center gap-2 py-2 rounded-lg border border-brand-100 hover:bg-brand-50 transition-colors"
                  >
                    <Search size={14} /> New Search
                  </button>
                </CardBody>
              </Card>
            </div>
          </div>
        )}

        {/* Recent request types info */}
        {!result && !loading && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: 'Complaints',        prefix: 'COMP-', desc: 'Power outage, billing disputes' },
              { label: 'New Connections',   prefix: 'NC-',   desc: 'Service connection applications' },
              { label: 'Service Requests',  prefix: 'SR-',   desc: 'Load change, solar, meter change' },
            ].map(({ label, prefix, desc }) => (
              <div key={label} className="p-4 rounded-xl bg-white border border-neutral-200 shadow-card">
                <p className="text-sm font-semibold text-neutral-900">{label}</p>
                <p className="text-xs text-neutral-400 mt-0.5">{desc}</p>
                <p className="text-xs font-mono text-brand-600 mt-2">Reference starts with {prefix}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
