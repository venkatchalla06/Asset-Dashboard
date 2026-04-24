import React from 'react';
import { MapPin, Map } from 'lucide-react';

const CIRCLES = [
  { name: 'Srikakulam Circle',     hq: 'Srikakulam',    coverage: 'Srikakulam District',              code: 'SKL' },
  { name: 'Vizianagaram Circle',   hq: 'Vizianagaram',  coverage: 'Vizianagaram District',            code: 'VZM' },
  { name: 'Visakhapatnam Circle',  hq: 'Visakhapatnam', coverage: 'Visakhapatnam City & Rural',       code: 'VSP' },
  { name: 'East Godavari Circle',  hq: 'Rajahmundry',   coverage: 'East Godavari, Kakinada, Konaseema', code: 'EG' },
  { name: 'West Godavari Circle',  hq: 'Eluru',         coverage: 'West Godavari, Eluru Districts',  code: 'WG' },
];

export default function DistrictMap() {
  return (
    <div>
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Operational Geography</p>
          <h1 className="text-4xl font-light text-white mb-4">District Operation Map</h1>
          <p className="text-brand-200 max-w-2xl text-base leading-relaxed">
            APEPDCL power distribution network spans across 5 major districts of coastal Andhra Pradesh, organized into five operational circles.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-14">

        <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8 flex flex-col lg:flex-row gap-8 items-center">
          <div className="flex-1">
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">Corporate Headquarters</h2>
            <div className="bg-white border border-neutral-200 rounded-xl p-5 mb-3">
              <div className="flex items-center gap-2 mb-2">
                <MapPin size={14} className="text-brand-600" />
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Registered Office</p>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">
                APEPDCL, Corporate Office, P&T Colony,<br />
                Seethammadhara, Visakhapatnam — 530013,<br />
                Andhra Pradesh, India.
              </p>
            </div>
            <p className="text-xs text-neutral-400 italic">
              All major policy decisions and grid management are orchestrated from the Corporate headquarters in Visakhapatnam.
            </p>
          </div>
          <div className="bg-brand-900 text-white rounded-2xl p-8 text-center w-full lg:w-72 flex-shrink-0">
            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
              <MapPin size={24} className="text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-1">Visakhapatnam</h3>
            <p className="text-brand-300 text-sm">Hub of Coastal Power Operations</p>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900">Operation Circles</h2>
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">5 Strategic Regional Hubs</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CIRCLES.map(circle => (
              <div key={circle.code} className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-card text-center hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center mx-auto mb-4">
                  <span className="text-xs font-bold text-brand-700">{circle.code}</span>
                </div>
                <h3 className="font-semibold text-neutral-900 mb-1">{circle.name}</h3>
                <p className="text-xs font-medium text-brand-600 mb-2 uppercase tracking-wide">HQ: {circle.hq}</p>
                <p className="text-xs text-neutral-400 leading-relaxed">Covers {circle.coverage}.</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-neutral-900 text-white rounded-2xl p-10 text-center relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
              <Map size={22} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Digital Asset Mapping</h3>
            <p className="text-neutral-300 text-sm max-w-xl mx-auto mb-6 leading-relaxed">
              APEPDCL utilizes Geographic Information System (GIS) and Mobile Mapping technologies to track electricity assets, substations, and network coverage across the five circles for enhanced maintenance and planning.
            </p>
            <button className="px-6 py-2.5 bg-white text-neutral-900 text-sm font-medium rounded-xl hover:bg-neutral-100 transition-colors">
              Open GIS Portal
            </button>
          </div>
          <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" aria-hidden>
            <path d="M0 100 Q 250 50 500 100 T 1000 100" stroke="white" fill="none" strokeWidth="1.5" />
            <path d="M0 180 Q 250 130 500 180 T 1000 180" stroke="white" fill="none" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}
