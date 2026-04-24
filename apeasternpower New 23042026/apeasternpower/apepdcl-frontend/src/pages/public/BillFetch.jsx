import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Download, CreditCard, AlertTriangle, CheckCircle, RefreshCw, Info, Zap } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardHeader, CardTitle, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import CaptchaInput from '../../components/ui/CaptchaInput';
import Badge from '../../components/ui/Badge';
import { Skeleton } from '../../components/ui/Skeleton';
import { formatCurrency, formatDate, getStatusColor, getStatusLabel } from '../../lib/utils';

const SCNO_REGEX = /^[A-Z0-9]{6,20}$/i;
const MOBILE_REGEX = /^[6-9]\d{9}$/;
const AADHAAR_REGEX = /^\d{12}$/;

function BillDetailRow({ label, value, highlight }) {
  return (
    <div className="flex justify-between py-2.5 border-b border-neutral-50 last:border-0">
      <span className="text-xs font-semibold uppercase tracking-wide text-neutral-400">{label}</span>
      <span className={`text-sm font-medium ${highlight ? 'text-warning-700' : 'text-neutral-800'} text-right max-w-48 break-words`}>
        {value || '—'}
      </span>
    </div>
  );
}

function AmountBreakdown({ bill }) {
  const total   = parseFloat(bill.TOT_BILL_AMT) || 0;
  const rc      = parseFloat(bill.RC_AMOUNT)    || 0;
  const acd     = parseFloat(bill.ACDAMT)       || 0;
  const temp    = parseFloat(bill.TEMP_AMT)     || 0;
  const bill_cc = total - rc - acd - temp;

  if (total === 0) return null;

  return (
    <div className="mt-4 p-4 rounded-xl bg-neutral-50 border border-neutral-100">
      <p className="text-xs font-bold uppercase tracking-wide text-neutral-500 mb-3">Amount Breakdown</p>
      <div className="space-y-1.5">
        {bill_cc > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">Current Bill</span>
            <span className="font-semibold text-neutral-800">{formatCurrency(bill_cc)}</span>
          </div>
        )}
        {rc > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-warning-600">Reconnection Charge</span>
            <span className="font-semibold text-warning-700">{formatCurrency(rc)}</span>
          </div>
        )}
        {acd > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-warning-600">Security Deposit (ACD)</span>
            <span className="font-semibold text-warning-700">{formatCurrency(acd)}</span>
          </div>
        )}
        {temp > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-neutral-600">Temporary Amount</span>
            <span className="font-semibold text-neutral-800">{formatCurrency(temp)}</span>
          </div>
        )}
        <div className="flex justify-between text-sm pt-2 mt-2 border-t border-neutral-200">
          <span className="font-bold text-neutral-800">Total Due</span>
          <span className="font-bold text-brand-700">{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
}

function UnderDisconnectionAlert({ bill }) {
  const status = (bill.STATUS || '').toUpperCase();
  if (status !== 'U' && !status.includes('DISCONN')) return null;
  const arrAmt = parseFloat(bill.DISCONN_ARR) || 0;

  return (
    <div className="flex items-start gap-3 p-4 rounded-xl bg-warning-50 border border-warning-200">
      <AlertTriangle size={18} className="text-warning-600 flex-shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-semibold text-warning-800">Under Disconnection</p>
        <p className="text-xs text-warning-700 mt-0.5 leading-relaxed">
          Your connection is under disconnection. Arrears of{' '}
          <strong>{formatCurrency(arrAmt)}</strong> must be included in your payment.
          Full payment is required — partial payments are not accepted.
        </p>
      </div>
    </div>
  );
}

export default function BillFetch() {
  const [searchParams] = useSearchParams();
  const [lookupValue, setLookupValue] = useState(searchParams.get('scno') || '');
  const [lookupType, setLookupType] = useState('auto');
  const [captcha, setCaptcha] = useState('');
  const [billData, setBillData] = useState(null);
  const [multipleAccounts, setMultipleAccounts] = useState(null);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyData, setHistoryData] = useState({ bills: [], payments: [] });
  const [trendData, setTrendData] = useState([]);
  const [error, setError]     = useState('');
  const [fieldError, setFieldError] = useState('');

  const captchaRef = React.useRef();

  async function fetchBill(targetValue) {
    const raw = (targetValue || lookupValue).trim();
    const normalized = lookupType === 'scno' ? raw.toUpperCase() : raw;
    if (!normalized) { setFieldError('Please enter SCNO, Mobile number, or Aadhaar number'); return; }
    if (lookupType === 'scno' && !SCNO_REGEX.test(normalized)) { setFieldError('Invalid SCNO format'); return; }
    if (lookupType === 'mobile' && !MOBILE_REGEX.test(normalized)) { setFieldError('Invalid mobile format (10 digits, starts with 6-9)'); return; }
    if (lookupType === 'aadhaar' && !AADHAAR_REGEX.test(normalized)) { setFieldError('Invalid Aadhaar format (12 digits)'); return; }
    if (!captcha) { setFieldError('CAPTCHA is required'); return; }

    setFieldError(''); setError(''); setBillData(null); setMultipleAccounts(null); setHistoryData({ bills: [], payments: [] }); setLoading(true);
    try {
      const q = new URLSearchParams({
        identifier: normalized,
        type: lookupType,
        captcha,
      });
      const res = await axiosInstance.get(`/bill/fetch?${q.toString()}`);
      if (res.data.success) {
        if (res.data.isMultiple) {
          setMultipleAccounts(res.data.data);
        } else {
          setBillData(res.data.data);
        }
      } else {
        setError(res.data.message || 'No bill found for this SCNO.');
        if (captchaRef.current) captchaRef.current.refresh();
        setCaptcha('');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to fetch bill. Please verify SCNO and Captcha.');
      if (captchaRef.current) captchaRef.current.refresh();
      setCaptcha('');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const scnoParam = searchParams.get('scno');
    if (scnoParam) fetchBill(scnoParam);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    fetchBill();
  }

  async function fetchHistory(scno) {
    if (!scno) return;
    setHistoryLoading(true);
    try {
      const [res, trendRes] = await Promise.all([
        axiosInstance.get(`/bill/history?scno=${encodeURIComponent(scno)}&years=6`),
        axiosInstance.get(`/bill/history/trend?scno=${encodeURIComponent(scno)}&years=6`).catch(() => ({ data: { success: false, months: [] } })),
      ]);
      if (res.data?.success) {
        setHistoryData({
          bills: Array.isArray(res.data.bills) ? res.data.bills : [],
          payments: Array.isArray(res.data.payments) ? res.data.payments : [],
        });
        setTrendData(Array.isArray(trendRes.data?.months) ? trendRes.data.months : []);
      } else {
        setHistoryData({ bills: [], payments: [] });
        setTrendData([]);
      }
    } catch {
      setHistoryData({ bills: [], payments: [] });
      setTrendData([]);
    } finally {
      setHistoryLoading(false);
    }
  }

  async function downloadHistoryCsv() {
    if (!billData?.SCNO) return;
    const res = await axiosInstance.get(
      `/bill/history/export?scno=${encodeURIComponent(billData.SCNO)}&years=6`,
      { responseType: 'text' }
    );
    const blob = new Blob([res.data], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bill-history-${billData.SCNO}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  useEffect(() => {
    if (billData?.SCNO) fetchHistory(billData.SCNO);
  }, [billData?.SCNO]);

  const totalAmt = billData ? (parseFloat(billData.TOT_BILL_AMT) || 0) : 0;
  const statusColor = billData ? getStatusColor(billData.STATUS) : 'neutral';

  // Identifier placeholder + hint should adapt to what the user picked in "Search By".
  const identifierUX = (() => {
    switch (lookupType) {
      case 'scno':
        return {
          placeholder: 'Enter your 12–16 digit Service Connection Number',
          hint: 'Printed on your printed bill — usually 12 to 16 digits (letters + numbers allowed).',
          inputMode: 'text',
        };
      case 'mobile':
        return {
          placeholder: 'Registered 10-digit mobile number',
          hint: 'Must match the mobile number linked to your SCNO (used for OTP / alerts).',
          inputMode: 'tel',
        };
      case 'aadhaar':
        return {
          placeholder: 'Linked 12-digit Aadhaar number',
          hint: 'Only the Aadhaar number linked to this consumer record will match.',
          inputMode: 'numeric',
        };
      default:
        return {
          placeholder: 'SCNO, registered mobile, or 12-digit Aadhaar',
          hint: 'We auto-detect SCNO vs. mobile vs. Aadhaar from what you type.',
          inputMode: 'text',
        };
    }
  })();

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Page header */}
      <div className="bg-gradient-to-r from-brand-900 to-brand-800 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="text-brand-300 text-xs font-semibold uppercase tracking-widest mb-2">Self Service</p>
          <h1 className="text-3xl font-light text-white mb-2">
            View & Pay Bill
          </h1>
          <p className="text-brand-200 text-sm">Enter SCNO, mobile number, or Aadhaar number to fetch your current bill</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Search Card — Identifier is the protagonist; Search By is a compact chooser */}
        <Card>
          <CardBody>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              {/*
                Column weights (lg+):
                  • Search By   – 7rem  (enough for "Auto detect")
                  • Identifier  – 1.8fr (~45–55% of the row, the real work happens here)
                  • Verification – 13rem (captcha image + answer, compact)
                  • Get Bill    – 9rem  (primary CTA)
              */}
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-[7rem_minmax(0,1.8fr)_14rem_9rem] lg:gap-x-4 lg:items-end">
                <div className="flex flex-col gap-1 min-w-0">
                  <label htmlFor="bill-lookup-type" className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500 h-4 leading-4">
                    Search By
                  </label>
                  <select
                    id="bill-lookup-type"
                    className="h-11 w-full rounded-lg border border-neutral-200 bg-white px-2.5 text-sm text-neutral-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
                    value={lookupType}
                    onChange={e => { setLookupType(e.target.value); setFieldError(''); }}
                    aria-describedby="bill-lookup-hint"
                  >
                    <option value="auto">Auto detect</option>
                    <option value="scno">SCNO</option>
                    <option value="mobile">Mobile</option>
                    <option value="aadhaar">Aadhaar</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <label htmlFor="scno" className="text-[11px] font-semibold uppercase tracking-wide text-brand-700 h-4 leading-4">
                    Service Connection / Mobile / Aadhaar
                  </label>
                  <Input
                    id="scno"
                    name="scno"
                    value={lookupValue}
                    onChange={e => {
                      const val = e.target.value;
                      setLookupValue(lookupType === 'scno' ? val.toUpperCase() : val);
                      setFieldError('');
                    }}
                    placeholder={identifierUX.placeholder}
                    leftIcon={<Search size={16} />}
                    error={fieldError}
                    label={null}
                    title="Use SCNO, registered 10-digit mobile, or 12-digit Aadhaar"
                    className="h-11 rounded-lg shadow-sm text-[15px] tracking-wide"
                    aria-describedby="bill-lookup-hint"
                    autoComplete="off"
                    autoCapitalize={lookupType === 'scno' ? 'characters' : 'off'}
                    autoCorrect="off"
                    spellCheck={false}
                    inputMode={identifierUX.inputMode}
                    enterKeyHint="search"
                  />
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <span id="bill-captcha-label" className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500 h-4 leading-4 block">
                    Verification <span className="text-danger-500">*</span>
                  </span>
                  <CaptchaInput
                    ref={captchaRef}
                    value={captcha}
                    onChange={setCaptcha}
                    showLabel={false}
                    compact
                  />
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="h-4 leading-4 block text-transparent select-none" aria-hidden>·</span>
                  <Button type="submit" loading={loading} size="md" className="w-full h-11 rounded-lg shadow-sm">
                    {!loading && <Search size={15} />}
                    {loading ? 'Fetching...' : 'Get Bill'}
                  </Button>
                </div>
              </div>
              <p id="bill-lookup-hint" className="text-xs text-neutral-500 -mt-0.5">
                {identifierUX.hint}
              </p>
            </form>

            {error && (
              <div className="mt-4 flex items-start gap-3 p-4 rounded-xl bg-danger-50 border border-danger-200 text-danger-700 text-sm">
                <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />
                {error}
              </div>
            )}
          </CardBody>
        </Card>

        {/* Loading state */}
        {loading && (
          <Card>
            <CardBody className="space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-6 w-32 rounded-full" />
              </div>
              <Skeleton className="h-14 w-48" />
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex justify-between">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-4 w-36" />
                </div>
              ))}
            </CardBody>
          </Card>
        )}

        {/* Multiple Accounts Result */}
        {multipleAccounts && !loading && (
          <div className="space-y-4 animate-slide-up">
            <Card>
              <CardHeader>
                <CardTitle>Multiple Accounts Found</CardTitle>
                <p className="text-sm text-neutral-500">Please select the service connection number to view the bill.</p>
              </CardHeader>
              <CardBody>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {multipleAccounts.map(account => (
                    <div 
                      key={account.SCNO} 
                      onClick={() => {
                        setMultipleAccounts(null);
                        setBillData(account);
                      }}
                      className="p-4 border border-brand-100 bg-brand-50 hover:bg-brand-100 rounded-xl cursor-pointer transition-colors"
                    >
                      <p className="font-bold text-brand-900">{account.SCNO}</p>
                      <p className="text-sm text-neutral-700 mt-1">{account.NAME}</p>
                      <p className="text-xs text-neutral-500 mt-0.5 truncate">{account.ADDRESS}</p>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>
        )}

        {/* Bill Result */}
        {billData && !loading && (
          <div className="space-y-4 animate-slide-up">
            <UnderDisconnectionAlert bill={billData} />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
              {/* Main bill card */}
              <Card className="lg:col-span-3">
                <CardHeader className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-neutral-500 mb-1">{billData.SCNO}</p>
                    <CardTitle className="text-lg">{billData.NAME}</CardTitle>
                    <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">{billData.ADDRESS}</p>
                  </div>
                  <Badge variant={statusColor} dot>{getStatusLabel(billData.STATUS)}</Badge>
                </CardHeader>
                <CardBody>
                  {/* Amount hero */}
                  <div className="flex items-end gap-3 mb-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400 mb-1">Total Amount Due</p>
                      {totalAmt > 0 ? (
                        <p className="text-5xl font-bold text-neutral-900 tabular-nums leading-none">
                          {formatCurrency(totalAmt)}
                        </p>
                      ) : (
                        <div className="flex items-center gap-2">
                          <CheckCircle size={24} className="text-success-600" />
                          <p className="text-2xl font-semibold text-success-700">No amount due</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-0">
                    <BillDetailRow label="Bill Date"    value={formatDate(billData.BILLDATE)} />
                    <BillDetailRow label="Due Date"     value={formatDate(billData.BILL_DUE_DATE || billData.DUE_DATE)} />
                    <BillDetailRow label="Disconn. Date" value={formatDate(billData.DISCONN_DATE)} highlight />
                    <BillDetailRow label="Circle"       value={billData.CIRCLE} />
                    <BillDetailRow label="ERO"          value={billData.ERO} />
                    <BillDetailRow label="Section"      value={billData.SECTION} />
                    <BillDetailRow label="Category"     value={billData.CATEGORY} />
                    <BillDetailRow label="Load"         value={billData.LOAD ? `${billData.LOAD} kW` : null} />
                    <BillDetailRow label="Phase"        value={billData.PHASE === '1' ? 'Single Phase' : billData.PHASE === '3' ? 'Three Phase' : billData.PHASE} />
                  </div>

                  <AmountBreakdown bill={billData} />

                  <div className="mt-6 flex gap-3">
                    {totalAmt > 0 ? (
                      <Link
                        to={`/payment-options?scno=${billData.SCNO}&amount=${totalAmt}`}
                        className="flex-1 flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl py-3.5 text-sm font-semibold transition-colors"
                      >
                        <CreditCard size={16} />
                        Pay {formatCurrency(totalAmt)}
                      </Link>
                    ) : (
                      <div className="flex-1 flex items-center justify-center gap-2 bg-success-50 text-success-700 rounded-xl py-3.5 text-sm font-medium border border-success-100">
                        <CheckCircle size={16} />
                        Account is clear
                      </div>
                    )}
                    <Button variant="outline" size="md" className="px-4 rounded-xl" onClick={() => downloadHistoryCsv().catch(() => {})}>
                      <Download size={16} />
                    </Button>
                    <Button variant="outline" size="md" className="px-4 rounded-xl" onClick={() => fetchBill()}>
                      <RefreshCw size={15} />
                    </Button>
                  </div>
                </CardBody>
              </Card>

              {/* Sidebar: info + last payment */}
              <div className="lg:col-span-2 space-y-4">
                <Card>
                  <CardHeader><CardTitle className="text-sm">Last Payment</CardTitle></CardHeader>
                  <CardBody className="space-y-3">
                    {billData.BILL_COLLECTION_AMT && parseFloat(billData.BILL_COLLECTION_AMT) > 0 ? (
                      <>
                        <div className="flex items-center gap-2">
                          <CheckCircle size={18} className="text-success-600" />
                          <span className="text-xl font-bold text-success-700">
                            {formatCurrency(billData.BILL_COLLECTION_AMT)}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-500">
                          Paid on {formatDate(billData.BILL_COLLECTION_DATE)}
                        </p>
                      </>
                    ) : (
                      <p className="text-sm text-neutral-400">No recent payment found</p>
                    )}
                  </CardBody>
                </Card>

                <Card>
                  <CardHeader><CardTitle className="text-sm">Connection Details</CardTitle></CardHeader>
                  <CardBody className="space-y-2">
                    <BillDetailRow label="Consumer ID" value={billData.MASTERID} />
                    <BillDetailRow label="Office ID"   value={billData.OFFICE_ID} />
                    <BillDetailRow label="Division"    value={billData.DIVISION_NAME} />
                  </CardBody>
                </Card>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-brand-50 border border-brand-100 text-xs text-brand-700">
                  <Info size={14} className="flex-shrink-0 mt-0.5" />
                  <span>Partial payments are not accepted. You must pay the full amount shown above.</span>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-br from-brand-900 to-brand-800 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap size={14} className="text-brand-300" />
                    <span className="text-sm font-semibold">Need help?</span>
                  </div>
                  <p className="text-xs text-brand-300 mb-3">Call our 24/7 helpline for billing queries</p>
                  <a href="tel:1912" className="text-lg font-bold text-white">1912</a>
                </div>
              </div>
            </div>

            <Card>
              <CardHeader className="flex items-center justify-between">
                <CardTitle className="text-base">6-Year History</CardTitle>
                {historyLoading ? <span className="text-xs text-neutral-500">Loading...</span> : null}
              </CardHeader>
              <CardBody>
                {trendData.length > 0 ? (
                  <div className="mb-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-2">12-Month Consumption Trend</p>
                    <div className="space-y-1.5">
                      {trendData.map((m) => {
                        const max = Math.max(...trendData.map((x) => Number(x.billAmount || 0)), 1);
                        const width = Math.max(6, Math.round((Number(m.billAmount || 0) / max) * 100));
                        return (
                          <div key={m.month} className="grid grid-cols-12 items-center gap-2 text-xs">
                            <span className="col-span-2 text-neutral-500">{m.month}</span>
                            <div className="col-span-7 h-2.5 rounded bg-neutral-100 overflow-hidden">
                              <div className="h-full bg-brand-500 rounded" style={{ width: `${width}%` }} />
                            </div>
                            <span className="col-span-3 text-right font-medium text-neutral-700">{formatCurrency(m.billAmount || 0)}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-2">Recent Bills</p>
                    <div className="space-y-2">
                      {(historyData.bills || []).slice(0, 5).map((row, idx) => (
                        <div key={`b-${idx}`} className="flex items-center justify-between text-sm border-b border-neutral-100 pb-2">
                          <span>{row.BILL_DATE || '-'}</span>
                          <span className="font-semibold">{formatCurrency(row.BILL_AMOUNT || 0)}</span>
                        </div>
                      ))}
                      {(!historyData.bills || historyData.bills.length === 0) && !historyLoading ? (
                        <p className="text-sm text-neutral-400">No bill history available</p>
                      ) : null}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-2">Recent Payments</p>
                    <div className="space-y-2">
                      {(historyData.payments || []).slice(0, 5).map((row, idx) => (
                        <div key={`p-${idx}`} className="flex items-center justify-between text-sm border-b border-neutral-100 pb-2">
                          <span>{row.PAY_DATE || '-'}</span>
                          <span className="font-semibold text-success-700">{formatCurrency(row.AMOUNT || 0)}</span>
                        </div>
                      ))}
                      {(!historyData.payments || historyData.payments.length === 0) && !historyLoading ? (
                        <p className="text-sm text-neutral-400">No payment history available</p>
                      ) : null}
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
