import React, { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, ReferenceLine
} from 'recharts';
import { TrendingUp, TrendingDown, Zap, Activity, Calendar, Download } from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const MONTHLY_DATA = [
  { month: 'Jan', units: 51200, demand: 340, pf: 0.93, cost: 268000 },
  { month: 'Feb', units: 48100, demand: 320, pf: 0.94, cost: 251800 },
  { month: 'Mar', units: 49500, demand: 328, pf: 0.92, cost: 258900 },
  { month: 'Apr', units: 53200, demand: 354, pf: 0.94, cost: 278400 },
  { month: 'May', units: 48200, demand: 320, pf: 0.93, cost: 252300 },
  { month: 'Jun', units: 52100, demand: 345, pf: 0.95, cost: 272600 },
  { month: 'Jul', units: 49800, demand: 331, pf: 0.94, cost: 260500 },
  { month: 'Aug', units: 55400, demand: 368, pf: 0.93, cost: 295100 },
  { month: 'Sep', units: 51200, demand: 340, pf: 0.94, cost: 273800 },
  { month: 'Oct', units: 47600, demand: 316, pf: 0.95, cost: 251200 },
  { month: 'Nov', units: 46100, demand: 307, pf: 0.94, cost: 241200 },
  { month: 'Dec', units: 50300, demand: 334, pf: 0.94, cost: 284500 },
];

const HOURLY_DATA = [
  { time: '00:00', kw: 280 }, { time: '02:00', kw: 265 }, { time: '04:00', kw: 255 },
  { time: '06:00', kw: 270 }, { time: '08:00', kw: 310 }, { time: '10:00', kw: 342 },
  { time: '12:00', kw: 355 }, { time: '14:00', kw: 362 }, { time: '16:00', kw: 370 },
  { time: '18:00', kw: 358 }, { time: '20:00', kw: 340 }, { time: '22:00', kw: 305 },
  { time: '23:59', kw: 290 },
];

const TABS = ['Monthly Units', 'Max Demand', 'Power Factor', 'Cost Trend'];

const tooltipStyle = { borderRadius: 8, fontSize: 12, border: '1px solid #E5E7EB', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' };

function KPICard({ label, value, unit, icon: Icon, trend, trendValue, color }) {
  const colorMap = {
    brand: 'bg-brand-50 text-brand-600',
    success: 'bg-success-50 text-success-600',
    warning: 'bg-warning-50 text-warning-600',
    neutral: 'bg-neutral-100 text-neutral-600',
  };
  return (
    <Card>
      <CardBody className="flex items-start justify-between">
        <div>
          <p className="text-xs text-neutral-400 mb-1">{label}</p>
          <p className="text-2xl font-bold text-neutral-900 tabular-nums">
            {value}<span className="text-sm font-normal text-neutral-400 ml-1">{unit}</span>
          </p>
          {trendValue && (
            <div className="flex items-center gap-1 mt-1">
              {trend === 'up' ? <TrendingUp size={12} className="text-danger-500" /> : <TrendingDown size={12} className="text-success-500" />}
              <span className={`text-xs font-medium ${trend === 'up' ? 'text-danger-500' : 'text-success-500'}`}>{trendValue}</span>
            </div>
          )}
        </div>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colorMap[color] || colorMap.neutral}`}>
          <Icon size={18} />
        </div>
      </CardBody>
    </Card>
  );
}

export default function HTConsumption() {
  const [tab, setTab] = useState(0);
  const [period, setPeriod] = useState('12m');

  const displayData = period === '6m' ? MONTHLY_DATA.slice(-6) : MONTHLY_DATA;
  const avgUnits = Math.round(displayData.reduce((s, d) => s + d.units, 0) / displayData.length);
  const avgDemand = Math.round(displayData.reduce((s, d) => s + d.demand, 0) / displayData.length);
  const avgPF = (displayData.reduce((s, d) => s + d.pf, 0) / displayData.length).toFixed(3);
  const lastMonth = MONTHLY_DATA[MONTHLY_DATA.length - 1];
  const prevMonth = MONTHLY_DATA[MONTHLY_DATA.length - 2];
  const unitsTrend = ((lastMonth.units - prevMonth.units) / prevMonth.units * 100).toFixed(1);

  return (
    <div className="p-6 space-y-6">

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard label="Avg Monthly Units" value={avgUnits.toLocaleString('en-IN')} unit="kWh"
          icon={Zap} color="brand" trend={unitsTrend > 0 ? 'up' : 'down'} trendValue={`${Math.abs(unitsTrend)}% vs prev`} />
        <KPICard label="Avg Max Demand" value={avgDemand} unit="kW"
          icon={Activity} color="warning" />
        <KPICard label="Avg Power Factor" value={avgPF} unit=""
          icon={TrendingUp} color="success" trendValue={parseFloat(avgPF) >= 0.90 ? 'Good' : 'Low'} trend={parseFloat(avgPF) >= 0.90 ? 'down' : 'up'} />
        <KPICard label="Sanctioned Demand" value="500" unit="kW"
          icon={Calendar} color="neutral" trendValue={`${((avgDemand / 500) * 100).toFixed(0)}% utilised`} />
      </div>

      {/* Main chart card */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle>Consumption Analytics</CardTitle>
            <p className="text-xs text-neutral-500 mt-0.5">Historical data for your HT connection</p>
          </div>
          <div className="flex items-center gap-2">
            {['6m', '12m'].map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  period === p ? 'bg-neutral-900 text-white' : 'bg-white border border-neutral-200 text-neutral-600 hover:border-neutral-400'
                }`}>
                {p === '6m' ? '6 Months' : '12 Months'}
              </button>
            ))}
            <button className="p-1.5 rounded-lg border border-neutral-200 text-neutral-400 hover:text-neutral-600 transition-colors">
              <Download size={14} />
            </button>
          </div>
        </CardHeader>
        <CardBody>
          {/* Tabs */}
          <div className="flex gap-1 mb-5 border-b border-neutral-100 -mx-5 px-5 pb-0">
            {TABS.map((t, i) => (
              <button key={t} onClick={() => setTab(i)}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px ${
                  tab === i ? 'border-brand-600 text-brand-600' : 'border-transparent text-neutral-500 hover:text-neutral-700'
                }`}>
                {t}
              </button>
            ))}
          </div>

          <ResponsiveContainer width="100%" height={260}>
            {tab === 0 ? (
              <BarChart data={displayData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false}
                  tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip contentStyle={tooltipStyle} formatter={v => [`${v.toLocaleString('en-IN')} kWh`, 'Units']} />
                <ReferenceLine y={avgUnits} stroke="#1D6AB8" strokeDasharray="4 4" label={{ value: 'Avg', fontSize: 10, fill: '#1D6AB8' }} />
                <Bar dataKey="units" fill="#1D6AB8" radius={[4, 4, 0, 0]} maxBarSize={36} />
              </BarChart>
            ) : tab === 1 ? (
              <LineChart data={displayData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false}
                  tickFormatter={v => `${v} kW`} domain={[250, 400]} />
                <Tooltip contentStyle={tooltipStyle} formatter={v => [`${v} kW`, 'Max Demand']} />
                <ReferenceLine y={500} stroke="#DC2626" strokeDasharray="4 4" label={{ value: 'Sanctioned 500kW', fontSize: 10, fill: '#DC2626' }} />
                <Line type="monotone" dataKey="demand" stroke="#D97706" strokeWidth={2.5}
                  dot={{ fill: '#D97706', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            ) : tab === 2 ? (
              <LineChart data={displayData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false}
                  domain={[0.85, 1.0]} tickFormatter={v => v.toFixed(2)} />
                <Tooltip contentStyle={tooltipStyle} formatter={v => [v.toFixed(3), 'Power Factor']} />
                <ReferenceLine y={0.90} stroke="#16A34A" strokeDasharray="4 4" label={{ value: 'Min 0.90', fontSize: 10, fill: '#16A34A' }} />
                <Line type="monotone" dataKey="pf" stroke="#16A34A" strokeWidth={2.5}
                  dot={{ fill: '#16A34A', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            ) : (
              <BarChart data={displayData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false}
                  tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip contentStyle={tooltipStyle}
                  formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Bill Amount']} />
                <Bar dataKey="cost" fill="#0F2744" radius={[4, 4, 0, 0]} maxBarSize={36} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </CardBody>
      </Card>

      {/* Today's demand curve */}
      <Card>
        <CardHeader className="flex items-center justify-between">
          <div>
            <CardTitle>Today's Demand Curve</CardTitle>
            <p className="text-xs text-neutral-500 mt-0.5">Hourly kW demand from smart meter</p>
          </div>
          <Badge variant="success" dot>Live</Badge>
        </CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={HOURLY_DATA} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false}
                tickFormatter={v => `${v}kW`} domain={[200, 420]} />
              <Tooltip contentStyle={tooltipStyle} formatter={v => [`${v} kW`, 'Demand']} />
              <ReferenceLine y={500} stroke="#DC2626" strokeDasharray="3 3"
                label={{ value: 'Contract Demand', fontSize: 10, fill: '#DC2626' }} />
              <Line type="monotone" dataKey="kw" stroke="#D97706" strokeWidth={2.5}
                dot={false} activeDot={{ r: 5, fill: '#D97706' }} />
            </LineChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      {/* Monthly data table */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Data Table</CardTitle>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-100 bg-neutral-50">
                {['Month', 'Units (kWh)', 'Max Demand (kW)', 'Power Factor', 'Bill Amount', 'PF Status'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide text-neutral-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...MONTHLY_DATA].reverse().map(row => (
                <tr key={row.month} className="border-b border-neutral-50 hover:bg-neutral-50 transition-colors">
                  <td className="px-5 py-3 font-medium text-neutral-800">{row.month}</td>
                  <td className="px-5 py-3 tabular-nums text-neutral-700">{row.units.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-3 tabular-nums text-neutral-700">{row.demand}</td>
                  <td className="px-5 py-3 tabular-nums font-mono">{row.pf.toFixed(3)}</td>
                  <td className="px-5 py-3 tabular-nums text-neutral-700">₹{row.cost.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-3">
                    <Badge variant={row.pf >= 0.90 ? 'success' : 'danger'}>
                      {row.pf >= 0.90 ? 'Good' : 'Low PF Penalty'}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
