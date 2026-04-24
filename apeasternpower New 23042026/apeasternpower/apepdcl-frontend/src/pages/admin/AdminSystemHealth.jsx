import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, AlertTriangle, RefreshCw, Server, Database, Wifi, Clock } from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const genLatency = () => Array.from({ length: 12 }, (_, i) => ({
  time: `${i * 5}m ago`,
  api: Math.floor(80 + Math.random() * 120),
  db:  Math.floor(20 + Math.random() * 60),
})).reverse();

const SERVICES = [
  { name: 'API Server',        status: 'healthy', uptime: '99.98%', latency: '124ms', icon: Server },
  { name: 'Oracle DB (Pool 1)',status: 'healthy', uptime: '99.99%', latency: '18ms',  icon: Database },
  { name: 'Oracle DB (Pool 2)',status: 'healthy', uptime: '99.99%', latency: '22ms',  icon: Database },
  { name: 'Oracle DB (Pool 3)',status: 'healthy', uptime: '99.97%', latency: '19ms',  icon: Database },
  { name: 'Oracle DB (Pool 4)',status: 'warning', uptime: '99.81%', latency: '145ms', icon: Database },
  { name: 'Redis Cache',       status: 'healthy', uptime: '100%',   latency: '2ms',   icon: Server },
  { name: 'MySQL (Sessions)',  status: 'healthy', uptime: '99.95%', latency: '8ms',   icon: Database },
  { name: 'PayU Gateway',      status: 'healthy', uptime: '99.90%', latency: '380ms', icon: Wifi },
  { name: 'BillDesk Gateway',  status: 'healthy', uptime: '99.88%', latency: '420ms', icon: Wifi },
  { name: 'SBI ePay',          status: 'warning', uptime: '98.40%', latency: '680ms', icon: Wifi },
  { name: 'SMS Service',       status: 'healthy', uptime: '99.92%', latency: '210ms', icon: Wifi },
  { name: 'Email Service',     status: 'healthy', uptime: '99.95%', latency: '180ms', icon: Wifi },
];

const STATUS_CFG = {
  healthy: { label: 'Healthy', color: 'text-success-600', bg: 'bg-success-50', border: 'border-success-200', icon: CheckCircle },
  warning: { label: 'Degraded', color: 'text-warning-600', bg: 'bg-warning-50', border: 'border-warning-200', icon: AlertTriangle },
  down:    { label: 'Down',    color: 'text-danger-600',  bg: 'bg-danger-50',  border: 'border-danger-200',  icon: XCircle },
};

export default function AdminSystemHealth() {
  const [latencyData, setLatencyData] = useState(genLatency);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [refreshing, setRefreshing]   = useState(false);

  function refresh() {
    setRefreshing(true);
    setTimeout(() => {
      setLatencyData(genLatency());
      setLastRefresh(new Date());
      setRefreshing(false);
    }, 800);
  }

  const healthyCount = SERVICES.filter(s => s.status === 'healthy').length;
  const warnCount    = SERVICES.filter(s => s.status === 'warning').length;
  const downCount    = SERVICES.filter(s => s.status === 'down').length;

  const overallStatus = downCount > 0 ? 'down' : warnCount > 0 ? 'warning' : 'healthy';
  const overallCfg = STATUS_CFG[overallStatus];
  const OverallIcon = overallCfg.icon;

  return (
    <div className="p-6 space-y-6">

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-neutral-900">System Health</h2>
          <p className="text-xs text-neutral-500 mt-0.5">Real-time status of all services and integrations</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-neutral-400 flex items-center gap-1">
            <Clock size={11} /> Last refreshed: {lastRefresh.toLocaleTimeString()}
          </span>
          <button onClick={refresh} disabled={refreshing}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-medium rounded-lg transition-colors">
            <RefreshCw size={12} className={refreshing ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>
      </div>

      {/* Overall status banner */}
      <div className={`flex items-center gap-4 p-4 rounded-xl border ${overallCfg.bg} ${overallCfg.border}`}>
        <OverallIcon size={24} className={overallCfg.color} />
        <div>
          <p className={`font-semibold ${overallCfg.color}`}>
            {overallStatus === 'healthy' ? 'All Systems Operational' :
             overallStatus === 'warning' ? 'Partial Service Degradation' : 'Service Disruption'}
          </p>
          <p className="text-xs text-neutral-500 mt-0.5">
            {healthyCount} healthy · {warnCount} degraded · {downCount} down
          </p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Healthy',  count: healthyCount, color: 'text-success-600 bg-success-50' },
          { label: 'Degraded', count: warnCount,    color: 'text-warning-600 bg-warning-50' },
          { label: 'Down',     count: downCount,    color: 'text-danger-600 bg-danger-50' },
        ].map(({ label, count, color }) => (
          <Card key={label}>
            <CardBody className="text-center py-4">
              <p className={`text-3xl font-bold tabular-nums ${color.split(' ')[0]}`}>{count}</p>
              <p className="text-xs text-neutral-500 mt-1">{label}</p>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* Latency chart */}
      <Card>
        <CardHeader>
          <CardTitle>API Latency (last 60 min)</CardTitle>
          <p className="text-xs text-neutral-500 mt-0.5">Response time in ms</p>
        </CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={latencyData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} unit="ms" />
              <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12, border: '1px solid #E5E7EB' }} />
              <Line type="monotone" dataKey="api" stroke="#1D6AB8" strokeWidth={2} dot={false} name="API" activeDot={{ r: 4 }} />
              <Line type="monotone" dataKey="db"  stroke="#16A34A" strokeWidth={2} dot={false} name="DB"  activeDot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      {/* Services grid */}
      <div>
        <h3 className="text-sm font-semibold text-neutral-800 mb-3">Service Status</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SERVICES.map(svc => {
            const cfg = STATUS_CFG[svc.status];
            const Icon = svc.icon;
            const StatusIcon = cfg.icon;
            return (
              <div key={svc.name} className={`flex items-center gap-3 p-3 rounded-xl border bg-white transition-colors`}>
                <div className="w-8 h-8 rounded-lg bg-neutral-50 flex items-center justify-center flex-shrink-0">
                  <Icon size={15} className="text-neutral-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-neutral-800 truncate">{svc.name}</p>
                  <p className="text-xs text-neutral-400">Uptime {svc.uptime} · {svc.latency}</p>
                </div>
                <StatusIcon size={16} className={cfg.color + ' flex-shrink-0'} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
