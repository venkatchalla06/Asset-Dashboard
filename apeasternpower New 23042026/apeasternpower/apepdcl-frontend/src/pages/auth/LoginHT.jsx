import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, RefreshCw, Shield, Zap, BarChart3, FileText, Activity } from 'lucide-react';
import Logo from '../../components/ui/Logo';
import axiosInstance from '../../api/axiosInstance';
import { Encrypt } from '../../utils/encryption';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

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
    const token = localStorage.getItem('apepdcl_token');
    const user  = localStorage.getItem('apepdcl_user');
    if (token && user) navigate('/home-ht', { replace: true });
  }, [navigate]);

  const loadCaptcha = useCallback(async () => {
    try {
      const res = await axiosInstance.get('/captcha/generate', { responseType: 'text' });
      setCaptchaSvg(res.data);
    } catch { 
      console.error('Captcha load failed');
    }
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

    setLoading(true); setError('');
    try {
      const payload = { username: Encrypt(form.username.trim()), password: Encrypt(form.password) };
      if (showCaptcha) payload.captcha = form.captcha;

      const res = await axiosInstance.post('/auth/login-ht', payload);
      if (res.data.success) {
        localStorage.setItem('apepdcl_token', res.data.token);
        localStorage.setItem('apepdcl_user', JSON.stringify(res.data.user));
        navigate('/home-ht', { replace: true });
      } else {
        setError(res.data.message || 'Login failed');
        loadCaptcha();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Service unavailable. Please try again.');
      loadCaptcha();
    } finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex">
      {/* Left branding — amber/gold theme for HT */}
      <div className="hidden lg:flex lg:w-5/12 xl:w-2/5 relative flex-col justify-between p-12 overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-brand-900">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-lg ring-1 ring-warning-500/30">
              <Logo size="sm" className="h-9 w-9" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">APEPDCL</p>
              <p className="text-warning-400 text-xs">HT Consumer Portal</p>
            </div>
          </div>

          <h1 className="text-3xl font-light text-white leading-tight mb-4">
            High Tension Consumer<br />
            <span className="font-semibold text-warning-400">Management Portal.</span>
          </h1>
          <p className="text-neutral-400 text-sm leading-relaxed mb-10 max-w-sm">
            Dedicated access for industrial and high-demand consumers. Monitor load, manage accounts, and view detailed billing data.
          </p>

          <div className="space-y-3">
            {FEATURES.map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-warning-500/10 border border-warning-500/20 flex items-center justify-center flex-shrink-0">
                  <Icon size={14} className="text-warning-400" />
                </div>
                <span className="text-sm text-neutral-300">{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 border-t border-white/10 pt-8">
          <div className="flex items-center gap-8">
            {[{ v: '12,000+', l: 'HT Consumers' }, { v: '11–132 kV', l: 'Voltage Levels' }, { v: '24/7', l: 'Support' }].map(({ v, l }) => (
              <div key={l}>
                <p className="text-lg font-bold text-white">{v}</p>
                <p className="text-xs text-warning-400/70 uppercase tracking-wide">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-warning-600 mb-2">HT Consumer Access</p>
            <h2 className="text-2xl font-semibold text-neutral-900">Sign In</h2>
            <p className="text-neutral-500 text-sm mt-1">
              LT consumer?{' '}
              <Link to="/login" className="text-brand-600 font-medium hover:underline">Use LT Login →</Link>
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-danger-50 border border-danger-200 text-danger-700 text-sm mb-6">
              <Shield size={16} className="flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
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

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600">
                Password <span className="text-danger-500">*</span>
              </label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleInput}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  disabled={loading}
                  className="w-full h-10 rounded-md border border-neutral-200 bg-white px-3 pr-10 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600 transition-colors"
                />
                <button type="button" onClick={() => setShowPassword(v => !v)} tabIndex={-1}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {showCaptcha && (
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600">Security Verification</label>
                <div className="flex items-center gap-3">
                  <div className="border border-neutral-200 rounded-md bg-neutral-50 p-1.5"
                    dangerouslySetInnerHTML={{ __html: captchaSvg }} />
                  <button type="button" onClick={loadCaptcha}
                    className="inline-flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700">
                    <RefreshCw size={13} /> Refresh
                  </button>
                </div>
                <Input name="captcha" value={form.captcha} onChange={handleInput}
                  placeholder="Enter result" autoComplete="off" disabled={loading} maxLength={8} />
              </div>
            )}

            <Button type="submit" fullWidth size="lg" loading={loading} className="mt-2 bg-neutral-900 hover:bg-neutral-800 border-neutral-900">
              {!loading && 'Sign In'}
            </Button>
          </form>

          <div className="flex items-center justify-between mt-5 text-sm">
            <Link to="/forgot-password" className="text-brand-600 hover:underline">Forgot password?</Link>
            <Link to="/contacts" className="text-neutral-500 hover:text-neutral-700">Contact support</Link>
          </div>

          <div className="mt-8 pt-6 border-t border-neutral-100 flex items-start gap-2 text-xs text-neutral-400">
            <Shield size={13} className="flex-shrink-0 mt-0.5 text-neutral-300" />
            CAPTCHA verification is mandatory for HT consumer logins. Your session is SSL-encrypted.
          </div>
        </div>
      </div>
    </div>
  );
}
