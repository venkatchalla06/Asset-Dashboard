import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye, EyeOff, RefreshCw, Shield,
  Zap, BarChart3, FileText, Activity, ArrowRight,
} from 'lucide-react';
import Logo from '../../components/ui/Logo';
import axiosInstance from '../../api/axiosInstance';
import { fetchAuthSession } from '../../api/authSession';
import useAuthStore from '../../store/authStore';
import { Encrypt } from '../../utils/encryption';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const STATS = [
  { value: '12,000+', label: 'HT Consumers' },
  { value: '11–132 kV', label: 'Voltage Levels' },
  { value: '24/7', label: 'Support' },
];

const FEATURES = [
  { icon: BarChart3, text: 'View HT demand & consumption reports' },
  { icon: FileText,  text: 'Download invoices and tax documents' },
  { icon: Activity,  text: 'Monitor load factor & power factor' },
  { icon: Zap,       text: 'Manage multiple service connections' },
];

export default function LoginHT() {
  const navigate = useNavigate();
  const [form, setForm]               = useState({ username: '', password: '', captcha: '' });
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
      if (u.userType === 'HT') navigate('/home-ht', { replace: true });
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

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.username.trim()) return setError('Username is required');
    if (!form.password)        return setError('Password is required');
    if (showCaptcha && !form.captcha) return setError('CAPTCHA required');

    setLoading(true);
    setError('');
    try {
      const payload = { username: Encrypt(form.username.trim()), password: Encrypt(form.password) };
      if (showCaptcha) payload.captcha = form.captcha;

      const res = await axiosInstance.post('/auth/login-ht', payload);
      if (res.data.success) {
        useAuthStore.getState().setUserFromSession(res.data.user);
        navigate('/home-ht', { replace: true });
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

  return (
    <div className="min-h-screen flex">

      {/* ── Brand panel — dark slate with amber accent ──────── */}
      <div className="hidden lg:flex lg:w-5/12 xl:w-[44%] bg-neutral-900 flex-col justify-between p-12 relative overflow-hidden">

        {/* Geometric accents */}
        <div className="absolute top-0 right-0 w-px h-full bg-neutral-800" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-neutral-800" />
        <div className="absolute top-20 right-12 w-16 h-16 border border-neutral-800 rounded-full opacity-50" />
        <div className="absolute top-28 right-20 w-8 h-8 border border-neutral-700 rounded-full opacity-40" />
        <div className="absolute bottom-32 left-12 w-24 h-24 border border-neutral-800 rounded-full opacity-30" />
        {/* Amber accent line */}
        <div className="absolute top-0 left-0 w-1 h-32 bg-warning-500" />

        {/* Top content */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0 ring-1 ring-warning-400/30">
              <Logo size="sm" className="h-9 w-9" />
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight tracking-wide">APEPDCL</p>
              <p className="text-warning-400 text-xs tracking-widest uppercase">HT Consumer Portal</p>
            </div>
          </div>

          <h1 className="text-3xl font-light text-white leading-snug mb-3">
            High Tension Consumer<br />
            <span className="font-semibold text-warning-400">Management Portal.</span>
          </h1>
          <p className="text-neutral-400 text-sm leading-relaxed mb-10 max-w-xs">
            Dedicated access for industrial and high-demand consumers. Monitor load, manage accounts, and view detailed billing data.
          </p>

          <div className="space-y-3.5">
            {FEATURES.map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-md bg-neutral-800 border border-neutral-700 flex items-center justify-center flex-shrink-0">
                  <Icon size={13} className="text-warning-400" />
                </div>
                <span className="text-sm text-neutral-300">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom stats */}
        <div className="relative z-10">
          <div className="w-8 h-px bg-warning-500 mb-6" />
          <div className="flex items-end gap-8">
            {STATS.map(({ value, label }) => (
              <div key={label}>
                <p className="text-2xl font-bold text-white leading-none mb-1">{value}</p>
                <p className="text-xs text-warning-500/60 uppercase tracking-widest">{label}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-neutral-600 mt-6">
            © {new Date().getFullYear()} Andhra Pradesh Eastern Power Distribution Company Ltd.
          </p>
        </div>
      </div>

      {/* ── Form panel ──────────────────────────────────────── */}
      <div className="flex-1 flex flex-col bg-white">

        {/* Mobile header */}
        <div className="lg:hidden flex items-center justify-between px-6 py-4 border-b border-neutral-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-neutral-900 rounded flex items-center justify-center">
              <Zap size={14} className="text-warning-400" />
            </div>
            <span className="font-bold text-sm text-neutral-900">APEPDCL HT</span>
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
              <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-warning-700 bg-warning-50 border border-warning-200 rounded px-2 py-0.5 mb-3">
                HT Consumer
              </span>
              <h2 className="text-2xl font-semibold text-neutral-900 leading-tight">Sign in</h2>
              <p className="text-sm text-neutral-500 mt-1.5">
                LT consumer?{' '}
                <Link to="/login" className="text-brand-600 font-medium hover:underline">Use LT login</Link>
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-danger-50 border border-danger-200 text-danger-700 text-sm mb-5">
                <Shield size={15} className="flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <Input
                label="HT Account Username"
                name="username"
                id="ht-username"
                type="text"
                value={form.username}
                onChange={handleInput}
                placeholder="Enter your HT account username"
                autoComplete="username"
                disabled={loading}
                required
              />

              <div className="space-y-1">
                <label htmlFor="ht-password" className="block text-xs font-semibold uppercase tracking-wide text-neutral-600">
                  Password <span className="text-danger-500 font-normal">*</span>
                </label>
                <div className="relative">
                  <input
                    id="ht-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={handleInput}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    disabled={loading}
                    className="w-full h-10 rounded-md border border-neutral-200 bg-white px-3 pr-10 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-neutral-900 transition-colors disabled:bg-neutral-50"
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

              {showCaptcha && (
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
                      onClick={loadCaptcha}
                      className="inline-flex items-center gap-1.5 text-sm text-brand-600 hover:text-brand-700 font-medium"
                    >
                      <RefreshCw size={13} /> Refresh
                    </button>
                  </div>
                  <input
                    name="captcha"
                    type="text"
                    value={form.captcha}
                    onChange={handleInput}
                    placeholder="Enter the answer (e.g. 8)"
                    autoComplete="off"
                    disabled={loading}
                    maxLength={8}
                    className="w-full h-10 rounded-md border border-neutral-200 bg-white px-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-neutral-900 transition-colors"
                  />
                </div>
              )}

              <Button
                type="submit"
                fullWidth
                size="lg"
                loading={loading}
                className="mt-1 bg-neutral-900 hover:bg-neutral-800 border-neutral-900 focus-visible:ring-neutral-700"
              >
                {!loading && 'Sign In'}
              </Button>
            </form>

            {/* Footer links */}
            <div className="flex items-center justify-between mt-5 text-sm">
              <Link to="/forgot-password" className="text-brand-600 hover:underline text-sm">Forgot password?</Link>
              <Link to="/contacts" className="text-neutral-400 hover:text-neutral-600 text-sm">Help</Link>
            </div>

            {/* Security note */}
            <div className="mt-8 pt-5 border-t border-neutral-100 flex items-start gap-2 text-xs text-neutral-400">
              <Shield size={12} className="flex-shrink-0 mt-0.5 text-neutral-300" />
              <span>CAPTCHA is mandatory for HT logins. Your connection is SSL-encrypted.</span>
            </div>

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
