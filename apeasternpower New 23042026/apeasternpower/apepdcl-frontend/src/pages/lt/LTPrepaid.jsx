import React, { useState, useEffect } from 'react';
import { Zap, CreditCard, History, RefreshCw, CheckCircle, AlertTriangle, TrendingDown } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { formatCurrency, formatDate } from '../../lib/utils';



const QUICK_AMOUNTS = [500, 1000, 2000, 5000];

export default function LTPrepaid() {
  const user = (() => { try { return JSON.parse(localStorage.getItem('apepdcl_user')); } catch { return null; } })();
  const scno = user?.scno || '';

  const [balance, setBalance]   = useState(null);
  const [history, setHistory]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [amount, setAmount]     = useState('');
  const [topping, setTopping]   = useState(false);
  const [success, setSuccess]   = useState('');
  const [error, setError]       = useState('');

  useEffect(() => {
    Promise.all([
      axiosInstance.get('/lt/prepaid-details', { params: { scno } }).catch(() => null),
      axiosInstance.get('/lt/prepaid-history', { params: { scno } }).catch(() => null),
    ]).then(([balRes, histRes]) => {
      if (balRes?.data?.success && balRes.data.data) {
        const d = balRes.data.data;
        setBalance(d.balance || { balance: 0, units: 0, lowAlert: false });
      } else {
        setBalance({ balance: 0, units: 0, lowAlert: false });
      }
      if (histRes?.data?.success && Array.isArray(histRes.data.data)) {
        setHistory(histRes.data.data.map(row => ({
          txnId: row.TRANSACTION_ID || row.txnId || '',
          date: row.TOPUP_DATE || row.date || '',
          amount: parseFloat(row.AMOUNT || row.amount) || 0,
          units: 0,
          status: (row.RECORD_STATUS === 'ACTIVE') ? 'success' : 'failed',
          balance: 0,
        })));
      } else {
        setHistory([]);
      }
    }).finally(() => setLoading(false));
  }, [scno]);

  async function handleTopup(e) {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!amt || amt < 100) { setError('Minimum top-up amount is ₹100.'); return; }
    setTopping(true); setError(''); setSuccess('');
    try {
      const r = await axiosInstance.post('/prepaid/topup', { scno, amount: amt });
      if (r.data.success) {
        setSuccess(`Top-up of ${formatCurrency(amt)} successful! New balance: ${formatCurrency((balance?.balance || 0) + amt)}`);
        setBalance(b => ({ ...b, balance: (b?.balance || 0) + amt }));
        setAmount('');
      } else { setError(r.data.message || 'Top-up failed.'); }
    } catch { setError('Top-up failed. Try again or use payment gateway.'); }
    setTopping(false);
  }

  const isLow = balance && balance.balance < 200;

  return (
    <div className="p-6 space-y-6">

      <div>
        <h2 className="text-base font-semibold text-neutral-900">Prepaid Meter</h2>
        <p className="text-xs text-neutral-500 mt-0.5">Manage your prepaid balance and top-up history</p>
      </div>

      {/* Balance card */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className={isLow ? 'border-warning-300' : ''}>
          <CardBody className="text-center py-6">
            {loading ? (
              <div className="h-14 bg-neutral-100 rounded animate-pulse" />
            ) : (
              <>
                <p className="text-xs text-neutral-400 mb-1">Current Balance</p>
                <p className={`text-3xl font-bold tabular-nums ${isLow ? 'text-warning-600' : 'text-neutral-900'}`}>
                  {formatCurrency(balance?.balance || 0)}
                </p>
                {isLow && (
                  <div className="flex items-center justify-center gap-1 text-xs text-warning-600 mt-1">
                    <AlertTriangle size={11} /> Low balance — top up soon
                  </div>
                )}
              </>
            )}
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center py-6">
            <p className="text-xs text-neutral-400 mb-1">Available Units</p>
            <p className="text-3xl font-bold text-neutral-900">{loading ? '—' : `${balance?.units || 0} kWh`}</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center py-6">
            <p className="text-xs text-neutral-400 mb-1">SCNO</p>
            <p className="text-lg font-bold text-brand-700 font-mono">{scno || '—'}</p>
            <Badge variant="success" dot className="mt-1">Prepaid Active</Badge>
          </CardBody>
        </Card>
      </div>

      {/* Top-up */}
      <Card>
        <CardHeader><CardTitle>Top-Up Balance</CardTitle></CardHeader>
        <CardBody>
          {success && (
            <div className="flex items-center gap-2 mb-4 p-3 bg-success-50 border border-success-200 rounded-xl text-success-700 text-sm">
              <CheckCircle size={14} /> {success}
            </div>
          )}

          {/* Quick amounts */}
          <div className="flex gap-2 flex-wrap mb-4">
            {QUICK_AMOUNTS.map(a => (
              <button key={a} onClick={() => setAmount(a.toString())}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${
                  amount === a.toString()
                    ? 'border-brand-600 bg-brand-50 text-brand-700'
                    : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'
                }`}>
                {formatCurrency(a)}
              </button>
            ))}
          </div>

          <form onSubmit={handleTopup} className="flex gap-3">
            <div className="relative flex-1 max-w-xs">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-sm">₹</span>
              <input type="number" value={amount} onChange={e => setAmount(e.target.value)}
                placeholder="Enter amount"
                min={100}
                className="w-full pl-7 pr-3 h-10 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
            </div>
            <button type="submit" disabled={topping}
              className="flex items-center gap-2 px-5 py-2.5 bg-brand-700 hover:bg-brand-800 disabled:opacity-50 text-white text-sm font-medium rounded-xl transition-colors">
              {topping ? <RefreshCw size={14} className="animate-spin" /> : <CreditCard size={14} />}
              {topping ? 'Processing…' : 'Top Up'}
            </button>
          </form>
          {error && <p className="text-xs text-danger-600 mt-2">{error}</p>}
          <p className="text-xs text-neutral-400 mt-3">Minimum top-up: ₹100 · Payments are processed instantly via payment gateway</p>
        </CardBody>
      </Card>

      {/* History */}
      <Card>
        <CardHeader><CardTitle>Top-Up History</CardTitle></CardHeader>
        <CardBody className="p-0">
          {loading ? (
            <div className="p-6 space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="h-10 bg-neutral-100 rounded animate-pulse" />)}</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-100">
                  {['Transaction ID', 'Date', 'Amount', 'Units Added', 'Balance After', 'Status'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-medium text-neutral-500 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-50">
                {history.map(t => (
                  <tr key={t.txnId} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-5 py-3.5 font-mono text-xs text-brand-700 font-medium">{t.txnId}</td>
                    <td className="px-5 py-3.5 text-neutral-500">{formatDate(t.date)}</td>
                    <td className="px-5 py-3.5 font-semibold text-neutral-900 tabular-nums">{formatCurrency(t.amount)}</td>
                    <td className="px-5 py-3.5 text-neutral-700">{t.units} kWh</td>
                    <td className="px-5 py-3.5 text-neutral-700 tabular-nums">{formatCurrency(t.balance)}</td>
                    <td className="px-5 py-3.5">
                      <Badge variant={t.status === 'success' ? 'success' : 'danger'} dot>
                        {t.status === 'success' ? 'Success' : 'Failed'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
