import React from 'react';
import { Download, FileSpreadsheet } from 'lucide-react';

const RATES = [
  { item: '33kV XLPE Cable (3×400 sq.mm)', unit: 'KM', rate: '₹15,45,000', period: 'FY 2024-25 Q1' },
  { item: '11kV/433V Distribution Transformer (100 kVA)', unit: 'Nos', rate: '₹2,12,000', period: 'FY 2024-25 Q1' },
  { item: 'PSC Pole (8.0 Metres)', unit: 'Nos', rate: '₹4,850', period: 'FY 2024-25 Q1' },
  { item: 'ACSR Conductor (Rabbit)', unit: 'KM', rate: '₹42,500', period: 'FY 2024-25 Q1' },
];

export default function MaterialRates() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Business Procurement</p>
          <h1 className="text-4xl font-light text-white mb-4">Material Finalized Rates</h1>
          <p className="text-brand-200 max-w-xl text-base leading-relaxed">
            Official approved procurement rates for standard distribution materials.
            Used for cost estimation by contractors and turnkey partners.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-12">

        {/* Download CTA */}
        <div className="flex flex-col md:flex-row gap-8 items-center bg-neutral-50 border border-neutral-200 rounded-2xl p-8">
          <div className="flex-shrink-0 w-20 h-20 bg-white border border-neutral-200 rounded-2xl flex items-center justify-center shadow-sm">
            <FileSpreadsheet size={36} className="text-brand-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-neutral-900 mb-2">Download Finalized Rates</h2>
            <p className="text-sm text-neutral-500 leading-relaxed mb-5">
              The full list of finalized rates for materials, including cables, conductors,
              transformers, and civil materials as approved by the Material Management Committee.
            </p>
            <a
              href="https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//&fileName=Finalized_rates.pdf"
              target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors no-underline">
              <Download size={15} /> Download Finalized Rates (PDF)
            </a>
          </div>
        </div>

        {/* Rates table */}
        <div>
          <h2 className="text-lg font-semibold text-neutral-900 mb-4 pb-4 border-b border-neutral-200">Rate Preview — Key Materials</h2>
          <div className="bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-neutral-900 text-white">
                    {['Description of Material', 'Unit', 'Finalized Rate', 'Validity Period'].map(h => (
                      <th key={h} className="text-left px-6 py-4 text-xs font-semibold uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {RATES.map((r, i) => (
                    <tr key={i} className={`${i < RATES.length - 1 ? 'border-b border-neutral-50' : ''} hover:bg-neutral-50 transition-colors`}>
                      <td className="px-6 py-4 font-medium text-neutral-800">{r.item}</td>
                      <td className="px-6 py-4 text-neutral-500">{r.unit}</td>
                      <td className="px-6 py-4 font-semibold text-brand-700 tabular-nums">{r.rate}</td>
                      <td className="px-6 py-4 text-xs text-neutral-400">{r.period}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Archive */}
        <div className="bg-brand-50 border border-brand-100 rounded-2xl p-8 text-center">
          <h3 className="font-semibold text-neutral-900 mb-2">Historical Rate Comparison</h3>
          <p className="text-sm text-neutral-500 mb-5 max-w-lg mx-auto">
            Access archived rates from previous financial years to track material cost inflation
            and market trends.
          </p>
          <button className="px-6 py-2.5 border border-brand-300 text-brand-700 hover:bg-brand-100 text-sm font-medium rounded-xl transition-colors">
            Download Multi-Year Archive (.XLSX)
          </button>
        </div>
      </div>
    </div>
  );
}
