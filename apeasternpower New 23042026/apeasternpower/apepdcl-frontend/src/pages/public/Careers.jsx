import React from 'react';
import { ExternalLink, FileText, Download } from 'lucide-react';

const NOTIFICATIONS = [
  { ref: 'Notification No. 01/2024', title: 'Recruitment of Junior Line Men (Village/Ward Secretariat)', deadline: 'Open', status: 'Apply' },
  { ref: 'Apprentice/2024', title: 'Engagement of Graduate / Diploma Apprentices (Board of Apprentice Training)', deadline: 'Rolling', status: 'Details' },
  { ref: 'Notification 2024-CGRF', title: 'Post of Chairperson (CGRF) — Visakhapatnam', deadline: '10 Jan 2025', status: 'New' },
];

const STEPS = ['Notification', 'Apply Online', 'Hall Ticket', 'Exam & Results'];

export default function Careers() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-brand-900 pt-16 pb-20 px-4 text-center">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Join the Journey</p>
          <h1 className="text-4xl font-light text-white mb-4">Careers &amp; Recruitment</h1>
          <p className="text-brand-200 max-w-2xl mx-auto text-base leading-relaxed">
            APEPDCL is more than just a power utility; it's a platform to build sustainable
            infrastructure and serve millions of lives across Andhra Pradesh.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-16">

        {/* Portal CTA */}
        <div className="flex flex-col md:flex-row gap-8 items-center bg-brand-50 border border-brand-100 rounded-2xl p-8">
          <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-brand-600 flex items-center justify-center text-4xl font-bold text-white shadow-lg">
            ⚡
          </div>
          <div className="flex-1">
            <span className="inline-block bg-brand-600 text-white text-xs font-semibold px-3 py-1 rounded-lg mb-3 uppercase tracking-wide">Apply Online</span>
            <h2 className="text-xl font-semibold text-neutral-900 mb-2">Official Recruitment Portal</h2>
            <p className="text-sm text-neutral-500 leading-relaxed mb-5 italic">
              "APEPDCL selection process is strictly merit-based and transparent. Candidates are
              advised to apply only via our official recruitment portal (COEET) to ensure authenticity."
            </p>
            <a href="https://www.apeasternpower.com/coeet" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors no-underline">
              <ExternalLink size={15} /> Access COEET Portal
            </a>
          </div>
        </div>

        {/* Notifications */}
        <div>
          <h2 className="text-xl font-semibold text-neutral-900 mb-6 pb-4 border-b border-neutral-200">Active Recruitment Notifications</h2>
          <div className="bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-neutral-900 text-white">
                    {['Notification Ref', 'Job Title / Designation', 'Deadline', 'Action'].map(h => (
                      <th key={h} className="text-left px-6 py-4 text-xs font-semibold uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {NOTIFICATIONS.map((n, i) => (
                    <tr key={i} className={`${i < NOTIFICATIONS.length - 1 ? 'border-b border-neutral-50' : ''} hover:bg-neutral-50 transition-colors`}>
                      <td className="px-6 py-4 text-xs font-mono text-neutral-500">{n.ref}</td>
                      <td className="px-6 py-4 font-medium text-neutral-800">{n.title}</td>
                      <td className="px-6 py-4 text-xs text-neutral-500">{n.deadline}</td>
                      <td className="px-6 py-4">
                        <button className="px-4 py-1.5 bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-semibold rounded-lg transition-colors uppercase tracking-wide">
                          {n.status}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Process steps */}
        <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-10">
          <h3 className="text-lg font-semibold text-neutral-900 text-center mb-8">Recruitment Process</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STEPS.map((step, i) => (
              <div key={step} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white border-2 border-brand-200 rounded-full flex items-center justify-center text-brand-700 font-bold text-lg shadow-sm mb-3">
                  {i + 1}
                </div>
                <p className="text-xs font-semibold text-neutral-700 uppercase tracking-wide">{step}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-3 justify-center mt-8">
            <button className="flex items-center gap-1.5 px-5 py-2 border border-brand-300 text-brand-700 hover:bg-brand-50 text-sm font-medium rounded-xl transition-colors">
              <FileText size={14} /> Check Results
            </button>
            <button className="flex items-center gap-1.5 px-5 py-2 border border-brand-300 text-brand-700 hover:bg-brand-50 text-sm font-medium rounded-xl transition-colors">
              <Download size={14} /> Download Hall Ticket
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
