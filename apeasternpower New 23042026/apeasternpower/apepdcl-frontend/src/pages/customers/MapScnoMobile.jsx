import React, { useState, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, RefreshCw, Hash, Phone, Mail, CheckCircle2 } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function MapScnoMobile() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    scno: '',
    mobile: '',
    email: '',
    captcha: '',
    otp: ''
  });
  
  const [consumerDetails, setConsumerDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [captchaSvg, setCaptchaSvg] = useState('');

  const loadCaptcha = useCallback(async () => {
    try {
      const res = await axiosInstance.get('/captcha/generate', { responseType: 'text' });
      setCaptchaSvg(res.data);
    } catch {
      setCaptchaSvg('');
    }
  }, []);

  useEffect(() => { loadCaptcha(); }, [loadCaptcha]);

  function handleInput(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (error) setError('');
  }

  // Step 1: Verify SCNO and Captcha
  async function handleVerifyScno(e) {
    e.preventDefault();
    if (!form.scno) return setError('SCNO is required');
    if (!form.captcha) return setError('CAPTCHA verification required');
    
    setLoading(true);
    setError('');
    
    try {
      // Endpoint should fetch consumer details to ensure SCNO exists
      const res = await axiosInstance.post('/service/map-scno/verify', {
        scno: form.scno,
        captcha: form.captcha
      });
      if (res.data.success) {
        setConsumerDetails(res.data.data);
        setStep(2);
        // Refresh captcha for the next step just in case
        loadCaptcha();
        setForm(f => ({ ...f, captcha: '' }));
      } else {
        setError(res.data.message || 'Verification failed');
        loadCaptcha();
        setForm(f => ({ ...f, captcha: '' }));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Service unavailable. Please try again.');
      loadCaptcha();
      setForm(f => ({ ...f, captcha: '' }));
    } finally {
      setLoading(false);
    }
  }

  // Step 2: Send OTP
  async function handleSendOtp(e) {
    e.preventDefault();
    if (!form.mobile || form.mobile.length !== 10) return setError('Valid 10-digit mobile number required');
    if (!form.email) return setError('Email is required');
    
    setLoading(true);
    setError('');
    
    try {
      const res = await axiosInstance.post('/auth/generate-otp', {
        mobileNo: form.mobile,
        emailId: form.email,
        scno: form.scno
      });
      if (res.data.success) {
        setSuccess('OTP sent successfully to the provided mobile number and email.');
        setStep(3);
      } else {
        setError(res.data.message || 'Failed to send OTP');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Service unavailable. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  // Step 3: Verify OTP and Map
  async function handleMapMobile(e) {
    e.preventDefault();
    if (!form.otp) return setError('OTP is required');
    
    setLoading(true);
    setError('');
    
    try {
      const otpRes = await axiosInstance.post('/auth/verify-otp', { otp: form.otp });
      if (!otpRes.data.success) {
        setLoading(false);
        return setError(otpRes.data.message || 'Invalid OTP');
      }
      
      const res = await axiosInstance.post('/service/map-scno/update', {
        scno: form.scno,
        mobile: form.mobile,
        email: form.email,
        otp: form.otp
      });
      
      if (res.data.success) {
        setSuccess('Mobile number and email have been successfully mapped to your SCNO.');
        setStep(4);
      } else {
        setError(res.data.message || 'Mapping failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Service unavailable. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container py-12 max-w-2xl">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-light text-neutral-900 mb-2">SCNO Mobile Mapping</h1>
        <p className="text-neutral-500">Link your mobile number and email ID to your Service Connection Number to receive alerts, bills, and notifications.</p>
      </div>

      <Card className="shadow-lg border-neutral-100">
        <CardHeader className="bg-neutral-50/50 border-b border-neutral-100 pb-4">
          <CardTitle className="text-lg">
            {step === 1 && 'Verify Connection Details'}
            {step === 2 && 'Update Contact Information'}
            {step === 3 && 'OTP Verification'}
            {step === 4 && 'Mapping Successful'}
          </CardTitle>
          {/* Progress bar */}
          <div className="flex items-center gap-2 mt-4">
            {[1, 2, 3, 4].map(s => (
              <div key={s} className="flex-1">
                <div className={`h-1.5 rounded-full ${s <= step ? 'bg-brand-600' : 'bg-neutral-200'}`} />
              </div>
            ))}
          </div>
        </CardHeader>
        
        <CardContent className="pt-6">
          {error && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-danger-50 border border-danger-200 text-danger-700 text-sm mb-6">
              <Shield size={16} className="flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && step !== 4 && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-success-50 border border-success-200 text-success-700 text-sm mb-6">
              <Shield size={16} className="flex-shrink-0 mt-0.5" />
              <span>{success}</span>
            </div>
          )}

          {step === 1 && (
            <form onSubmit={handleVerifyScno} className="space-y-5">
              <Input
                label="Service Connection Number (SCNO)"
                name="scno"
                value={form.scno}
                onChange={handleInput}
                placeholder="Enter 13-digit SCNO or older formats"
                icon={<Hash size={16} />}
                disabled={loading}
                required
              />

              {captchaSvg && (
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600">
                    Security Verification
                  </label>
                  <div className="flex items-center gap-3">
                    <div
                      className="border border-neutral-200 rounded-md bg-neutral-50 p-1.5"
                      dangerouslySetInnerHTML={{ __html: captchaSvg }}
                    />
                    <button
                      type="button"
                      onClick={loadCaptcha}
                      className="inline-flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700"
                    >
                      <RefreshCw size={13} /> Refresh
                    </button>
                  </div>
                  <Input
                    name="captcha"
                    value={form.captcha}
                    onChange={handleInput}
                    placeholder="Enter captcha result"
                    autoComplete="off"
                    disabled={loading}
                    required
                  />
                </div>
              )}

              <Button type="submit" fullWidth loading={loading} className="mt-2">
                Verify SCNO
              </Button>
            </form>
          )}

          {step === 2 && consumerDetails && (
            <form onSubmit={handleSendOtp} className="space-y-5">
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-2">
                <h3 className="font-semibold text-blue-900 mb-1">Consumer Details</h3>
                <div className="grid grid-cols-2 gap-y-2 text-sm text-blue-800">
                  <div><span className="opacity-70">Name:</span> {consumerDetails.name}</div>
                  <div><span className="opacity-70">Category:</span> {consumerDetails.category}</div>
                  <div className="col-span-2"><span className="opacity-70">Address:</span> {consumerDetails.address}</div>
                </div>
              </div>

              <div className="space-y-4 pt-2 border-t border-neutral-100">
                <p className="text-sm text-neutral-600 font-medium">Enter details to link with this SCNO:</p>
                <Input
                  label="New Mobile Number"
                  name="mobile"
                  type="tel"
                  maxLength={10}
                  value={form.mobile}
                  onChange={handleInput}
                  placeholder="10-digit mobile number"
                  icon={<Phone size={16} />}
                  disabled={loading}
                  required
                />
                
                <Input
                  label="New Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleInput}
                  placeholder="your@email.com"
                  icon={<Mail size={16} />}
                  disabled={loading}
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setStep(1)} disabled={loading} className="w-1/3">
                  Back
                </Button>
                <Button type="submit" loading={loading} className="flex-1">
                  Send OTP
                </Button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleMapMobile} className="space-y-5">
              <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200 text-center text-sm text-neutral-600 mb-4">
                OTP sent to <span className="font-semibold text-neutral-900">{form.mobile}</span> and <span className="font-semibold text-neutral-900">{form.email}</span>
              </div>
              
              <Input
                label="Enter 6-digit OTP"
                name="otp"
                value={form.otp}
                onChange={handleInput}
                placeholder="000000"
                disabled={loading}
                required
                maxLength={6}
                className="text-center text-lg tracking-[0.2em]"
              />

              <div className="flex gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setStep(2)} disabled={loading} className="w-1/3">
                  Back
                </Button>
                <Button type="submit" loading={loading} className="flex-1">
                  Confirm & Map
                </Button>
              </div>
            </form>
          )}

          {step === 4 && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-success-100 text-success-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h2 className="text-2xl font-semibold text-neutral-900 mb-2">Mapping Successful</h2>
              <p className="text-neutral-500 mb-8 max-w-xs mx-auto">
                Your mobile number ({form.mobile}) and email have been successfully linked to SCNO {form.scno}.
              </p>
              <Button as={Link} to="/" className="px-8">
                Return to Home
              </Button>
            </div>
          )}

        </CardContent>
      </Card>
      
      <div className="mt-8 text-center text-sm text-neutral-400">
        <p>Need help? Call our toll-free number 1912</p>
      </div>
    </div>
  );
}
