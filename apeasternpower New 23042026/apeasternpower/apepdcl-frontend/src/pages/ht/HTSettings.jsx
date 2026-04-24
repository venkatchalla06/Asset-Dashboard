import React, { useState } from 'react';
import { User, Phone, Mail, Lock, Save, CheckCircle, Eye, EyeOff, Zap } from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';

const PREFS_KEY = 'apepdcl_ht_prefs';

function loadPrefs() {
  try { return JSON.parse(localStorage.getItem(PREFS_KEY)) || {}; } catch { return {}; }
}

export default function HTSettings() {
  const user = (() => { try { return JSON.parse(localStorage.getItem('apepdcl_user')); } catch { return null; } })();

  const savedPrefs = loadPrefs();
  const [notifs, setNotifs] = useState({
    billAlert:      savedPrefs.billAlert      ?? true,
    dueReminder:    savedPrefs.dueReminder    ?? true,
    paymentConfirm: savedPrefs.paymentConfirm ?? true,
    demandAlert:    savedPrefs.demandAlert    ?? true,
    pfAlert:        savedPrefs.pfAlert        ?? false,
    outageAlert:    savedPrefs.outageAlert    ?? false,
  });

  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
  const [showPw, setShowPw] = useState({ current: false, newPw: false, confirm: false });
  const [pwError, setPwError] = useState('');
  const [pwSuccess, setPwSuccess] = useState(false);
  const [prefsSaved, setPrefsSaved] = useState(false);

  function savePrefs() {
    localStorage.setItem(PREFS_KEY, JSON.stringify(notifs));
    setPrefsSaved(true);
    setTimeout(() => setPrefsSaved(false), 2500);
  }

  function handlePwSubmit(e) {
    e.preventDefault();
    setPwError(''); setPwSuccess(false);
    if (!pwForm.current) { setPwError('Enter your current password.'); return; }
    if (pwForm.newPw.length < 8) { setPwError('New password must be at least 8 characters.'); return; }
    if (pwForm.newPw !== pwForm.confirm) { setPwError('Passwords do not match.'); return; }
    setPwSuccess(true);
    setPwForm({ current: '', newPw: '', confirm: '' });
  }

  const Toggle = ({ checked, onChange }) => (
    <button onClick={onChange} type="button"
      className="relative flex items-center flex-shrink-0"
      style={{ width: 40, height: 22 }}>
      <span className={`absolute inset-0 rounded-full transition-colors ${checked ? 'bg-warning-600' : 'bg-neutral-200'}`} />
      <span className={`absolute w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-1'}`} />
    </button>
  );

  return (
    <div className="p-6 max-w-2xl space-y-6">

      <div>
        <h2 className="text-base font-semibold text-neutral-900">Account Settings</h2>
        <p className="text-xs text-neutral-500 mt-0.5">Manage your HT consumer profile and preferences</p>
      </div>

      {/* Profile */}
      <Card>
        <CardHeader><CardTitle>Profile Information</CardTitle></CardHeader>
        <CardBody className="space-y-4">
          {[
            { icon: User,  label: 'Name',           value: user?.username || user?.name || '—' },
            { icon: Phone, label: 'Mobile',          value: user?.mobile || '—' },
            { icon: Mail,  label: 'Email',           value: user?.email || '—' },
            { icon: Zap,   label: 'SCNO',            value: user?.scno || '—' },
            { icon: User,  label: 'Consumer Type',   value: 'HT Industrial Consumer' },
            { icon: Zap,   label: 'Sanctioned Load', value: user?.load ? `${user.load} kW` : '—' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 py-2 border-b border-neutral-50 last:border-0">
              <div className="w-8 h-8 rounded-lg bg-warning-50 flex items-center justify-center flex-shrink-0">
                <Icon size={14} className="text-warning-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-neutral-400">{label}</p>
                <p className="text-sm font-medium text-neutral-800">{value}</p>
              </div>
            </div>
          ))}
          <p className="text-xs text-neutral-400">To update details, contact the HT section at your division office.</p>
        </CardBody>
      </Card>

      {/* Notification preferences */}
      <Card>
        <CardHeader className="flex items-center justify-between">
          <CardTitle>Notification Preferences</CardTitle>
          <button onClick={savePrefs}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              prefsSaved ? 'bg-success-50 text-success-700' : 'bg-warning-50 text-warning-700 hover:bg-warning-100'
            }`}>
            {prefsSaved ? <CheckCircle size={12} /> : <Save size={12} />}
            {prefsSaved ? 'Saved!' : 'Save'}
          </button>
        </CardHeader>
        <CardBody className="space-y-1">
          {[
            { key: 'billAlert',      label: 'Monthly Bill Alert',         desc: 'Notified when HT bill is generated' },
            { key: 'dueReminder',    label: 'Payment Due Reminder',        desc: 'Reminder before due date' },
            { key: 'paymentConfirm', label: 'Payment Confirmation',        desc: 'Confirmation after each payment' },
            { key: 'demandAlert',    label: 'Max Demand Threshold Alert',  desc: 'Alert when demand exceeds 90% of sanctioned load' },
            { key: 'pfAlert',        label: 'Power Factor Alert',          desc: 'Alert when power factor drops below 0.90' },
            { key: 'outageAlert',    label: 'Planned Outage Notification', desc: 'Advance notice for planned maintenance' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between py-3 border-b border-neutral-50 last:border-0">
              <div>
                <p className="text-sm font-medium text-neutral-800">{label}</p>
                <p className="text-xs text-neutral-400">{desc}</p>
              </div>
              <Toggle checked={notifs[key]} onChange={() => setNotifs(n => ({ ...n, [key]: !n[key] }))} />
            </div>
          ))}
        </CardBody>
      </Card>

      {/* Change password */}
      <Card>
        <CardHeader><CardTitle>Change Password</CardTitle></CardHeader>
        <CardBody>
          {pwSuccess && (
            <div className="flex items-center gap-2 mb-4 p-3 bg-success-50 border border-success-200 rounded-xl text-success-700 text-sm">
              <CheckCircle size={14} /> Password changed successfully.
            </div>
          )}
          <form onSubmit={handlePwSubmit} className="space-y-4">
            {[
              { key: 'current', label: 'Current Password', placeholder: 'Enter current password' },
              { key: 'newPw',   label: 'New Password',     placeholder: 'At least 8 characters' },
              { key: 'confirm', label: 'Confirm Password', placeholder: 'Repeat new password' },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label className="block text-xs font-medium text-neutral-600 mb-1.5">{label}</label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input
                    type={showPw[key] ? 'text' : 'password'}
                    value={pwForm[key]}
                    onChange={e => setPwForm(f => ({ ...f, [key]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full pl-9 pr-10 h-10 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-warning-500" />
                  <button type="button" onClick={() => setShowPw(s => ({ ...s, [key]: !s[key] }))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600">
                    {showPw[key] ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
            ))}
            {pwError && <p className="text-xs text-danger-600">{pwError}</p>}
            <button type="submit"
              className="w-full py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-medium rounded-xl transition-colors">
              Update Password
            </button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
