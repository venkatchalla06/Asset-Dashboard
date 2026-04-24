import React from 'react';
import { ExternalLink, FileText } from 'lucide-react';

const IND_DOCS = [
  { title: 'HT/LT Industrial Connection Procedure', desc: 'Step-by-step guide for entrepreneurs.', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//EoDB/&fileName=Procedure.pdf' },
  { title: 'Internal Service Timelines', desc: 'APEPDCL internal memo on delivery benchmarks.', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//EoDB/&fileName=Internal_Timelines_Memo_Enclosure.pdf' },
  { title: 'Sick Industries Revival Policy', desc: 'Procedures for long-closure revival (Valid till 2027).', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//EoDB/&fileName=Policy_on_Revival_of_Sick_Industries_Upto_31032027.pdf' },
];

const REFORMS = [
  { area: 'Service Delivery', reform: 'Reform 174: Online verification of electrical connection authenticity.', href: 'https://www.apeasternpower.com/eodbReg' },
  { area: 'Quality Assurance', reform: 'Reform 176: Real-time dashboard for Quality of Electricity Supply (SAIFI/SAIDI).', href: 'https://oms.apeasternpower.com/getEODBReport' },
  { area: 'Grievance', reform: 'Reform 177: Online grievance mechanism with escalation matrix.', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//EoDB/&fileName=procedure_reform177.pdf' },
  { area: 'Title Transfer', reform: 'Reform 90: Fee details for mutation and name/title transfer change.', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//EoDB/&fileName=Feedetails_reform90.pdf' },
];

export default function EoDB() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-neutral-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-3">Business Reform Action Plan</p>
          <h1 className="text-4xl font-light text-white mb-4">Ease of Doing Business</h1>
          <p className="text-neutral-300 max-w-xl text-base leading-relaxed">
            APEPDCL strictly adheres to BRAP guidelines to ensure friction-free power access
            for industrial and commercial growth in the region.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-12">

        {/* Industrial docs + Status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-neutral-900 mb-5 pb-4 border-b border-neutral-200">Industrial Connections</h2>
            <div className="space-y-3">
              {IND_DOCS.map(doc => (
                <a key={doc.title} href={doc.href} target="_blank" rel="noreferrer"
                  className="group flex items-center justify-between bg-white border border-neutral-100 hover:border-brand-300 rounded-xl p-4 transition-all no-underline">
                  <div className="flex items-start gap-3">
                    <FileText size={15} className="text-neutral-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-neutral-800 group-hover:text-brand-700 transition-colors">{doc.title}</p>
                      <p className="text-xs text-neutral-400 mt-0.5">{doc.desc}</p>
                    </div>
                  </div>
                  <ExternalLink size={13} className="text-neutral-300 group-hover:text-brand-500 flex-shrink-0 ml-3 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <a href="https://oms.apeasternpower.com/industrialAreaReport?circle=&areaId=&fromdatepicker=&todatepicker="
              target="_blank" rel="noreferrer"
              className="bg-brand-600 hover:bg-brand-700 rounded-2xl p-7 text-white transition-colors no-underline">
              <h3 className="font-semibold mb-2">Industrial Feeder Status</h3>
              <p className="text-sm text-brand-100 mb-4">Track real-time outages and maintenance schedules for industrial feeders across all operation circles.</p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-colors">
                View Outage Report <ExternalLink size={11} />
              </span>
            </a>

            <div className="grid grid-cols-2 gap-4">
              <a href="https://onlineapp.apeasternpower.com/ltNewConnectionRequestStatus"
                target="_blank" rel="noreferrer"
                className="bg-neutral-50 border border-neutral-200 rounded-xl p-5 text-center hover:bg-brand-50 hover:border-brand-200 transition-colors no-underline">
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wide mb-1">LT Status</p>
                <p className="text-sm font-medium text-neutral-800">Track LT Connection</p>
              </a>
              <a href="https://htonlineapp.apeasternpower.com/htNewConnectionRequestStatus"
                target="_blank" rel="noreferrer"
                className="bg-neutral-50 border border-neutral-200 rounded-xl p-5 text-center hover:bg-brand-50 hover:border-brand-200 transition-colors no-underline">
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wide mb-1">HT Status</p>
                <p className="text-sm font-medium text-neutral-800">Track HT Connection</p>
              </a>
            </div>
          </div>
        </div>

        {/* BRAP table */}
        <div>
          <h2 className="text-lg font-semibold text-neutral-900 mb-5 pb-4 border-b border-neutral-200">Compliance Reform Action Plan (BRAP)</h2>
          <div className="bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-neutral-900 text-white">
                    {['Focus Area', 'Reform Details', 'Resources'].map(h => (
                      <th key={h} className="text-left px-6 py-4 text-xs font-semibold uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {REFORMS.map((r, i) => (
                    <tr key={i} className={`${i < REFORMS.length - 1 ? 'border-b border-neutral-50' : ''} hover:bg-neutral-50 transition-colors`}>
                      <td className="px-6 py-4 font-semibold text-neutral-800 whitespace-nowrap">{r.area}</td>
                      <td className="px-6 py-4 text-neutral-500 leading-relaxed">{r.reform}</td>
                      <td className="px-6 py-4">
                        <a href={r.href} target="_blank" rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-800 transition-colors no-underline">
                          View <ExternalLink size={11} />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
