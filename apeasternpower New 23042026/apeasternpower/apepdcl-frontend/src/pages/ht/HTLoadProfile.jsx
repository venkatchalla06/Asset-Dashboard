import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardBody } from '../../components/ui/Card';
import { AlertCircle, Search, Calendar, Activity, Zap, Info, Loader2, Download } from 'lucide-react';
import Badge from '../../components/ui/Badge';
import axiosInstance from '../../api/axiosInstance';
import useAuthStore from '../../store/authStore';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../../lib/utils';

export default function HTLoadProfile() {
  const user = useAuthStore((s) => s.user);
  const [scno, setScno] = useState('');
  const [consumer, setConsumer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Chart Params
  const [type, setType] = useState('DLP'); // DLP = Daily Load Profile
  const [subtype, setSubtype] = useState('MONTH'); // MONTH, DAY, RANGE
  const [month, setMonth] = useState('04-2026');
  
  const [chartData, setChartData] = useState([]);
  const [chartLoading, setChartLoading] = useState(false);

  // Auto-fetch when session user exposes SCNO / username
  useEffect(() => {
    const id = user?.scno || user?.username;
    if (id) {
      setScno(id);
      handleSearch(id);
    }
  }, [user?.scno, user?.username]);

  async function handleSearch(searchScno = scno) {
    if (!searchScno) return;
    setLoading(true);
    setError('');
    setConsumer(null);
    setChartData([]);
    
    try {
      const res = await axiosInstance.get(`/smartmeter/search?q=${searchScno}`);
      if (res.data.success && res.data.data) {
        setConsumer(res.data.data);
        fetchLoadProfile(res.data.data.UKSCNO);
      } else {
        setError('Smart meter not found for this SCNO.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching consumer details.');
    } finally {
      setLoading(false);
    }
  }

  async function fetchLoadProfile(ukscnoToUse = consumer?.UKSCNO) {
    if (!ukscnoToUse) return;
    setChartLoading(true);
    
    try {
      const payload = {
        scno: ukscnoToUse,
        type,
        subtype,
        month,
      };
      
      const res = await axiosInstance.post('/smartmeter/load-profile', payload);
      if (res.data.success) {
        // Map the SM API data to Recharts format
        const mapped = res.data.data.intervals.map(d => ({
          time: d.TS,
          kWh: parseFloat(d.KWH || d.KWH_EXP || 0),
          kVArh: parseFloat(d.KVARH || d.KVARH_EXP || 0),
          kVAh: parseFloat(d.KVAH || d.KVAH_EXP || 0),
        }));
        setChartData(mapped);
      } else {
        setChartData([]);
      }
    } catch (err) {
      console.error(err);
      // Don't show generic error for empty chart data, just show empty state
      setChartData([]);
    } finally {
      setChartLoading(false);
    }
  }

  const handleFetchClick = (e) => {
    e.preventDefault();
    if (!consumer) {
      handleSearch();
    } else {
      fetchLoadProfile();
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      
      {/* Search & Params */}
      <Card>
        <CardBody>
          <form onSubmit={handleFetchClick} className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 w-full">
              <label className="block text-xs font-medium text-neutral-500 mb-1">SCNO / Meter Number</label>
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input 
                  value={scno} 
                  onChange={e => setScno(e.target.value)} 
                  placeholder="Enter HT SCNO"
                  className="w-full pl-9 pr-3 h-10 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-warning-500" 
                />
              </div>
            </div>
            
            <div className="w-full md:w-48">
              <label className="block text-xs font-medium text-neutral-500 mb-1">Profile Type</label>
              <select 
                value={type} 
                onChange={e => setType(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-warning-500 bg-white"
              >
                <option value="DLP">Daily Load Profile (DLP)</option>
                <option value="BLP_SP">Block Load Profile (BLP_SP)</option>
                <option value="BLP_TP">Block Load Profile (BLP_TP)</option>
              </select>
            </div>
            
            <div className="w-full md:w-40">
              <label className="block text-xs font-medium text-neutral-500 mb-1">Month (MM-YYYY)</label>
              <input 
                value={month} 
                onChange={e => setMonth(e.target.value)} 
                placeholder="MM-YYYY"
                className="w-full px-3 h-10 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-warning-500" 
              />
            </div>
            
            <button 
              type="submit" 
              disabled={loading || chartLoading}
              className="w-full md:w-auto px-6 h-10 bg-warning-600 hover:bg-warning-700 disabled:opacity-50 text-white text-sm font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              {(loading || chartLoading) ? <Loader2 size={16} className="animate-spin" /> : <Activity size={16} />}
              Fetch Profile
            </button>
          </form>
          
          {error && (
            <div className="mt-4 p-3 bg-danger-50 border border-danger-200 rounded-xl flex items-center gap-2 text-danger-700 text-sm">
              <AlertCircle size={16} />
              {error}
            </div>
          )}
        </CardBody>
      </Card>

      {/* Consumer Details */}
      {consumer && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Consumer Name', value: consumer.NAME, icon: Info },
            { label: 'Category / Phase', value: `${consumer.CATEGORY} / ${consumer.PHASE} Phase`, icon: Zap },
            { label: 'Contracted Load', value: `${consumer.CONTRACTED_LOAD} kW`, icon: Activity },
            { label: 'Circle / Section', value: `${consumer.CIRCLE_NAME} / ${consumer.SECTION_NAME}`, icon: Activity },
          ].map((item, i) => (
            <div key={i} className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-warning-50 flex items-center justify-center flex-shrink-0">
                <item.icon size={18} className="text-warning-600" />
              </div>
              <div>
                <p className="text-xs text-neutral-500 mb-1">{item.label}</p>
                <p className="font-semibold text-neutral-900 text-sm">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Chart Section */}
      {consumer && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Interval Consumption Data</CardTitle>
              {chartData.length > 0 && (
                <button className="flex items-center gap-1.5 text-xs text-neutral-600 hover:text-neutral-900 bg-neutral-100 hover:bg-neutral-200 px-3 py-1.5 rounded-lg transition-colors">
                  <Download size={14} /> Export CSV
                </button>
              )}
            </div>
          </CardHeader>
          <CardBody>
            {chartLoading ? (
              <div className="h-[400px] flex flex-col items-center justify-center text-neutral-400 gap-3">
                <Loader2 size={32} className="animate-spin text-warning-500" />
                <p>Retrieving interval data from MDMS...</p>
              </div>
            ) : chartData.length > 0 ? (
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorKWh" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#d97706" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#d97706" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorKVAh" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0284c7" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#0284c7" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                    <XAxis 
                      dataKey="time" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#9ca3af', fontSize: 11 }}
                      minTickGap={30}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#9ca3af', fontSize: 11 }}
                    />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                      labelStyle={{ fontWeight: 600, color: '#111827', marginBottom: '4px' }}
                    />
                    <Area type="monotone" dataKey="kWh" stroke="#d97706" strokeWidth={2} fillOpacity={1} fill="url(#colorKWh)" name="Active Energy (kWh)" />
                    <Area type="monotone" dataKey="kVAh" stroke="#0284c7" strokeWidth={2} fillOpacity={1} fill="url(#colorKVAh)" name="Apparent Energy (kVAh)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[300px] flex flex-col items-center justify-center text-neutral-400 gap-3 border-2 border-dashed border-neutral-100 rounded-2xl">
                <Activity size={32} className="text-neutral-300" />
                <p>No interval data available for the selected period.</p>
              </div>
            )}
          </CardBody>
        </Card>
      )}
      
      {/* Data Table */}
      {chartData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Tabular Data</CardTitle>
          </CardHeader>
          <CardBody className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-100">
                    {['Timestamp', 'Active Energy (kWh)', 'Apparent Energy (kVAh)', 'Reactive Energy (kVArh)'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-medium text-neutral-500 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-50">
                  {chartData.map((d, i) => (
                    <tr key={i} className="hover:bg-neutral-50 transition-colors">
                      <td className="px-5 py-3 font-mono text-xs text-neutral-600">{d.time}</td>
                      <td className="px-5 py-3 font-semibold text-warning-700">{d.kWh.toFixed(2)}</td>
                      <td className="px-5 py-3 font-semibold text-sky-700">{d.kVAh.toFixed(2)}</td>
                      <td className="px-5 py-3 text-neutral-600">{d.kVArh.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
