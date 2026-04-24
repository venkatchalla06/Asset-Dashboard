import React, { useState, useCallback, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Shield, RefreshCw, Zap, User, Lock, Mail, Phone, Hash, CheckCircle2, XCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Encrypt } from '../../utils/encryption';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

export default function RegisterLT() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    scno: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    captcha: '',
    otp: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [captchaSvg, setCaptchaSvg] = useState('');
  
  const [passwordStrength, setPasswordStrength] = useState({
    length: false,
    number: false,
    special: false
  });

  const loadCaptcha = useCallback(async () => {
    try {
      const res = await axiosInstance.get('/captcha/generate', { responseType: 'text' });
      setCaptchaSvg(res.data);
    } catch {
      setCaptchaSvg('');
    }
  }, []);

  useEffect(() => { loadCaptcha(); }, [loadCaptcha]);

  useEffect(() => {
    const p = form.password;
    setPasswordStrength({
      length: p.length >= 8,
      number: /[0-9]/.test(p),
      special: /[^A-Za-z0-9]/.test(p)
    });
  }, [form.password]);

  function handleInput(e) {
    const { name, value } = e.target;
    // Allow only numbers for scno and mobile
    if ((name === 'scno' || name === 'mobile') && value !== '' && !/^\d+$/.test(value)) return;
    
    setForm(f => ({ ...f, [name]: value }));
    if (error) setError('');
  }

  async function handleSendOtp(e) {
    e.preventDefault();
    if (!form.scno || form.scno.length < 10) return setError('Please enter a valid 10-16 digit SCNO');
    if (!form.mobile || form.mobile.length !== 10) return setError('Please enter a valid 10-digit mobile number');
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError('Please enter a valid email address');
    if (!form.captcha) return setError('CAPTCHA verification required');
    
    setLoading(true);
    setError('');
    
    try {
      const payload = {
        mobileNo: form.mobile,
        emailId: form.email,
        scno: form.scno,
        captcha: form.captcha
      };
      
      const res = await axiosInstance.post('/auth/generate-otp', payload);
      if (res.data.success) {
        setSuccess('OTP sent successfully to your registered mobile and email.');
        setStep(2);
      } else {
        setError(res.data.message || 'Verification failed. Please check your SCNO.');
        loadCaptcha();
        setForm(f => ({ ...f, captcha: '' }));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed. The service connection might not exist.');
      loadCaptcha();
      setForm(f => ({ ...f, captcha: '' }));
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    if (form.otp.length < 4) return setError('Enter the 4-6 digit OTP');
    if (!passwordStrength.length || !passwordStrength.number || !passwordStrength.special) {
      return setError('Password does not meet requirements');
    }
    if (form.password !== form.confirmPassword) return setError('Passwords do not match');
    
    setLoading(true);
    setError('');
    
    try {
      const payload = {
        scno: form.scno,
        mobile: form.mobile,
        email: form.email,
        password: Encrypt(form.password),
        otp: form.otp
      };
      
      const res = await axiosInstance.post('/auth/register', payload);
      if (res.data.success) {
        setSuccess('Account created! Taking you to login...');
        setTimeout(() => navigate('/login'), 2500);
      } else {
        setError(res.data.message || 'Registration failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Internal error. Please try again later.');
    } finally {
      setLoading(false);
    }
  }

  const StrengthItem = ({ active, label }) => (
    <div className={`flex items-center gap-1.5 text-[11px] ${active ? 'text-success-600' : 'text-neutral-400'}`}>
      {active ? <CheckCircle2 size={12} /> : <div className="w-3 h-3 rounded-full border border-neutral-200" />}
      {label}
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-50 flex">
      {/* ── Left branding panel ──────────────────────────── */}
      <div className="hidden lg:flex lg:w-5/12 xl:w-2/5 relative bg-neutral-900 flex-col justify-between p-12 overflow-hidden">
        {/* Animated Background Element */}
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-brand-600/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-400/10 blur-[100px] rounded-full" />
        
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }} />

        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-3 mb-16 group">
            <div className="w-11 h-11 rounded-2xl bg-brand-600 flex items-center justify-center shadow-lg shadow-brand-600/20 group-hover:scale-110 transition-transform">
              <Zap size={22} className="text-white fill-white" />
            </div>
            <div>
              <p className="text-white font-bold text-lg leading-tight">APEPDCL</p>
              <p className="text-neutral-400 text-xs tracking-widest uppercase">Eastern Power</p>
            </div>
          </Link>

          <div className="space-y-6">
            <h1 className="text-4xl font-bold text-white leading-tight">
              Switch to the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-200">Smart Choice.</span>
            </h1>
            <p className="text-neutral-400 text-base leading-relaxed max-w-sm">
              Register your service connection today and experience paperless billing, instant payments, and 24/7 service tracking.
            </p>
          </div>

          <div className="mt-16 space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-xl bg-brand-500/20 flex items-center justify-center text-brand-400">
                <Shield size={20} />
              </div>
              <div>
                <p className="text-white text-sm font-medium">Secure OTP Verification</p>
                <p className="text-neutral-500 text-xs">Two-factor protection for your account.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-neutral-500 text-xs flex justify-between items-center border-t border-white/5 pt-8">
          <p>© 2026 APEPDCL. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>

      {/* ── Right form panel ─────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 overflow-y-auto">
        <div className="w-full max-w-md">
          {/* Step Indicator */}
          <div className="flex items-center gap-2 mb-8">
            <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= 1 ? 'bg-brand-600 shadow-sm shadow-brand-600/20' : 'bg-neutral-200'}`} />
            <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= 2 ? 'bg-brand-600 shadow-sm shadow-brand-600/20' : 'bg-neutral-200'}`} />
          </div>

          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-3xl font-bold text-neutral-900">{step === 1 ? 'Get Started' : 'Secure Account'}</h2>
            <p className="text-neutral-500 text-sm mt-2">
              {step === 1 
                ? "Verify your consumer details to create a portal account." 
                : "Enter the OTP sent to your mobile and set a strong password."}
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-danger-50 border border-danger-100 text-danger-700 text-sm mb-6 animate-in fade-in slide-in-from-top-2">
              <XCircle size={18} className="flex-shrink-0 mt-0.5 text-danger-500" />
              <span>{error}</span>
            </div>
          )}

          {success && !error && (
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-success-50 border border-success-100 text-success-700 text-sm mb-6 animate-in fade-in slide-in-from-top-2">
              <CheckCircle2 size={18} className="flex-shrink-0 mt-0.5 text-success-500" />
              <span>{success}</span>
            </div>
          )}

          <div className="bg-white rounded-3xl p-1 sm:p-2 border border-neutral-100/50 shadow-sm">
            {step === 1 ? (
              <form onSubmit={handleSendOtp} noValidate className="space-y-6 p-4">
                <Input
                  label="Service Connection No."
                  name="scno"
                  id="scno"
                  value={form.scno}
                  onChange={handleInput}
                  placeholder="16-digit SC Number"
                  leftIcon={<Hash size={18} />}
                  disabled={loading}
                  maxLength={16}
                  required
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input
                    label="Mobile Number"
                    name="mobile"
                    id="mobile"
                    type="tel"
                    value={form.mobile}
                    onChange={handleInput}
                    placeholder="10-digit Mobile"
                    leftIcon={<Phone size={18} />}
                    disabled={loading}
                    maxLength={10}
                    required
                  />
                  <Input
                    label="Email Address"
                    name="email"
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={handleInput}
                    placeholder="your@email.com"
                    leftIcon={<Mail size={18} />}
                    disabled={loading}
                    required
                  />
                </div>

                {captchaSvg && (
                  <div className="bg-neutral-50 rounded-2xl p-5 border border-neutral-100 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Security Verification</span>
                      <button
                        type="button"
                        onClick={loadCaptcha}
                        className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1.5 transition-colors"
                      >
                        <RefreshCw size={12} /> Refresh
                      </button>
                    </div>
                    <div className="flex items-center gap-4">
                      <div
                        className="bg-white rounded-xl p-2 shadow-sm border border-neutral-200/50"
                        dangerouslySetInnerHTML={{ __html: captchaSvg }}
                      />
                      <div className="flex-1">
                        <Input
                          name="captcha"
                          id="captcha"
                          value={form.captcha}
                          onChange={handleInput}
                          placeholder="Result"
                          autoComplete="off"
                          disabled={loading}
                          className="h-12 text-lg font-bold text-center tracking-widest"
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                <Button type="submit" fullWidth size="xl" loading={loading} className="rounded-2xl shadow-lg shadow-brand-600/20">
                  {!loading && (
                    <span className="flex items-center justify-center gap-2">
                      Send OTP <ArrowRight size={18} />
                    </span>
                  )}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleRegister} noValidate className="space-y-6 p-4 animate-in fade-in slide-in-from-right-4">
                <Input
                  label="OTP Verification"
                  name="otp"
                  id="otp"
                  value={form.otp}
                  onChange={handleInput}
                  placeholder="Enter the 6-digit OTP"
                  leftIcon={<Lock size={18} />}
                  disabled={loading}
                  maxLength={6}
                  required
                />

                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="relative">
                      <Input
                        label="Set Password"
                        name="password"
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={form.password}
                        onChange={handleInput}
                        placeholder="••••••••"
                        leftIcon={<Lock size={18} />}
                        disabled={loading}
                        required
                      />
                    </div>
                    <Input
                      label="Confirm Password"
                      name="confirmPassword"
                      id="confirmPassword"
                      type={showPassword ? 'text' : 'password'}
                      value={form.confirmPassword}
                      onChange={handleInput}
                      placeholder="••••••••"
                      leftIcon={<CheckCircle2 size={18} />}
                      disabled={loading}
                      required
                    />
                  </div>
                  
                  <div className="flex flex-wrap gap-4 px-1">
                    <StrengthItem active={passwordStrength.length} label="8+ Characters" />
                    <StrengthItem active={passwordStrength.number} label="Includes Number" />
                    <StrengthItem active={passwordStrength.special} label="Special Symbol" />
                  </div>
                </div>
                
                <div className="flex justify-between items-center px-1">
                   <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-xs font-semibold text-brand-600 flex items-center gap-1.5">
                    {showPassword ? <><EyeOff size={14}/> Hide</> : <><Eye size={14}/> Show password</>}
                  </button>
                </div>

                <div className="flex gap-4 pt-2">
                  <Button type="button" variant="outline" onClick={() => setStep(1)} disabled={loading} className="w-[100px] rounded-2xl border-neutral-200">
                    <ArrowLeft size={18} />
                  </Button>
                  <Button type="submit" loading={loading} className="flex-1 rounded-2xl shadow-lg shadow-brand-600/20">
                    {!loading && 'Complete Registration'}
                  </Button>
                </div>
              </form>
            )}
          </div>

          <p className="mt-10 text-center text-sm text-neutral-500">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-600 font-bold hover:text-brand-700 transition-colors">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
