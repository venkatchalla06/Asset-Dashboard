import React, { useState, useMemo } from 'react';
import { Cpu, Radio, Map, Zap, Lightbulb } from 'lucide-react';

const LT_CATEGORIES = [
  { id: 'cat1', name: 'LT Category-I: Domestic',             rate: 2.65 },
  { id: 'cat2', name: 'LT Category-II: Non-Domestic',        rate: 6.90 },
  { id: 'cat3', name: 'LT Category-III: Industry (General)', rate: 7.50 },
  { id: 'cat4', name: 'LT Category-IV: Institutional',       rate: 6.50 },
];

const DEFAULT_ROWS = [
  { id: 1, appliance: 'LED Bulb',     wattage: 9,  qty: 5, hours: 6 },
  { id: 2, appliance: 'Ceiling Fan',  wattage: 70, qty: 3, hours: 12 },
];

const SMART_FEATURES = [
  'Automated Meter Reading (AMR) system.',
  'Real-time usage tracking via mobile app.',
  'Precise demand-side management (DSM).',
  'Instant fault detection and alarm generation.',
];

const SCADA_ITEMS = [
  { icon: Cpu,   title: 'SCADA Control Center', desc: 'Centralized grid monitoring in Visakhapatnam for real-time load management.' },
  { icon: Map,   title: 'Online GIS Mapping',   desc: 'Complete digitization of substations and 11 KV/33 KV network lines.' },
  { icon: Radio, title: 'Substation Automation', desc: 'Implementation of SAS for remote operation of VCBs and isolators.' },
];

const TABS = [
  { id: 'calculator', label: 'Calculator' },
  { id: 'smart-grid', label: 'Smart Grid' },
  { id: 'scada-dms',  label: 'SCADA & DMS' },
];

export default function TechnicalHub() {
  const [tab, setTab]           = useState('calculator');
  const [selectedCat, setCat]   = useState('cat1');
  const [days, setDays]         = useState(30);
  const [rows, setRows]         = useState(DEFAULT_ROWS);

  const summary = useMemo(() => {
    const totalKWh = rows.reduce((acc, r) => acc + (r.wattage * r.qty * r.hours * days) / 1000, 0);
    const cat = LT_CATEGORIES.find(c => c.id === selectedCat);
    return { totalKWh: totalKWh.toFixed(2), cost: (totalKWh * cat.rate).toFixed(2), rate: cat.rate };
  }, [rows, selectedCat, days]);

  const updateRow = (id, field, value) =>
    setRows(rows.map(r => r.id === id ? { ...r, [field]: value } : r));

  return (
    <div>
      <div className="bg-neutral-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-3">Technical & Innovation</p>
          <h1 className="text-4xl font-light text-white mb-4">Smart Grid &amp; Engineering</h1>
          <p className="text-neutral-300 max-w-2xl text-base leading-relaxed">
            APEPDCL is at the forefront of digital transformation, implementing RDSS-led Smart Metering and SCADA-enabled grid controls.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-10">
        <div className="flex gap-1 border-b border-neutral-200 mb-10">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors -mb-px ${
                tab === t.id ? 'border-brand-600 text-brand-600' : 'border-transparent text-neutral-500 hover:text-neutral-900'
              }`}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'calculator' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-xl font-semibold text-neutral-900 mb-2">Energy Consumption Calculator</h2>
              <p className="text-sm text-neutral-500 leading-relaxed mb-6">
                Estimate your monthly electricity consumption and bill based on APEPDCL LT categories.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div>
                  <label className="block text-xs font-medium text-neutral-600 mb-1.5">Category</label>
                  <select value={selectedCat} onChange={e => setCat(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-neutral-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500">
                    {LT_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-600 mb-1.5">Billing Days</label>
                  <input type="number" value={days} onChange={e => setDays(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
              </div>

              <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-card">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-neutral-50 border-b border-neutral-100">
                      {['Appliance', 'Watts', 'Qty', 'Hrs/Day'].map(h => (
                        <th key={h} className="text-left px-4 py-3 text-xs font-medium text-neutral-500">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-50">
                    {rows.map(row => (
                      <tr key={row.id}>
                        <td className="px-4 py-2.5 font-medium text-neutral-900 text-xs">{row.appliance}</td>
                        {['wattage', 'qty', 'hours'].map(f => (
                          <td key={f} className="px-4 py-2">
                            <input type="number" value={row[f]} onChange={e => updateRow(row.id, f, Number(e.target.value))}
                              className="w-16 h-8 px-2 rounded-lg border border-neutral-200 text-xs text-center focus:outline-none focus:ring-1 focus:ring-brand-500" />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <div className="bg-brand-900 text-white rounded-2xl p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-5">Estimated Monthly Consumption</p>
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-5xl font-light">{summary.totalKWh}</span>
                  <span className="text-brand-300 text-lg">Units</span>
                </div>
                <div className="border-t border-white/20 pt-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-brand-300 mb-1">Estimated Cost</p>
                    <p className="text-2xl font-semibold">₹{summary.cost}</p>
                  </div>
                  <span className="text-xs bg-white/10 px-3 py-1.5 rounded-full text-brand-200">₹{summary.rate}/unit</span>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 flex gap-3">
                <Lightbulb size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-amber-700 leading-relaxed">
                  <strong>Energy Saving Tip:</strong> Use 5-star rated appliances and switch to BLDC fans to reduce monthly units by up to 30%.
                </p>
              </div>
            </div>
          </div>
        )}

        {tab === 'smart-grid' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8">
              <h2 className="text-xl font-semibold text-neutral-900 mb-3">RDSS Smart Metering</h2>
              <p className="text-sm text-neutral-500 leading-relaxed mb-6">
                Under the Revamped Distribution Sector Scheme (RDSS), APEPDCL is systematically replacing traditional meters with Smart Prepaid Meters. This digital shift ensures precision in billing, eliminates human error, and enables consumer-side energy budgeting.
              </p>
              <ul className="space-y-3">
                {SMART_FEATURES.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-neutral-700">
                    <span className="w-5 h-5 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-600" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-2 border-dashed border-brand-200 rounded-2xl p-12 text-center bg-brand-50">
              <div className="w-14 h-14 rounded-2xl bg-brand-100 flex items-center justify-center mx-auto mb-4">
                <Cpu size={24} className="text-brand-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Smart Grid Target 2026</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">
                APEPDCL aims to complete the saturated rollout of smart meters across all 5 districts by early 2026.
              </p>
            </div>
          </div>
        )}

        {tab === 'scada-dms' && (
          <div>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-xl font-semibold text-neutral-900 mb-3">SCADA &amp; Distribution Management</h2>
              <p className="text-sm text-neutral-500 leading-relaxed">
                Our Sub-station Automation Systems (SAS) and SCADA centers provide high-speed visibility into grid health and remote control capabilities.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SCADA_ITEMS.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-card hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center mb-4">
                    <Icon size={20} className="text-brand-600" />
                  </div>
                  <h3 className="font-semibold text-neutral-900 mb-2">{title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
