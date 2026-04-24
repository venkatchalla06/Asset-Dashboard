import React, { useState } from 'react';
import { CheckCircle, ChevronRight, AlertTriangle, Upload, X, Zap, Building2, User, Phone, MapPin, FileText } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Stepper from '../../components/ui/Stepper';

const STEPS = ['Type', 'Applicant', 'Connection', 'Documents', 'Review', 'Done'];

const CATEGORIES = [
  { id: 'LT_DOM',  type: 'LT', label: 'LT Domestic',      desc: 'Residential / household supply', icon: '🏠', load: '1–5 kW' },
  { id: 'LT_COM',  type: 'LT', label: 'LT Commercial',    desc: 'Shops, offices, businesses',      icon: '🏪', load: '5–50 kW' },
  { id: 'LT_IND',  type: 'LT', label: 'LT Industrial',    desc: 'Small-scale manufacturing',       icon: '🏭', load: '5–50 kW' },
  { id: 'LT_AGR',  type: 'LT', label: 'LT Agriculture',   desc: 'Agricultural pump sets',          icon: '🌾', load: '1–10 kW' },
  { id: 'HT_MED',  type: 'HT', label: 'HT Medium',        desc: 'Medium industries (11 kV)',       icon: '⚡', load: '50 kW+' },
  { id: 'HT_HIGH', type: 'HT', label: 'HT High Voltage',  desc: 'Large industries (33/132 kV)',    icon: '🏗',  load: '1 MW+' },
];

const REQUIRED_DOCS = [
  { id: 'aadhaar',     label: 'Aadhaar Card',         required: true },
  { id: 'ownership',   label: 'Ownership / Lease Deed', required: true },
  { id: 'site_plan',   label: 'Site/Plot Plan',        required: true },
  { id: 'photo',       label: 'Applicant Photo',       required: true },
  { id: 'load_letter', label: 'Load Sanction Letter',  required: false },
];

const EMPTY_FORM = {
  category: null,
  applicantName: '', fatherName: '', mobile: '', email: '',
  aadhaar: '', panNo: '',
  address: '', district: '', mandal: '', pincode: '',
  requestedLoad: '', phase: '1',
  proposedUse: '',
  documents: {},
};

function DocUploader({ docId, label, required, file, onUpload, onRemove }) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [], 'application/pdf': [] },
    maxSize: 5 * 1024 * 1024,
    onDrop: (accepted) => { if (accepted[0]) onUpload(docId, accepted[0]); },
  });

  return (
    <div className="space-y-1">
      <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600">
        {label} {required && <span className="text-danger-500">*</span>}
      </label>
      {file ? (
        <div className="flex items-center gap-3 p-3 rounded-lg border border-success-200 bg-success-50">
          <CheckCircle size={16} className="text-success-600 flex-shrink-0" />
          <span className="text-sm text-success-700 flex-1 truncate">{file.name}</span>
          <button type="button" onClick={() => onRemove(docId)} className="text-neutral-400 hover:text-danger-600">
            <X size={14} />
          </button>
        </div>
      ) : (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors ${
            isDragActive ? 'border-brand-400 bg-brand-50' : 'border-neutral-200 hover:border-neutral-300'
          }`}
        >
          <input {...getInputProps()} />
          <Upload size={18} className="mx-auto mb-1 text-neutral-400" />
          <p className="text-xs text-neutral-500">
            {isDragActive ? 'Drop here...' : 'Click or drag to upload'}
          </p>
          <p className="text-xs text-neutral-400 mt-0.5">PDF, JPG, PNG • max 5 MB</p>
        </div>
      )}
    </div>
  );
}

export default function NewConnection() {
  const [step, setStep]   = useState(0);
  const [form, setForm]   = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [refNo, setRefNo] = useState('');

  function update(key, val) { setForm(f => ({ ...f, [key]: val })); setError(''); }
  function uploadDoc(id, file) { setForm(f => ({ ...f, documents: { ...f.documents, [id]: file } })); }
  function removeDoc(id) { setForm(f => { const d = { ...f.documents }; delete d[id]; return { ...f, documents: d }; }); }

  const requiredDocsMet = REQUIRED_DOCS.filter(d => d.required).every(d => form.documents[d.id]);

  async function submit() {
    setLoading(true);
    try {
      const payload = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (k === 'documents') return;
        if (k === 'category') payload.append('category', v?.id || '');
        else payload.append(k, v || '');
      });
      Object.entries(form.documents).forEach(([k, f]) => payload.append(`doc_${k}`, f));

      const res = await axiosInstance.post('/service/new-connection', payload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      if (res.data.success) {
        setRefNo(res.data.referenceNo || 'NC-' + Date.now());
        setStep(5);
      } else {
        setError(res.data.message || 'Submission failed.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to submit application.');
    } finally {
      setLoading(false);
    }
  }

  function ErrorBox() {
    return error ? (
      <div className="flex items-center gap-2 p-3 rounded-xl bg-danger-50 border border-danger-200 text-danger-700 text-sm">
        <AlertTriangle size={15} className="flex-shrink-0" /> {error}
      </div>
    ) : null;
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="bg-gradient-to-r from-brand-900 to-brand-800 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-brand-300 text-xs font-semibold uppercase tracking-widest mb-2">Consumer Services</p>
          <h1 className="text-3xl font-light text-white mb-2">New Connection</h1>
          <p className="text-brand-200 text-sm">Apply for a new LT or HT electricity service connection</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {step < 5 && <div className="mb-8"><Stepper steps={STEPS} currentStep={step} /></div>}

        {/* ── Step 0: Connection Type ────────────────── */}
        {step === 0 && (
          <Card>
            <CardBody className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-neutral-900 mb-1">Select Connection Type</h2>
                <p className="text-sm text-neutral-500">Choose the category that matches your requirement</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => { update('category', cat); setStep(1); }}
                    className={`text-left p-4 rounded-xl border-2 transition-all hover:border-brand-400 ${
                      form.category?.id === cat.id ? 'border-brand-600 bg-brand-50' : 'border-neutral-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{cat.icon}</span>
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-sm font-semibold text-neutral-900">{cat.label}</span>
                          <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${
                            cat.type === 'LT' ? 'bg-brand-50 text-brand-700' : 'bg-warning-50 text-warning-700'
                          }`}>{cat.type}</span>
                        </div>
                        <p className="text-xs text-neutral-500">{cat.desc}</p>
                        <p className="text-xs text-neutral-400 mt-1">Load: {cat.load}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </CardBody>
          </Card>
        )}

        {/* ── Step 1: Applicant Details ──────────────── */}
        {step === 1 && (
          <Card>
            <CardBody className="space-y-5">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-50 border border-brand-100">
                <span className="text-xl">{form.category?.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-brand-800">{form.category?.label}</p>
                  <p className="text-xs text-brand-600">Load: {form.category?.load}</p>
                </div>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-neutral-900 mb-1">Applicant Details</h2>
                <p className="text-sm text-neutral-500">Enter your personal information</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Full Name" name="applicantName" value={form.applicantName}
                  onChange={e => update('applicantName', e.target.value)}
                  placeholder="As per Aadhaar card"
                  leftIcon={<User size={15} />} required />
                <Input label="Father / Spouse Name" name="fatherName" value={form.fatherName}
                  onChange={e => update('fatherName', e.target.value)}
                  placeholder="Father or spouse name" />
                <Input label="Mobile Number" name="mobile" value={form.mobile}
                  onChange={e => update('mobile', e.target.value)}
                  placeholder="10-digit mobile"
                  leftIcon={<Phone size={15} />} required />
                <Input label="Email" name="email" type="email" value={form.email}
                  onChange={e => update('email', e.target.value)}
                  placeholder="your@email.com" />
                <Input label="Aadhaar Number" name="aadhaar" value={form.aadhaar}
                  onChange={e => update('aadhaar', e.target.value.replace(/\D/g, '').slice(0, 12))}
                  placeholder="12-digit Aadhaar" required />
                <Input label="PAN Number (optional)" name="panNo" value={form.panNo}
                  onChange={e => update('panNo', e.target.value.toUpperCase())}
                  placeholder="ABCDE1234F" />
              </div>
              <ErrorBox />
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(0)}>Back</Button>
                <Button fullWidth
                  disabled={!form.applicantName || !form.mobile || !form.aadhaar}
                  onClick={() => setStep(2)}>
                  Continue <ChevronRight size={15} />
                </Button>
              </div>
            </CardBody>
          </Card>
        )}

        {/* ── Step 2: Connection Details ─────────────── */}
        {step === 2 && (
          <Card>
            <CardBody className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-neutral-900 mb-1">Connection Details</h2>
                <p className="text-sm text-neutral-500">Supply address and load requirements</p>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600">
                  Supply Address <span className="text-danger-500">*</span>
                </label>
                <textarea
                  value={form.address}
                  onChange={e => update('address', e.target.value)}
                  rows={3}
                  placeholder="Full address where connection is required"
                  className="w-full rounded-md border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600 resize-none"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input label="District" name="district" value={form.district}
                  onChange={e => update('district', e.target.value)}
                  placeholder="e.g. Visakhapatnam" required />
                <Input label="Mandal" name="mandal" value={form.mandal}
                  onChange={e => update('mandal', e.target.value)}
                  placeholder="Mandal name" />
                <Input label="Pincode" name="pincode" value={form.pincode}
                  onChange={e => update('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="6-digit pincode" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Requested Load (kW)" name="requestedLoad" value={form.requestedLoad}
                  onChange={e => update('requestedLoad', e.target.value)}
                  placeholder="e.g. 2.5" required
                  hint={`Category: ${form.category?.label} — ${form.category?.load}`} />
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600">Phase</label>
                  <div className="flex gap-2 mt-1">
                    {[{ v: '1', l: 'Single Phase' }, { v: '3', l: 'Three Phase' }].map(({ v, l }) => (
                      <button key={v} type="button" onClick={() => update('phase', v)}
                        className={`flex-1 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
                          form.phase === v ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'
                        }`}>
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600">Proposed Use</label>
                <textarea value={form.proposedUse} onChange={e => update('proposedUse', e.target.value)}
                  rows={2} placeholder="Brief description of how electricity will be used"
                  className="w-full rounded-md border border-neutral-200 bg-white px-3 py-2.5 text-sm placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-600 resize-none" />
              </div>
              <ErrorBox />
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                <Button fullWidth disabled={!form.address || !form.district || !form.requestedLoad} onClick={() => setStep(3)}>
                  Continue <ChevronRight size={15} />
                </Button>
              </div>
            </CardBody>
          </Card>
        )}

        {/* ── Step 3: Documents ──────────────────────── */}
        {step === 3 && (
          <Card>
            <CardBody className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-neutral-900 mb-1">Upload Documents</h2>
                <p className="text-sm text-neutral-500">Upload clear scans or photos of required documents</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {REQUIRED_DOCS.map(doc => (
                  <DocUploader
                    key={doc.id}
                    docId={doc.id}
                    label={doc.label}
                    required={doc.required}
                    file={form.documents[doc.id]}
                    onUpload={uploadDoc}
                    onRemove={removeDoc}
                  />
                ))}
              </div>
              <div className="flex items-start gap-2 p-3 rounded-xl bg-brand-50 border border-brand-100 text-xs text-brand-700">
                <FileText size={13} className="flex-shrink-0 mt-0.5" />
                All documents must be clearly legible. Blurred or incomplete documents may delay processing.
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
                <Button fullWidth disabled={!requiredDocsMet} onClick={() => setStep(4)}>
                  Review Application <ChevronRight size={15} />
                </Button>
              </div>
            </CardBody>
          </Card>
        )}

        {/* ── Step 4: Review ─────────────────────────── */}
        {step === 4 && (
          <Card>
            <CardBody className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-neutral-900 mb-1">Review Application</h2>
                <p className="text-sm text-neutral-500">Verify all details before final submission</p>
              </div>
              <div className="rounded-xl bg-neutral-50 border border-neutral-100 divide-y divide-neutral-100">
                {[
                  { l: 'Connection Type', v: `${form.category?.label} (${form.category?.type})` },
                  { l: 'Applicant Name',  v: form.applicantName },
                  { l: 'Aadhaar',        v: form.aadhaar ? `****${form.aadhaar.slice(-4)}` : '—' },
                  { l: 'Mobile',         v: form.mobile },
                  { l: 'Address',        v: form.address },
                  { l: 'District',       v: form.district },
                  { l: 'Load Required',  v: `${form.requestedLoad} kW` },
                  { l: 'Phase',          v: form.phase === '1' ? 'Single Phase' : 'Three Phase' },
                  { l: 'Documents',      v: `${Object.keys(form.documents).length} uploaded` },
                ].map(({ l, v }) => (
                  <div key={l} className="flex gap-4 px-4 py-3">
                    <span className="text-xs font-semibold uppercase tracking-wide text-neutral-400 w-32 flex-shrink-0 pt-0.5">{l}</span>
                    <span className="text-sm text-neutral-800">{v || '—'}</span>
                  </div>
                ))}
              </div>
              <ErrorBox />
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(3)}>Back</Button>
                <Button fullWidth loading={loading} onClick={submit}>
                  {!loading && <Zap size={15} />}
                  {loading ? 'Submitting...' : 'Submit Application'}
                </Button>
              </div>
            </CardBody>
          </Card>
        )}

        {/* ── Step 5: Success ────────────────────────── */}
        {step === 5 && (
          <Card className="text-center">
            <CardBody className="py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-success-100 flex items-center justify-center mx-auto">
                <CheckCircle size={32} className="text-success-600" />
              </div>
              <h2 className="text-2xl font-semibold text-neutral-900">Application Submitted!</h2>
              <p className="text-neutral-500 text-sm max-w-sm mx-auto">
                Your new connection application has been submitted. Our team will review it within 3–5 working days.
              </p>
              <div className="inline-flex flex-col items-center gap-1 px-6 py-4 rounded-xl bg-brand-50 border border-brand-100">
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Application Number</p>
                <p className="text-2xl font-bold text-brand-700 font-mono">{refNo}</p>
              </div>
              <p className="text-xs text-neutral-400">You will receive an SMS with status updates</p>
              <div className="flex justify-center gap-3 pt-2">
                <a href="/service-status"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition-colors">
                  Track Application <ChevronRight size={14} />
                </a>
              </div>
            </CardBody>
          </Card>
        )}
      </div>
    </div>
  );
}
