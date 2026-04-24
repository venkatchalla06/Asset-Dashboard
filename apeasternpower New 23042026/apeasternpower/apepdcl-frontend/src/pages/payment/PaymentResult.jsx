import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle, XCircle, AlertTriangle, Download,
  RefreshCw, Home, CreditCard, ArrowRight, Shield,
  Clock, Receipt
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { formatCurrency, formatDate } from '../../lib/utils';

/*
  This page handles POST-payment redirects from all gateways.
  Gateways redirect the browser back to:
    /payment/result?status=success&txnid=...&amount=...&scno=...&gateway=payu
    /payment/result?status=failure&txnid=...&reason=...

  It also handles the receipt lookup via the encrypted receipt token
  returned from the backend response handler.
*/

const STATUS_UI = {
  success: {
    icon: CheckCircle,
    iconClass: 'text-success-600',
    bgClass: 'bg-success-100',
    title: 'Payment Successful!',
    subtitle: 'Your payment has been processed and a receipt has been generated.',
    badgeClass: 'bg-success-50 text-success-700 border-success-200',
  },
  failure: {
    icon: XCircle,
    iconClass: 'text-danger-600',
    bgClass: 'bg-danger-100',
    title: 'Payment Failed',
    subtitle: 'Your payment could not be processed. No amount has been deducted.',
    badgeClass: 'bg-danger-50 text-danger-700 border-danger-200',
  },
  pending: {
    icon: Clock,
    iconClass: 'text-warning-600',
    bgClass: 'bg-warning-100',
    title: 'Payment Pending',
    subtitle: 'Your payment is being verified. Please do not retry. Check status in 30 minutes.',
    badgeClass: 'bg-warning-50 text-warning-700 border-warning-200',
  },
};

const GATEWAY_LABELS = {
  payu: 'PayU Money', sbi: 'SBI ePay', paytm: 'Paytm',
  billdesk: 'BillDesk', federal: 'Federal Bank', phi: 'PhiCommerce', bob: 'Bank of Baroda',
};

function ReceiptRow({ label, value, mono }) {
  if (!value) return null;
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-neutral-100 last:border-0">
      <span className="text-sm text-neutral-500">{label}</span>
      <span className={`text-sm font-medium text-neutral-800 ${mono ? 'font-mono text-xs' : ''}`}>{value}</span>
    </div>
  );
}

export default function PaymentResult() {
  const [params] = useSearchParams();
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(false);

  const status    = params.get('status') || 'failure';
  const txnid     = params.get('txnid') || params.get('mihpayid') || params.get('clnt_txn_ref') || '';
  const amount    = params.get('amount') || params.get('txn_amount') || '';
  const scno      = params.get('scno') || params.get('udf1') || '';
  const gateway   = params.get('gateway') || '';
  const reason    = params.get('reason') || params.get('error_message') || '';
  const receiptToken = params.get('receipt') || '';

  const ui = STATUS_UI[status] || STATUS_UI.failure;
  const StatusIcon = ui.icon;

  // Fetch receipt details if success and txnid present
  useEffect(() => {
    if (status !== 'success' || !txnid) return;
    setLoading(true);
    axiosInstance.get(`/payment/receipt?txnid=${encodeURIComponent(txnid)}`)
      .then(r => { if (r.data.success) setReceipt(r.data.data); })
      .catch(() => {
        // Construct receipt from URL params if API unavailable
        if (txnid && amount) {
          setReceipt({
            txnid,
            amount: parseFloat(amount),
            scno,
            gateway: GATEWAY_LABELS[gateway] || gateway,
            date: new Date().toLocaleDateString('en-IN'),
            consumerName: params.get('firstname') || params.get('name') || '',
            receiptNo: receiptToken || `RCP-${txnid.slice(-8).toUpperCase()}`,
          });
        }
      })
      .finally(() => setLoading(false));
  }, [status, txnid]);

  function handleDownloadReceipt() {
    if (!receipt) return;
    const content = [
      '========================================',
      '        APEPDCL PAYMENT RECEIPT         ',
      '========================================',
      `Receipt No  : ${receipt.receiptNo || receipt.txnid}`,
      `Date        : ${receipt.date || new Date().toLocaleDateString('en-IN')}`,
      `Consumer    : ${receipt.consumerName || receipt.scno}`,
      `SCNO        : ${receipt.scno}`,
      `Amount Paid : ₹${parseFloat(receipt.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
      `Gateway     : ${receipt.gateway || 'Online Payment'}`,
      `Txn ID      : ${receipt.txnid}`,
      '========================================',
      'This is a system-generated receipt.',
      'For queries: 1912 | info@apeasternpower.com',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `APEPDCL_Receipt_${receipt.txnid}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg space-y-5">

        {/* Status card */}
        <Card className="overflow-hidden">
          <div className={`${status === 'success' ? 'bg-success-600' : status === 'pending' ? 'bg-warning-500' : 'bg-danger-600'} p-8 text-white text-center`}>
            <div className={`w-16 h-16 rounded-full ${ui.bgClass} flex items-center justify-center mx-auto mb-4`}>
              <StatusIcon size={32} className={ui.iconClass} />
            </div>
            <h1 className="text-xl font-semibold mb-1">{ui.title}</h1>
            <p className="text-sm opacity-80 max-w-sm mx-auto">{ui.subtitle}</p>
          </div>

          <CardBody className="space-y-0">
            {/* Transaction details */}
            {status === 'success' && (loading ? (
              <div className="py-6 text-center">
                <RefreshCw size={20} className="animate-spin text-neutral-400 mx-auto mb-2" />
                <p className="text-sm text-neutral-400">Fetching receipt…</p>
              </div>
            ) : receipt ? (
              <>
                {/* Amount highlight */}
                <div className="text-center py-5 border-b border-neutral-100">
                  <p className="text-xs text-neutral-400 mb-1">Amount Paid</p>
                  <p className="text-4xl font-bold text-success-600 tabular-nums">
                    {formatCurrency(receipt.amount)}
                  </p>
                </div>

                <div className="py-2">
                  <ReceiptRow label="Receipt No."     value={receipt.receiptNo || `RCP-${txnid.slice(-8).toUpperCase()}`} mono />
                  <ReceiptRow label="Transaction ID"  value={receipt.txnid}   mono />
                  <ReceiptRow label="SCNO"            value={receipt.scno || scno} />
                  <ReceiptRow label="Consumer Name"   value={receipt.consumerName} />
                  <ReceiptRow label="Payment Gateway" value={receipt.gateway || GATEWAY_LABELS[gateway] || gateway} />
                  <ReceiptRow label="Date & Time"     value={receipt.date || new Date().toLocaleString('en-IN')} />
                </div>

                <div className="pt-3 flex gap-3">
                  <button onClick={handleDownloadReceipt}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-neutral-200 hover:border-neutral-400 text-neutral-700 rounded-xl text-sm font-medium transition-colors">
                    <Download size={14} /> Download Receipt
                  </button>
                  {scno && (
                    <Link to={`/bill-fetch?scno=${scno}`}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-sm font-medium transition-colors">
                      <Receipt size={14} /> View Bill
                    </Link>
                  )}
                </div>
              </>
            ) : (
              <div className="py-5">
                {txnid && <ReceiptRow label="Transaction ID" value={txnid} mono />}
                {amount && <ReceiptRow label="Amount" value={formatCurrency(parseFloat(amount))} />}
                {scno   && <ReceiptRow label="SCNO"   value={scno} />}
              </div>
            ))}

            {/* Failure details */}
            {status === 'failure' && (
              <div className="py-4 space-y-0">
                {reason && (
                  <div className="mb-4 p-3 bg-danger-50 border border-danger-100 rounded-xl">
                    <p className="text-xs font-semibold text-danger-700 mb-0.5">Reason</p>
                    <p className="text-sm text-danger-600">{reason}</p>
                  </div>
                )}
                {txnid && <ReceiptRow label="Transaction Reference" value={txnid} mono />}
                {scno  && <ReceiptRow label="SCNO" value={scno} />}
                <div className="pt-4 flex items-start gap-3 p-3 bg-neutral-50 rounded-xl">
                  <Shield size={14} className="text-neutral-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    No amount has been deducted. If your account was debited, the amount will be
                    refunded within 5–7 working days. Call <strong>1912</strong> for assistance.
                  </p>
                </div>
              </div>
            )}

            {/* Pending details */}
            {status === 'pending' && (
              <div className="py-4 space-y-0">
                {txnid && <ReceiptRow label="Transaction Reference" value={txnid} mono />}
                {scno  && <ReceiptRow label="SCNO" value={scno} />}
                <div className="pt-3 p-3 bg-warning-50 border border-warning-100 rounded-xl">
                  <p className="text-xs text-warning-700 leading-relaxed">
                    Your payment is being processed. <strong>Do not retry the payment.</strong>{' '}
                    Check the status in 30 minutes on the bill fetch page or call 1912.
                  </p>
                </div>
              </div>
            )}
          </CardBody>
        </Card>

        {/* Action buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link to="/"
            className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-neutral-200 rounded-xl text-sm font-medium text-neutral-700 hover:border-neutral-400 transition-colors">
            <Home size={14} /> Home
          </Link>
          {status === 'failure' && scno ? (
            <Link to={`/payment-options?scno=${scno}`}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-sm font-semibold transition-colors sm:col-span-2">
              <CreditCard size={14} /> Retry Payment <ArrowRight size={13} />
            </Link>
          ) : (
            <Link to="/bill-fetch"
              className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-neutral-200 rounded-xl text-sm font-medium text-neutral-700 hover:border-neutral-400 transition-colors sm:col-span-2">
              <CreditCard size={14} /> View Bills
            </Link>
          )}
        </div>

        <p className="text-center text-xs text-neutral-400">
          For payment issues call <strong className="text-neutral-600">1912</strong> or email{' '}
          <a href="mailto:info@apeasternpower.com" className="text-brand-600">info@apeasternpower.com</a>
        </p>
      </div>
    </div>
  );
}
