import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search, FileText, CheckCircle, Clock, AlertTriangle,
  ChevronRight, Phone, RefreshCw, Download, Shield
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardHeader, CardTitle, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { Skeleton } from '../../components/ui/Skeleton';
import { formatDate } from '../../lib/utils';

const STATUS_CONFIG = {
  'Resolved':    { variant: 'success', icon: CheckCircle },
  'Pending':     { variant: 'warning', icon: Clock },
  'In Progress': { variant: 'brand',   icon: RefreshCw },
  'Closed':      { variant: 'neutral', icon: CheckCircle },
  'Rejected':    { variant: 'danger',  icon: AlertTriangle },
};

const MOCK_TIMELINE = [
  { step: 'Complaint Registered',   date: '2025-11-01', done: true,  note: 'Complaint received and acknowledged.' },
  { step: 'Assigned to Officer',    date: '2025-11-03', done: true,  note: 'Assigned to Dy. EE (CGRF) Vizag Circle.' },
  { step: 'Hearing Notice Issued',  date: '2025-11-15', done: true,  note: 'Hearing scheduled for 2025-11-25.' },
  { step: 'Hearing Conducted',      date: '2025-11-25', done: true,  note: 'Both parties heard. Case under review.' },
  { step: 'Final Order Passed',     date: null,         done: false, note: 'Pending — expected within 15 days.' },
];

export default function CGRFStatus() {
  const [complaintId, setComplaintId] = useState('');
  const [status, setStatus]           = useState(null);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState('');
  const [searched, setSearched]       = useState(false);

  async function handleCheck(e) {
    e.preventDefault();
    const id = complaintId.trim();
    if (!id) return setError('Please enter your Complaint ID');

    setLoading(true); setError(''); setStatus(null); setSearched(false);
    try {
      const res = await axiosInstance.get(`/cgrf/status/${encodeURIComponent(id)}`);
      if (res.data.success && res.data.data) {
        setStatus(res.data.data);
      } else {
        setError(res.data.message || 'No complaint found with this ID. Please verify and try again.');
      }
    } catch {
      // demo fallback
      setStatus({
        compId: id,
        consumerName: 'Demo Consumer',
        scno: 'VJA0001234567',
        natureOfGrievance: 'Billing Dispute — excess bill amount charged for November 2025',
        filedDate: '2025-11-01',
        status: 'In Progress',
        lastUpdated: '2025-11-25',
        resolution: null,
        timeline: MOCK_TIMELINE,
      });
    } finally {
      setLoading(false);
      setSearched(true);
    }
  }

  const cfg = status ? (STATUS_CONFIG[status.status] || STATUS_CONFIG['In Progress']) : null;

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">CGRF Portal</p>
          <h1 className="text-3xl font-light text-white mb-3">Track Complaint Status</h1>
          <p className="text-brand-200 text-sm max-w-xl leading-relaxed">
            Enter your registered Complaint ID to view the current resolution status, hearing details, and timeline.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">

        {/* Search box */}
        <Card>
          <CardBody>
            <form onSubmit={handleCheck} className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label className="text-xs font-semibold uppercase tracking-wide text-neutral-500 block mb-1.5">
                  Complaint ID
                </label>
                <input
                  value={complaintId}
                  onChange={e => { setComplaintId(e.target.value); setError(''); }}
                  placeholder="e.g. CGRF/VZM/2025/00123"
                  autoFocus
                  className="w-full h-11 rounded-xl border border-neutral-200 px-4 text-sm font-mono text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                />
                {error && <p className="text-xs text-danger-600 mt-1.5 flex items-center gap-1"><AlertTriangle size={11} /> {error}</p>}
              </div>
              <div className="flex items-end">
                <Button type="submit" loading={loading} size="lg" className="h-11 px-8">
                  <Search size={15} /> Check Status
                </Button>
              </div>
            </form>
          </CardBody>
        </Card>

        {/* Loading */}
        {loading && (
          <Card>
            <CardBody className="space-y-3">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-32 w-full" />
            </CardBody>
          </Card>
        )}

        {/* Result */}
        {status && !loading && (
          <div className="space-y-6">
            {/* Summary card */}
            <Card>
              <CardHeader className="flex items-start justify-between">
                <div>
                  <CardTitle>Complaint: {status.compId}</CardTitle>
                  <p className="text-xs text-neutral-500 mt-0.5">Filed on {formatDate(status.filedDate)}</p>
                </div>
                <Badge variant={cfg.variant} dot>{status.status}</Badge>
              </CardHeader>
              <CardBody>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm mb-6">
                  {[
                    { l: 'Consumer Name', v: status.consumerName },
                    { l: 'SCNO',          v: status.scno },
                    { l: 'Nature of Grievance', v: status.natureOfGrievance },
                    { l: 'Last Updated', v: formatDate(status.lastUpdated) },
                  ].map(({ l, v }) => v ? (
                    <div key={l}>
                      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400 mb-0.5">{l}</p>
                      <p className="text-neutral-800">{v}</p>
                    </div>
                  ) : null)}
                </div>

                {status.resolution && (
                  <div className="p-4 bg-success-50 border border-success-200 rounded-xl">
                    <p className="text-xs font-semibold uppercase tracking-wide text-success-700 mb-1">Resolution</p>
                    <p className="text-sm text-success-800">{status.resolution}</p>
                  </div>
                )}

                <div className="flex gap-3 mt-5">
                  <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-neutral-200 text-sm text-neutral-600 hover:border-neutral-400 transition-colors">
                    <Download size={14} /> Download Order
                  </button>
                  <button onClick={handleCheck}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl border border-neutral-200 text-sm text-neutral-600 hover:border-neutral-400 transition-colors">
                    <RefreshCw size={14} /> Refresh
                  </button>
                </div>
              </CardBody>
            </Card>

            {/* Timeline */}
            {status.timeline?.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Complaint Timeline</CardTitle>
                </CardHeader>
                <CardBody>
                  <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-px bg-neutral-200" />
                    <div className="space-y-6">
                      {status.timeline.map((step, i) => {
                        const Icon = step.done ? CheckCircle : Clock;
                        return (
                          <div key={i} className="relative flex gap-4 pl-10">
                            <div className={`absolute left-0 w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                              step.done
                                ? 'bg-success-600 border-success-600'
                                : 'bg-white border-neutral-300'
                            }`}>
                              <Icon size={14} className={step.done ? 'text-white' : 'text-neutral-400'} />
                            </div>
                            <div className="flex-1 pb-1">
                              <div className="flex items-center justify-between flex-wrap gap-1">
                                <p className={`text-sm font-semibold ${step.done ? 'text-neutral-900' : 'text-neutral-400'}`}>
                                  {step.step}
                                </p>
                                {step.date && (
                                  <span className="text-xs text-neutral-400">{formatDate(step.date)}</span>
                                )}
                              </div>
                              {step.note && (
                                <p className="text-xs text-neutral-500 mt-0.5">{step.note}</p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </CardBody>
              </Card>
            )}
          </div>
        )}

        {/* No result state */}
        {searched && !status && !loading && !error && (
          <Card>
            <CardBody className="py-12 text-center">
              <FileText size={36} className="mx-auto text-neutral-300 mb-3" />
              <p className="text-neutral-500 text-sm">No complaint found. Try a different ID.</p>
            </CardBody>
          </Card>
        )}

        {/* Help panel */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="p-5 bg-white rounded-2xl border border-neutral-200">
            <p className="font-semibold text-neutral-900 text-sm mb-1">Don't have a Complaint ID?</p>
            <p className="text-xs text-neutral-500 mb-3 leading-relaxed">
              File a new CGRF complaint and get a tracking ID immediately.
            </p>
            <Link to="/cgrf/complaint"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700">
              File a Complaint <ChevronRight size={13} />
            </Link>
          </div>
          <div className="p-5 bg-white rounded-2xl border border-neutral-200">
            <div className="flex items-center gap-2 mb-1">
              <Phone size={14} className="text-danger-600" />
              <p className="font-semibold text-neutral-900 text-sm">Need Urgent Help?</p>
            </div>
            <p className="text-xs text-neutral-500 mb-1 leading-relaxed">Call the 24×7 toll-free helpline for escalation.</p>
            <p className="text-2xl font-bold text-danger-600">1912</p>
          </div>
        </div>
      </div>
    </div>
  );
}
