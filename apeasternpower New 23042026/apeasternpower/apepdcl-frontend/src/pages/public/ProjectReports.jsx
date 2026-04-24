import React from 'react';
import { ExternalLink, Zap, Building2, Clock, BarChart2 } from 'lucide-react';

const PROJECTS = [
  { icon: BarChart2, title: 'Revamped Distribution Sector Scheme (RDSS)', desc: 'Reform-based and result-linked scheme to improve operational efficiency.',         link: 'https://www.apeasternpower.com/footerOngoingprojects' },
  { icon: Zap,       title: 'High Voltage Distribution System (HVDS)',     desc: 'Reducing technical losses and improving voltage profiles for agriculture.',         link: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//Regulatory/APERCApprovals25082021/&fileName=1.HVDS_APPROVAL.pdf' },
  { icon: Building2, title: 'Indoor Substations Investment',               desc: 'Upgrading urban distribution infrastructure with compact indoor substations.',      link: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//Regulatory/APERCApprovals25082021/&fileName=2.INDOORSS_APPROVAL.pdf' },
  { icon: Clock,     title: '24×7 Power For All (SSHQ)',                   desc: 'Ensuring 24-hour supply monitoring across all substation headquarters.',            link: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//Regulatory/APERCApprovals25082021/&fileName=4.24_HRS_SSHQ_APPROVAL.pdf' },
];

const PROPOSALS = [
  { label: 'Component A', title: 'Distribution Transformers' },
  { label: 'Component B', title: 'Sub-transmission Lines' },
  { label: 'Component C', title: '33 kV Interlinking' },
  { label: 'Component D', title: 'Spun Pole Network' },
];

export default function ProjectReports() {
  return (
    <div>
      <div className="bg-neutral-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-3">Infrastructure Portfolio</p>
          <h1 className="text-4xl font-light text-white mb-4">Status &amp; Project Reports</h1>
          <p className="text-neutral-300 max-w-2xl text-base leading-relaxed">
            APEPDCL is pioneering several central and state-sponsored infrastructure modernization schemes to ensure grid reliability and efficiency.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-14">

        <div>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-semibold text-neutral-900 mb-1">Ongoing Projects</h2>
              <p className="text-sm text-neutral-500">Real-time status and investment proposals for key infrastructure schemes.</p>
            </div>
            <span className="hidden md:block text-xs font-semibold uppercase tracking-widest text-brand-600 bg-brand-50 px-3 py-1.5 rounded-full">FY 2024-25</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map(({ icon: Icon, title, desc, link }) => (
              <div key={title} className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-card hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-brand-600" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2 leading-snug">{title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed mb-4">{desc}</p>
                <a href={link} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-600 hover:underline">
                  View Details / PDF <ExternalLink size={11} />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-brand-900 rounded-2xl p-10 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-xl font-semibold mb-3">Investment Proposals</h3>
              <p className="text-brand-200 text-sm leading-relaxed mb-6">
                Explore the technical and financial justifications for our core assets. Approved by APERC, these proposals outline our commitment to long-term distribution excellence.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {PROPOSALS.map(p => (
                  <div key={p.label} className="p-4 bg-white/10 rounded-xl border border-white/10 hover:bg-white/20 transition-colors cursor-pointer">
                    <p className="text-xs font-semibold text-brand-300 mb-1 uppercase tracking-wide">{p.label}</p>
                    <p className="text-sm font-medium">{p.title}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center">
              <div className="w-14 h-14 rounded-2xl bg-neutral-100 flex items-center justify-center mx-auto mb-4">
                <BarChart2 size={24} className="text-neutral-600" />
              </div>
              <h4 className="font-semibold text-neutral-900 mb-2">Proposal Archive</h4>
              <p className="text-xs text-neutral-500 mb-6 leading-relaxed">Access historical 33 KV interlinking and Spun Pole investment documents.</p>
              <button className="w-full py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-medium rounded-xl transition-colors">
                Browse PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
