import React, { useEffect, useState } from 'react';
import { User, Phone, Mail, Lock, Bell, Save, CheckCircle, Eye, EyeOff } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';

export default function LTSettings() {
  const user = (() => { try { return JSON.parse(localStorage.getItem('apepdcl_user')); } catch { return null; } })();
  const scno = user?.scno || user?.username || '';
  const [notifs, setNotifs] = useState({
    billAlert: true,
    dueReminder: true,
    paymentConfirm: true,
    outageAlert: false,
    whatsapp: false,
    email: true,
    sms: true,
    outageDistricts: [],
    outageFeeders: [],
  });

  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
  const [showPw, setShowPw] = useState({ current: false, newPw: false, confirm: false });
  const [pwError, setPwError] = useState('');
  const [pwSuccess, setPwSuccess] = useState(false);
  const [prefsSaved, setPrefsSaved] = useState(false);
  const [prefsLoading, setPrefsLoading] = useState(true);
  const [prefsHistory, setPrefsHistory] = useState([]);
  const [outagePreview, setOutagePreview] = useState([]);
  const [deliveryStatus, setDeliveryStatus] = useState({ summary: {}, channels: [] });
  const [wizardStep, setWizardStep] = useState(1);
  const [subscriptionHistory, setSubscriptionHistory] = useState([]);
  const [subscriptionSaved, setSubscriptionSaved] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      if (!scno) {
        setPrefsLoading(false);
        return;
      }
      try {
        const res = await axiosInstance.get(`/ebill/preferences?scno=${encodeURIComponent(scno)}`);
        const prefs = res.data?.data?.preferences || res.data?.data?.data?.preferences;
        if (active && prefs) {
          setNotifs(n => ({ ...n, ...prefs }));
        }
        const hRes = await axiosInstance.get(`/ebill/preferences/history?scno=${encodeURIComponent(scno)}&limit=5`);
        const history = hRes.data?.data?.history || hRes.data?.data?.data?.history || [];
        if (active && Array.isArray(history)) {
          setPrefsHistory(history);
        }
        const dRes = await axiosInstance.get(`/ebill/preferences/delivery-status?scno=${encodeURIComponent(scno)}`);
        const delivery = dRes.data?.data || dRes.data?.data?.data || {};
        if (active) {
          setDeliveryStatus({
            summary: delivery.summary || {},
            channels: Array.isArray(delivery.channels) ? delivery.channels : [],
          });
        }
        const sRes = await axiosInstance.get(`/ebill/preferences/subscription-history?scno=${encodeURIComponent(scno)}&limit=5`);
        const subRows = sRes.data?.data?.history || sRes.data?.data?.data?.history || [];
        if (active && Array.isArray(subRows)) {
          setSubscriptionHistory(subRows);
        }
      } catch {
        // Keep defaults if backend prefs are unavailable.
      } finally {
        if (active) setPrefsLoading(false);
      }
    })();
    return () => { active = false; };
  }, [scno]);

  async function savePrefs() {
    if (!scno) return;
    await axiosInstance.put('/ebill/preferences', { scno, mobileNo: user?.mobile || '', ...notifs });
    setPrefsHistory((prev) => [
      { updatedAt: new Date().toISOString(), preferences: { ...notifs } },
      ...prev,
    ].slice(0, 5));
    setPrefsSaved(true);
    axiosInstance.get(`/ebill/preferences/delivery-status?scno=${encodeURIComponent(scno)}`)
      .then((dRes) => {
        const delivery = dRes.data?.data || dRes.data?.data?.data || {};
        setDeliveryStatus({
          summary: delivery.summary || {},
          channels: Array.isArray(delivery.channels) ? delivery.channels : [],
        });
      })
      .catch(() => {});
    setTimeout(() => setPrefsSaved(false), 2500);
  }

  const districtText = Array.isArray(notifs.outageDistricts) ? notifs.outageDistricts.join(', ') : '';
  const feederText = Array.isArray(notifs.outageFeeders) ? notifs.outageFeeders.join(', ') : '';

  async function downloadConsentCsv() {
    if (!scno) return;
    const res = await axiosInstance.get(`/ebill/preferences/history/export?scno=${encodeURIComponent(scno)}&limit=25`, {
      responseType: 'text',
    });
    const blob = new Blob([res.data], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `notification-preferences-${scno}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  }

  async function loadOutagePreview() {
    if (!scno) return;
    const res = await axiosInstance.get(`/ebill/preferences/outage-preview?scno=${encodeURIComponent(scno)}&limit=5`);
    const rows = res.data?.data?.data || res.data?.data?.data?.data || [];
    setOutagePreview(Array.isArray(rows) ? rows : []);
  }

  async function confirmSubscription() {
    if (!scno) return;
    await axiosInstance.post('/ebill/preferences/subscription-confirm', {
      scno,
      mobileNo: user?.mobile || '',
      sms: notifs.sms,
      email: notifs.email,
      whatsapp: notifs.whatsapp,
      outageDistricts: Array.isArray(notifs.outageDistricts) ? notifs.outageDistricts : [],
      outageFeeders: Array.isArray(notifs.outageFeeders) ? notifs.outageFeeders : [],
    });
    const sRes = await axiosInstance.get(`/ebill/preferences/subscription-history?scno=${encodeURIComponent(scno)}&limit=5`);
    const subRows = sRes.data?.data?.history || sRes.data?.data?.data?.history || [];
    setSubscriptionHistory(Array.isArray(subRows) ? subRows : []);
    setWizardStep(3);
    setSubscriptionSaved(true);
    setTimeout(() => setSubscriptionSaved(false), 2500);
  }

  async function handlePwSubmit(e) {
    e.preventDefault();
    setPwError(''); setPwSuccess(false);
    if (!pwForm.current) { setPwError('Enter your current password.'); return; }
    if (pwForm.newPw.length < 8) { setPwError('New password must be at least 8 characters.'); return; }
    if (pwForm.newPw !== pwForm.confirm) { setPwError('New passwords do not match.'); return; }
    try {
      await axiosInstance.post('/auth/change-password', {
        currentPassword: pwForm.current,
        newPassword: pwForm.newPw,
      });
      setPwSuccess(true);
      setPwForm({ current: '', newPw: '', confirm: '' });
    } catch (err) {
      setPwError(err.response?.data?.message || 'Failed to change password.');
    }
  }

  const Toggle = ({ checked, onChange }) => (
    <button onClick={onChange} type="button"
      className="relative flex items-center flex-shrink-0"
      style={{ width: 40, height: 22 }}>
      <span className={`absolute inset-0 rounded-full transition-colors ${checked ? 'bg-brand-600' : 'bg-neutral-200'}`} />
      <span className={`absolute w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-1'}`} />
    </button>
  );

  return (
    <div className="p-6 max-w-2xl space-y-6">

      <div>
        <h2 className="text-base font-semibold text-neutral-900">Account Settings</h2>
        <p className="text-xs text-neutral-500 mt-0.5">Manage your profile, notifications, and security</p>
      </div>

      {/* Profile info (read-only) */}
      <Card>
        <CardHeader><CardTitle>Profile Information</CardTitle></CardHeader>
        <CardBody className="space-y-4">
          {[
            { icon: User,  label: 'Name',          value: user?.username || user?.name || '—' },
            { icon: Phone, label: 'Mobile',         value: user?.mobile || '—' },
            { icon: Mail,  label: 'Email',          value: user?.email || '—' },
            { icon: User,  label: 'SCNO',           value: user?.scno || '—' },
            { icon: User,  label: 'Account Type',   value: 'LT Consumer' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 py-2 border-b border-neutral-50 last:border-0">
              <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center flex-shrink-0">
                <Icon size={14} className="text-brand-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-neutral-400">{label}</p>
                <p className="text-sm font-medium text-neutral-800">{value}</p>
              </div>
            </div>
          ))}
          <p className="text-xs text-neutral-400">To update personal details, contact your local APEPDCL office or call 1912.</p>
        </CardBody>
      </Card>

      {/* Notification preferences */}
      <Card>
        <CardHeader className="flex items-center justify-between">
          <CardTitle>Notification Preferences</CardTitle>
          <button onClick={() => savePrefs().catch(() => {})}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              prefsSaved ? 'bg-success-50 text-success-700' : 'bg-brand-50 text-brand-700 hover:bg-brand-100'
            }`}>
            {prefsSaved ? <CheckCircle size={12} /> : <Save size={12} />}
            {prefsSaved ? 'Saved!' : 'Save'}
          </button>
        </CardHeader>
        <CardBody className="space-y-1">
          {[
            { key: 'billAlert',      label: 'Bill Generation Alert',   desc: 'Notified when your monthly bill is generated' },
            { key: 'dueReminder',    label: 'Payment Due Reminder',    desc: 'Reminder 3 days before due date' },
            { key: 'paymentConfirm', label: 'Payment Confirmation',    desc: 'Confirmation after each successful payment' },
            { key: 'outageAlert',    label: 'Outage Notifications',    desc: 'Alerts for planned and unplanned outages' },
            { key: 'sms',            label: 'SMS Channel',             desc: 'Allow SMS alerts to your registered mobile' },
            { key: 'email',          label: 'Email Channel',           desc: 'Allow bill and outage alerts by email' },
            { key: 'whatsapp',       label: 'WhatsApp Notifications',  desc: 'Receive all alerts via WhatsApp' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between py-3 border-b border-neutral-50 last:border-0">
              <div>
                <p className="text-sm font-medium text-neutral-800">{label}</p>
                <p className="text-xs text-neutral-400">{desc}</p>
              </div>
              <Toggle checked={notifs[key]} onChange={() => setNotifs(n => ({ ...n, [key]: !n[key] }))} />
            </div>
          ))}
          {prefsLoading && <p className="text-xs text-neutral-400 py-2">Loading saved preferences...</p>}
          <div className="pt-3 space-y-3">
            <div>
              <label className="block text-xs font-medium text-neutral-600 mb-1.5">Preferred outage districts</label>
              <input
                value={districtText}
                onChange={(e) => setNotifs((n) => ({
                  ...n,
                  outageDistricts: e.target.value.split(',').map((v) => v.trim()).filter(Boolean),
                }))}
                placeholder="e.g. Visakhapatnam, Kakinada"
                className="w-full h-10 rounded-xl border border-neutral-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-600 mb-1.5">Preferred feeders/areas</label>
              <input
                value={feederText}
                onChange={(e) => setNotifs((n) => ({
                  ...n,
                  outageFeeders: e.target.value.split(',').map((v) => v.trim()).filter(Boolean),
                }))}
                placeholder="e.g. MVP Colony 11kV, Suryaraopet 33kV"
                className="w-full h-10 rounded-xl border border-neutral-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <CardTitle className="flex items-center gap-2">
              <Bell size={14} className="text-brand-600" />
              Notification Consent History
            </CardTitle>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => loadOutagePreview().catch(() => {})}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-warning-50 text-warning-700 hover:bg-warning-100"
              >
                Preview Alerts
              </button>
              <button
                type="button"
                onClick={() => downloadConsentCsv().catch(() => {})}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-brand-50 text-brand-700 hover:bg-brand-100"
              >
                Export CSV
              </button>
            </div>
          </div>
        </CardHeader>
        <CardBody className="space-y-3">
          {prefsHistory.length === 0 ? (
            <p className="text-xs text-neutral-400">No consent history available yet.</p>
          ) : (
            prefsHistory.map((entry, idx) => {
              const p = entry?.preferences || {};
              const when = entry?.updatedAt ? new Date(entry.updatedAt).toLocaleString() : 'Unknown time';
              const channels = [
                p.sms ? 'SMS' : null,
                p.email ? 'Email' : null,
                p.whatsapp ? 'WhatsApp' : null,
              ].filter(Boolean).join(', ') || 'No channel selected';
              const scope = [
                Array.isArray(p.outageDistricts) && p.outageDistricts.length ? `Districts: ${p.outageDistricts.join(', ')}` : null,
                Array.isArray(p.outageFeeders) && p.outageFeeders.length ? `Feeders: ${p.outageFeeders.join(', ')}` : null,
              ].filter(Boolean).join(' | ');
              return (
                <div key={`${entry.updatedAt || 'na'}-${idx}`} className="rounded-lg border border-neutral-100 p-3">
                  <p className="text-xs text-neutral-500">Updated: {when}</p>
                  <p className="text-sm text-neutral-700 mt-1">Channels: {channels}</p>
                  {scope ? <p className="text-xs text-neutral-500 mt-1">{scope}</p> : null}
                </div>
              );
            })
          )}
        </CardBody>
      </Card>

      <Card>
        <CardHeader><CardTitle>Subscribed Outage Preview</CardTitle></CardHeader>
        <CardBody className="space-y-2">
          {outagePreview.length === 0 ? (
            <p className="text-xs text-neutral-400">Click "Preview Alerts" to see current outages matching your selected districts/feeders.</p>
          ) : outagePreview.map((o, idx) => (
            <div key={`${o?.district || 'd'}-${o?.feeder || 'f'}-${idx}`} className="rounded-lg border border-neutral-100 p-3">
              <p className="text-sm font-medium text-neutral-800">{o?.district || '-'} - {o?.feeder || '-'}</p>
              <p className="text-xs text-neutral-500 mt-1">{o?.type || 'Planned'} | {o?.status || 'active'} | {o?.start || '-'} {o?.end ? `- ${o.end}` : ''}</p>
            </div>
          ))}
        </CardBody>
      </Card>

      <Card>
        <CardHeader><CardTitle>Outage Alert Subscription Wizard</CardTitle></CardHeader>
        <CardBody className="space-y-3">
          <div className="flex items-center gap-2 text-xs">
            <span className={`px-2 py-0.5 rounded-full ${wizardStep >= 1 ? 'bg-brand-50 text-brand-700' : 'bg-neutral-100 text-neutral-500'}`}>1. Scope</span>
            <span className={`px-2 py-0.5 rounded-full ${wizardStep >= 2 ? 'bg-brand-50 text-brand-700' : 'bg-neutral-100 text-neutral-500'}`}>2. Channels</span>
            <span className={`px-2 py-0.5 rounded-full ${wizardStep >= 3 ? 'bg-success-50 text-success-700' : 'bg-neutral-100 text-neutral-500'}`}>3. Confirmed</span>
          </div>
          {wizardStep === 1 ? (
            <div className="space-y-2">
              <p className="text-sm text-neutral-700">Pick districts/feeders in Notification Preferences, then continue.</p>
              <button
                type="button"
                onClick={() => setWizardStep(2)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-brand-50 text-brand-700 hover:bg-brand-100"
              >
                Continue to channel selection
              </button>
            </div>
          ) : null}
          {wizardStep === 2 ? (
            <div className="space-y-2">
              <p className="text-sm text-neutral-700">Review channels: {notifs.sms ? 'SMS ' : ''}{notifs.email ? 'Email ' : ''}{notifs.whatsapp ? 'WhatsApp' : ''}</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setWizardStep(1)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium border border-neutral-200 text-neutral-700"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => confirmSubscription().catch(() => {})}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-success-50 text-success-700 hover:bg-success-100"
                >
                  Confirm subscription
                </button>
              </div>
            </div>
          ) : null}
          {wizardStep >= 3 ? (
            <div className="space-y-2">
              <p className="text-sm text-success-700 font-medium">{subscriptionSaved ? 'Subscription confirmed!' : 'Subscription already confirmed.'}</p>
              <button
                type="button"
                onClick={() => setWizardStep(1)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium border border-neutral-200 text-neutral-700"
              >
                Start new confirmation
              </button>
            </div>
          ) : null}
          <div className="pt-2 border-t border-neutral-100 space-y-2">
            <p className="text-xs text-neutral-500">Recent confirmation records</p>
            {subscriptionHistory.length === 0 ? (
              <p className="text-xs text-neutral-400">No confirmation records yet.</p>
            ) : subscriptionHistory.map((item, idx) => (
              <div key={`${item.confirmedAt || 'na'}-${idx}`} className="rounded border border-neutral-100 p-2">
                <p className="text-xs text-neutral-500">Confirmed: {item.confirmedAt ? new Date(item.confirmedAt).toLocaleString() : '-'}</p>
                <p className="text-sm text-neutral-700 mt-1">
                  Districts: {Array.isArray(item.confirmation?.outageDistricts) && item.confirmation.outageDistricts.length ? item.confirmation.outageDistricts.join(', ') : 'All'}
                </p>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader><CardTitle>Notification Delivery Observability</CardTitle></CardHeader>
        <CardBody className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div className="rounded-lg border border-neutral-100 p-3">
              <p className="text-xs text-neutral-500">Enabled Channels</p>
              <p className="text-lg font-semibold text-neutral-800">{Number(deliveryStatus.summary?.enabledChannels || 0)}</p>
            </div>
            <div className="rounded-lg border border-neutral-100 p-3">
              <p className="text-xs text-neutral-500">Healthy</p>
              <p className="text-lg font-semibold text-success-700">{Number(deliveryStatus.summary?.healthyChannels || 0)}</p>
            </div>
            <div className="rounded-lg border border-neutral-100 p-3">
              <p className="text-xs text-neutral-500">Failed</p>
              <p className="text-lg font-semibold text-danger-700">{Number(deliveryStatus.summary?.failedChannels || 0)}</p>
            </div>
          </div>
          {Array.isArray(deliveryStatus.channels) && deliveryStatus.channels.length > 0 ? (
            deliveryStatus.channels.map((ch) => (
              <div key={ch.channel} className="rounded-lg border border-neutral-100 p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-neutral-800">{ch.label || ch.channel}</p>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                    ch.lastStatus === 'delivered' ? 'bg-success-50 text-success-700'
                      : ch.lastStatus === 'failed' ? 'bg-danger-50 text-danger-700'
                        : 'bg-neutral-100 text-neutral-600'
                  }`}>
                    {String(ch.lastStatus || 'unknown').toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-neutral-500 mt-1">
                  Last Attempt: {ch.lastAttemptAt ? new Date(ch.lastAttemptAt).toLocaleString() : 'N/A'}
                </p>
                <p className="text-xs text-neutral-500 mt-1">
                  24h Failures: {Number(ch.failureCount24h || 0)} | Retry Pending: {ch.retryPending ? 'Yes' : 'No'}
                </p>
              </div>
            ))
          ) : (
            <p className="text-xs text-neutral-400">No delivery telemetry available yet.</p>
          )}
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
                    className="w-full pl-9 pr-10 h-10 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                  <button type="button" onClick={() => setShowPw(s => ({ ...s, [key]: !s[key] }))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600">
                    {showPw[key] ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
            ))}
            {pwError && <p className="text-xs text-danger-600">{pwError}</p>}
            <button type="submit"
              className="w-full py-2.5 bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium rounded-xl transition-colors">
              Update Password
            </button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
