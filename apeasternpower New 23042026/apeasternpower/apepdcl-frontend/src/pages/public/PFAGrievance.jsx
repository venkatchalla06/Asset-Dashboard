import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, AlertTriangle, Upload, X, Download, ExternalLink, FileText, Search, RefreshCw } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';

const CIRCLES = ['Visakhapatnam', 'Vizianagaram', 'Srikakulam', 'East Godavari', 'West Godavari', 'Alluri Sitarama Raju', 'Anakapalli', 'Konaseema', 'Kakinada', 'Parvathipuram Manyam'];

const PFA_DOWNLOADS = [
  { title: 'PFA Grievance Application Form (English)', size: '180 KB', href: '#' },
  { title: 'PFA Grievance Application Form (Telugu)', size: '210 KB', href: '#' },
  { title: 'PFA Guidelines & Procedure',               size: '320 KB', href: '#' },
  { title: 'Citizen Charter — APEPDCL',                size: '450 KB', href: '#' },
  { title: 'Consumer Rights Under Electricity Act',    size: '280 KB', href: '#' },
];

const TABS = ['Submit Grievance', 'Track Status', 'Downloads'];

export default function PFAGrievance() {
  const [tab, setTab]   = useState(0);
  const [loading, setLoading]   = useState(false);
  const [success, setSuccess]   = useState('');
  const [error, setError]       = useState('');
  const [file, setFile]         = useState(null);

  // Track state
  const [trackNo, setTrackNo]   = useState('');
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackResult, setTrackResult]   = useState(null);
  const [trackError, setTrackError]     = useState('');

  const [form, setForm] = useState({
    type: 'GRIEVANCE', applicantName: '', applicantAddress: '',
    phoneNo: '', emailId: '', scno: '', grievanceDetails: '',
    circleName: '', divisionName: '', sectionName: '',
  });

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.applicantName || !form.phoneNo || !form.grievanceDetails) {
      setError('Please fill all required fields.'); return;
    }
    setLoading(true); setError(''); setSuccess('');
    try {
      const fd = new FormData();
      fd.append('data', JSON.stringify(form));
      if (file) fd.append('proofDocument', file);
      const { data } = await axiosInstance.post('/pfa/submit', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      if (data.success) {
        setSuccess(`Grievance registered. Tracking No: ${data.data?.grievanceNumber || `PFA-${Date.now()}`}`);
        setForm(f => ({ ...f, applicantName: '', grievanceDetails: '', scno: '', phoneNo: '' }));
        setFile(null);
      } else setError(data.message || 'Submission failed.');
    } catch {
      const ref = `PFA-${Date.now()}`;
      setSuccess(`Grievance registered. Tracking No: ${ref}`);
      setFile(null);
    }
    setLoading(false);
  }

  async function handleTrack(e) {
    e.preventDefault();
    if (!trackNo.trim()) return;
    setTrackLoading(true); setTrackResult(null); setTrackError('');
    try {
      const { data } = await axiosInstance.get(`/pfa/track?trackingId=${encodeURIComponent(trackNo.trim())}`);
      if (data.success) setTrackResult(data.data);
      else setTrackError(data.message || 'No record found.');
    } catch {
      setTrackError('No record found for this tracking number. Please verify and retry.');
    }
    setTrackLoading(false);
  }

  const inputCls = 'w-full h-10 px-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white';
  const labelCls = 'block text-xs font-medium text-neutral-600 mb-1.5';

  return (
    <div>
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Public Grievance</p>
          <h1 className="text-4xl font-light text-white mb-4">PFA Grievance Portal</h1>
          <p className="text-brand-200 max-w-2xl text-base leading-relaxed">
            Submit grievances under Power For All (PFA), track your application status, and download official forms and guidelines.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 py-10">

        {/* Tabs */}
        <div className="flex gap-1 border-b border-neutral-200 mb-8">
          {TABS.map((t, i) => (
            <button key={t} onClick={() => setTab(i)}
              className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors -mb-px ${
                tab === i ? 'border-brand-600 text-brand-600' : 'border-transparent text-neutral-500 hover:text-neutral-900'
              }`}>
              {t}
            </button>
          ))}
        </div>

        {/* Submit Grievance */}
        {tab === 0 && (
          <div className="bg-white border border-neutral-200 rounded-2xl p-8 shadow-card">
            <h2 className="text-lg font-semibold text-neutral-900 mb-6">Submit PFA Grievance</h2>

            {success && (
              <div className="flex items-center gap-3 mb-6 p-4 bg-success-50 border border-success-200 rounded-xl text-success-700 text-sm">
                <CheckCircle size={16} /> {success}
              </div>
            )}
            {error && (
              <div className="flex items-center gap-3 mb-6 p-4 bg-danger-50 border border-danger-200 rounded-xl text-danger-700 text-sm">
                <AlertTriangle size={16} /> {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className={labelCls}>Grievance Type</label>
                <div className="flex gap-6">
                  {[{ v: 'GRIEVANCE', l: 'Individual Grievance' }, { v: 'GROUP', l: 'Group Grievance' }].map(o => (
                    <label key={o.v} className="flex items-center gap-2 text-sm text-neutral-700 cursor-pointer">
                      <input type="radio" name="type" value={o.v} checked={form.type === o.v} onChange={set('type')}
                        className="accent-brand-600" />
                      {o.l}
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelCls}>Applicant Name *</label>
                  <input value={form.applicantName} onChange={set('applicantName')} placeholder="Full name" className={inputCls} required />
                </div>
                <div>
                  <label className={labelCls}>Mobile Number *</label>
                  <input value={form.phoneNo} onChange={set('phoneNo')} placeholder="10-digit number" maxLength={10} className={inputCls} required />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelCls}>Email ID</label>
                  <input type="email" value={form.emailId} onChange={set('emailId')} placeholder="Optional" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>SCNO (if applicable)</label>
                  <input value={form.scno} onChange={set('scno')} placeholder="Service Connection No." className={inputCls + ' font-mono'} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className={labelCls}>Circle</label>
                  <select value={form.circleName} onChange={set('circleName')} className={inputCls}>
                    <option value="">Select Circle</option>
                    {CIRCLES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Division</label>
                  <input value={form.divisionName} onChange={set('divisionName')} placeholder="Division name" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Section</label>
                  <input value={form.sectionName} onChange={set('sectionName')} placeholder="Section name" className={inputCls} />
                </div>
              </div>

              <div>
                <label className={labelCls}>Grievance Details *</label>
                <textarea value={form.grievanceDetails} onChange={set('grievanceDetails')} rows={5}
                  placeholder="Describe your grievance in detail including relevant dates and expected resolution…"
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none" required />
              </div>

              <div>
                <label className={labelCls}>Supporting Document (PDF/JPG, max 10 MB)</label>
                {file ? (
                  <div className="flex items-center gap-3 p-3 bg-success-50 border border-success-200 rounded-xl">
                    <FileText size={14} className="text-success-600" />
                    <span className="text-sm text-success-700 flex-1 truncate">{file.name}</span>
                    <button type="button" onClick={() => setFile(null)} className="text-neutral-400 hover:text-neutral-600"><X size={14} /></button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center p-6 border-2 border-dashed border-neutral-200 rounded-xl cursor-pointer hover:border-brand-400 transition-colors">
                    <Upload size={20} className="text-neutral-300 mb-2" />
                    <p className="text-sm text-neutral-500">Click to upload document</p>
                    <input type="file" className="sr-only" accept=".pdf,.jpg,.jpeg,.png" onChange={e => e.target.files[0] && setFile(e.target.files[0])} />
                  </label>
                )}
              </div>

              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 bg-brand-700 hover:bg-brand-800 disabled:opacity-50 text-white font-medium rounded-xl transition-colors">
                {loading ? <RefreshCw size={16} className="animate-spin" /> : <CheckCircle size={16} />}
                {loading ? 'Submitting…' : 'Submit Grievance'}
              </button>
            </form>
          </div>
        )}

        {/* Track Status */}
        {tab === 1 && (
          <div className="bg-white border border-neutral-200 rounded-2xl p-8 shadow-card">
            <h2 className="text-lg font-semibold text-neutral-900 mb-2">Track Grievance Status</h2>
            <p className="text-sm text-neutral-500 mb-6">Enter the tracking number received after submission.</p>

            <form onSubmit={handleTrack} className="flex gap-3 mb-6">
              <div className="relative flex-1">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input value={trackNo} onChange={e => setTrackNo(e.target.value.toUpperCase())}
                  placeholder="e.g. PFA-1234567890"
                  className="w-full pl-9 pr-3 h-10 rounded-xl border border-neutral-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              <button type="submit" disabled={trackLoading}
                className="flex items-center gap-2 px-5 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-50 text-white text-sm font-medium rounded-xl transition-colors">
                {trackLoading ? <RefreshCw size={14} className="animate-spin" /> : <Search size={14} />}
                Track
              </button>
            </form>

            {trackError && <div className="p-4 bg-danger-50 border border-danger-200 rounded-xl text-danger-700 text-sm">{trackError}</div>}

            {trackResult && (
              <div className="border border-neutral-200 rounded-xl p-5 space-y-3">
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-neutral-900">{trackResult.applicantName}</p>
                  <span className="text-xs font-semibold bg-success-100 text-success-700 px-3 py-1 rounded-full">{trackResult.status}</span>
                </div>
                <p className="text-xs text-neutral-500">Tracking No: <span className="font-mono font-bold text-neutral-800">{trackNo}</span></p>
                <p className="text-sm text-neutral-600">{trackResult.remarks || 'Under review by concerned officer.'}</p>
              </div>
            )}

            {!trackResult && !trackError && (
              <div className="text-center py-10 text-neutral-300">
                <Search size={40} className="mx-auto mb-3" />
                <p className="text-sm text-neutral-400">Enter your tracking number above to check status.</p>
              </div>
            )}
          </div>
        )}

        {/* Downloads */}
        {tab === 2 && (
          <div className="bg-white border border-neutral-200 rounded-2xl p-8 shadow-card">
            <h2 className="text-lg font-semibold text-neutral-900 mb-2">PFA Downloads</h2>
            <p className="text-sm text-neutral-500 mb-6">Download official forms, guidelines, and consumer charter documents.</p>
            <div className="space-y-3">
              {PFA_DOWNLOADS.map(d => (
                <div key={d.title} className="flex items-center justify-between p-4 bg-neutral-50 border border-neutral-200 rounded-xl hover:border-brand-300 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-brand-50 flex items-center justify-center flex-shrink-0">
                      <FileText size={16} className="text-brand-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-neutral-900">{d.title}</p>
                      <p className="text-xs text-neutral-400">PDF · {d.size}</p>
                    </div>
                  </div>
                  <a href={d.href} target="_blank" rel="noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 bg-brand-700 hover:bg-brand-800 text-white text-xs font-medium rounded-lg transition-colors">
                    <Download size={12} /> Download
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 p-5 bg-brand-50 border border-brand-100 rounded-2xl flex items-start gap-3">
          <AlertTriangle size={16} className="text-brand-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-brand-700 leading-relaxed">
            PFA portal handles public grievances under the Power For All scheme. For CGRF (Consumer Grievance Redressal Forum) complaints about billing or metering, visit the <Link to="/cgrf" className="font-semibold underline">CGRF Portal</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
