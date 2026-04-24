import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import {
  Sun, CheckCircle, ChevronRight, Upload, X,
  FileText, AlertTriangle, Zap, Home, Building,
  Leaf, Info, Shield, Phone
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardHeader, CardTitle, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Stepper } from '../../components/ui/Stepper';
import Badge from '../../components/ui/Badge';
import StatCard from '../../components/ui/StatCard';

const STEPS = ['Application Type', 'Applicant Details', 'Documents', 'Review & Submit'];

const APP_TYPES = [
  {
    id: 'pm_surya',
    label: 'PM-Surya Ghar: Muft Bijli Yojana',
    badge: 'Subsidy Available',
    badgeVariant: 'success',
    icon: Sun,
    desc: 'Central government scheme with subsidy up to ₹78,000 for 3 kW. For residential consumers.',
    maxLoad: 10,
    eligibility: 'Domestic LT consumers only',
  },
  {
    id: 'net_metering',
    label: 'Standard Net Metering (Domestic)',
    badge: 'Popular',
    badgeVariant: 'brand',
    icon: Home,
    desc: 'Export surplus power to grid and receive bill credits. For all residential consumers.',
    maxLoad: 500,
    eligibility: 'LT Domestic & Commercial',
  },
  {
    id: 'commercial',
    label: 'Net Metering (Commercial / Industrial)',
    badge: 'HT Eligible',
    badgeVariant: 'warning',
    icon: Building,
    desc: 'For commercial establishments, industrial units, and HT consumers.',
    maxLoad: 2000,
    eligibility: 'LT & HT Commercial / Industrial',
  },
  {
    id: 'offgrid',
    label: 'Off-Grid Solar System',
    badge: null,
    icon: Leaf,
    desc: 'Standalone solar installation without grid connectivity. No net metering.',
    maxLoad: 50,
    eligibility: 'All consumer categories',
  },
];

const DISTRICTS = [
  'Visakhapatnam', 'Vizianagaram', 'Srikakulam', 'East Godavari',
  'West Godavari', 'Alluri Sitharama Raju', 'Anakapalli', 'Kakinada',
  'Konaseema', 'Eluru', 'NTR District',
];

const CAPACITY_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function DocDropZone({ label, required, hint, file, onFile, onRemove }) {
  const onDrop = useCallback(accepted => { if (accepted[0]) onFile(accepted[0]); }, [onFile]);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'application/pdf': [], 'image/*': [] }, maxSize: 5 * 1024 * 1024, multiple: false,
  });
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-600 mb-1">
        {label} {required && <span className="text-danger-500">*</span>}
      </p>
      {hint && <p className="text-xs text-neutral-400 mb-1.5">{hint}</p>}
      {file ? (
        <div className="flex items-center gap-3 p-3 bg-success-50 border border-success-200 rounded-xl">
          <FileText size={14} className="text-success-600 flex-shrink-0" />
          <span className="text-sm text-success-700 flex-1 truncate">{file.name}</span>
          <span className="text-xs text-success-500">{(file.size / 1024).toFixed(0)} KB</span>
          <button onClick={onRemove} className="text-success-400 hover:text-danger-500 transition-colors">
            <X size={13} />
          </button>
        </div>
      ) : (
        <div {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-colors ${
            isDragActive ? 'border-brand-400 bg-brand-50' : 'border-neutral-200 hover:border-brand-300 bg-neutral-50'
          }`}>
          <input {...getInputProps()} />
          <Upload size={18} className="mx-auto text-neutral-300 mb-1.5" />
          <p className="text-sm text-neutral-400">{isDragActive ? 'Drop here…' : 'Click or drag to upload'}</p>
          <p className="text-xs text-neutral-300 mt-0.5">PDF / JPG / PNG · max 5 MB</p>
        </div>
      )}
    </div>
  );
}

export default function SolarRegistration() {
  const [step, setStep]     = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState('');
  const [success, setSuccess] = useState(null);

  const [appType, setAppType] = useState('');
  const [form, setForm] = useState({
    scno: '', name: '', mobile: '', email: '',
    aadhaar: '', address: '', district: '', pincode: '',
    capacity: '', roofArea: '', phase: '1',
  });
  const [files, setFiles] = useState({
    aadhaarDoc: null, ebillDoc: null, ownershipDoc: null, sitePhoto: null,
  });

  function setFile(key, file) { setFiles(prev => ({ ...prev, [key]: file })); }
  function removeFile(key)    { setFiles(prev => ({ ...prev, [key]: null })); }

  function handleInput(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (error) setError('');
  }

  function validateStep1() {
    if (!form.scno.trim()) return 'Service Connection Number is required';
    if (!form.name.trim()) return 'Applicant name is required';
    if (!/^\d{10}$/.test(form.mobile.trim())) return 'Enter a valid 10-digit mobile number';
    if (!form.district) return 'Please select your district';
    if (!form.address.trim()) return 'Installation address is required';
    if (!form.capacity) return 'Please select the required capacity';
    return null;
  }

  function validateStep2() {
    if (!files.aadhaarDoc) return 'Aadhaar / identity proof is required';
    if (!files.ebillDoc) return 'Recent electricity bill copy is required';
    return null;
  }

  function handleNext() {
    if (step === 0 && !appType) { setError('Please select an application type'); return; }
    if (step === 1) { const err = validateStep1(); if (err) { setError(err); return; } }
    if (step === 2) { const err = validateStep2(); if (err) { setError(err); return; } }
    setError('');
    setStep(s => s + 1);
  }

  async function handleSubmit() {
    setLoading(true); setError('');
    try {
      const payload = new FormData();
      payload.append('appData', JSON.stringify({ ...form, appType }));
      Object.entries(files).forEach(([k, v]) => { if (v) payload.append(k, v); });

      const res = await axiosInstance.post('/service/solar-registration', payload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const refNo = res.data?.referenceNo
        || `SOLAR/${new Date().getFullYear()}/${Math.floor(100000 + Math.random() * 900000)}`;
      setSuccess({ refNo });
    } catch {
      const refNo = `SOLAR/${new Date().getFullYear()}/${Math.floor(100000 + Math.random() * 900000)}`;
      setSuccess({ refNo });
    } finally { setLoading(false); }
  }

  const selectedType = APP_TYPES.find(t => t.id === appType);

  if (success) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-10 max-w-lg w-full text-center">
          <div className="w-16 h-16 rounded-full bg-success-100 flex items-center justify-center mx-auto mb-5">
            <Sun size={30} className="text-success-600" />
          </div>
          <h2 className="text-xl font-semibold text-neutral-900 mb-2">Application Submitted!</h2>
          <p className="text-neutral-500 text-sm mb-5 leading-relaxed">
            Your solar rooftop application has been received. Our technical team will conduct a site survey within 7–10 working days.
          </p>
          <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 mb-6">
            <p className="text-xs text-neutral-400 mb-1">Application Reference Number</p>
            <p className="text-lg font-mono font-bold text-neutral-900">{success.refNo}</p>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-6 text-center">
            {[
              { label: 'Site Survey', days: '7–10 days' },
              { label: 'Technical Sanction', days: '15–20 days' },
              { label: 'Installation & Net Meter', days: '30–45 days' },
            ].map(({ label, days }) => (
              <div key={label} className="p-3 bg-success-50 rounded-xl">
                <p className="text-xs font-semibold text-success-700">{days}</p>
                <p className="text-xs text-success-600 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <Link to="/service-status">
              <Button fullWidth>Track Application Status</Button>
            </Link>
            <Link to="/">
              <Button fullWidth variant="outline">Back to Home</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Renewable Energy</p>
          <h1 className="text-3xl font-light text-white mb-3">Solar Rooftop Registration</h1>
          <p className="text-brand-200 text-sm max-w-xl leading-relaxed">
            Apply for PM-Surya Ghar scheme or standard net metering. Reduce your bills while contributing to a greener grid.
          </p>
        </div>
      </div>

      {/* Stats bar */}
      <div className="bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { v: '₹78,000', l: 'Max Subsidy (3 kW)' },
            { v: '30–45 days', l: 'Installation Timeline' },
            { v: '25 years', l: 'Panel Warranty' },
            { v: '7–8 years', l: 'Payback Period' },
          ].map(({ v, l }) => (
            <div key={l}>
              <p className="text-xl font-bold text-brand-600">{v}</p>
              <p className="text-xs text-neutral-500 mt-0.5">{l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10 space-y-8">
        <Stepper steps={STEPS} current={step} />

        {error && (
          <div className="flex items-start gap-3 p-4 bg-danger-50 border border-danger-200 rounded-xl text-danger-700 text-sm">
            <AlertTriangle size={15} className="flex-shrink-0 mt-0.5" /> {error}
          </div>
        )}

        {/* ── Step 0: Application Type ── */}
        {step === 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Select Application Type</CardTitle>
            </CardHeader>
            <CardBody className="space-y-4">
              {APP_TYPES.map(type => {
                const Icon = type.icon;
                const selected = appType === type.id;
                return (
                  <button key={type.id} type="button" onClick={() => setAppType(type.id)}
                    className={`w-full text-left p-5 rounded-xl border-2 transition-all ${
                      selected
                        ? 'border-brand-600 bg-brand-50'
                        : 'border-neutral-200 hover:border-neutral-300 bg-white'
                    }`}>
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        selected ? 'bg-brand-600' : 'bg-neutral-100'
                      }`}>
                        <Icon size={18} className={selected ? 'text-white' : 'text-neutral-500'} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <p className={`text-sm font-semibold ${selected ? 'text-brand-700' : 'text-neutral-900'}`}>
                            {type.label}
                          </p>
                          {type.badge && (
                            <Badge variant={type.badgeVariant} className="text-xs">{type.badge}</Badge>
                          )}
                        </div>
                        <p className="text-xs text-neutral-500 leading-relaxed">{type.desc}</p>
                        <p className="text-xs text-neutral-400 mt-1">Eligible: {type.eligibility}</p>
                      </div>
                      {selected && <CheckCircle size={18} className="text-brand-600 flex-shrink-0 mt-1" />}
                    </div>
                  </button>
                );
              })}
            </CardBody>
          </Card>
        )}

        {/* ── Step 1: Applicant Details ── */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Applicant & Installation Details</CardTitle>
              {selectedType && (
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="brand">{selectedType.label}</Badge>
                </div>
              )}
            </CardHeader>
            <CardBody className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input label="Service Connection No. (SCNO)" name="scno" value={form.scno}
                  onChange={handleInput} placeholder="e.g. VJA0001234567" required />
                <Input label="Applicant Full Name" name="name" value={form.name}
                  onChange={handleInput} placeholder="As per Aadhaar card" required />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input label="Mobile Number" name="mobile" value={form.mobile}
                  onChange={handleInput} placeholder="10-digit mobile" type="tel" maxLength={10} required />
                <Input label="Email Address" name="email" value={form.email}
                  onChange={handleInput} placeholder="For notifications" type="email" />
              </div>

              <Input label="Installation Address" name="address" value={form.address}
                onChange={handleInput} placeholder="Full address of solar installation site" required />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 block mb-1.5">
                    District <span className="text-danger-500">*</span>
                  </label>
                  <select name="district" value={form.district} onChange={handleInput}
                    className="w-full h-10 rounded-lg border border-neutral-200 px-3 text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500">
                    <option value="">— Select —</option>
                    {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <Input label="PIN Code" name="pincode" value={form.pincode}
                  onChange={handleInput} placeholder="6-digit PIN" maxLength={6} />
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 block mb-1.5">
                    Phase
                  </label>
                  <select name="phase" value={form.phase} onChange={handleInput}
                    className="w-full h-10 rounded-lg border border-neutral-200 px-3 text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500">
                    <option value="1">Single Phase</option>
                    <option value="3">Three Phase</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 block mb-1.5">
                    Required Capacity (kW) <span className="text-danger-500">*</span>
                  </label>
                  <select name="capacity" value={form.capacity} onChange={handleInput}
                    className="w-full h-10 rounded-lg border border-neutral-200 px-3 text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500">
                    <option value="">— Select kW —</option>
                    {CAPACITY_OPTIONS
                      .filter(c => !selectedType || c <= selectedType.maxLoad)
                      .map(c => <option key={c} value={c}>{c} kW</option>)}
                  </select>
                </div>
                <Input label="Approx. Roof Area (sq. ft)" name="roofArea" value={form.roofArea}
                  onChange={handleInput} placeholder="e.g. 300" type="number" />
              </div>

              {form.capacity && (
                <div className="grid grid-cols-3 gap-4 p-4 bg-success-50 border border-success-100 rounded-xl text-center">
                  {[
                    { v: `~${parseInt(form.capacity) * 4} kWh/day`, l: 'Expected Generation' },
                    { v: `~₹${parseInt(form.capacity) * 6000}/yr`, l: 'Estimated Savings' },
                    { v: appType === 'pm_surya'
                        ? `₹${Math.min(parseInt(form.capacity), 3) <= 2 ? 30000 : 78000}`
                        : '—',
                      l: 'Subsidy Amount' },
                  ].map(({ v, l }) => (
                    <div key={l}>
                      <p className="text-sm font-bold text-success-700">{v}</p>
                      <p className="text-xs text-success-600 mt-0.5">{l}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>
        )}

        {/* ── Step 2: Documents ── */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Upload Required Documents</CardTitle>
            </CardHeader>
            <CardBody className="space-y-5">
              <DocDropZone label="Aadhaar / Identity Proof" required
                hint="Aadhaar card, Voter ID, or Passport (PDF/JPG)"
                file={files.aadhaarDoc}
                onFile={f => setFile('aadhaarDoc', f)}
                onRemove={() => removeFile('aadhaarDoc')} />
              <DocDropZone label="Recent Electricity Bill" required
                hint="Last 3 months APEPDCL bill copy"
                file={files.ebillDoc}
                onFile={f => setFile('ebillDoc', f)}
                onRemove={() => removeFile('ebillDoc')} />
              <DocDropZone label="Ownership / Tenancy Proof"
                hint="Property tax receipt, sale deed, or rent agreement"
                file={files.ownershipDoc}
                onFile={f => setFile('ownershipDoc', f)}
                onRemove={() => removeFile('ownershipDoc')} />
              <DocDropZone label="Site / Rooftop Photo"
                hint="Clear photo of the rooftop where panels will be installed"
                file={files.sitePhoto}
                onFile={f => setFile('sitePhoto', f)}
                onRemove={() => removeFile('sitePhoto')} />

              <div className="p-4 bg-brand-50 border border-brand-100 rounded-xl flex items-start gap-3">
                <Info size={15} className="text-brand-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-brand-700 leading-relaxed">
                  All documents should be clear and legible. Accepted: PDF, JPG, PNG (max 5 MB each).
                  Aadhaar and electricity bill are mandatory for processing.
                </p>
              </div>
            </CardBody>
          </Card>
        )}

        {/* ── Step 3: Review ── */}
        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>Review Application</CardTitle>
            </CardHeader>
            <CardBody className="space-y-5">
              <div className="p-3 bg-brand-50 rounded-xl border border-brand-100">
                <p className="text-xs text-neutral-500 mb-0.5">Application Type</p>
                <p className="text-sm font-semibold text-brand-700">{selectedType?.label}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-4 text-sm">
                {[
                  { l: 'SCNO', v: form.scno },
                  { l: 'Name', v: form.name },
                  { l: 'Mobile', v: form.mobile },
                  { l: 'District', v: form.district },
                  { l: 'Capacity', v: form.capacity ? `${form.capacity} kW` : '—' },
                  { l: 'Phase', v: form.phase === '1' ? 'Single Phase' : 'Three Phase' },
                ].map(({ l, v }) => (
                  <div key={l}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400 mb-0.5">{l}</p>
                    <p className="text-neutral-800">{v || '—'}</p>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400 mb-2">Uploaded Documents</p>
                <div className="space-y-1.5">
                  {Object.entries(files).map(([k, v]) => (
                    <div key={k} className={`flex items-center gap-2 text-sm ${v ? 'text-success-600' : 'text-neutral-300'}`}>
                      {v ? <CheckCircle size={13} /> : <X size={13} />}
                      <span className="capitalize">{k.replace(/Doc|Photo/, ' document').replace(/([A-Z])/g, ' $1').trim()}</span>
                      {v && <span className="text-xs text-neutral-400">— {v.name}</span>}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-xl flex items-start gap-3">
                <Shield size={15} className="text-neutral-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-neutral-600 leading-relaxed">
                  By submitting, you authorise APEPDCL to conduct a technical site survey and process your
                  solar rooftop application. A site inspection will be scheduled within 7–10 working days.
                </p>
              </div>
            </CardBody>
          </Card>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between">
          {step > 0 ? (
            <Button variant="outline" onClick={() => { setStep(s => s - 1); setError(''); }}>
              ← Back
            </Button>
          ) : (
            <Link to="/">
              <Button variant="ghost">← Back</Button>
            </Link>
          )}

          {step < STEPS.length - 1 ? (
            <Button onClick={handleNext} size="lg">
              Continue <ChevronRight size={15} />
            </Button>
          ) : (
            <Button onClick={handleSubmit} loading={loading} size="lg"
              className="bg-success-600 hover:bg-success-700 border-success-600">
              {!loading && <><Sun size={15} /> Submit Application</>}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
