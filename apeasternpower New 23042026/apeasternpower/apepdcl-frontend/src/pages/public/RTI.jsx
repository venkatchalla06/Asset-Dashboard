import React from 'react';
import { Download, Clock, HelpCircle } from 'lucide-react';

const FAQS = [
  { q: 'What is the Right to Information Act 2005?', a: 'The Government of India has enacted "Right to Information Act 2005" to provide for setting out the practical regime of right to information for citizens and to secure access to information under the control of Public Authorities in order to promote transparency and accountability.' },
  { q: 'Who can ask for information?', a: 'Any citizen can request for information by making an application in writing in English / Telugu / official language of the area, together with the prescribed fees.' },
  { q: 'Who will give information?', a: 'The State Public Information Officer (SPIO) of APEPDCL Corporate Office or State Asst. Public Information Officers (SAPIO) in all Operation Circle Offices.' },
];

const RESPONSE_TIMES = [
  { type: 'Concerning Life / Liberty', time: '48 Hours' },
  { type: 'General Application', time: '30 Days' },
  { type: 'Transferred from other Public Authority', time: '+5 Days' },
  { type: 'Third Party Interest', time: '40 Days' },
];

const FEE_TABLE = [
  { level: 'Village Level Authorities', fee: 'No Fee' },
  { level: 'Mandal Level Authorities', fee: '₹5/-' },
  { level: 'Other Public Authorities', fee: '₹10/-' },
];

const PRICED = [
  { item: 'A4 or A3 Size Paper', cost: '₹2/- per page' },
  { item: 'Larger Size Paper', cost: 'Actual Cost' },
  { item: 'Maps and Plans', cost: 'Actual Cost' },
  { item: 'Floppy (1.44 MB)', cost: '₹50/-' },
  { item: 'CD (700 MB)', cost: '₹100/-' },
  { item: 'DVD', cost: '₹200/-' },
];

export default function RTI() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Transparency &amp; Governance</p>
          <h1 className="text-4xl font-light text-white mb-4">Right to Information</h1>
          <p className="text-brand-200 max-w-xl text-base leading-relaxed">
            Empowering citizens through transparent protocols and structured access to
            corporate information under the RTI Act 2005.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">

          {/* Left: FAQs + Response Times */}
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-neutral-900 mb-5 pb-4 border-b border-neutral-200">Essential RTI Info</h2>
              <div className="space-y-6">
                {FAQS.map(faq => (
                  <div key={faq.q} className="flex gap-3">
                    <HelpCircle size={16} className="text-brand-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-neutral-800 mb-1">{faq.q}</p>
                      <p className="text-sm text-neutral-500 leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={15} className="text-neutral-600" />
                <h4 className="font-semibold text-neutral-800 text-sm uppercase tracking-wide">Response Times</h4>
              </div>
              <div className="space-y-2">
                {RESPONSE_TIMES.map(r => (
                  <div key={r.type} className="flex justify-between text-sm py-2 border-b border-neutral-100 last:border-0">
                    <span className="text-neutral-600">{r.type}</span>
                    <span className="font-semibold text-neutral-800 tabular-nums">{r.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Fee structure */}
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-neutral-900 mb-5 pb-4 border-b border-neutral-200">Fee Structure</h2>
              <div className="bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-sm mb-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-neutral-900 text-white">
                      <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide">Authority Level</th>
                      <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide">Application Fee</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FEE_TABLE.map((f, i) => (
                      <tr key={i} className={`${i < FEE_TABLE.length - 1 ? 'border-b border-neutral-50' : ''} hover:bg-neutral-50`}>
                        <td className="px-5 py-3 text-neutral-700">{f.level}</td>
                        <td className="px-5 py-3 font-semibold text-brand-700">{f.fee}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h4 className="text-sm font-semibold text-neutral-700 uppercase tracking-wide mb-3">Priced Materials / Copies</h4>
              <div className="bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-sm">
                  <tbody>
                    {PRICED.map((m, i) => (
                      <tr key={i} className={`${i % 2 === 0 ? 'bg-white' : 'bg-neutral-50'} ${i < PRICED.length - 1 ? 'border-b border-neutral-50' : ''}`}>
                        <td className="px-5 py-2.5 text-neutral-600">{m.item}</td>
                        <td className="px-5 py-2.5 text-right font-medium text-neutral-800">{m.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 bg-brand-50 border border-brand-100 rounded-xl p-4 text-xs text-neutral-600 leading-relaxed">
                <strong className="text-neutral-800">Note:</strong> Applicants below poverty line (BPL) are exempted from paying application fees and
                costs of information. Please attach a copy of the BPL / Antyodaya ration card.
              </div>
            </div>
          </div>
        </div>

        {/* Application format */}
        <div className="bg-neutral-900 rounded-2xl p-8 text-white">
          <h2 className="text-xl font-semibold text-center mb-2">Application Format — RTI Act</h2>
          <p className="text-neutral-400 text-sm text-center mb-8">Submit to SPIO / SAPIO using this format</p>

          <div className="bg-white text-neutral-800 rounded-xl p-8 font-mono text-sm leading-loose border-t-4 border-brand-500 max-w-2xl mx-auto">
            <div className="text-right mb-6 text-xs text-neutral-400">I.D. No: __________________ <span className="italic">(For official use)</span></div>
            <p className="mb-4">To,<br/>The State Public Information Officer,<br/>APEPDCL, Circle / Corporate Office.</p>
            <div className="space-y-3 text-xs">
              <p>1. Name of the Applicant: ________________________________________________</p>
              <p>2. Address: _____________________________________________________________</p>
              <p>3. Particulars of Information Required:<br/>
                &nbsp;&nbsp; (a) Concerned Department: __________________________________<br/>
                &nbsp;&nbsp; (b) Details of information: ____________________________________<br/>
                &nbsp;&nbsp; (c) Period required: __________________________________________
              </p>
              <p>4. Application Fee: Rs. 10/- &nbsp;&nbsp; Receipt No: _________ &nbsp;&nbsp; Date: _________</p>
            </div>
            <div className="mt-10 flex justify-between text-xs">
              <div>Place: ____________<br/>Date: ____________</div>
              <div className="text-center italic">__________________________<br/>Signature of Applicant</div>
            </div>
          </div>

          <div className="text-center mt-8">
            <button className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors">
              <Download size={15} /> Download RTI Application Format (PDF)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
