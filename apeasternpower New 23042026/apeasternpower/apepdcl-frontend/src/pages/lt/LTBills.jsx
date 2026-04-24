import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  FileText, Download, CreditCard, Search, CheckCircle,
  AlertTriangle, Calendar, RefreshCw, ChevronDown, Filter
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Skeleton } from '../../components/ui/Skeleton';
import { formatCurrency, formatDate, getStatusColor, getStatusLabel } from '../../lib/utils';

export default function LTBills() {
  const [searchParams] = useSearchParams();
  const scno = searchParams.get('scno') || '';

  const [bills, setBills]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState('');
  const [filter, setFilter]   = useState('all');
  const [error, setError]     = useState('');

  async function downloadPdf(path, fallback) {
    if (!scno) return;
    const res = await axiosInstance.get(`${path}?scno=${encodeURIComponent(scno)}&years=6`, { responseType: 'blob' });
    const blob = new Blob([res.data], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fallback;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  }

  useEffect(() => {
    setLoading(true);
    setError('');
    axiosInstance.get('/lt/bill-history', { params: scno ? { scno } : {} })
      .then(r => {
        if (r.data.success && Array.isArray(r.data.data)) {
          // Map Oracle column names to UI-friendly field names
          setBills(r.data.data.map(row => ({
            billNo: `LT/${row.BLISSUE_DT || ''}`,
            billDate: row.BLISSUE_DT || '',
            dueDate: row.BILL_DUE_DATE || '',
            amount: parseFloat(row.BILL_AMOUNT) || 0,
            status: 'L',
            units: parseFloat(row.BILL_UNITS) || 0,
            paid: parseFloat(row.BILL_COLLECTION_AMT || 0) > 0,
            paidOn: row.BILL_COLLECTION_DATE || '',
            collectionAmt: parseFloat(row.BILL_COLLECTION_AMT) || 0,
            arrears: parseFloat(row.ARR_DUE) || 0,
          })));
        } else {
          setBills([]);
        }
      })
      .catch(err => {
        setError('Unable to load bill history. Please try again.');
        setBills([]);
      })
      .finally(() => setLoading(false));
  }, [scno]);

  const visible = bills
    .filter(b => filter === 'all' || (filter === 'paid' ? b.paid : !b.paid))
    .filter(b => !search || (b.billNo || '').toLowerCase().includes(search.toLowerCase()));

  const totalDue = bills.filter(b => !b.paid).reduce((s, b) => s + b.amount, 0);
  const lastPaid = bills.find(b => b.paid);

  return (
    <div className="p-6 space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Amount Due',     value: formatCurrency(totalDue),                  color: totalDue > 0 ? 'text-danger-600 bg-danger-50' : 'text-success-600 bg-success-50', icon: totalDue > 0 ? AlertTriangle : CheckCircle },
          { label: 'Last Payment',   value: lastPaid ? formatCurrency(lastPaid.amount) : '—', color: 'text-success-600 bg-success-50', icon: CheckCircle },
          { label: 'Latest Bill',    value: bills[0] ? formatDate(bills[0].billDate) : '—',   color: 'text-brand-600 bg-brand-50',    icon: Calendar },
          { label: 'Bills on Record', value: `${bills.length}`,                        color: 'text-neutral-600 bg-neutral-100', icon: FileText },
        ].map(({ label, value, color, icon: Icon }) => (
          <Card key={label}>
            <CardBody className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                <Icon size={18} />
              </div>
              <div>
                <p className="text-xs text-neutral-400">{label}</p>
                <p className="text-sm font-semibold text-neutral-900 tabular-nums">{value}</p>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* Error state */}
      {error && (
        <div className="flex items-center gap-3 p-4 bg-danger-50 border border-danger-200 rounded-xl text-danger-700 text-sm">
          <AlertTriangle size={16} className="flex-shrink-0" /> {error}
        </div>
      )}

      {/* Table */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <CardTitle>Bill History{scno ? ` — ${scno}` : ''}</CardTitle>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => downloadPdf('/bill/history/export/pdf', `bill-statement-${scno || 'consumer'}.pdf`).catch(() => {})}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-brand-50 text-brand-700 hover:bg-brand-100"
            >
              Download Latest Bill PDF
            </button>
            <button
              type="button"
              onClick={() => downloadPdf('/bill/history/export/statement-pack', `statement-pack-${scno || 'consumer'}.pdf`).catch(() => {})}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-warning-50 text-warning-700 hover:bg-warning-100"
            >
              Download Statement Pack
            </button>
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search…"
                className="pl-8 pr-3 h-9 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 w-36" />
            </div>
            {['all', 'pending', 'paid'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                  filter === f ? 'bg-brand-600 text-white' : 'bg-white border border-neutral-200 text-neutral-600 hover:border-neutral-400'
                }`}>
                {f}
              </button>
            ))}
          </div>
        </CardHeader>
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-5 space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-100 bg-neutral-50">
                  {['Bill Date', 'Amount', 'Due Date', 'Collection', 'Arrears', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide text-neutral-400">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((bill, idx) => (
                  <tr key={idx} className="border-b border-neutral-50 hover:bg-neutral-50 transition-colors">
                    <td className="px-5 py-3.5 text-neutral-600 text-xs">{formatDate(bill.billDate)}</td>
                    <td className="px-5 py-3.5 font-semibold text-neutral-900 tabular-nums">{formatCurrency(bill.amount)}</td>
                    <td className="px-5 py-3.5 text-neutral-600 text-xs">{formatDate(bill.dueDate)}</td>
                    <td className="px-5 py-3.5 text-neutral-600 tabular-nums">{formatCurrency(bill.collectionAmt)}</td>
                    <td className="px-5 py-3.5 text-neutral-600 tabular-nums">{formatCurrency(bill.arrears)}</td>
                    <td className="px-5 py-3.5">
                      {!bill.paid
                        ? <Badge variant="danger" dot>Pending</Badge>
                        : <Badge variant="success" dot>Paid</Badge>}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        {!bill.paid && (
                          <Link to={`/payment-options?scno=${scno}`}
                            className="flex items-center gap-1 px-2.5 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-xs font-medium transition-colors">
                            <CreditCard size={11} /> Pay
                          </Link>
                        )}
                        <button className="p-1.5 rounded-lg border border-neutral-200 text-neutral-400 hover:text-neutral-600 hover:border-neutral-400 transition-colors">
                          <Download size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-12 text-center text-neutral-400">
                      <FileText size={28} className="mx-auto mb-2 opacity-30" />
                      No bills found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </Card>
    </div>
  );
}
