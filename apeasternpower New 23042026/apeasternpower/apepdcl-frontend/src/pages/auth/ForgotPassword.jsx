import React, { useState, useCallback, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, RefreshCw, Zap, Hash, Mail } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    username: '',
    captcha: '',
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });
  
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

  async function handleSendOtp(e) {
    e.preventDefault();
    if (!form.username) return setError('Username/SCNO is required');
    if (!form.captcha) return setError('CAPTCHA verification required');
    
    setLoading(true);
    setError('');
    
    try {
      const res = await axiosInstance.post('/auth/forgot-password-otp', {
        username: form.username,
        captcha: form.captcha
      });
      if (res.data.success) {
        setSuccess('OTP sent successfully to your registered mobile/email.');
        setStep(2);
      } else {
        setError(res.data.message || 'Failed to send OTP');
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

  async function handleResetPassword(e) {
    e.preventDefault();
    if (!form.otp) return setError('OTP is required');
    if (!form.newPassword || form.newPassword !== form.confirmPassword) return setError('Passwords do not match');
    
    setLoading(true);
    setError('');
    
    try {
      const { Encrypt } = require('../../utils/encryption');
      const payload = {
        username: form.username,
        otp: form.otp,
        newPassword: Encrypt(form.newPassword)
      };
      
      const res = await axiosInstance.post('/auth/reset-password', payload);
      if (res.data.success) {
        setSuccess('Password reset successfully! Redirecting to login...');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setError(res.data.message || 'Password reset failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Service unavailable. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex">
      {/* ── Left branding panel ──────────────────────────── */}
      <div className="hidden lg:flex lg:w-5/12 xl:w-2/5 relative bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 flex-col justify-between p-12 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <Zap size={20} className="text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight">APEPDCL</p>
              <p className="text-brand-300 text-xs">Consumer Portal</p>
            </div>
          </div>

          <h1 className="text-3xl font-light text-white leading-tight mb-4">
            Reset your<br />
            <span className="font-semibold text-brand-300">account password.</span>
          </h1>
        </div>
      </div>

      {/* ── Right form panel ─────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 overflow-y-auto">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600 mb-2">Account Recovery</p>
            <h2 className="text-2xl font-semibold text-neutral-900">Forgot Password</h2>
            <p className="text-neutral-500 text-sm mt-1">
              Remember your password?{' '}
              <Link to="/login" className="text-brand-600 font-medium hover:underline">
                Sign In →
              </Link>
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-danger-50 border border-danger-200 text-danger-700 text-sm mb-6">
              <Shield size={16} className="flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-success-50 border border-success-200 text-success-700 text-sm mb-6">
              <Shield size={16} className="flex-shrink-0 mt-0.5" />
              <span>{success}</span>
            </div>
          )}

          {step === 1 ? (
            <form onSubmit={handleSendOtp} noValidate className="space-y-5">
              <Input
                label="Username, SCNO or Mobile No"
                name="username"
                id="username"
                value={form.username}
                onChange={handleInput}
                placeholder="e.g. 1234567890123 or 9876543210"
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
                    id="captcha"
                    value={form.captcha}
                    onChange={handleInput}
                    placeholder="Enter captcha result"
                    autoComplete="off"
                    disabled={loading}
                    required
                  />
                </div>
              )}

              <Button type="submit" fullWidth size="lg" loading={loading} className="mt-4">
                {!loading && 'Send OTP'}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleResetPassword} noValidate className="space-y-4">
              <Input
                label="Enter OTP"
                name="otp"
                id="otp"
                value={form.otp}
                onChange={handleInput}
                placeholder="6-digit OTP"
                disabled={loading}
                required
              />

              <Input
                label="New Password"
                name="newPassword"
                id="newPassword"
                type="password"
                value={form.newPassword}
                onChange={handleInput}
                placeholder="Min 8 chars"
                disabled={loading}
                required
              />
              
              <Input
                label="Confirm Password"
                name="confirmPassword"
                id="confirmPassword"
                type="password"
                value={form.confirmPassword}
                onChange={handleInput}
                placeholder="Confirm password"
                disabled={loading}
                required
              />

              <div className="flex gap-3 mt-4">
                <Button type="button" variant="outline" onClick={() => setStep(1)} disabled={loading} className="w-1/3">
                  Back
                </Button>
                <Button type="submit" loading={loading} className="flex-1">
                  {!loading && 'Reset Password'}
                </Button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}
