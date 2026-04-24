import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, Download, CreditCard, Search, Filter,
  ChevronRight, CheckCircle, Clock, AlertTriangle,
  RefreshCw, Calendar
} from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Skeleton } from '../../components/ui/Skeleton';
import { formatCurrency, formatDate, getStatusColor, getStatusLabel } from '../../lib/utils';

const MOCK_BILLS = [
  { billNo: 'HT/2025/DEC/001', billDate: '2025-12-25', dueDate: '2026-01-10', amount: 284500, status: 'L', units: 50300, demand: 334, paid: false },
  { billNo: 'HT/2025/NOV/001', billDate: '2025-11-25', dueDate: '2025-12-10', amount: 268000, status: 'L', units: 46100, demand: 307, paid: true,  paidOn: '2025-12-05' },
  { billNo: 'HT/2025/OCT/001', billDate: '2025-10-25', dueDate: '2025-11-10', amount: 251200, status: 'L', units: 47600, demand: 316, paid: true,  paidOn: '2025-11-08' },
  { billNo: 'HT/2025/SEP/001', billDate: '2025-09-25', dueDate: '2025-10-10', amount: 273800, status: 'L', units: 51200, demand: 340, paid: true,  paidOn: '2025-10-07' },
  { billNo: 'HT/2025/AUG/001', billDate: '2025-08-25', dueDate: '2025-09-10', amount: 295100, status: 'L', units: 55400, demand: 368, paid: true,  paidOn: '2025-09-06' },
  { billNo: 'HT/2025/JUL/001', billDate: '2025-07-25', dueDate: '2025-08-10', amount: 262400, status: 'L', units: 49800, demand: 331, paid: true,  paidOn: '2025-08-09' },
];

function BillRow({ bill, onDownload }) {
  const isPending = !bill.paid;
  return (
    <tr className="border-b border-neutral-50 hover:bg-neutral-50 transition-colors">
      <td className="px-5 py-4">
        <p className="text-sm font-mono text-neutral-800">{bill.billNo}</p>
        <p className="text-xs text-neutral-400 mt-0.5">{formatDate(bill.billDate)}</p>
      </td>
      <td className="px-5 py-4">
        <p className="text-sm font-semibold text-neutral-900 tabular-nums">{formatCurrency(bill.amount)}</p>
      </td>
      <td className="px-5 py-4 text-sm text-neutral-600 tabular-nums">
        {bill.units.toLocaleString('en-IN')} kWh
      </td>
      <td className="px-5 py-4 text-sm text-neutral-600">{bill.demand} kW</td>
      <td className="px-5 py-4">
        <p className={`text-xs ${isPending ? 'text-danger-600 font-semibold' : 'text-neutral-400'}`}>
          {isPending ? `Due ${formatDate(bill.dueDate)}` : `Paid ${formatDate(bill.paidOn)}`}
        </p>
      </td>
      <td className="px-5 py-4">
        {isPending
          ? <Badge variant="danger" dot>Pending</Badge>
          : <Badge variant="success" dot>Paid</Badge>
        }
      </td>
      <td className="px-5 py-4">
        <div className="flex items-center gap-2">
          {isPending && (
            <Link to={`/payment-options?scno=HT001234`}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-neutral-900 hover:bg-neutral-700 text-white rounded-lg text-xs font-medium transition-colors">
              <CreditCard size={12} /> Pay
            </Link>
          )}
          <button onClick={() => onDownload(bill)}
            className="p-1.5 rounded-lg border border-neutral-200 text-neutral-400 hover:text-neutral-600 hover:border-neutral-400 transition-colors">
            <Download size={14} />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default function HTBills() {
  const [bills, setBills]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [filter, setFilter]     = useState('all'); // all | paid | pending

  useEffect(() => {
    axiosInstance.get('/ht/view-bill')
      .then(r => {
        if (r.data.success && r.data.data) {
          // The HT endpoint returns bill details + payment/consumption data
          const bd = r.data.data.billDetails;
          const pcd = r.data.data.payAndConsDetails || [];
          // Map to bill row format
          const mapped = pcd.map((row, idx) => ({
            billNo: `HT/${row.BILL_YEAR || ''}`,
            billDate: row.BILL_YEAR || '',
            dueDate: '',
            amount: parseFloat(row.DEMAND) || 0,
            status: 'L',
            units: parseFloat(row.BILL_UNITS) || 0,
            demand: parseFloat(row.DEMAND) || 0,
            paid: idx > 0,
            paidOn: '',
          }));
          setBills(mapped.length > 0 ? mapped : MOCK_BILLS);
        } else {
          setBills(MOCK_BILLS);
        }
      })
      .catch(() => setBills(MOCK_BILLS))
      .finally(() => setLoading(false));
  }, []);

  function handleDownload(bill) {
    alert(`Downloading bill ${bill.billNo}…`);
  }

  const visible = bills
    .filter(b => filter === 'all' || (filter === 'paid' ? b.paid : !b.paid))
    .filter(b => !search || b.billNo.toLowerCase().includes(search.toLowerCase()));

  const totalDue = bills.filter(b => !b.paid).reduce((s, b) => s + b.amount, 0);
  const lastPaid = bills.find(b => b.paid);

  return (
    <div className="p-6 space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Due',    value: formatCurrency(totalDue),    icon: AlertTriangle, color: totalDue > 0 ? 'text-danger-600 bg-danger-50' : 'text-success-600 bg-success-50' },
          { label: 'Last Payment', value: lastPaid ? formatCurrency(lastPaid.amount) : '—', icon: CheckCircle, color: 'text-success-600 bg-success-50' },
          { label: 'Last Bill Date', value: bills[0] ? formatDate(bills[0].billDate) : '—', icon: Calendar, color: 'text-brand-600 bg-brand-50' },
          { label: 'Bills on Record', value: `${bills.length} bills`, icon: FileText, color: 'text-neutral-600 bg-neutral-100' },
        ].map(({ label, value, icon: Icon, color }) => (
          <Card key={label}>
            <CardBody className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                <Icon size={18} />
              </div>
              <div>
                <p className="text-xs text-neutral-400">{label}</p>
                <p className="text-sm font-semibold text-neutral-900">{value}</p>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* Bills table */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <CardTitle>Billing History</CardTitle>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search bill no…"
                className="pl-8 pr-3 h-9 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 w-44" />
            </div>
            {['all', 'pending', 'paid'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                  filter === f ? 'bg-neutral-900 text-white' : 'bg-white border border-neutral-200 text-neutral-600 hover:border-neutral-400'
                }`}>
                {f}
              </button>
            ))}
          </div>
        </CardHeader>
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-5 space-y-3">
              {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-100 bg-neutral-50">
                  {['Bill No.', 'Amount', 'Units', 'Max Demand', 'Due / Paid', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide text-neutral-400">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map(bill => (
                  <BillRow key={bill.billNo} bill={bill} onDownload={handleDownload} />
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
