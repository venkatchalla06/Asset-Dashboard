import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Shield, RefreshCw, Zap, FileText, CreditCard, BarChart3, Phone } from 'lucide-react';
import Logo from '../../components/ui/Logo';
import axiosInstance from '../../api/axiosInstance';
import { Encrypt } from '../../utils/encryption';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const FEATURES = [
  { icon: FileText,  text: 'View & download electricity bills' },
  { icon: CreditCard, text: 'Pay via multiple payment gateways' },
  { icon: BarChart3, text: 'Track consumption & load profiles' },
  { icon: Phone,     text: 'Register and track complaints' },
];

export default function LoginLT() {
  const navigate = useNavigate();
  const [form, setForm]               = useState({ username: '', password: '', captcha: '' });
  const [otpForm, setOtpForm]         = useState({ username: '', otp: '', captcha: '' });
  const [otpRequested, setOtpRequested] = useState(false);
  const [loginMode, setLoginMode]     = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState('');
  const [captchaSvg, setCaptchaSvg]   = useState('');
  const [showCaptcha, setShowCaptcha] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('apepdcl_token');
    const user  = localStorage.getItem('apepdcl_user');
    if (token && user) navigate('/home-lt', { replace: true });
  }, [navigate]);

  const loadCaptcha = useCallback(async () => {
    try {
      const res = await axiosInstance.get('/captcha/generate', { responseType: 'text' });
      setCaptchaSvg(res.data);
    } catch (err) {
      console.error('Captcha load failed:', err.message);
    }
  }, []);

  useEffect(() => { loadCaptcha(); }, [loadCaptcha]);

  function handleInput(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (error) setError('');
  }

  function handleOtpInput(e) {
    const { name, value } = e.target;
    setOtpForm(f => ({ ...f, [name]: value }));
    if (error) setError('');
  }

  function applyLoginSuccess(res) {
    localStorage.setItem('apepdcl_token', res.data.token);
    localStorage.setItem('apepdcl_user', JSON.stringify(res.data.user));
    const { userType, isPasswordChanged } = res.data.user;
    if (!isPasswordChanged && ['DDO', 'DEPTCSC', 'APNACSC'].includes(userType)) {
      navigate('/change-password', { replace: true });
    } else if (userType === 'DDO') {
      navigate('/ddo', { replace: true });
    } else if (['DEPTCSC', 'APNACSC'].includes(userType)) {
      navigate('/csc', { replace: true });
    } else {
      navigate('/home-lt', { replace: true });
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.username.trim())                    return setError('Username is required');
    if (!form.password)                            return setError('Password is required');
    if (showCaptcha && !form.captcha)              return setError('CAPTCHA verification required');

    setLoading(true);
    setError('');
    try {
      const payload = {
        username: Encrypt(form.username.trim()),
        password: Encrypt(form.password),
      };
      if (showCaptcha) payload.captcha = form.captcha;

      const res = await axiosInstance.post('/auth/login-lt', payload);
      if (res.data.success) {
        applyLoginSuccess(res);
      } else {
        setError(res.data.message || 'Login failed');
        loadCaptcha();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Service unavailable. Please try again.');
      loadCaptcha();
    } finally {
      setLoading(false);
    }
  }

  async function handleRequestOtp() {
    if (!otpForm.username.trim()) return setError('Username is required');
    if (showCaptcha && !otpForm.captcha) return setError('CAPTCHA verification required');

    setLoading(true);
    setError('');
    try {
      const res = await axiosInstance.post('/auth/login-lt-otp/request', {
        username: otpForm.username.trim(),
        captcha: showCaptcha ? otpForm.captcha : undefined,
      });
      if (res.data.success) {
        setOtpRequested(true);
        setOtpForm(f => ({ ...f, otp: '', captcha: '' }));
      } else {
        setError(res.data.message || 'Unable to request OTP');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to request OTP right now.');
    } finally {
      setLoading(false);
      loadCaptcha();
    }
  }

  async function handleVerifyOtp(e) {
    e.preventDefault();
    if (!otpForm.username.trim()) return setError('Username is required');
    if (!otpForm.otp.trim()) return setError('OTP is required');

    setLoading(true);
    setError('');
    try {
      const res = await axiosInstance.post('/auth/login-lt-otp/verify', {
        username: otpForm.username.trim(),
        otp: otpForm.otp.trim(),
      });
      if (res.data.success) {
        applyLoginSuccess(res);
      } else {
        setError(res.data.message || 'OTP verification failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex">

      {/* ── Left branding panel ──────────────────────────── */}
      <div className="hidden lg:flex lg:w-5/12 xl:w-2/5 relative bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 flex-col justify-between p-12 overflow-hidden">
        {/* Grid texture */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />

        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-lg">
              <Logo size="sm" className="h-9 w-9" />
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight">APEPDCL</p>
              <p className="text-brand-300 text-xs">Consumer Portal</p>
            </div>
          </div>

          <h1 className="text-3xl font-light text-white leading-tight mb-4">
            Manage your electricity<br />
            <span className="font-semibold text-brand-300">account online.</span>
          </h1>
          <p className="text-brand-200 text-sm leading-relaxed mb-10 max-w-sm">
            Secure access to your bills, payments, and service requests — available 24/7.
          </p>

          <div className="space-y-3">
            {FEATURES.map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={14} className="text-brand-300" />
                </div>
                <span className="text-sm text-brand-100">{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 border-t border-white/10 pt-8">
          <div className="flex items-center gap-8">
            {[{ v: '47L+', l: 'Consumers' }, { v: '13', l: 'Districts' }, { v: '24/7', l: 'Support' }].map(({ v, l }) => (
              <div key={l}>
                <p className="text-lg font-bold text-white">{v}</p>
                <p className="text-xs text-brand-300 uppercase tracking-wide">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right form panel ─────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600 mb-2">LT Consumer Access</p>
            <h2 className="text-2xl font-semibold text-neutral-900">Sign In</h2>
            <p className="text-neutral-500 text-sm mt-1">
              Don't have an account?{' '}
              <Link to="/register" className="text-brand-600 font-medium hover:underline">
                Register →
              </Link>
            </p>
            <p className="text-neutral-500 text-sm mt-1">
              HT consumer?{' '}
              <Link to="/login-ht" className="text-brand-600 font-medium hover:underline">
                Use HT Login →
              </Link>
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-danger-50 border border-danger-200 text-danger-700 text-sm mb-6">
              <Shield size={16} className="flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="mb-4 rounded-lg bg-neutral-100 p-1 grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => { setLoginMode('password'); setError(''); }}
              className={`h-9 rounded-md text-sm font-medium transition-colors ${loginMode === 'password' ? 'bg-white text-brand-700 shadow-sm' : 'text-neutral-600'}`}
            >
              Password
            </button>
            <button
              type="button"
              onClick={() => { setLoginMode('otp'); setError(''); }}
              className={`h-9 rounded-md text-sm font-medium transition-colors ${loginMode === 'otp' ? 'bg-white text-brand-700 shadow-sm' : 'text-neutral-600'}`}
            >
              OTP Login
            </button>
          </div>

          {loginMode === 'password' ? (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <Input
              label="Username or Service Account No."
              name="username"
              id="username"
              type="text"
              value={form.username}
              onChange={handleInput}
              placeholder="e.g. SVSP123456 or consumer@email.com"
              autoComplete="username"
              disabled={loading}
              required
            />

            <div className="flex flex-col gap-1">
              <label htmlFor="password" className="text-xs font-semibold uppercase tracking-wide text-neutral-600">
                Password <span className="text-danger-500">*</span>
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleInput}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  disabled={loading}
                  className="w-full h-10 rounded-md border border-neutral-200 bg-white px-3 pr-10 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  tabIndex={-1}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {showCaptcha && (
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
                  placeholder="Enter result (e.g. 8)"
                  autoComplete="off"
                  disabled={loading}
                  maxLength={8}
                />
              </div>
            )}

            <Button type="submit" fullWidth size="lg" loading={loading} className="mt-2">
              {!loading && 'Sign In'}
            </Button>
          </form>
          ) : (
            <form onSubmit={handleVerifyOtp} noValidate className="space-y-5">
              <Input
                label="Username or Mobile Number"
                name="username"
                id="otp-username"
                type="text"
                value={otpForm.username}
                onChange={handleOtpInput}
                placeholder="e.g. SVSP123456 or 98XXXXXXXX"
                autoComplete="username"
                disabled={loading}
                required
              />

              {showCaptcha && !otpRequested && (
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600">Security Verification</label>
                  <div className="flex items-center gap-3">
                    <div className="border border-neutral-200 rounded-md bg-neutral-50 p-1.5" dangerouslySetInnerHTML={{ __html: captchaSvg }} />
                    <button type="button" onClick={loadCaptcha} className="inline-flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700">
                      <RefreshCw size={13} /> Refresh
                    </button>
                  </div>
                  <Input
                    name="captcha"
                    id="otp-captcha"
                    value={otpForm.captcha}
                    onChange={handleOtpInput}
                    placeholder="Enter result (e.g. 8)"
                    autoComplete="off"
                    disabled={loading}
                    maxLength={8}
                  />
                </div>
              )}

              {otpRequested && (
                <Input
                  label="One-Time Password (OTP)"
                  name="otp"
                  id="otp"
                  type="text"
                  value={otpForm.otp}
                  onChange={handleOtpInput}
                  placeholder="Enter 6-digit OTP"
                  autoComplete="one-time-code"
                  disabled={loading}
                  maxLength={6}
                  required
                />
              )}

              {!otpRequested ? (
                <Button type="button" onClick={handleRequestOtp} fullWidth size="lg" loading={loading} className="mt-2">
                  {!loading && 'Request OTP'}
                </Button>
              ) : (
                <div className="space-y-2">
                  <Button type="submit" fullWidth size="lg" loading={loading} className="mt-2">
                    {!loading && 'Verify OTP & Sign In'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    fullWidth
                    onClick={handleRequestOtp}
                    disabled={loading}
                  >
                    Resend OTP
                  </Button>
                </div>
              )}
            </form>
          )}

          <div className="flex items-center justify-between mt-5 text-sm">
            <Link to="/forgot-password" className="text-brand-600 hover:underline">Forgot password?</Link>
            <Link to="/contacts" className="text-neutral-500 hover:text-neutral-700">Contact support</Link>
          </div>

          <div className="mt-8 pt-6 border-t border-neutral-100 flex items-start gap-2 text-xs text-neutral-400">
            <Shield size={13} className="flex-shrink-0 mt-0.5 text-neutral-300" />
            Your connection is SSL-encrypted. APEPDCL will never ask for your password via phone or email.
          </div>
        </div>
      </div>
    </div>
  );
}
