import React from 'react';
import { Download, Archive, FileText } from 'lucide-react';

const REPORTS = {
  'Annual Financial Reports': [
    { title: 'Annual Accounts (2024-25)', date: 'Mar 2025', size: '2.4 MB' },
    { title: 'Annual Accounts (2023-24)', date: 'Mar 2024', size: '3.1 MB' },
    { title: 'Annual Accounts (2022-23)', date: 'Mar 2023', size: '2.8 MB' },
  ],
  'Energy Audit Reports': [
    { title: 'Annual EA Report (2024-25)', date: 'Jan 2025', size: '1.2 MB' },
    { title: 'Quarterly EA Report (Q3 2024)', date: 'Dec 2024', size: '0.8 MB' },
  ],
};

export default function Reports() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Transparency</p>
          <h1 className="text-4xl font-light text-white mb-4">Corporate Reports</h1>
          <p className="text-brand-200 max-w-xl text-base leading-relaxed">
            Access our annual financial statements, quarterly energy audits, and other
            regulatory disclosures.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-16">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Object.entries(REPORTS).map(([category, items]) => (
            <div key={category} className="bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-neutral-100 bg-neutral-50">
                <h3 className="font-semibold text-neutral-900">{category}</h3>
              </div>
              <ul>
                {items.map((item, i) => (
                  <li key={i} className={`flex items-center justify-between px-6 py-4 ${i < items.length - 1 ? 'border-b border-neutral-50' : ''} hover:bg-neutral-50 transition-colors`}>
                    <div className="flex items-start gap-3">
                      <FileText size={15} className="text-neutral-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-neutral-800">{item.title}</p>
                        <p className="text-xs text-neutral-400 mt-0.5">{item.date} · {item.size}</p>
                      </div>
                    </div>
                    <button className="flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-800 transition-colors flex-shrink-0 ml-4">
                      <Download size={13} /> Download
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Archive CTA */}
        <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-10 text-center">
          <div className="w-12 h-12 rounded-xl bg-neutral-200 flex items-center justify-center mx-auto mb-4">
            <Archive size={22} className="text-neutral-600" />
          </div>
          <h3 className="font-semibold text-neutral-900 mb-2">Looking for Older Documents?</h3>
          <p className="text-sm text-neutral-500 mb-6 max-w-md mx-auto">
            Archive of all regulatory filings and corporate reports dating back to 2000.
          </p>
          <button className="px-6 py-2.5 border border-neutral-300 hover:border-neutral-500 text-neutral-700 text-sm font-medium rounded-xl transition-colors">
            Access Archive Repository
          </button>
        </div>
      </div>
    </div>
  );
}
