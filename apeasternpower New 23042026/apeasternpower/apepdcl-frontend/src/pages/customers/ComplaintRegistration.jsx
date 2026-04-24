import React, { useRef, useState } from 'react';
import { CheckCircle, ChevronRight, AlertTriangle, User, Phone, MapPin, FileText } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Stepper from '../../components/ui/Stepper';
import CaptchaInput from '../../components/ui/CaptchaInput';

const STEPS = ['Connection', 'Issue Type', 'Details', 'Review', 'Done'];

const COMPLAINT_TYPES = [
  { id: '1', label: 'Power Outage',    desc: 'No supply or low voltage' },
  { id: '2', label: 'Billing Issue',   desc: 'Bill amount dispute or error' },
  { id: '3', label: 'Meter Fault',     desc: 'Meter running fast or not working' },
  { id: '4', label: 'New Connection',  desc: 'Delay in new connection' },
  { id: '5', label: 'Overhead Lines',  desc: 'Dangerous or sagging lines' },
  { id: '6', label: 'Transformer',     desc: 'Transformer fault or overload' },
  { id: '7', label: 'Supply Quality',  desc: 'Voltage fluctuation / blinks' },
  { id: '8', label: 'Service Request', desc: 'Other service related issues' },
];

const PRIORITIES = ['Normal', 'High', 'Urgent'];

const EMPTY_FORM = {
  scno: '', complaintTypeId: '', complaintSubTypeId: '',
  priority: 'Normal', description: '', mobile: '', email: '', landmark: '',
};

function TypeCard({ type, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(type.id)}
      className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
        selected ? 'border-brand-600 bg-brand-50' : 'border-neutral-200 bg-white hover:border-neutral-300'
      }`}
    >
      <p className="text-sm font-semibold text-neutral-900">{type.label}</p>
      <p className="text-xs text-neutral-500 mt-0.5">{type.desc}</p>
    </button>
  );
}

export default function ComplaintRegistration() {
  const [step, setStep]               = useState(0);
  const [loading, setLoading]         = useState(false);
  const [consumerData, setConsumerData] = useState(null);
  const [subTypes, setSubTypes]       = useState([]);
  const [refNo, setRefNo]             = useState('');
  const [error, setError]             = useState('');
  const [form, setForm]               = useState(EMPTY_FORM);
  const [captcha, setCaptcha]         = useState('');
  const captchaRef = useRef(null);

  function update(key, val) {
    setForm(f => ({ ...f, [key]: val }));
    setError('');
  }

  async function verifyScno() {
    if (!form.scno.trim()) { setError('Please enter a valid SCNO'); return; }
    if (!captcha.trim()) { setError('Please complete captcha verification'); return; }
    setLoading(true);
    try {
      const res = await axiosInstance.get(`/complaint/scno-check?scno=${encodeURIComponent(form.scno.trim())}`);
      if (res.data.success && res.data.data?.length) {
        setConsumerData(res.data.data[0]);
        update('mobile', res.data.data[0].mobile || '');
        setStep(1);
      } else {
        setError('No consumer found for this SCNO. Please check and try again.');
        captchaRef.current?.refresh?.();
      }
    } catch {
      setError('Unable to verify SCNO. Please try again.');
      captchaRef.current?.refresh?.();
    } finally {
      setLoading(false);
    }
  }

  async function selectType(typeId) {
    update('complaintTypeId', typeId);
    update('complaintSubTypeId', '');
    try {
      const res = await axiosInstance.get(`/complaint/sub-types?typeId=${typeId}`);
      if (res.data.success) setSubTypes(res.data.data || []);
    } catch {
      setSubTypes([]);
    }
  }

  async function submitComplaint() {
    if (!form.description.trim()) { setError('Please describe the issue'); return; }
    if (!form.mobile.trim())      { setError('Mobile number is required'); return; }
    setLoading(true);
    try {
      const res = await axiosInstance.post('/complaint/register', form);
      if (res.data.success) {
        setRefNo(res.data.referenceNo || res.data.data?.complaintId || 'APEPDCL-' + Date.now());
        setStep(4);
      } else {
        setError(res.data.message || 'Submission failed. Please try again.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to submit complaint.');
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
      {/* Page header */}
      <div className="bg-gradient-to-r from-brand-900 to-brand-800 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-brand-300 text-xs font-semibold uppercase tracking-widest mb-2">Consumer Services</p>
          <h1 className="text-3xl font-light text-white mb-2">Register Complaint</h1>
          <p className="text-brand-200 text-sm">File a service complaint and track its resolution online</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {step < 4 && (
          <div className="mb-8">
            <Stepper steps={STEPS} currentStep={step} />
          </div>
        )}

        {/* ── Step 0: SCNO ───────────────────────────── */}
        {step === 0 && (
          <Card>
            <CardBody className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-neutral-900 mb-1">Verify Your Connection</h2>
                <p className="text-sm text-neutral-500">Enter your Service Connection Number to begin</p>
              </div>
              <Input
                label="Service Connection Number (SCNO)"
                name="scno"
                value={form.scno}
                onChange={e => update('scno', e.target.value.toUpperCase())}
                placeholder="e.g. VJA0001234567"
                leftIcon={<User size={15} />}
                hint="Find your SCNO printed on your electricity bill"
                required
              />
              <CaptchaInput
                ref={captchaRef}
                value={captcha}
                onChange={setCaptcha}
                compact
              />
              <ErrorBox />
              <Button loading={loading} onClick={verifyScno} fullWidth>
                Verify Connection <ChevronRight size={15} />
              </Button>
            </CardBody>
          </Card>
        )}

        {/* ── Step 1: Issue Type ─────────────────────── */}
        {step === 1 && (
          <Card>
            <CardBody className="space-y-5">
              {consumerData && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-success-50 border border-success-100">
                  <CheckCircle size={16} className="text-success-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-success-800">{consumerData.agentName}</p>
                    <p className="text-xs text-success-600">{form.scno} • {consumerData.section}</p>
                  </div>
                </div>
              )}
              <div>
                <h2 className="text-lg font-semibold text-neutral-900 mb-1">Select Issue Type</h2>
                <p className="text-sm text-neutral-500">Choose the category that best describes your problem</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COMPLAINT_TYPES.map(t => (
                  <TypeCard key={t.id} type={t} selected={form.complaintTypeId === t.id} onSelect={selectType} />
                ))}
              </div>
              {subTypes.length > 0 && (
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 block mb-2">Sub-category</label>
                  <div className="flex flex-wrap gap-2">
                    {subTypes.map(st => (
                      <button
                        key={st.complaintSubTypeId}
                        type="button"
                        onClick={() => update('complaintSubTypeId', st.complaintSubTypeId)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                          form.complaintSubTypeId === st.complaintSubTypeId
                            ? 'border-brand-600 bg-brand-50 text-brand-700'
                            : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'
                        }`}
                      >
                        {st.complaintSubType}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(0)}>Back</Button>
                <Button fullWidth disabled={!form.complaintTypeId} onClick={() => setStep(2)}>
                  Continue <ChevronRight size={15} />
                </Button>
              </div>
            </CardBody>
          </Card>
        )}

        {/* ── Step 2: Details ────────────────────────── */}
        {step === 2 && (
          <Card>
            <CardBody className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-neutral-900 mb-1">Describe the Issue</h2>
                <p className="text-sm text-neutral-500">Provide details to help us resolve faster</p>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600">
                  Description <span className="text-danger-500">*</span>
                </label>
                <textarea
                  value={form.description}
                  onChange={e => update('description', e.target.value.slice(0, 500))}
                  rows={4}
                  placeholder="Describe the issue in detail..."
                  className="w-full rounded-md border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600 resize-none transition-colors"
                />
                <p className="text-xs text-neutral-400 text-right">{form.description.length}/500</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Mobile Number" name="mobile" value={form.mobile}
                  onChange={e => update('mobile', e.target.value)} placeholder="10-digit mobile"
                  leftIcon={<Phone size={15} />} required />
                <Input label="Email (optional)" name="email" type="email" value={form.email}
                  onChange={e => update('email', e.target.value)} placeholder="your@email.com"
                  hint="For email updates" />
              </div>
              <Input label="Landmark (optional)" name="landmark" value={form.landmark}
                onChange={e => update('landmark', e.target.value)}
                placeholder="Nearest landmark or pole number"
                leftIcon={<MapPin size={15} />} />
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600 block mb-2">Priority</label>
                <div className="flex gap-2">
                  {PRIORITIES.map(p => (
                    <button key={p} type="button" onClick={() => update('priority', p)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                        form.priority === p
                          ? p === 'Urgent' ? 'border-danger-500 bg-danger-50 text-danger-700'
                            : p === 'High' ? 'border-warning-500 bg-warning-50 text-warning-700'
                            : 'border-brand-600 bg-brand-50 text-brand-700'
                          : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'
                      }`}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <ErrorBox />
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                <Button fullWidth disabled={!form.description.trim()} onClick={() => setStep(3)}>
                  Review <ChevronRight size={15} />
                </Button>
              </div>
            </CardBody>
          </Card>
        )}

        {/* ── Step 3: Review ─────────────────────────── */}
        {step === 3 && (
          <Card>
            <CardBody className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-neutral-900 mb-1">Review & Submit</h2>
                <p className="text-sm text-neutral-500">Verify all details before submitting</p>
              </div>
              <div className="rounded-xl bg-neutral-50 border border-neutral-100 divide-y divide-neutral-100">
                {[
                  { l: 'SCNO',       v: form.scno },
                  { l: 'Consumer',   v: consumerData?.agentName },
                  { l: 'Issue Type', v: COMPLAINT_TYPES.find(t => t.id === form.complaintTypeId)?.label },
                  { l: 'Priority',   v: form.priority },
                  { l: 'Mobile',     v: form.mobile },
                  { l: 'Description', v: form.description },
                ].map(({ l, v }) => (
                  <div key={l} className="flex gap-4 px-4 py-3">
                    <span className="text-xs font-semibold uppercase tracking-wide text-neutral-400 w-28 flex-shrink-0 pt-0.5">{l}</span>
                    <span className="text-sm text-neutral-800 leading-snug">{v || '—'}</span>
                  </div>
                ))}
              </div>
              <ErrorBox />
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
                <Button fullWidth loading={loading} onClick={submitComplaint}>
                  {!loading && <FileText size={15} />}
                  {loading ? 'Submitting...' : 'Submit Complaint'}
                </Button>
              </div>
            </CardBody>
          </Card>
        )}

        {/* ── Step 4: Success ────────────────────────── */}
        {step === 4 && (
          <Card className="text-center">
            <CardBody className="py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-success-100 flex items-center justify-center mx-auto">
                <CheckCircle size={32} className="text-success-600" />
              </div>
              <h2 className="text-2xl font-semibold text-neutral-900">Complaint Registered!</h2>
              <p className="text-neutral-500 text-sm max-w-sm mx-auto">
                Your complaint has been submitted successfully. You will receive SMS/email updates on resolution.
              </p>
              <div className="inline-flex flex-col items-center gap-1 px-6 py-4 rounded-xl bg-brand-50 border border-brand-100">
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Reference Number</p>
                <p className="text-2xl font-bold text-brand-700 font-mono">{refNo}</p>
              </div>
              <p className="text-xs text-neutral-400">Save this number to track your complaint status</p>
              <div className="flex justify-center gap-3 pt-2">
                <a href="/service-status"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition-colors">
                  Track Status <ChevronRight size={14} />
                </a>
                <button
                  onClick={() => { setStep(0); setForm(EMPTY_FORM); setRefNo(''); setConsumerData(null); }}
                  className="px-5 py-2.5 rounded-xl border border-neutral-200 text-neutral-700 text-sm font-medium hover:bg-neutral-50 transition-colors">
                  File Another
                </button>
              </div>
            </CardBody>
          </Card>
        )}

        {/* Emergency callout */}
        {step < 4 && (
          <div className="mt-6 flex items-center justify-between p-4 rounded-xl bg-danger-50 border border-danger-100">
            <div>
              <p className="text-sm font-semibold text-danger-800">Urgent power or safety emergency?</p>
              <p className="text-xs text-danger-600 mt-0.5">24/7 emergency helpline</p>
            </div>
            <a href="tel:1912" className="text-2xl font-bold text-danger-700 hover:text-danger-800">1912</a>
          </div>
        )}
      </div>
    </div>
  );
}
