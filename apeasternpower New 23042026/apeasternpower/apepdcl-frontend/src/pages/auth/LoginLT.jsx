import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye, EyeOff, Shield, RefreshCw,
  FileText, CreditCard, BarChart3, Phone,
  Zap, ArrowRight,
} from 'lucide-react';
import Logo from '../../components/ui/Logo';
import axiosInstance from '../../api/axiosInstance';
import { fetchAuthSession } from '../../api/authSession';
import useAuthStore from '../../store/authStore';
import { Encrypt } from '../../utils/encryption';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const STATS = [
  { value: '47L+', label: 'Consumers' },
  { value: '13',   label: 'Districts' },
  { value: '24/7', label: 'Support' },
];

const FEATURES = [
  { icon: FileText,  text: 'View & download electricity bills' },
  { icon: CreditCard, text: 'Pay online via multiple gateways' },
  { icon: BarChart3, text: 'Track consumption & load profiles' },
  { icon: Phone,     text: 'Register and track service requests' },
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
    let active = true;
    (async () => {
      const u = await fetchAuthSession();
      if (!active || !u) return;
      if (!u.isPasswordChanged && ['DDO', 'DEPTCSC', 'APNACSC'].includes(u.userType)) {
        navigate('/change-password', { replace: true });
      } else if (u.userType === 'DDO') {
        navigate('/ddo', { replace: true });
      } else if (['DEPTCSC', 'APNACSC'].includes(u.userType)) {
        navigate('/csc', { replace: true });
      } else {
        navigate('/home-lt', { replace: true });
      }
    })();
    return () => { active = false; };
  }, [navigate]);

  const loadCaptcha = useCallback(async () => {
    try {
      const res = await axiosInstance.get('/captcha/generate', { responseType: 'text' });
      setCaptchaSvg(res.data);
    } catch { /* silent */ }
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
    useAuthStore.getState().setUserFromSession(res.data.user);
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
    if (!form.username.trim()) return setError('Username is required');
    if (!form.password)         return setError('Password is required');
    if (showCaptcha && !form.captcha) return setError('CAPTCHA verification required');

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
    if (!otpForm.otp.trim())      return setError('OTP is required');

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

  function switchMode(mode) {
    setLoginMode(mode);
    setError('');
    setOtpRequested(false);
  }

  return (
    <div className="min-h-screen flex">

      {/* ── Brand panel ─────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-5/12 xl:w-[44%] bg-brand-950 flex-col justify-between p-12 relative overflow-hidden">

        {/* Geometric accent lines */}
        <div className="absolute top-0 right-0 w-px h-full bg-brand-800" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-brand-800" />
        <div className="absolute top-20 right-12 w-16 h-16 border border-brand-800 rounded-full opacity-40" />
        <div className="absolute top-28 right-20 w-8 h-8 border border-brand-700 rounded-full opacity-30" />
        <div className="absolute bottom-32 left-12 w-24 h-24 border border-brand-800 rounded-full opacity-20" />
        {/* Brand accent block */}
        <div className="absolute top-0 left-0 w-1 h-32 bg-brand-500" />

        {/* Top: logo + tagline */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <Logo size="sm" className="h-9 w-9" />
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight tracking-wide">APEPDCL</p>
              <p className="text-brand-400 text-xs tracking-widest uppercase">Consumer Portal</p>
            </div>
          </div>

          <h1 className="text-3xl font-light text-white leading-snug mb-3">
            Manage your electricity<br />
            <span className="font-semibold text-brand-300">account online.</span>
          </h1>
          <p className="text-brand-400 text-sm leading-relaxed mb-10 max-w-xs">
            Secure, 24/7 access to your bills, payments, complaints, and service requests.
          </p>

          <div className="space-y-3.5">
            {FEATURES.map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-md bg-brand-800 border border-brand-700 flex items-center justify-center flex-shrink-0">
                  <Icon size={13} className="text-brand-300" />
                </div>
                <span className="text-sm text-brand-200">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom stats */}
        <div className="relative z-10">
          <div className="w-8 h-px bg-brand-600 mb-6" />
          <div className="flex items-end gap-8">
            {STATS.map(({ value, label }) => (
              <div key={label}>
                <p className="text-2xl font-bold text-white leading-none mb-1">{value}</p>
                <p className="text-xs text-brand-400 uppercase tracking-widest">{label}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-brand-600 mt-6">
            © {new Date().getFullYear()} Andhra Pradesh Eastern Power Distribution Company Ltd.
          </p>
        </div>
      </div>

      {/* ── Form panel ──────────────────────────────────────── */}
      <div className="flex-1 flex flex-col bg-white">

        {/* Mobile header (hidden on lg+) */}
        <div className="lg:hidden flex items-center justify-between px-6 py-4 border-b border-neutral-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-950 rounded flex items-center justify-center">
              <Zap size={14} className="text-white" />
            </div>
            <span className="font-bold text-sm text-brand-950">APEPDCL</span>
          </div>
          <Link to="/" className="text-sm text-brand-600 hover:underline flex items-center gap-1">
            Public site <ArrowRight size={13} />
          </Link>
        </div>

        {/* Centered form */}
        <div className="flex-1 flex items-center justify-center px-6 py-10 sm:px-12">
          <div className="w-full max-w-sm">

            {/* Heading */}
            <div className="mb-7">
              <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-brand-600 bg-brand-50 border border-brand-100 rounded px-2 py-0.5 mb-3">
                LT Consumer
              </span>
              <h2 className="text-2xl font-semibold text-neutral-900 leading-tight">Sign in</h2>
              <p className="text-sm text-neutral-500 mt-1.5">
                New here?{' '}
                <Link to="/register" className="text-brand-600 font-medium hover:underline">Create account</Link>
                {' · '}
                <Link to="/login-ht" className="text-brand-600 font-medium hover:underline">HT login</Link>
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-danger-50 border border-danger-200 text-danger-700 text-sm mb-5">
                <Shield size={15} className="flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Mode tabs */}
            <div className="mb-5 p-1 bg-neutral-100 rounded-lg grid grid-cols-2 gap-0.5">
              {[
                { key: 'password', label: 'Password' },
                { key: 'otp',      label: 'OTP Login' },
              ].map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => switchMode(key)}
                  className={`h-9 rounded-md text-sm font-medium transition-all ${
                    loginMode === key
                      ? 'bg-white text-brand-700 shadow-sm ring-1 ring-neutral-200'
                      : 'text-neutral-500 hover:text-neutral-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Password form */}
            {loginMode === 'password' ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <Input
                  label="Username or Service Account No."
                  name="username"
                  id="lt-username"
                  type="text"
                  value={form.username}
                  onChange={handleInput}
                  placeholder="SVSP123456 or consumer@email.com"
                  autoComplete="username"
                  disabled={loading}
                  required
                />

                <div className="space-y-1">
                  <label htmlFor="lt-password" className="block text-xs font-semibold uppercase tracking-wide text-neutral-600">
                    Password <span className="text-danger-500 font-normal">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="lt-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={handleInput}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      disabled={loading}
                      className="w-full h-10 rounded-md border border-neutral-200 bg-white px-3 pr-10 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600 transition-colors disabled:bg-neutral-50"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(v => !v)}
                      tabIndex={-1}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 p-0.5"
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                {showCaptcha && <CaptchaBlock captchaSvg={captchaSvg} onRefresh={loadCaptcha} name="captcha" value={form.captcha} onChange={handleInput} disabled={loading} />}

                <Button type="submit" fullWidth size="lg" loading={loading} className="mt-1">
                  {!loading && 'Sign In'}
                </Button>
              </form>
            ) : (
              /* OTP form */
              <form onSubmit={handleVerifyOtp} noValidate className="space-y-4">
                <Input
                  label="Username or Mobile Number"
                  name="username"
                  id="otp-username"
                  type="text"
                  value={otpForm.username}
                  onChange={handleOtpInput}
                  placeholder="SVSP123456 or 98XXXXXXXX"
                  autoComplete="username"
                  disabled={loading || otpRequested}
                  required
                />

                {showCaptcha && !otpRequested && (
                  <CaptchaBlock captchaSvg={captchaSvg} onRefresh={loadCaptcha} name="captcha" value={otpForm.captcha} onChange={handleOtpInput} disabled={loading} />
                )}

                {otpRequested && (
                  <Input
                    label="One-Time Password (OTP)"
                    name="otp"
                    id="otp-code"
                    type="text"
                    value={otpForm.otp}
                    onChange={handleOtpInput}
                    placeholder="6-digit OTP sent to your mobile"
                    autoComplete="one-time-code"
                    disabled={loading}
                    maxLength={6}
                    required
                  />
                )}

                {!otpRequested ? (
                  <Button type="button" onClick={handleRequestOtp} fullWidth size="lg" loading={loading} className="mt-1">
                    {!loading && 'Request OTP'}
                  </Button>
                ) : (
                  <div className="space-y-2">
                    <Button type="submit" fullWidth size="lg" loading={loading}>
                      {!loading && 'Verify & Sign In'}
                    </Button>
                    <Button type="button" variant="outline" fullWidth onClick={handleRequestOtp} disabled={loading} size="sm">
                      Resend OTP
                    </Button>
                  </div>
                )}
              </form>
            )}

            {/* Footer links */}
            <div className="flex items-center justify-between mt-5 text-sm">
              <Link to="/forgot-password" className="text-brand-600 hover:underline text-sm">Forgot password?</Link>
              <Link to="/contacts" className="text-neutral-400 hover:text-neutral-600 text-sm">Help</Link>
            </div>

            {/* Security note */}
            <div className="mt-8 pt-5 border-t border-neutral-100 flex items-start gap-2 text-xs text-neutral-400">
              <Shield size={12} className="flex-shrink-0 mt-0.5 text-neutral-300" />
              <span>SSL encrypted. APEPDCL will never ask for your password via phone or email.</span>
            </div>

            {/* Public site link (lg hidden on left panel) */}
            <div className="hidden lg:flex mt-4">
              <Link to="/" className="text-xs text-neutral-400 hover:text-brand-600 flex items-center gap-1">
                <ArrowRight size={11} className="rotate-180" /> Back to public site
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Inline helper ───────────────────────────────────────────── */
function CaptchaBlock({ captchaSvg, onRefresh, name, value, onChange, disabled }) {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wide text-neutral-600">
        Security Verification
      </label>
      <div className="flex items-center gap-3">
        <div
          className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-1.5"
          dangerouslySetInnerHTML={{ __html: captchaSvg }}
        />
        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex items-center gap-1.5 text-sm text-brand-600 hover:text-brand-700 font-medium"
        >
          <RefreshCw size={13} /> Refresh
        </button>
      </div>
      <input
        name={name}
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Enter the answer (e.g. 8)"
        autoComplete="off"
        disabled={disabled}
        maxLength={8}
        className="w-full h-10 rounded-md border border-neutral-200 bg-white px-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600 transition-colors disabled:bg-neutral-50"
      />
    </div>
  );
}
