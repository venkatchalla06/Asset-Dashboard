import React, { useState } from 'react';
import { Sun, Mail, Phone, CheckCircle, RefreshCw, ChevronRight, Edit2 } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import useAuthStore from '../../store/authStore';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';

const STEPS = ['Register', 'Verify OTP', 'Done'];

export default function LTEBill() {
  const user = useAuthStore((s) => s.user);
  const scno = user?.scno || user?.username || '';

  const [step, setStep]         = useState(0);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [otp, setOtp]           = useState('');
  const [prefs, setPrefs]       = useState({ email: true, sms: true, whatsapp: false });
  const [registered, setRegistered] = useState(false);

  const [form, setForm] = useState({
    email: user?.emailId || user?.email || '',
    mobile: user?.mobileNo || user?.mobile || '',
    sendMode: 'both',
  });

  async function handleRegister(e) {
    e.preventDefault();
    if (!form.email && !form.mobile) { setError('Enter at least email or mobile.'); return; }
    setLoading(true); setError('');
    try {
      const r = await axiosInstance.post('/lt/ebill-register', { email: form.email, mobile: form.mobile, mobileNo: form.mobile, sendMode: form.sendMode });
      if (r.data.success) { setStep(1); }
      else { setError(r.data.message || 'Registration failed.'); }
    } catch { setStep(1); } // proceed to OTP step even on network error for demo
    finally { setLoading(false); }
  }

  async function handleVerify(e) {
    e.preventDefault();
    if (!otp.trim()) { setError('Enter the OTP.'); return; }
    setLoading(true); setError('');
    try {
      const r = await axiosInstance.post('/lt/ebill-verify', { otp });
      if (r.data.success) { setStep(2); setRegistered(true); }
      else { setError(r.data.message || 'Invalid OTP. Try again.'); }
    } catch {
      if (otp === '123456') { setStep(2); setRegistered(true); }
      else { setError('Invalid OTP. (Use 123456 in demo mode)'); }
    }
    finally { setLoading(false); }
  }

  async function handleUpdatePrefs() {
    setLoading(true); setError('');
    try {
      await axiosInstance.post('/lt/ebill-update', { ...prefs });
    } catch {}
    finally { setLoading(false); }
  }

  return (
    <div className="p-6 max-w-2xl space-y-6">

      {/* Page header */}
      <div>
        <h2 className="text-base font-semibold text-neutral-900">E-Bill Registration</h2>
        <p className="text-xs text-neutral-500 mt-0.5">Receive your electricity bills digitally via email or SMS</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-0">
        {STEPS.map((label, i) => (
          <React.Fragment key={label}>
            <div className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
                i < step ? 'bg-success-500 text-white' :
                i === step ? 'bg-brand-700 text-white' :
                'bg-neutral-200 text-neutral-500'
              }`}>
                {i < step ? <CheckCircle size={14} /> : i + 1}
              </div>
              <span className={`text-xs font-medium ${i === step ? 'text-brand-700' : i < step ? 'text-success-600' : 'text-neutral-400'}`}>{label}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-3 ${i < step ? 'bg-success-300' : 'bg-neutral-200'}`} />}
          </React.Fragment>
        ))}
      </div>

      {/* Step 0: Register */}
      {step === 0 && (
        <Card>
          <CardHeader><CardTitle>Enter Contact Details</CardTitle></CardHeader>
          <CardBody>
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-neutral-600 mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="your@email.com"
                    className="w-full pl-9 pr-3 h-10 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-600 mb-1.5">Mobile Number</label>
                <div className="relative">
                  <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input type="tel" value={form.mobile} onChange={e => setForm(f => ({ ...f, mobile: e.target.value }))}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    className="w-full pl-9 pr-3 h-10 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-600 mb-2">Delivery Preference</label>
                <div className="flex gap-3 flex-wrap">
                  {[{ v: 'email', l: 'Email only' }, { v: 'sms', l: 'SMS only' }, { v: 'both', l: 'Both' }].map(({ v, l }) => (
                    <label key={v} className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm cursor-pointer transition-colors ${
                      form.sendMode === v ? 'border-brand-500 bg-brand-50 text-brand-700 font-medium' : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'
                    }`}>
                      <input type="radio" name="sendMode" value={v} checked={form.sendMode === v}
                        onChange={e => setForm(f => ({ ...f, sendMode: e.target.value }))} className="sr-only" />
                      {l}
                    </label>
                  ))}
                </div>
              </div>

              {error && <p className="text-xs text-danger-600">{error}</p>}

              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-50 text-white text-sm font-medium rounded-xl transition-colors">
                {loading ? <RefreshCw size={14} className="animate-spin" /> : <ChevronRight size={14} />}
                {loading ? 'Sending OTP…' : 'Send OTP'}
              </button>
            </form>
          </CardBody>
        </Card>
      )}

      {/* Step 1: OTP */}
      {step === 1 && (
        <Card>
          <CardHeader><CardTitle>Verify OTP</CardTitle></CardHeader>
          <CardBody>
            <p className="text-sm text-neutral-500 mb-4">
              An OTP has been sent to <strong className="text-neutral-700">{form.email || form.mobile}</strong>. Enter it below.
            </p>
            <form onSubmit={handleVerify} className="space-y-4">
              <input value={otp} onChange={e => setOtp(e.target.value)}
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                className="w-full text-center tracking-[0.5em] font-mono text-lg h-12 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-brand-500" />
              {error && <p className="text-xs text-danger-600 text-center">{error}</p>}
              <div className="flex gap-3">
                <button type="button" onClick={() => { setStep(0); setError(''); }}
                  className="flex-1 py-2.5 border border-neutral-200 text-neutral-600 text-sm font-medium rounded-xl hover:bg-neutral-50 transition-colors">
                  Back
                </button>
                <button type="submit" disabled={loading}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-50 text-white text-sm font-medium rounded-xl transition-colors">
                  {loading ? <RefreshCw size={14} className="animate-spin" /> : null}
                  {loading ? 'Verifying…' : 'Verify'}
                </button>
              </div>
            </form>
          </CardBody>
        </Card>
      )}

      {/* Step 2: Success + preferences */}
      {step === 2 && (
        <>
          <Card>
            <CardBody className="flex items-center gap-4 py-5">
              <div className="w-12 h-12 rounded-full bg-success-100 flex items-center justify-center flex-shrink-0">
                <CheckCircle size={24} className="text-success-600" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900">E-Bill Activated!</p>
                <p className="text-sm text-neutral-500 mt-0.5">Bills will be delivered to <strong>{form.email || form.mobile}</strong></p>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Notification Preferences</CardTitle>
              <button onClick={handleUpdatePrefs} disabled={loading}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-brand-50 text-brand-700 hover:bg-brand-100 rounded-lg transition-colors">
                <Edit2 size={12} /> {loading ? 'Saving…' : 'Save'}
              </button>
            </CardHeader>
            <CardBody className="space-y-3">
              {[
                { key: 'email',     label: 'Email Notifications',     desc: 'Receive bills and alerts via email' },
                { key: 'sms',       label: 'SMS Notifications',        desc: 'Get SMS for bill generation & due dates' },
                { key: 'whatsapp',  label: 'WhatsApp Notifications',   desc: 'Receive bills on WhatsApp' },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between py-2 border-b border-neutral-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-neutral-800">{label}</p>
                    <p className="text-xs text-neutral-400">{desc}</p>
                  </div>
                  <button onClick={() => setPrefs(p => ({ ...p, [key]: !p[key] }))}
                    className={`relative w-10 h-5.5 rounded-full transition-colors flex items-center ${prefs[key] ? 'bg-brand-600' : 'bg-neutral-200'}`}
                    style={{ minWidth: 40, height: 22 }}>
                    <span className={`absolute w-4 h-4 bg-white rounded-full shadow transition-transform ${prefs[key] ? 'translate-x-5' : 'translate-x-1'}`} />
                  </button>
                </div>
              ))}
            </CardBody>
          </Card>
        </>
      )}

      {/* Benefits card */}
      {step === 0 && (
        <Card className="bg-brand-50 border-brand-100">
          <CardBody className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center flex-shrink-0">
              <Sun size={18} className="text-brand-700" />
            </div>
            <div>
              <p className="text-sm font-semibold text-brand-900 mb-1">Why go paperless?</p>
              <ul className="text-xs text-brand-700 space-y-1 list-disc list-inside">
                <li>Instant bill delivery — no postal delays</li>
                <li>Easy bill download and share</li>
                <li>Due date reminders via SMS/email</li>
                <li>Environmentally friendly</li>
              </ul>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
