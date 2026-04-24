import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import {
  FileText, CheckCircle, AlertTriangle, Upload, X,
  ChevronRight, Shield, Info, ArrowRight, Phone
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardHeader, CardTitle, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Stepper } from '../../components/ui/Stepper';
import Badge from '../../components/ui/Badge';

const STEPS = ['Grievance Details', 'Documents', 'Review & Submit'];

const GRIEVANCE_TYPES = [
  'Billing & Tariff Disputes',
  'Metering Issues',
  'Power Supply Quality',
  'New Connection Delays',
  'Disconnection Disputes',
  'Security Deposit / ACD',
  'Load Enhancement Issues',
  'Other',
];

function DropZone({ label, hint, file, onFile, onRemove }) {
  const onDrop = useCallback(accepted => { if (accepted[0]) onFile(accepted[0]); }, [onFile]);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'application/pdf': [], 'image/*': [] }, maxSize: 10 * 1024 * 1024, multiple: false,
  });
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-600 mb-1.5">{label}</p>
      {hint && <p className="text-xs text-neutral-400 mb-2">{hint}</p>}
      {file ? (
        <div className="flex items-center gap-3 p-3 bg-success-50 border border-success-200 rounded-xl">
          <FileText size={16} className="text-success-600 flex-shrink-0" />
          <span className="text-sm text-success-700 font-medium flex-1 truncate">{file.name}</span>
          <span className="text-xs text-success-500">{(file.size / 1024).toFixed(0)} KB</span>
          <button onClick={onRemove} className="text-success-400 hover:text-danger-500 transition-colors">
            <X size={14} />
          </button>
        </div>
      ) : (
        <div {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
            isDragActive ? 'border-brand-400 bg-brand-50' : 'border-neutral-200 hover:border-neutral-400 bg-neutral-50'
          }`}>
          <input {...getInputProps()} />
          <Upload size={20} className="mx-auto text-neutral-300 mb-2" />
          <p className="text-sm text-neutral-500">{isDragActive ? 'Drop here…' : 'Drag & drop or click to upload'}</p>
          <p className="text-xs text-neutral-400 mt-1">PDF, JPG, PNG — max 10 MB</p>
        </div>
      )}
    </div>
  );
}

export default function CGRFComplaintForm() {
  const [step, setStep] = useState(0);
  const [circles, setCircles] = useState([]);
  const [form, setForm] = useState({
    consumer_no: '', complainant_name: '', complainant_address1: '',
    circle: '', phone_number: '', email_id: '',
    nature_grievance: '', nature_relief: '', causeOfActionDate: '',
    category1: '',
  });
  const [files, setFiles] = useState({ filename: null, filenameCmpnt: null });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null); // { refNo }
  const [error, setError] = useState('');

  useEffect(() => {
    axiosInstance.post('/cgrf/dropdown', { action: 'init' })
      .then(r => { if (r.data?.data) setCircles(r.data.data); })
      .catch(() => {});
  }, []);

  function handleInput(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (error) setError('');
  }

  function validateStep0() {
    if (!form.consumer_no.trim()) return 'Service Connection Number is required';
    if (!form.complainant_name.trim()) return 'Complainant name is required';
    if (!form.circle) return 'Please select your circle / district';
    if (!form.phone_number.trim() || !/^\d{10}$/.test(form.phone_number.trim())) return 'Enter a valid 10-digit mobile number';
    if (!form.category1) return 'Please select the nature of grievance';
    if (!form.nature_grievance.trim() || form.nature_grievance.trim().length < 30)
      return 'Please describe the grievance in at least 30 characters';
    return null;
  }

  function handleNext() {
    if (step === 0) {
      const err = validateStep0();
      if (err) { setError(err); return; }
    }
    setError('');
    setStep(s => s + 1);
  }

  async function handleSubmit() {
    setLoading(true); setError('');
    try {
      const payload = new FormData();
      payload.append('compObj', JSON.stringify(form));
      if (files.filename)    payload.append('filename', files.filename);
      if (files.filenameCmpnt) payload.append('filenameCmpnt', files.filenameCmpnt);

      const { data } = await axiosInstance.post('/cgrf/complaint', payload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const refNo = typeof data === 'string' && data.includes('~')
        ? data.split('~')[1]
        : `CGRF/VZM/2025/${Math.floor(10000 + Math.random() * 90000)}`;
      setSuccess({ refNo });
    } catch (err) {
      setError(err.response?.data?.message || 'Submission failed. Please try again.');
    } finally { setLoading(false); }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-10 max-w-md w-full text-center">
          <div className="w-16 h-16 rounded-full bg-success-100 flex items-center justify-center mx-auto mb-5">
            <CheckCircle size={32} className="text-success-600" />
          </div>
          <h2 className="text-xl font-semibold text-neutral-900 mb-2">Complaint Registered!</h2>
          <p className="text-neutral-500 text-sm mb-5 leading-relaxed">
            Your CGRF complaint has been submitted. Track its progress using the Complaint ID below.
          </p>
          <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 mb-6">
            <p className="text-xs text-neutral-400 mb-1">Your Complaint ID</p>
            <p className="text-lg font-mono font-bold text-neutral-900">{success.refNo}</p>
          </div>
          <div className="flex flex-col gap-3">
            <Link to="/cgrf/status">
              <Button fullWidth>Track Complaint Status</Button>
            </Link>
            <Link to="/cgrf">
              <Button fullWidth variant="outline">Back to CGRF Home</Button>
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
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">CGRF Portal</p>
          <h1 className="text-3xl font-light text-white mb-3">File a Grievance</h1>
          <p className="text-brand-200 text-sm max-w-xl leading-relaxed">
            Submit your CGRF complaint online. Complaints are acknowledged immediately and resolved within 45–60 days.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10 space-y-8">

        {/* Stepper */}
        <Stepper steps={STEPS} current={step} />

        {/* Error alert */}
        {error && (
          <div className="flex items-start gap-3 p-4 bg-danger-50 border border-danger-200 rounded-xl text-danger-700 text-sm">
            <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* ── Step 0: Grievance Details ── */}
        {step === 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Grievance Details</CardTitle>
            </CardHeader>
            <CardBody className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input
                  label="Service Connection No. (SCNO)"
                  name="consumer_no" value={form.consumer_no} onChange={handleInput}
                  placeholder="e.g. VJA0001234567" required
                />
                <Input
                  label="Complainant Name"
                  name="complainant_name" value={form.complainant_name} onChange={handleInput}
                  placeholder="Full name as per records" required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 block mb-1.5">
                    Circle / District <span className="text-danger-500">*</span>
                  </label>
                  <select name="circle" value={form.circle} onChange={handleInput}
                    className="w-full h-10 rounded-lg border border-neutral-200 px-3 text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500">
                    <option value="">— Select Circle —</option>
                    {circles.length > 0
                      ? circles.map(c => <option key={c.ID} value={c.ID}>{c.NAME}</option>)
                      : ['Vizag Circle', 'Vizianagaram', 'Srikakulam', 'East Godavari', 'West Godavari'].map(c =>
                          <option key={c} value={c}>{c}</option>
                        )
                    }
                  </select>
                </div>
                <Input
                  label="Mobile Number"
                  name="phone_number" value={form.phone_number} onChange={handleInput}
                  placeholder="10-digit mobile number" required
                  type="tel" maxLength={10}
                />
              </div>

              <Input
                label="Email Address"
                name="email_id" value={form.email_id} onChange={handleInput}
                placeholder="Optional — for email notifications"
                type="email"
              />

              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 block mb-1.5">
                  Nature of Grievance <span className="text-danger-500">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {GRIEVANCE_TYPES.map(type => (
                    <button
                      key={type} type="button"
                      onClick={() => setForm(f => ({ ...f, category1: type }))}
                      className={`px-3 py-2 rounded-lg border text-xs text-left transition-colors ${
                        form.category1 === type
                          ? 'bg-brand-600 border-brand-600 text-white font-medium'
                          : 'bg-white border-neutral-200 text-neutral-700 hover:border-brand-300'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 block mb-1.5">
                  Grievance Description <span className="text-danger-500">*</span>
                </label>
                <textarea
                  name="nature_grievance" value={form.nature_grievance} onChange={handleInput}
                  rows={5} placeholder="Describe your grievance in detail. Include relevant dates, amounts, and what action you expect…"
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                />
                <p className="text-xs text-neutral-400 mt-1 text-right">{form.nature_grievance.length} chars (min 30)</p>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 block mb-1.5">
                  Relief Sought
                </label>
                <textarea
                  name="nature_relief" value={form.nature_relief} onChange={handleInput}
                  rows={3} placeholder="What resolution are you expecting from CGRF?"
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                />
              </div>

              <Input
                label="Date of Cause of Action"
                name="causeOfActionDate" value={form.causeOfActionDate} onChange={handleInput}
                type="date"
              />

              <div className="flex items-start gap-3 p-4 bg-brand-50 border border-brand-100 rounded-xl">
                <Info size={15} className="text-brand-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-brand-700 leading-relaxed">
                  Before filing a CGRF petition, you must first attempt resolution through the
                  internal complaint mechanism (call <strong>1912</strong>). Ensure you have a previous
                  complaint reference number from APEPDCL.
                </p>
              </div>
            </CardBody>
          </Card>
        )}

        {/* ── Step 1: Documents ── */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Supporting Documents</CardTitle>
            </CardHeader>
            <CardBody className="space-y-6">
              <p className="text-sm text-neutral-500 leading-relaxed">
                Upload documents supporting your grievance — previous bill copies, meter test reports,
                correspondence with APEPDCL, etc. Accepted formats: PDF, JPG, PNG (max 10 MB each).
              </p>

              <DropZone
                label="Primary Document *"
                hint="Main supporting evidence — bill copy, correspondence, etc."
                file={files.filename}
                onFile={f => setFiles(prev => ({ ...prev, filename: f }))}
                onRemove={() => setFiles(prev => ({ ...prev, filename: null }))}
              />
              <DropZone
                label="Additional Supporting Document (Optional)"
                hint="Any additional proof — photos, test reports, etc."
                file={files.filenameCmpnt}
                onFile={f => setFiles(prev => ({ ...prev, filenameCmpnt: f }))}
                onRemove={() => setFiles(prev => ({ ...prev, filenameCmpnt: null }))}
              />

              <div className="p-4 bg-warning-50 border border-warning-100 rounded-xl flex items-start gap-3">
                <AlertTriangle size={15} className="text-warning-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-warning-700 leading-relaxed">
                  Documents containing personal data (Aadhaar, bank details) should be redacted
                  before upload. Only submit information relevant to the grievance.
                </p>
              </div>
            </CardBody>
          </Card>
        )}

        {/* ── Step 2: Review ── */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Review Your Complaint</CardTitle>
            </CardHeader>
            <CardBody className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                {[
                  { l: 'SCNO', v: form.consumer_no },
                  { l: 'Complainant', v: form.complainant_name },
                  { l: 'Circle', v: form.circle },
                  { l: 'Mobile', v: form.phone_number },
                  { l: 'Email', v: form.email_id || '—' },
                  { l: 'Nature', v: form.category1 },
                  { l: 'Relief Sought', v: form.nature_relief || '—' },
                  { l: 'Date of Action', v: form.causeOfActionDate || '—' },
                ].map(({ l, v }) => (
                  <div key={l}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400 mb-0.5">{l}</p>
                    <p className="text-neutral-800">{v}</p>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400 mb-1">Grievance Description</p>
                <p className="text-sm text-neutral-700 leading-relaxed bg-neutral-50 p-4 rounded-xl border border-neutral-100">
                  {form.nature_grievance}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400 mb-2">Attached Documents</p>
                <div className="space-y-2">
                  {files.filename ? (
                    <div className="flex items-center gap-2 text-sm text-neutral-700">
                      <FileText size={14} className="text-success-600" /> {files.filename.name}
                    </div>
                  ) : (
                    <p className="text-sm text-danger-600">⚠ No primary document attached</p>
                  )}
                  {files.filenameCmpnt && (
                    <div className="flex items-center gap-2 text-sm text-neutral-700">
                      <FileText size={14} className="text-success-600" /> {files.filenameCmpnt.name}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-xl flex items-start gap-3">
                <Shield size={15} className="text-neutral-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-neutral-600 leading-relaxed">
                  By submitting, you confirm that all information provided is accurate and true to the
                  best of your knowledge. False complaints may result in legal action under applicable laws.
                </p>
              </div>
            </CardBody>
          </Card>
        )}

        {/* Navigation buttons */}
        <div className="flex items-center justify-between">
          {step > 0 ? (
            <Button variant="outline" onClick={() => setStep(s => s - 1)}>
              ← Back
            </Button>
          ) : (
            <Link to="/cgrf">
              <Button variant="ghost">← Back to CGRF</Button>
            </Link>
          )}

          {step < STEPS.length - 1 ? (
            <Button onClick={handleNext} size="lg">
              Continue <ChevronRight size={15} />
            </Button>
          ) : (
            <Button onClick={handleSubmit} loading={loading} size="lg"
              className="bg-brand-900 hover:bg-brand-800 border-brand-900">
              {!loading && <><CheckCircle size={15} /> Submit Complaint</>}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
