import React from 'react';
import { Zap, Lightbulb, TrendingUp, Leaf } from 'lucide-react';

const PILLARS = [
  { icon: Zap,         title: 'Reliability',     desc: 'To supply 24×7 quality power at global standards to all consumers.' },
  { icon: Lightbulb,   title: 'Innovation',       desc: 'To render world class services to the consumers through continual innovation and adoption of latest IT tools embedded with communication technologies.' },
  { icon: TrendingUp,  title: 'Viability',        desc: 'To enhance operational efficiency and financial viability of power utilities for ensuring affordable cost effective power supply to the end consumers.' },
  { icon: Leaf,        title: 'Sustainability',   desc: 'To promote energy efficiency measures for achieving energy security and in the interests of environmental protection.' },
];

const VALUES = ['Transparency', 'Innovation', 'Efficiency', 'Integrity'];

export default function Vision() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Our Identity</p>
          <h1 className="text-4xl font-light text-white mb-4">Vision &amp; Mission</h1>
          <p className="text-brand-200 max-w-xl text-base leading-relaxed">
            The guiding principles of APEPDCL committed to excellence in service and societal
            welfare through efficient power distribution.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-16">

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PILLARS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-5 bg-white border border-neutral-100 rounded-2xl p-6 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                <Icon size={20} className="text-brand-600" />
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900 mb-2">{title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-neutral-900 mb-2">Corporate Values</h2>
          <p className="text-sm text-neutral-500 mb-8 max-w-md mx-auto">
            The foundation of our operations rests on these four pillars of excellence and customer commitment.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {VALUES.map(v => (
              <div key={v} className="py-3 px-4 border border-brand-200 bg-brand-50 rounded-xl text-brand-700 font-semibold text-sm uppercase tracking-wide">
                {v}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
