import React from 'react';
import { Download, ArrowRight, ShieldCheck } from 'lucide-react';

const SPECS = [
  { item: 'PSC Poles (8.0m, 9.1m)',            code: 'ISS 1678 / 1998', spec: 'MM-12' },
  { item: 'Aluminium Conductor Steel Reinforced (ACSR)', code: 'ISS 398 / 1996',  spec: 'MM-04' },
  { item: 'Distribution Transformers (Cu/Al)', code: 'ISS 2026 / 1981', spec: 'MM-28' },
  { item: 'Insulators (Pin/Disc)',             code: 'ISS 731 / 1971',  spec: 'MM-15' },
];

const QUICK_LINKS = [
  { title: 'PDI Protocols',        desc: 'Pre-dispatch inspection standards for manufacturers.' },
  { title: 'Approved Vendor List', desc: 'Current empanelled manufacturers for standard materials.' },
];

export default function Standardization() {
  return (
    <div>
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Engineering Standards</p>
          <h1 className="text-4xl font-light text-white mb-4">Standardization</h1>
          <p className="text-brand-200 max-w-2xl text-base leading-relaxed">
            Technical specifications and standardized benchmarking for electrical equipment used in the APEPDCL distribution network.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-14">

        <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8 flex flex-col lg:flex-row gap-8 items-center">
          <div className="flex-1">
            <h2 className="text-2xl font-semibold text-neutral-900 mb-3">Technical Specifications Repository</h2>
            <p className="text-sm text-neutral-500 leading-relaxed mb-6">
              APEPDCL maintains a comprehensive repository of standardization documents for all materials used in infrastructure projects. This archive includes Technical Specification (TS) numbers, IS Code references, and approved material designs for vendors.
            </p>
            <a href="https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//&fileName=Standard_Materials.rar"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium rounded-xl transition-colors">
              <Download size={14} /> Download Standardization Archive (.RAR)
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 flex-shrink-0">
            {['Infrastructure', 'Design', 'Power', 'Substations'].map(label => (
              <div key={label} className="w-32 h-32 bg-white border border-neutral-200 rounded-2xl flex items-center justify-center text-xs text-neutral-400 font-medium shadow-sm">
                {label}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-xl font-semibold text-neutral-900 mb-6">Standard Data Preview</h2>
            <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-card">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-brand-900 text-white">
                    <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wide">Material</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wide">IS Code</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wide">Spec No.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-50">
                  {SPECS.map(s => (
                    <tr key={s.item} className="hover:bg-neutral-50 transition-colors">
                      <td className="px-5 py-3.5 font-medium text-neutral-900 text-xs leading-snug">{s.item}</td>
                      <td className="px-5 py-3.5 text-neutral-500 text-xs">{s.code}</td>
                      <td className="px-5 py-3.5 text-brand-600 font-semibold text-xs">{s.spec}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-brand-50 border-l-4 border-brand-600 p-6 rounded-r-2xl">
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck size={16} className="text-brand-600" />
                <h3 className="font-semibold text-brand-900 text-sm uppercase tracking-wide">Quality Assurance</h3>
              </div>
              <p className="text-sm text-brand-700 leading-relaxed italic">
                "Our Material Management Committee (MMC) ensures all materials procured meet or exceed performance benchmarks for durability and safety in coastal and saline environments."
              </p>
            </div>

            {QUICK_LINKS.map(ql => (
              <div key={ql.title} className="bg-white border border-neutral-200 rounded-2xl p-5 flex items-center justify-between hover:border-brand-300 hover:shadow-sm transition-all cursor-pointer group">
                <div>
                  <p className="font-medium text-neutral-900 text-sm">{ql.title}</p>
                  <p className="text-xs text-neutral-400 mt-0.5">{ql.desc}</p>
                </div>
                <ArrowRight size={16} className="text-neutral-300 group-hover:text-brand-500 transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
