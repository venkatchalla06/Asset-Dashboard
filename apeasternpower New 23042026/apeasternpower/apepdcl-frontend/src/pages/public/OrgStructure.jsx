import React from 'react';
import { User, Users } from 'lucide-react';

const ORG = [
  {
    title: 'Chairman & Managing Director (CMD)',
    name: 'IAS Officer (GoAP Nominee)',
    level: 0,
    children: [
      {
        title: 'Director (Finance)',
        level: 1,
        children: [
          { title: 'CGM (Finance & Accounts)', level: 2 },
          { title: 'CGM (Revenue)', level: 2 },
        ],
      },
      {
        title: 'Director (Technical)',
        level: 1,
        children: [
          { title: 'CGM (Engineering)', level: 2 },
          { title: 'CGM (Operations)', level: 2 },
          { title: 'CGM (IT & Engineering)', level: 2 },
        ],
      },
      {
        title: 'Director (HR & Admin)',
        level: 1,
        children: [
          { title: 'CGM (HR & Administration)', level: 2 },
          { title: 'CGM (Vigilance)', level: 2 },
        ],
      },
    ],
  },
];

const CIRCLES = [
  { code: 'VSP', name: 'Visakhapatnam Circle',   ce: 'CE(Visakhapatnam)',   subs: ['SE (City)', 'SE (Rural)', 'SE (Projects)'] },
  { code: 'VZM', name: 'Vizianagaram Circle',    ce: 'CE(Vizianagaram)',    subs: ['SE (North)', 'SE (South)'] },
  { code: 'SKL', name: 'Srikakulam Circle',       ce: 'CE(Srikakulam)',      subs: ['SE (Srikakulam)', 'SE (Palasa)'] },
  { code: 'EG',  name: 'East Godavari Circle',   ce: 'CE(East Godavari)',   subs: ['SE (Kakinada)', 'SE (Rajahmundry)', 'SE (Konaseema)'] },
  { code: 'WG',  name: 'West Godavari Circle',   ce: 'CE(West Godavari)',   subs: ['SE (Eluru)', 'SE (Bhimavaram)'] },
];

const CADRE = [
  { role: 'CMD / Director', count: '4', color: 'bg-brand-900 text-white' },
  { role: 'CGM / GM', count: '12', color: 'bg-brand-700 text-white' },
  { role: 'CE / SE', count: '28', color: 'bg-brand-500 text-white' },
  { role: 'EE / AEE', count: '180+', color: 'bg-brand-100 text-brand-900' },
  { role: 'AE / JE', count: '1,200+', color: 'bg-neutral-100 text-neutral-700' },
  { role: 'Total Employees', count: '18,000+', color: 'bg-neutral-800 text-white' },
];

function OrgNode({ node }) {
  const colors = [
    'bg-brand-900 text-white border-brand-900',
    'bg-brand-700 text-white border-brand-700',
    'bg-brand-50 text-brand-900 border-brand-300',
  ];
  const cls = colors[node.level] || colors[2];
  return (
    <div className="flex flex-col items-center">
      <div className={`border-2 rounded-2xl px-5 py-3 text-center min-w-[180px] max-w-[220px] shadow-sm ${cls}`}>
        <p className="text-xs font-bold leading-snug">{node.title}</p>
        {node.name && <p className="text-xs opacity-70 mt-0.5">{node.name}</p>}
      </div>
      {node.children && (
        <>
          <div className="w-px h-6 bg-neutral-300" />
          <div className="flex gap-6 items-start relative">
            <div className="absolute top-0 left-0 right-0 h-px bg-neutral-300" style={{ top: 0 }} />
            {node.children.map((child, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-px h-6 bg-neutral-300" />
                <OrgNode node={child} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function OrgStructure() {
  return (
    <div>
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Corporate Governance</p>
          <h1 className="text-4xl font-light text-white mb-4">Organizational Structure</h1>
          <p className="text-brand-200 max-w-2xl text-base leading-relaxed">
            APEPDCL is governed by a Board of Directors and led by a CMD appointed by the Government of Andhra Pradesh. The organization is structured across functional directorates and regional operation circles.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-16">

        {/* Board hierarchy */}
        <div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-8">Board & Senior Management</h2>
          <div className="overflow-x-auto pb-4">
            <div className="flex justify-center min-w-max px-4">
              {ORG.map((node, i) => <OrgNode key={i} node={node} />)}
            </div>
          </div>
        </div>

        {/* Operation circles */}
        <div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-2">Operation Circles</h2>
          <p className="text-sm text-neutral-500 mb-8">Each circle is headed by a Chief Engineer (CE) reporting to the Director (Technical).</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CIRCLES.map(c => (
              <div key={c.code} className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center">
                    <span className="text-xs font-bold text-brand-700">{c.code}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900 text-sm">{c.name}</p>
                    <p className="text-xs text-brand-600">{c.ce}</p>
                  </div>
                </div>
                <div className="space-y-1.5">
                  {c.subs.map(s => (
                    <div key={s} className="flex items-center gap-2 text-xs text-neutral-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-neutral-300" />
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Workforce stats */}
        <div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-8">Workforce Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CADRE.map(c => (
              <div key={c.role} className={`${c.color} rounded-2xl p-5 text-center`}>
                <p className="text-2xl font-bold mb-1">{c.count}</p>
                <p className="text-xs opacity-80 leading-snug">{c.role}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8 flex items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-brand-100 flex items-center justify-center flex-shrink-0">
            <Users size={26} className="text-brand-700" />
          </div>
          <div>
            <p className="font-semibold text-neutral-900 mb-1">Board of Directors</p>
            <p className="text-sm text-neutral-500 leading-relaxed">
              The Board comprises GoAP-nominated IAS officers, independent directors, and functional directors. The Board meets quarterly to review financial performance, capital expenditure, and regulatory compliance. For the latest Board composition, refer to the Annual Report.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
