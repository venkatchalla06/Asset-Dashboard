import React from 'react';
import { Download, ExternalLink, FileText, BarChart2, Scale } from 'lucide-react';

const ANNUAL_REPORTS = [
  { year: '2021-22', link: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//AnualRep/&fileName=2021-22_Annual_Report.pdf' },
  { year: '2020-21', link: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//AnualRep/&fileName=2020-21_Annual_report.pdf' },
  { year: '2019-20', link: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//AnualRep/&fileName=2019-20_Annual_Report.pdf' },
];

const SUBSIDY = [
  { id: 'DNO103',  title: 'GoAP Subsidy — DNO 103',       link: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//Regulatory/SubsidyGoAP/&fileName=DNO103.pdf' },
  { id: 'GORT187', title: 'GoAP Subsidy — GORT No. 187',  link: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//Regulatory/SubsidyGoAP/&fileName=GORTNO187.pdf' },
];

const COMPLIANCE = [
  { icon: BarChart2, title: 'PAT Scheme Reports',   desc: 'Perform, Achieve and Trade reports on energy efficiency and carbon credits.' },
  { icon: FileText,  title: 'Subsidy G.O.s',        desc: 'Government orders related to energy subsidy releases for agriculture and welfare.' },
  { icon: Scale,     title: 'Transparency Audit',   desc: 'Annual audit report on corporate transparency and RTI compliance.' },
];

export default function FinanceResources() {
  return (
    <div>
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Investor & Transparency</p>
          <h1 className="text-4xl font-light text-white mb-4">Financial Resources</h1>
          <p className="text-brand-200 max-w-2xl text-base leading-relaxed">
            APEPDCL maintains the highest standards of financial disclosure, providing open access to annual reports, subsidy releases, and audit findings.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-14">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          <div>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-2">Annual Reports &amp; Accounts</h2>
            <p className="text-sm text-neutral-500 mb-6">Audited financial statements reviewed by C&amp;AG.</p>
            <div className="space-y-3">
              {ANNUAL_REPORTS.map(r => (
                <a key={r.year} href={r.link} target="_blank" rel="noreferrer"
                  className="flex items-center justify-between p-4 bg-white border border-neutral-200 rounded-2xl hover:border-brand-400 hover:shadow-sm transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                      <FileText size={16} className="text-brand-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-neutral-900">Annual Report {r.year}</p>
                      <p className="text-xs text-neutral-400">Audited financial statements</p>
                    </div>
                  </div>
                  <ExternalLink size={14} className="text-neutral-300 group-hover:text-brand-500 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div className="bg-brand-900 rounded-2xl p-8 text-white h-full flex flex-col">
            <h3 className="text-lg font-semibold mb-3">Financial Transparency</h3>
            <p className="text-brand-200 text-sm leading-relaxed mb-6">
              Our financial results are subjected to statutory audit and reviewed by the Comptroller and Auditor General of India (C&amp;AG). We ensure timely disclosure of subsidy releases from the Government of Andhra Pradesh.
            </p>
            <div className="space-y-3 mt-auto">
              {SUBSIDY.map(s => (
                <a key={s.id} href={s.link} target="_blank" rel="noreferrer"
                  className="flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors group">
                  <Download size={14} className="text-brand-300" />
                  <span className="text-sm text-brand-100 group-hover:text-white transition-colors">{s.title}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-2">Statutory Compliance</h2>
          <p className="text-sm text-neutral-500 mb-8">Audit and disclosure documents.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPLIANCE.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-card">
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-brand-600" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2">{title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-10 text-center">
          <h3 className="text-xl font-semibold text-neutral-900 mb-3">Regulatory Reporting</h3>
          <p className="text-sm text-neutral-500 max-w-xl mx-auto mb-6 leading-relaxed italic">
            "In accordance with the Electricity Act 2003, we file the Aggregate Revenue Requirement (ARR) consistently with APERC to ensure sustainable power distribution for our 12.2 million consumers."
          </p>
          <a href="/regulatory"
            className="inline-flex items-center gap-2 px-6 py-2.5 border border-brand-600 text-brand-600 text-sm font-medium rounded-xl hover:bg-brand-50 transition-colors">
            Visit Regulatory Center <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}
