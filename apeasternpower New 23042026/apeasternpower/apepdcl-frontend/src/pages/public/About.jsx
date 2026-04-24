import React from 'react';
import { Link } from 'react-router-dom';
import {
  Zap, Users, MapPin, Award, Shield,
  ChevronRight, CheckCircle, Building, Globe, Leaf
} from 'lucide-react';
import { Card, CardBody } from '../../components/ui/Card';

const STATS = [
  { v: '47 Lakh+', l: 'Consumers Served',   icon: Users },
  { v: '13',       l: 'Districts Covered',   icon: MapPin },
  { v: '1,42,000+', l: 'Circuit km Network', icon: Zap },
  { v: '2000',     l: 'Year Established',    icon: Building },
];

const MILESTONES = [
  { year: '2000', event: 'APEPDCL incorporated as a separate entity under AP Electricity Reforms' },
  { year: '2005', event: 'Achieved 100% rural electrification across all 13 districts' },
  { year: '2012', event: 'Launched online bill payment and consumer portal services' },
  { year: '2017', event: 'Awarded Best Distribution Company in Andhra Pradesh by MoP' },
  { year: '2020', event: 'Commissioned Smart Metering pilot for 50,000 consumers in Visakhapatnam' },
  { year: '2023', event: 'Exceeded 99.2% billing accuracy; launched PM-Surya Ghar solar scheme' },
];

const LEADERSHIP = [
  { name: 'Sri. K. Sankar Narayana',      role: 'Chairman & Managing Director' },
  { name: 'Sri. P. Radhakrishna Reddy',   role: 'Director (Finance)' },
  { name: 'Sri. V. Narasimha Rao',        role: 'Director (Technical)' },
  { name: 'Sri. M. Suresh Kumar',         role: 'Director (Operations)' },
];

const VALUES = [
  { icon: Shield, title: 'Reliability',    desc: 'Consistent power supply with minimal interruptions' },
  { icon: Users,  title: 'Consumer First', desc: 'Every decision centred on consumer satisfaction' },
  { icon: Leaf,   title: 'Sustainability', desc: 'Driving solar and green energy adoption across AP' },
  { icon: Globe,  title: 'Transparency',   desc: 'Open governance through RTI, APERC filings, and public reporting' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Corporate</p>
          <h1 className="text-4xl font-light text-white mb-4 max-w-2xl leading-tight">
            Powering Eastern<br />
            <span className="font-semibold">Andhra Pradesh</span>
          </h1>
          <p className="text-brand-200 text-lg max-w-2xl leading-relaxed mb-8">
            The Eastern Power Distribution Company of Andhra Pradesh Limited (APEPDCL) has been the
            backbone of electricity distribution across 13 districts since 2000 — serving over 47 lakh
            consumers with reliability and transparency.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/vision"
              className="inline-flex items-center gap-2 bg-white text-brand-900 px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-brand-50 transition-colors">
              Vision & Mission <ChevronRight size={14} />
            </Link>
            <Link to="/finance-resources"
              className="inline-flex items-center gap-2 border border-white/30 text-white px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-white/10 transition-colors">
              Annual Reports
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {STATS.map(({ v, l, icon: Icon }) => (
              <div key={l} className="text-center">
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center mx-auto mb-3">
                  <Icon size={18} className="text-brand-600" />
                </div>
                <p className="text-2xl font-bold text-neutral-900">{v}</p>
                <p className="text-sm text-neutral-500 mt-0.5">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-14 space-y-16">

        {/* About text + values */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-5">About APEPDCL</h2>
            <div className="space-y-4 text-neutral-600 leading-relaxed text-sm">
              <p>
                APEPDCL was incorporated on 1st April 2000 as part of the unbundling of the Andhra Pradesh
                State Electricity Board (APSEB). It is a State Government Undertaking registered under the
                Companies Act 1956, with CIN: U40109AP2000SGC034117.
              </p>
              <p>
                The company is responsible for distribution and retail supply of electricity in the districts
                of Visakhapatnam, Vizianagaram, Srikakulam, East Godavari, West Godavari, and several
                newly formed districts in Eastern Andhra Pradesh.
              </p>
              <p>
                APEPDCL operates under the regulatory oversight of the Andhra Pradesh Electricity Regulatory
                Commission (APERC) and is committed to providing quality power supply, consumer-friendly
                services, and sustainable energy solutions.
              </p>
            </div>
            <div className="mt-6 space-y-2">
              {[
                'Regulated by APERC under Electricity Act 2003',
                'Governed by AP Electricity Reform Act 1998',
                'Listed under Ministry of Power, GoI initiatives',
                'Participating in PM-Surya Ghar: Muft Bijli Yojana',
              ].map(item => (
                <div key={item} className="flex items-start gap-2 text-sm text-neutral-600">
                  <CheckCircle size={14} className="text-success-600 flex-shrink-0 mt-0.5" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="hover:shadow-md transition-shadow">
                <CardBody>
                  <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center mb-3">
                    <Icon size={16} className="text-brand-600" />
                  </div>
                  <h3 className="font-semibold text-neutral-900 text-sm mb-1">{title}</h3>
                  <p className="text-xs text-neutral-500 leading-relaxed">{desc}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>

        {/* Milestones */}
        <div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-10 text-center">Key Milestones</h2>
          <div className="relative pl-8 border-l-2 border-neutral-200 space-y-8">
            {MILESTONES.map(({ year, event }) => (
              <div key={year} className="relative">
                <div className="absolute -left-[2.35rem] w-4 h-4 rounded-full bg-brand-600 border-4 border-white shadow" />
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-600 mb-1">{year}</p>
                <p className="text-sm text-neutral-700">{event}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership */}
        <div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-8 text-center">Board of Directors</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LEADERSHIP.map(({ name, role }) => (
              <Card key={name}>
                <CardBody className="text-center py-8">
                  <div className="w-14 h-14 rounded-full bg-brand-50 border-2 border-brand-100 flex items-center justify-center mx-auto mb-4">
                    <Users size={22} className="text-brand-600" />
                  </div>
                  <p className="font-semibold text-neutral-900 text-sm">{name}</p>
                  <p className="text-xs text-neutral-500 mt-1 leading-snug">{role}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-brand-900 rounded-2xl p-10 text-center text-white">
          <h2 className="text-2xl font-semibold mb-3">Serving Eastern Andhra Pradesh Since 2000</h2>
          <p className="text-brand-300 text-sm mb-6 max-w-lg mx-auto">
            Explore consumer services, file grievances, or learn about our sustainability initiatives.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/bill-fetch"
              className="px-6 py-2.5 bg-white text-brand-900 rounded-xl text-sm font-semibold hover:bg-brand-50 transition-colors">
              Pay Your Bill
            </Link>
            <Link to="/contacts"
              className="px-6 py-2.5 border border-white/30 text-white rounded-xl text-sm font-medium hover:bg-white/10 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
