import React from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';

const SECTIONS = [
  {
    category: 'Tariff Orders',
    items: [
      { name: 'Retail Tariff & T&C for FY 2026-27', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//Regulatory/TARIFFORDERS/&fileName=RTFY2026-27.pdf' },
      { name: 'Tariff Schedule & Cross Subsidy Surcharge FY 2026-27', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//Regulatory/TARIFFORDERS/&fileName=TSFY2026-27.pdf' },
      { name: 'Paper Advertisement FY 2026-27', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//Regulatory/TARIFFORDERS/&fileName=PAFY2026-27.pdf' },
    ],
  },
  {
    category: 'FPPCA Orders',
    items: [
      { name: 'APERC Order Q1–Q4 FY 2021-22', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//Regulatory/FPPCA/&fileName=FPPCAOrderforQ1-Q2-Q3-Q4ofFY2021-22.pdf' },
      { name: 'Paper Advertisement (English & Telugu)', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//Regulatory/FPPCA/&fileName=telugu_english.pdf' },
    ],
  },
  {
    category: 'Acts & Rules',
    items: [
      { name: 'Electricity Act 2003', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//Regulatory/ACTS_ELETRICITYACT_2003/&fileName=elecact_2003.pdf' },
      { name: 'AP Public Services Delivery Guarantee Rules', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//Regulatory/ACTS_ELETRICITYACT_2003/&fileName=AP Public Services Delivery Guarantee Rules.pdf' },
    ],
  },
  {
    category: 'Petitions & Notices',
    items: [
      { name: 'O.P. No. 13 of 2024 — Pooled Cost', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//Regulatory/PETETIONSANDNOTICES/PETETIONNO32OF2019/&fileName=Pooled_Cost_Peittion.pdf' },
      { name: 'OP No. 16 of 2024 — Chodavaram Sugars', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//Regulatory/PETETIONSANDNOTICES/PETETIONNO32OF2019/&fileName=Chodavaram Sugars.pdf' },
      { name: 'True-up Petition O.P No 41', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//Regulatory/PETETIONSANDNOTICES/PETETIONNO32OF2019/&fileName=Petition_of_True_Up_for_3rd_C.P_APEPDCL.pdf' },
    ],
  },
];

export default function Regulatory() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Legal &amp; Compliance</p>
          <h1 className="text-4xl font-light text-white mb-4">Regulatory Center</h1>
          <p className="text-brand-200 max-w-xl text-base leading-relaxed">
            Official repository of APERC orders, tariff structures, and regulatory petitions
            governing power distribution within the APEPDCL jurisdiction.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-16">

        {/* Document grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SECTIONS.map(section => (
            <div key={section.category} className="bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-neutral-100 bg-neutral-50">
                <h3 className="font-semibold text-neutral-900 text-sm uppercase tracking-wide">{section.category}</h3>
              </div>
              <ul className="p-3 space-y-1">
                {section.items.map(item => (
                  <li key={item.name}>
                    <a href={item.href} target="_blank" rel="noopener noreferrer"
                      className="group flex items-center justify-between p-3 rounded-xl hover:bg-brand-50 transition-colors no-underline">
                      <div className="flex items-center gap-3">
                        <FileText size={14} className="text-neutral-400 flex-shrink-0" />
                        <span className="text-sm text-neutral-700 group-hover:text-brand-700 transition-colors">{item.name}</span>
                      </div>
                      <Download size={13} className="text-neutral-300 group-hover:text-brand-500 flex-shrink-0 ml-3 transition-colors" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* APERC CTA */}
        <div className="bg-neutral-900 rounded-2xl p-10 text-white text-center">
          <h3 className="text-xl font-semibold mb-3">APERC Official Portal</h3>
          <p className="text-neutral-400 text-sm max-w-xl mx-auto mb-6">
            For direct access to the latest state electricity acts, regulations, and commission
            proceedings, visit the official Andhra Pradesh Electricity Regulatory Commission website.
          </p>
          <a href="https://aperc.gov.in" target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors no-underline">
            <ExternalLink size={15} /> Visit APERC Portal
          </a>
        </div>
      </div>
    </div>
  );
}
