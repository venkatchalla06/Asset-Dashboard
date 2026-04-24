import React from 'react';
import { Download, FileText, Info, Folder } from 'lucide-react';

const FORM_CATEGORIES = [
  {
    name: 'LT Consumer Forms',
    desc: 'Low Tension (LT) services for residential, commercial, and small industrial use.',
    items: [
      { name: 'LT Application for New Service (LT-1)', href: 'https://www.apeasternpower.com/customersNewconnectionDownload' },
      { name: 'LT Application for Change of Title', href: 'https://www.apeasternpower.com/customersNewconnectionDownload' },
      { name: 'LT Application for Category Change', href: 'https://www.apeasternpower.com/customersNewconnectionDownload' },
      { name: 'LT Application for Load Enhancement', href: 'https://www.apeasternpower.com/customersNewconnectionDownload' },
    ],
  },
  {
    name: 'HT Consumer Forms',
    desc: 'High Tension (HT) services for large industries and bulk power consumers.',
    items: [
      { name: 'HT Application for New Service (HT-I)', href: 'https://www.apeasternpower.com/customersNewconnectionDownload' },
      { name: 'HT Application for Change of Title', href: 'https://www.apeasternpower.com/customersNewconnectionDownload' },
      { name: 'HT Application for Additional Load', href: 'https://www.apeasternpower.com/customersNewconnectionDownload' },
    ],
  },
  {
    name: 'CSC Application Formats',
    desc: 'Standardized formats for Common Service Center (CSC) submissions.',
    items: [
      { name: 'CSC-1: Release of New Connection', href: 'https://www.apeasternpower.com/customersNewconnDownloadapplication' },
      { name: 'CSC-2: Title Transfer Mandate', href: 'https://www.apeasternpower.com/customersNewconnDownloadapplication' },
      { name: 'CSC-3: Solar Rooftop Application', href: 'https://www.apeasternpower.com/customersNewconnDownloadapplication' },
      { name: 'CSC-4: Solar Pump Sets Format', href: 'https://www.apeasternpower.com/customersNewconnDownloadapplication' },
    ],
  },
];

export default function Downloads() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Resource Repository</p>
          <h1 className="text-4xl font-light text-white mb-4">Downloads &amp; Forms</h1>
          <p className="text-brand-200 max-w-xl text-base leading-relaxed">
            Access standardized application formats and document checklists for LT/HT services
            and specialized energy programs.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-16">

        {/* PDF notice */}
        <div className="flex items-start gap-3 bg-brand-50 border-l-4 border-brand-500 rounded-r-xl p-5">
          <Info size={16} className="flex-shrink-0 text-brand-700 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-brand-900 mb-1">Technical Requirement</p>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Documents below are in PDF format. Please ensure you have Adobe Acrobat Reader
              installed to view and print these forms correctly for physical submission.
            </p>
          </div>
        </div>

        {/* Form categories */}
        {FORM_CATEGORIES.map(cat => (
          <div key={cat.name}>
            <div className="flex items-baseline justify-between border-b border-neutral-200 pb-4 mb-4">
              <h2 className="text-xl font-semibold text-neutral-900">{cat.name}</h2>
              <span className="text-xs text-neutral-400 font-medium uppercase tracking-wide">{cat.items.length} forms available</span>
            </div>
            <p className="text-sm text-neutral-500 mb-6 max-w-2xl">{cat.desc}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cat.items.map(item => (
                <div key={item.name} className="group bg-white border border-neutral-100 rounded-xl p-5 hover:shadow-md transition-all flex flex-col">
                  <div className="flex items-start gap-3 mb-5">
                    <div className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center flex-shrink-0">
                      <FileText size={15} className="text-neutral-500" />
                    </div>
                    <p className="text-sm font-medium text-neutral-800 group-hover:text-brand-700 transition-colors">{item.name}</p>
                  </div>
                  <div className="mt-auto flex gap-3">
                    <a href={item.href} target="_blank" rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold rounded-lg transition-colors no-underline">
                      <Download size={13} /> Download PDF
                    </a>
                    <button className="flex items-center gap-1.5 px-3 py-2 border border-neutral-200 hover:border-neutral-400 text-neutral-600 text-xs font-medium rounded-lg transition-colors">
                      <Info size={12} /> Checklist
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Gallery CTA */}
        <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-10 text-center">
          <div className="w-12 h-12 rounded-xl bg-neutral-200 flex items-center justify-center mx-auto mb-4">
            <Folder size={22} className="text-neutral-600" />
          </div>
          <h3 className="font-semibold text-neutral-900 mb-2">Official Notices &amp; Posters</h3>
          <p className="text-sm text-neutral-500 mb-6 max-w-lg mx-auto">
            Explore our visual gallery for safety awareness posters, energy saving campaigns,
            and corporate news advertisements published in major news outlets.
          </p>
          <button className="px-6 py-2.5 border border-neutral-300 hover:border-neutral-500 text-neutral-700 text-sm font-medium rounded-xl transition-colors">
            Visit Visual Gallery
          </button>
        </div>
      </div>
    </div>
  );
}
