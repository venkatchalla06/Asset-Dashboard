import React from 'react';
import { Award } from 'lucide-react';

const ACHIEVEMENTS = [
  {
    year: 'Latest',
    title: 'Modernization & Grid Reliability',
    points: [
      'Reliable 24×7 power supply provided through IPDS (Urban) and DDUGJY (Rural) schemes with 100% completion.',
      'Conversion of overhead networks to Underground cable system in Visakhapatnam (₹720 Cr World Bank project).',
      'Implementation of R-DAS (Real Time Data Acquisition) and Outage Management System for YoY interruption reduction.',
      'Completion of SCADA system for 28 substations in Visakhapatnam.',
      'Recruitment of 2416 Junior Linemen and 15 Assistant Executive Engineers for better service delivery.',
      '9 Hours day-time Agriculture supply extended to most feeders under Navaratnalu program.',
      '7.5 Lakhs SC/ST consumers availing free power up to 200 units per month.',
      '100% village household electrification achieved under Power For All scheme.',
      'Deployment of 24,330 5-star rated Distribution Transformers and 40 Electric Vehicles.',
      '1st Place in 20th National Awards for Excellence in Energy Management (CII) 2019.',
    ],
  },
  {
    year: '2018',
    title: 'Infrastructural Growth',
    points: [
      'Submission of ₹1032 Cr DPR for World Bank reliable power projects.',
      'Replacement of 32.48 Lakh old meters with new IRDA meters.',
      'New connection registration extended through Mee-Seva centres.',
      'Added 7,129 new Distribution Transformers and 1.14 Lakh new services.',
      'Completed 687 KM of new 11 KV lines and 141 new 11 KV feeders.',
      'Awards: Fastest Rural Electrification (IPPAI), Quality of Service (ICC), National Energy Conservation (BEE).',
    ],
  },
  {
    year: '2017',
    title: 'Tribal Electrification & Urban IPDS',
    points: [
      'Electrification of 158 tribal hamlets under DDG Scheme (Visakhapatnam & Srikakulam).',
      'Construction of 34 new substations under IPDS scheme (₹300 Cr sanctioned).',
      'Strengthening infrastructure in MP-adopted villages with 80 new substations.',
      'Distributed 6,000 solar-powered pump sets (3HP and 5HP) with GoI support.',
    ],
  },
  {
    year: '2016',
    title: 'Energy Efficiency Milestones',
    points: [
      'Achieved T&D loss record of 4.18%.',
      'DELP Program: Distributed 75.40 Lakh LED bulbs, saving 690.57 million units (₹257 Cr).',
      'Solar Rooftop: Achieved 5.95 MW through 343 connections.',
    ],
  },
  {
    year: '2015',
    title: 'Operational Excellence',
    points: [
      'Lowest T&D losses of 5.48% for the year 2015-16.',
      'Implementation of OMS (Outage Management System) across 3169 feeders.',
      'Centralized payment system for timely contractor bill releases.',
    ],
  },
];

export default function Achievements() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Corporate History</p>
          <h1 className="text-4xl font-light text-white mb-4">Milestones &amp; Success</h1>
          <p className="text-brand-200 max-w-xl text-base leading-relaxed">
            APEPDCL has consistently set benchmarks in the power distribution sector through
            innovation, efficiency, and infrastructural excellence.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4 py-16">
        {/* Timeline */}
        <div className="space-y-12">
          {ACHIEVEMENTS.map((group, idx) => (
            <div key={idx} className="relative pl-8 border-l-2 border-neutral-200">
              <div className="absolute -left-[1.1rem] top-0 w-8 h-8 rounded-full bg-brand-600 border-4 border-white shadow flex items-center justify-center">
                <Award size={13} className="text-white" />
              </div>
              <div className="mb-3">
                <span className="inline-block bg-brand-600 text-white text-xs font-semibold px-3 py-1 rounded-lg mb-2">{group.year}</span>
                <h3 className="text-lg font-semibold text-neutral-900">{group.title}</h3>
              </div>
              <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-5">
                <ul className="space-y-3">
                  {group.points.map((point, i) => (
                    <li key={i} className="flex gap-3 text-sm text-neutral-600 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-500 flex-shrink-0 mt-2" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 bg-brand-600 rounded-2xl p-10 text-white text-center">
          <h3 className="text-2xl font-light mb-3">A Journey of Excellence</h3>
          <p className="text-brand-100 max-w-md mx-auto mb-6">
            Our commitment to delivering "Quality Power to All" continues to drive us towards
            even greater technological and operational heights.
          </p>
          <a href="/contacts" className="inline-block px-6 py-2.5 bg-white text-brand-700 font-semibold text-sm rounded-xl hover:bg-brand-50 transition-colors no-underline">
            Contact Corporate Office
          </a>
        </div>
      </div>
    </div>
  );
}
