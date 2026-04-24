import React, { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { TrendingUp, TrendingDown, Users, CreditCard, FileText, AlertTriangle } from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import { formatCurrency } from '../../lib/utils';

const MONTHLY_COLLECTIONS = [
  { month: 'May', lt: 42800000, ht: 18400000 },
  { month: 'Jun', lt: 45100000, ht: 19200000 },
  { month: 'Jul', lt: 38900000, ht: 17800000 },
  { month: 'Aug', lt: 51200000, ht: 22100000 },
  { month: 'Sep', lt: 48700000, ht: 20900000 },
  { month: 'Oct', lt: 43500000, ht: 18700000 },
  { month: 'Nov', lt: 46800000, ht: 19800000 },
  { month: 'Dec', lt: 52100000, ht: 23400000 },
];

const GATEWAY_DATA = [
  { name: 'PayU Money',   value: 38, color: '#1D6AB8' },
  { name: 'BillDesk',     value: 24, color: '#16A34A' },
  { name: 'SBI ePay',     value: 18, color: '#D97706' },
  { name: 'Paytm',        value: 12, color: '#7C3AED' },
  { name: 'Federal Bank', value: 5,  color: '#DC2626' },
  { name: 'Others',       value: 3,  color: '#6B7280' },
];

const COMPLAINT_TREND = [
  { month: 'Jul', registered: 1240, resolved: 1180 },
  { month: 'Aug', registered: 1580, resolved: 1420 },
  { month: 'Sep', registered: 1320, resolved: 1290 },
  { month: 'Oct', registered: 980,  resolved: 970  },
  { month: 'Nov', registered: 1140, resolved: 1100 },
  { month: 'Dec', registered: 1380, resolved: 1240 },
];

const KPI = [
  { label: 'Total Collections (Dec)', value: '₹7.55 Cr', trend: '+12%', up: true,  icon: CreditCard,    color: 'text-brand-600 bg-brand-50' },
  { label: 'Active Consumers',        value: '4,82,310',  trend: '+2.1%', up: true,  icon: Users,         color: 'text-success-600 bg-success-50' },
  { label: 'Pending Complaints',      value: '140',        trend: '-28%', up: true,  icon: AlertTriangle, color: 'text-warning-600 bg-warning-50' },
  { label: 'Bills Generated (Dec)',   value: '4,71,840',  trend: '+3.4%', up: true,  icon: FileText,      color: 'text-neutral-600 bg-neutral-100' },
];

export default function AdminAnalytics() {
  const [range, setRange] = useState('8m');

  return (
    <div className="p-6 space-y-6">

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-neutral-900">Analytics Overview</h2>
          <p className="text-xs text-neutral-500 mt-0.5">Revenue, collections, and operational metrics</p>
        </div>
        <div className="flex gap-2">
          {['3m', '6m', '8m', '1y'].map(r => (
            <button key={r} onClick={() => setRange(r)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                range === r ? 'bg-brand-700 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}>{r}</button>
          ))}
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {KPI.map(({ label, value, trend, up, icon: Icon, color }) => (
          <Card key={label}>
            <CardBody className="flex items-start gap-3 py-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                <Icon size={18} />
              </div>
              <div>
                <p className="text-xs text-neutral-400">{label}</p>
                <p className="text-lg font-bold text-neutral-900 tabular-nums">{value}</p>
                <div className={`flex items-center gap-1 text-xs font-medium mt-0.5 ${up ? 'text-success-600' : 'text-danger-600'}`}>
                  {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                  {trend} vs last month
                </div>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* Collections chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Collections (LT vs HT)</CardTitle>
            <p className="text-xs text-neutral-500 mt-0.5">Revenue in crores (₹)</p>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={MONTHLY_COLLECTIONS} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false}
                  tickFormatter={v => `₹${(v / 10000000).toFixed(1)}Cr`} />
                <Tooltip formatter={(v, name) => [`₹${(v / 10000000).toFixed(2)} Cr`, name === 'lt' ? 'LT' : 'HT']}
                  contentStyle={{ borderRadius: 8, fontSize: 12, border: '1px solid #E5E7EB' }} />
                <Legend formatter={v => v === 'lt' ? 'LT Consumers' : 'HT Consumers'} wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="lt" fill="#1D6AB8" radius={[4, 4, 0, 0]} maxBarSize={28} />
                <Bar dataKey="ht" fill="#D97706" radius={[4, 4, 0, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        {/* Gateway pie */}
        <Card>
          <CardHeader><CardTitle>Payment Gateway Split</CardTitle></CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={GATEWAY_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={80}
                  dataKey="value" paddingAngle={2}>
                  {GATEWAY_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={v => [`${v}%`, 'Share']}
                  contentStyle={{ borderRadius: 8, fontSize: 12, border: '1px solid #E5E7EB' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {GATEWAY_DATA.map(({ name, value, color }) => (
                <div key={name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: color }} />
                    <span className="text-neutral-600">{name}</span>
                  </div>
                  <span className="font-medium text-neutral-800">{value}%</span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Complaint trend */}
      <Card>
        <CardHeader>
          <CardTitle>Complaint Resolution Trend</CardTitle>
          <p className="text-xs text-neutral-500 mt-0.5">Registered vs resolved per month</p>
        </CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={COMPLAINT_TREND} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12, border: '1px solid #E5E7EB' }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="registered" stroke="#DC2626" strokeWidth={2} dot={false} name="Registered" activeDot={{ r: 4 }} />
              <Line type="monotone" dataKey="resolved"   stroke="#16A34A" strokeWidth={2} dot={false} name="Resolved"   activeDot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>
    </div>
  );
}
