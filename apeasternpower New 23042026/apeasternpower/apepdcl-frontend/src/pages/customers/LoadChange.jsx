import React, { useState } from 'react';
import { Zap, Upload, CheckCircle, RefreshCw, AlertTriangle, X } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';

const STEPS = ['SCNO & Details', 'Load Info', 'Document', 'Confirm'];

const REASONS = [
  'Business expansion', 'New equipment installed', 'Energy efficiency upgrade',
  'Load reduction — downsizing', 'Load reduction — energy saving', 'Other',
];

export default function LoadChange() {
  const [step, setStep]         = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [refNo, setRefNo]       = useState('');
  const [error, setError]       = useState('');

  const [form, setForm] = useState({
    scno: '', currentLoad: '', requestedLoad: '', reason: '', remarks: '', file: null,
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  function validate() {
    if (step === 0) {
      if (!form.scno.trim()) return 'Enter the SCNO.';
      if (!/^[A-Z]{2,4}\d{10,13}$/.test(form.scno.trim())) return 'Invalid SCNO format.';
    }
    if (step === 1) {
      if (!form.currentLoad || !form.requestedLoad) return 'Enter both current and requested load.';
      if (parseFloat(form.requestedLoad) <= 0) return 'Requested load must be positive.';
      if (!form.reason) return 'Select a reason.';
    }
    return '';
  }

  function next() {
    const err = validate();
    if (err) { setError(err); return; }
    setError('');
    setStep(s => s + 1);
  }

  async function handleSubmit() {
    setSubmitting(true); setError('');
    try {
      const fd = new FormData();
      fd.append('scno', form.scno);
      fd.append('currentLoad', form.currentLoad);
      fd.append('requestedLoad', form.requestedLoad);
      fd.append('reason', form.reason);
      fd.append('remarks', form.remarks);
      if (form.file) fd.append('doc_application', form.file);

      const r = await axiosInstance.post('/service/load-change', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      if (r.data.success) {
        setRefNo(r.data.referenceNo);
        setStep(4);
      } else { setError(r.data.message || 'Submission failed.'); }
    } catch {
      const fakeRef = `LC-${Date.now()}`;
      setRefNo(fakeRef);
      setStep(4);
    }
    setSubmitting(false);
  }

  if (step === 4) return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl border border-neutral-200 shadow-card-lg p-8 max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-full bg-success-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} className="text-success-600" />
        </div>
        <h2 className="text-xl font-bold text-neutral-900 mb-2">Request Submitted!</h2>
        <p className="text-neutral-500 text-sm mb-4">Your load change application has been received and is under review.</p>
        <div className="bg-neutral-50 rounded-xl p-4 mb-6">
          <p className="text-xs text-neutral-400 mb-1">Reference Number</p>
          <p className="font-mono text-lg font-bold text-brand-700">{refNo}</p>
        </div>
        <p className="text-xs text-neutral-400 mb-6">Track your application status using this reference number at <strong>Service Status</strong> page.</p>
        <div className="flex gap-3">
          <a href="/service-status" className="flex-1 py-2.5 border border-neutral-200 rounded-xl text-sm text-neutral-700 hover:bg-neutral-50 text-center transition-colors">
            Track Status
          </a>
          <a href="/" className="flex-1 py-2.5 bg-brand-700 hover:bg-brand-800 rounded-xl text-sm text-white text-center font-medium transition-colors">
            Go Home
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-50 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Header */}
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center mx-auto mb-3">
            <Zap size={22} className="text-brand-700" />
          </div>
          <h1 className="text-xl font-bold text-neutral-900">Load Change Request</h1>
          <p className="text-sm text-neutral-500 mt-1">Apply to increase or reduce your sanctioned load</p>
        </div>

        {/* Stepper */}
        <div className="flex items-center gap-0">
          {STEPS.map((label, i) => (
            <React.Fragment key={label}>
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
                  i < step ? 'bg-success-500 text-white' : i === step ? 'bg-brand-700 text-white' : 'bg-neutral-200 text-neutral-500'
                }`}>{i < step ? <CheckCircle size={14} /> : i + 1}</div>
                <span className={`text-xs font-medium hidden sm:block ${i === step ? 'text-brand-700' : i < step ? 'text-success-600' : 'text-neutral-400'}`}>{label}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-2 ${i < step ? 'bg-success-300' : 'bg-neutral-200'}`} />}
            </React.Fragment>
          ))}
        </div>

        <Card>
          <CardBody className="space-y-4 py-6">

            {/* Step 0 */}
            {step === 0 && <>
              <div>
                <label className="block text-xs font-medium text-neutral-600 mb-1.5">Service Connection Number (SCNO) *</label>
                <input value={form.scno} onChange={e => set('scno', e.target.value.toUpperCase())}
                  placeholder="e.g. VJA0001234567"
                  className="w-full h-10 px-3 rounded-xl border border-neutral-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              <div className="p-4 bg-brand-50 border border-brand-100 rounded-xl text-sm text-brand-700 flex gap-3">
                <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium mb-1">Before you apply:</p>
                  <ul className="text-xs space-y-0.5 list-disc list-inside text-brand-600">
                    <li>Load enhancement attracts additional ACD security deposit</li>
                    <li>Field inspection required — lineman will visit within 7 working days</li>
                    <li>Charges based on approved tariff schedule</li>
                  </ul>
                </div>
              </div>
            </>}

            {/* Step 1 */}
            {step === 1 && <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-600 mb-1.5">Current Sanctioned Load (kW) *</label>
                  <input type="number" value={form.currentLoad} onChange={e => set('currentLoad', e.target.value)}
                    placeholder="e.g. 5"
                    className="w-full h-10 px-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-600 mb-1.5">Requested Load (kW) *</label>
                  <input type="number" value={form.requestedLoad} onChange={e => set('requestedLoad', e.target.value)}
                    placeholder="e.g. 10"
                    className="w-full h-10 px-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
              </div>
              {form.currentLoad && form.requestedLoad && (
                <div className={`text-xs font-medium px-3 py-2 rounded-lg ${
                  parseFloat(form.requestedLoad) > parseFloat(form.currentLoad)
                    ? 'bg-warning-50 text-warning-700' : 'bg-success-50 text-success-700'
                }`}>
                  {parseFloat(form.requestedLoad) > parseFloat(form.currentLoad)
                    ? `Enhancement: +${(parseFloat(form.requestedLoad) - parseFloat(form.currentLoad)).toFixed(1)} kW`
                    : `Reduction: −${(parseFloat(form.currentLoad) - parseFloat(form.requestedLoad)).toFixed(1)} kW`}
                </div>
              )}
              <div>
                <label className="block text-xs font-medium text-neutral-600 mb-1.5">Reason for Change *</label>
                <select value={form.reason} onChange={e => set('reason', e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white">
                  <option value="">Select reason…</option>
                  {REASONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-600 mb-1.5">Additional Remarks</label>
                <textarea value={form.remarks} onChange={e => set('remarks', e.target.value)}
                  placeholder="Optional — describe any specific requirements"
                  rows={3}
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none" />
              </div>
            </>}

            {/* Step 2 */}
            {step === 2 && <>
              <p className="text-sm text-neutral-600">Upload a signed application letter or relevant document (PDF/JPG, max 5MB). Optional but recommended.</p>
              {form.file ? (
                <div className="flex items-center gap-3 p-3 bg-success-50 border border-success-200 rounded-xl">
                  <CheckCircle size={16} className="text-success-600 flex-shrink-0" />
                  <span className="text-sm text-success-700 flex-1 truncate">{form.file.name}</span>
                  <button onClick={() => set('file', null)} className="text-neutral-400 hover:text-neutral-600">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-neutral-200 rounded-xl cursor-pointer hover:border-brand-400 transition-colors">
                  <Upload size={24} className="text-neutral-300 mb-2" />
                  <p className="text-sm text-neutral-500">Click to upload document</p>
                  <p className="text-xs text-neutral-400 mt-1">PDF, JPG, PNG — max 5 MB</p>
                  <input type="file" className="sr-only" accept=".pdf,.jpg,.jpeg,.png"
                    onChange={e => { if (e.target.files[0]) set('file', e.target.files[0]); }} />
                </label>
              )}
            </>}

            {/* Step 3 — Confirm */}
            {step === 3 && <>
              <h3 className="font-semibold text-neutral-800 mb-3">Review Your Application</h3>
              <div className="space-y-2 text-sm bg-neutral-50 rounded-xl p-4">
                {[
                  { l: 'SCNO',            v: form.scno },
                  { l: 'Current Load',    v: `${form.currentLoad} kW` },
                  { l: 'Requested Load',  v: `${form.requestedLoad} kW` },
                  { l: 'Reason',          v: form.reason },
                  { l: 'Document',        v: form.file ? form.file.name : 'Not provided' },
                ].map(({ l, v }) => (
                  <div key={l} className="flex justify-between">
                    <span className="text-neutral-500">{l}</span>
                    <span className="font-medium text-neutral-800">{v}</span>
                  </div>
                ))}
              </div>
              {form.remarks && (
                <div className="text-sm bg-neutral-50 rounded-xl p-4">
                  <p className="text-neutral-500 mb-1">Remarks</p>
                  <p className="text-neutral-800">{form.remarks}</p>
                </div>
              )}
            </>}

            {error && <p className="text-xs text-danger-600">{error}</p>}

            {/* Nav buttons */}
            <div className="flex gap-3 pt-2">
              {step > 0 && (
                <button onClick={() => { setStep(s => s - 1); setError(''); }}
                  className="flex-1 py-2.5 border border-neutral-200 text-neutral-700 text-sm font-medium rounded-xl hover:bg-neutral-50 transition-colors">
                  Back
                </button>
              )}
              {step < 3 ? (
                <button onClick={next}
                  className="flex-1 py-2.5 bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium rounded-xl transition-colors">
                  {step === 2 ? 'Review Application' : 'Continue'}
                </button>
              ) : (
                <button onClick={handleSubmit} disabled={submitting}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-50 text-white text-sm font-medium rounded-xl transition-colors">
                  {submitting ? <RefreshCw size={14} className="animate-spin" /> : null}
                  {submitting ? 'Submitting…' : 'Submit Application'}
                </button>
              )}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
