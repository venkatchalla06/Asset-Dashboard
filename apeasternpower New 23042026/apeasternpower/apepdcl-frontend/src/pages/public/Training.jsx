import React from 'react';
import { BookOpen, Monitor, Shield, ExternalLink } from 'lucide-react';

const STATS = [
  { year: '2023-24', techPrograms: 145, techParticipants: 2890, nonTechPrograms: 85, nonTechParticipants: 1250 },
  { year: '2022-23', techPrograms: 130, techParticipants: 2450, nonTechPrograms: 70, nonTechParticipants: 1100 },
];

const INFRA = [
  { icon: BookOpen, title: 'Green Building Campus',  desc: 'ECBC-compliant facility with acoustically treated classrooms and an interactive computer lab for SAP, GIS, and Smart Metering training.' },
  { icon: Monitor,  title: 'Power Systems Lab',      desc: 'Live-training floor with 11 kV Circuit Breakers, RMUs, transformer models, LT feeder pillars, and service pillars for hands-on O&M.' },
  { icon: Shield,   title: 'SURAKSHA Program',       desc: 'A unique safety intervention for line staff and families, combining safety consciousness with financial planning for front-line employees.' },
];

const CALENDARS = [
  { label: 'Executive Training Calendar', url: 'https://www.apeasternpower.com/f5rSAAwL29T+4jBmrpXl7PFRsog=?filePath=/upload/External_Files//training/visakhapatnam/ExecutiveTrainingCalendar2024_25.pdf' },
  { label: 'Line Staff (O&M) Calendar',   url: 'https://www.apeasternpower.com/f5rSAAwL29T+4jBmrpXl7PFRsog=?filePath=/upload/External_Files//training/visakhapatnam/OandMTrainingCalendar2024_25.pdf' },
];

export default function Training() {
  return (
    <div>
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Empowered Workforce</p>
          <h1 className="text-4xl font-light text-white mb-4">Eastern Power Training Institute</h1>
          <p className="text-brand-200 max-w-2xl text-base leading-relaxed">
            EPTI is our cornerstone for excellence, located at Sagar Nagar, Visakhapatnam, focusing on capacity building across all cadres of APEPDCL.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-14">

        <div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-2">World-Class Infrastructure</h2>
          <p className="text-sm text-neutral-500 mb-8">State-of-the-art facilities for technical and management excellence.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INFRA.map(({ icon: Icon, title, desc }) => (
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

        <div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-2">Training Progress</h2>
          <p className="text-sm text-neutral-500 mb-8">Annual training statistics across technical and non-technical programs.</p>
          <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-brand-900 text-white">
                  <th rowSpan={2} className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wide border-r border-white/10">Financial Year</th>
                  <th colSpan={2} className="text-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wide border-r border-white/10">Technical Programs</th>
                  <th colSpan={2} className="text-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wide">Non-Technical</th>
                </tr>
                <tr className="bg-brand-800 text-brand-100">
                  {['Programs', 'Participants', 'Programs', 'Participants'].map((h, i) => (
                    <th key={i} className={`text-center px-6 py-2.5 text-xs font-medium ${i < 3 ? 'border-r border-white/10' : ''}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-50">
                {STATS.map(s => (
                  <tr key={s.year} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-neutral-900 bg-neutral-50 border-r border-neutral-100">{s.year}</td>
                    <td className="px-6 py-4 text-center text-neutral-700 border-r border-neutral-100">{s.techPrograms}</td>
                    <td className="px-6 py-4 text-center font-bold text-brand-700 border-r border-neutral-100">{s.techParticipants.toLocaleString()}</td>
                    <td className="px-6 py-4 text-center text-neutral-700 border-r border-neutral-100">{s.nonTechPrograms}</td>
                    <td className="px-6 py-4 text-center font-bold text-brand-700">{s.nonTechParticipants.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-brand-900 rounded-2xl p-10 text-center text-white">
          <h3 className="text-2xl font-semibold mb-3">Induction &amp; L&amp;D</h3>
          <p className="text-brand-200 text-sm max-w-xl mx-auto mb-8 leading-relaxed">
            Our training calendar covers Induction for new recruits, Promotional mandatory programs, and specialized Management Development cycles to prepare our leadership for the smart grid future.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {CALENDARS.map(c => (
              <a key={c.label} href={c.url} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-xl transition-colors border border-white/20">
                {c.label} <ExternalLink size={13} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
