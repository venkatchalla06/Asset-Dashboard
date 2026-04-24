import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  CreditCard, Shield, AlertTriangle, ChevronLeft, Lock, CheckCircle, Info, Zap,
  Building2, Landmark, MapPin, Banknote, Smartphone, ExternalLink, FileText,
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardHeader, CardTitle, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { Skeleton } from '../../components/ui/Skeleton';
import { cn, formatCurrency, getStatusColor, getStatusLabel } from '../../lib/utils';

const GATEWAYS = [
  { id: 'payu',     name: 'PayU',           logo: '💳', tag: 'Popular', desc: 'UPI, Cards, Net Banking' },
  { id: 'sbi',      name: 'SBI ePay',       logo: '🏦', tag: null,      desc: 'SBI Net Banking & Cards' },
  { id: 'paytm',    name: 'Paytm',          logo: '📱', tag: null,      desc: 'Wallet, UPI, Cards' },
  { id: 'billdesk', name: 'BillDesk',       logo: '🧾', tag: null,      desc: 'All Banks & Cards' },
  { id: 'federal',  name: 'Federal Bank',   logo: '🏛',  tag: null,      desc: 'Federal Bank portal' },
  { id: 'phi',      name: 'PhiCommerce',    logo: '⚡', tag: null,      desc: 'Digital payments' },
  { id: 'bob',      name: 'Bank of Baroda', logo: '🏦', tag: null,      desc: 'BOB payment portal' },
];

/** Mirrors “Payment Related” on https://www.apeasternpower.com/ for visitors without a bill context. */
const OFFICIAL_PORTAL = 'https://www.apeasternpower.com/';

const PAYMENT_CHANNELS = [
  {
    icon: Smartphone,
    title: 'Pay bill online',
    body: 'Use SCNO, Aadhaar number or registered mobile on this portal or the legacy consumer site. View or download bills, consumption, payment history and receipts.',
    primary: { to: '/bill-fetch', label: 'Pay on this portal' },
    secondary: { href: 'https://www.apeasternpower.com/viewBillDetailsMain', label: 'Legacy bill desk (apeasternpower.com)' },
  },
  {
    icon: FileText,
    title: 'Understand your bill',
    body: 'Tariff components, charges and how to read your electricity bill — refer to the official consumer section.',
    secondary: { href: 'https://www.apeasternpower.com/customersPaymentUnderstandbill', label: 'Understand bill (official site)' },
  },
  {
    icon: Building2,
    title: 'Offline payment',
    body: 'Cash and cheque payments at APEPDCL section offices, authorised collection centres and designated banks as notified by the company.',
    secondary: { href: OFFICIAL_PORTAL, label: 'Consumer information' },
  },
  {
    icon: Landmark,
    title: 'EBPP & ECS',
    body: 'Electronic Bill Presentment and Payment through participating banks, and ECS / standing instructions for recurring debit from your bank account.',
    secondary: { href: OFFICIAL_PORTAL, label: 'More on apeasternpower.com' },
  },
  {
    icon: MapPin,
    title: 'ATP machines',
    body: 'Any-Time Payment (ATP) kiosks for quick bill payment at selected locations — availability is circle / division specific.',
    secondary: { href: OFFICIAL_PORTAL, label: 'Consumer pages' },
  },
  {
    icon: Banknote,
    title: 'ATM payment',
    body: 'Bill payment through bank ATM networks where enabled for APEPDCL — check with your bank for eligibility and limits.',
    secondary: { href: OFFICIAL_PORTAL, label: 'Official site' },
  },
];

function GatewayCard({ gateway, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(gateway.id)}
      className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
        selected
          ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-100'
          : 'border-neutral-200 bg-white hover:border-neutral-300'
      }`}
    >
      <span className="text-2xl w-8 text-center flex-shrink-0">{gateway.logo}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-neutral-900">{gateway.name}</span>
          {gateway.tag && <Badge variant="info" className="text-xs">{gateway.tag}</Badge>}
        </div>
        <p className="text-xs text-neutral-500 mt-0.5">{gateway.desc}</p>
      </div>
      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
        selected ? 'border-brand-600 bg-brand-600' : 'border-neutral-300'
      }`}>
        {selected && <div className="w-2 h-2 rounded-full bg-white" />}
      </div>
    </button>
  );
}

function PaymentOptionsOverview() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="bg-gradient-to-r from-brand-900 to-brand-800 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Link to="/" className="inline-flex items-center gap-1 text-brand-300 hover:text-white text-sm mb-4 transition-colors">
            <ChevronLeft size={14} /> Back to home
          </Link>
          <h1 className="text-3xl font-light text-white mb-2">Payment options</h1>
          <p className="text-brand-200 text-sm max-w-2xl">
            Same channels as published under <strong className="text-white">Customers → Payment Related</strong> on{' '}
            <a href={OFFICIAL_PORTAL} target="_blank" rel="noopener noreferrer" className="text-brand-100 underline underline-offset-2 hover:text-white">
              apeasternpower.com
            </a>
            . Use online payment here after fetching your bill, or use offline / banking options as listed on the official site.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <Card className="border-brand-200 bg-gradient-to-br from-brand-50 to-white">
          <CardBody className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Recommended</p>
              <h2 className="text-lg font-semibold text-neutral-900 mt-1">Pay online on this portal</h2>
              <p className="text-sm text-neutral-600 mt-2 max-w-xl">
                Fetch your bill with SCNO, Aadhaar or mobile, then choose a secure gateway (PayU, BillDesk, banks, etc.).
              </p>
            </div>
            <Link
              to="/bill-fetch"
              className={cn(
                'inline-flex items-center justify-center gap-2 font-medium rounded-xl shrink-0',
                'h-12 px-8 text-base border border-transparent bg-brand-600 text-white hover:bg-brand-700',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2',
              )}
            >
              <CreditCard size={18} aria-hidden />
              Go to bill fetch &amp; pay
            </Link>
          </CardBody>
        </Card>

        <div>
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">All payment channels</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {PAYMENT_CHANNELS.map(({ icon: Icon, title, body, primary, secondary }) => (
              <Card key={title}>
                <CardBody className="p-5 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-brand-600" aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
                      <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{body}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {primary && (
                      <Link
                        to={primary.to}
                        className={cn(
                          'inline-flex items-center justify-center h-8 px-3 text-xs font-medium rounded-lg border',
                          'bg-white text-brand-700 border-brand-600 hover:bg-brand-50',
                          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-1',
                        )}
                      >
                        {primary.label}
                      </Link>
                    )}
                    {secondary && (
                      <a
                        href={secondary.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700 py-1.5"
                      >
                        {secondary.label}
                        <ExternalLink size={12} aria-hidden />
                      </a>
                    )}
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-neutral-200 bg-white p-5 flex items-start gap-3">
            <Info size={18} className="text-brand-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-neutral-600 leading-relaxed">
              For the latest circulars, authorised bank lists and step-by-step guides, always refer to the{' '}
              <a href={OFFICIAL_PORTAL} className="text-brand-600 font-medium hover:underline" target="_blank" rel="noopener noreferrer">
                official APEPDCL website
              </a>
              .
            </p>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-brand-900 to-brand-800 p-5 text-white text-center">
            <Zap size={20} className="mx-auto mb-2 text-brand-300" aria-hidden />
            <p className="text-xs text-brand-300 mb-1">Payment &amp; billing helpline</p>
            <a href="tel:1912" className="text-2xl font-bold text-white">1912</a>
            <p className="text-xs text-brand-200 mt-2">Toll-free (24×7)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PaymentOptions() {
  const [searchParams] = useSearchParams();
  const scno = (searchParams.get('scno') || '').trim();
  const [billData, setBillData] = useState(null);
  const [loading, setLoading] = useState(!!scno);
  const [error, setError] = useState('');
  const [selectedGateway, setSelectedGateway] = useState('payu');
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    if (!scno) {
      setLoading(false);
      setBillData(null);
      setError('');
      return;
    }
    setLoading(true);
    setError('');
    axiosInstance.get(`/bill/fetch/${encodeURIComponent(scno)}`)
      .then(r => { if (r.data.success) setBillData(r.data.data); else setError(r.data.message || 'Bill not found'); })
      .catch(() => setError('Unable to load bill data.'))
      .finally(() => setLoading(false));
  }, [scno]);

  async function handlePayment() {
    if (!selectedGateway || !billData) return;
    setPaying(true);
    setError('');
    try {
      const totalAmt = parseFloat(billData.TOT_BILL_AMT) || 0;
      const rcAmt    = parseFloat(billData.RC_AMOUNT)    || 0;
      const acdAmt   = parseFloat(billData.ACDAMT)       || 0;
      const tempAmt  = parseFloat(billData.TEMP_AMT)     || 0;
      const res = await axiosInstance.post('/payment/initiate', { scno, gateway: selectedGateway, totalAmt, rcAmt, acdAmt, tempAmt });
      if (res.data.success && res.data.form) {
        const container = document.createElement('div');
        container.innerHTML = res.data.form;
        const form = container.querySelector('form');
        if (form) { document.body.appendChild(form); form.submit(); }
      } else {
        setError(res.data.message || 'Payment initiation failed.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Payment gateway error. Please try again.');
    } finally {
      setPaying(false);
    }
  }

  if (!scno) {
    return <PaymentOptionsOverview />;
  }

  const totalAmt   = billData ? parseFloat(billData.TOT_BILL_AMT) || 0 : 0;
  const rcAmt      = billData ? parseFloat(billData.RC_AMOUNT)    || 0 : 0;
  const acdAmt     = billData ? parseFloat(billData.ACDAMT)       || 0 : 0;
  const tempAmt    = billData ? parseFloat(billData.TEMP_AMT)     || 0 : 0;
  const billAmt    = totalAmt - rcAmt - acdAmt - tempAmt;
  const billStatus = billData?.STATUS || 'L';

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="bg-gradient-to-r from-brand-900 to-brand-800 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link to={`/bill-fetch?scno=${encodeURIComponent(scno)}`} className="inline-flex items-center gap-1 text-brand-300 hover:text-white text-sm mb-4 transition-colors">
            <ChevronLeft size={14} /> Back to Bill
          </Link>
          <h1 className="text-3xl font-light text-white mb-2">Select Payment Method</h1>
          <p className="text-brand-200 text-sm">Secure, encrypted payment processing</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 space-y-3">
              {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-16 rounded-xl" />)}
            </div>
            <div className="lg:col-span-2"><Skeleton className="h-64 rounded-xl" /></div>
          </div>
        ) : error && !billData ? (
          <div className="flex items-start gap-3 p-5 rounded-xl bg-danger-50 border border-danger-200 text-danger-700">
            <AlertTriangle size={18} className="flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Unable to load bill</p>
              <p className="text-sm mt-1">{error}</p>
              <div className="flex flex-wrap gap-3 mt-3">
                <Link to="/bill-fetch" className="text-sm text-brand-600 font-medium hover:underline">← Return to Bill Fetch</Link>
                <Link to="/payment-options" className="text-sm text-neutral-600 font-medium hover:underline">View all payment options</Link>
              </div>
            </div>
          </div>
        ) : billData ? (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Gateway list */}
            <div className="lg:col-span-3 space-y-4">
              <h2 className="text-lg font-semibold text-neutral-900">Choose Payment Gateway</h2>
              <div className="space-y-2.5">
                {GATEWAYS.map(gw => (
                  <GatewayCard key={gw.id} gateway={gw} selected={selectedGateway === gw.id} onSelect={setSelectedGateway} />
                ))}
              </div>

              {(billStatus === 'U') && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-warning-50 border border-warning-200">
                  <AlertTriangle size={16} className="text-warning-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-warning-800">
                    <strong>Full payment required.</strong> Your connection is under disconnection. Partial payments are not accepted.
                  </p>
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-danger-50 border border-danger-200 text-danger-700 text-sm">
                  <AlertTriangle size={15} /> {error}
                </div>
              )}

              <Button fullWidth size="lg" loading={paying} disabled={!selectedGateway || totalAmt <= 0} onClick={handlePayment} className="rounded-xl">
                {!paying && <Lock size={16} />}
                {paying ? 'Redirecting to gateway...' : `Pay Securely ${formatCurrency(totalAmt)}`}
              </Button>

              <div className="flex items-center justify-center gap-6 text-xs text-neutral-400">
                <span className="flex items-center gap-1"><Lock size={11} /> 256-bit SSL</span>
                <span className="flex items-center gap-1"><Shield size={11} /> PCI Compliant</span>
                <span className="flex items-center gap-1"><CheckCircle size={11} /> RBI Approved</span>
              </div>

              <p className="text-center text-xs text-neutral-500">
                <Link to="/payment-options" className="text-brand-600 hover:underline">Other ways to pay</Link>
                {' · '}
                <a href={OFFICIAL_PORTAL} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline inline-flex items-center gap-0.5">
                  Official consumer site <ExternalLink size={10} className="inline" aria-hidden />
                </a>
              </p>
            </div>

            {/* Summary */}
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader><CardTitle className="text-sm">Payment Summary</CardTitle></CardHeader>
                <CardBody className="space-y-3">
                  <div>
                    <p className="text-xs text-neutral-500">Consumer</p>
                    <p className="text-sm font-semibold text-neutral-900">{billData.NAME}</p>
                  </div>
                  <div>
                    <p className="text-xs text-neutral-500">SCNO</p>
                    <p className="text-sm font-mono font-semibold text-neutral-900">{billData.SCNO}</p>
                  </div>
                  <Badge variant={getStatusColor(billStatus)} dot>{getStatusLabel(billStatus)}</Badge>
                  <div className="border-t border-neutral-100 pt-3 space-y-1.5">
                    {billAmt > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-neutral-600">Current Bill</span>
                        <span className="font-medium">{formatCurrency(billAmt)}</span>
                      </div>
                    )}
                    {rcAmt > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-warning-600">Reconnection Charge</span>
                        <span className="font-medium text-warning-700">{formatCurrency(rcAmt)}</span>
                      </div>
                    )}
                    {acdAmt > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-warning-600">Security Deposit</span>
                        <span className="font-medium text-warning-700">{formatCurrency(acdAmt)}</span>
                      </div>
                    )}
                    {tempAmt > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-neutral-600">Temp Amount</span>
                        <span className="font-medium">{formatCurrency(tempAmt)}</span>
                      </div>
                    )}
                    <div className="flex justify-between pt-2 border-t border-neutral-200">
                      <span className="font-bold text-neutral-800">Total</span>
                      <span className="text-2xl font-bold text-brand-700">{formatCurrency(totalAmt)}</span>
                    </div>
                  </div>
                </CardBody>
              </Card>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-brand-50 border border-brand-100 text-xs text-brand-700">
                <Info size={13} className="flex-shrink-0 mt-0.5" />
                Receipts are sent to your registered mobile and email after successful payment.
              </div>

              <div className="p-4 rounded-xl bg-gradient-to-br from-brand-900 to-brand-800 text-white text-center">
                <Zap size={20} className="mx-auto mb-2 text-brand-300" />
                <p className="text-xs text-brand-300 mb-1">Payment Helpline</p>
                <a href="tel:1912" className="text-2xl font-bold text-white">1912</a>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
