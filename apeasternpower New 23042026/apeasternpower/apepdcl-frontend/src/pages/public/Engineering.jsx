import React from 'react';
import { Download, Shield, Cpu, Layers } from 'lucide-react';

const DOCS = [
  { subject: 'Transform & Switchgear',  desc: 'Technical specifications for indoor and outdoor GIS switchgear.',  author: 'CGM(IT & Engg)',    size: '2.5 MB' },
  { subject: 'UG Cable Standards',       desc: 'Civil works and laying standards for underground HR-PVC cables.',  author: 'GM(Technical)',     size: '1.8 MB' },
  { subject: 'Substation Layouts',       desc: 'Standard architectural and electrical diagrams for 33/11kV substations.', author: 'CGM(Engineering)', size: '4.2 MB' },
  { subject: 'Distribution Transformers', desc: 'Specifications for 25kVA to 500kVA distribution transformers.',   author: 'SE(Design)',        size: '3.0 MB' },
  { subject: 'LT/HT Line Standards',     desc: 'Construction standards for overhead LT and HT lines.',             author: 'CGM(Engineering)', size: '2.1 MB' },
];

export default function Engineering() {
  return (
    <div>
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Technical Standards</p>
          <h1 className="text-4xl font-light text-white mb-4">Engineering Materials &amp; Standards</h1>
          <p className="text-brand-200 max-w-2xl text-base leading-relaxed">
            Standardizing the building blocks of our network with approved engineering specifications and technical documentation.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-14">

        {/* Standards table */}
        <div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-2">Standardization Repository</h2>
          <p className="text-sm text-neutral-500 mb-8">Approved engineering materials and equipment codes.</p>
          <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-100 bg-neutral-50">
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-neutral-500 uppercase tracking-wide">Subject</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-neutral-500 uppercase tracking-wide">Description</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-neutral-500 uppercase tracking-wide">Author</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-neutral-500 uppercase tracking-wide">Download</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-50">
                {DOCS.map(d => (
                  <tr key={d.subject} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-neutral-900">{d.subject}</td>
                    <td className="px-6 py-4 text-neutral-500 text-xs max-w-xs">{d.desc}</td>
                    <td className="px-6 py-4 text-neutral-500 text-xs">{d.author}</td>
                    <td className="px-6 py-4">
                      <button className="flex items-center gap-1.5 text-xs text-brand-600 font-medium hover:underline">
                        <Download size={13} /> PDF ({d.size})
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Shield, title: 'Quality Assurance', desc: 'Every component undergoes rigorous pre-dispatch inspection (PDI) to meet APEPDCL performance and safety benchmarks.' },
            { icon: Cpu,    title: 'Smart Grid Tech',   desc: 'Adopted SCADA, R-DAS, and GIS mapping to optimize network availability and reduce outage response time.' },
            { icon: Layers, title: 'Innovation',        desc: 'Continuous adoption of smart metering and MDMS technology to enable data-driven distribution management.' },
          ].map(({ icon: Icon, title, desc }) => (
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
    </div>
  );
}
