import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import Logo from '../ui/Logo';

const FOOTER_LINKS = {
  'Quick Links': [
    { to: '/bill-fetch',       label: 'View & Pay Bill' },
    { to: '/new-connection',   label: 'New Connection' },
    { to: '/solar-registration', label: 'Solar Rooftop' },
    { to: '/complaint-registration', label: 'File Complaint' },
    { to: '/outages',          label: 'Outage Status' },
    { to: '/service-status',   label: 'Track Application' },
  ],
  'Corporate': [
    { to: '/about',            label: 'About APEPDCL' },
    { to: '/vision',           label: 'Vision & Mission' },
    { to: '/achievements',     label: 'Achievements' },
    { to: '/finance-resources', label: 'Financial Reports' },
    { to: '/csr',              label: 'CSR Policy' },
    { to: '/careers',          label: 'Careers' },
  ],
  'Governance': [
    { to: '/regulatory',       label: 'Regulatory Filings' },
    { to: '/eodb',             label: 'EoDB / BRAP' },
    { to: '/rti',              label: 'RTI Disclosure' },
    { to: '/policies',         label: 'Privacy Policy' },
    { to: '/tenders',          label: 'Tenders' },
    { to: '/sitemap',          label: 'Site Index' },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 text-white">
      {/* Emergency strip */}
      <div className="bg-danger-600 text-white text-center py-3 text-sm font-medium">
        <Zap size={14} className="inline-block mr-1.5 -mt-0.5" />
        Power Emergency? Call{' '}
        <span className="font-bold text-lg mx-1">1912</span>
        — Available 24×7 Across All 13 Districts
      </div>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

          {/* Brand column — spans 2 on lg */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center flex-shrink-0 shadow-sm">
                <Logo size="sm" className="h-9 w-9" alt="APEPDCL Logo" />
              </div>
              <div>
                <p className="font-bold text-white text-sm leading-tight">APEPDCL</p>
                <p className="text-brand-400 text-xs mt-0.5">Eastern Power Distribution Co. of AP Ltd.</p>
              </div>
            </div>

            <p className="text-sm text-brand-300 leading-relaxed mb-6 max-w-xs">
              Providing reliable electricity to over 47 lakh consumers across 13 districts of Eastern Andhra Pradesh since 2000.
            </p>

            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-brand-300">
                <Phone size={13} className="text-brand-500 flex-shrink-0" />
                Helpline: <span className="text-white font-semibold">1912</span>
                <span className="text-brand-500 text-xs">(24×7 Toll-Free)</span>
              </div>
              <div className="flex items-center gap-2.5 text-brand-300">
                <Mail size={13} className="text-brand-500 flex-shrink-0" />
                <a href="mailto:info@apeasternpower.com"
                  className="text-brand-300 hover:text-white transition-colors">
                  info@apeasternpower.com
                </a>
              </div>
              <div className="flex items-start gap-2.5 text-brand-300">
                <MapPin size={13} className="text-brand-500 flex-shrink-0 mt-0.5" />
                <span>Srinagar Colony, Visakhapatnam — 530 002, Andhra Pradesh</span>
              </div>
            </div>

            {/* Portal links */}
            <div className="flex flex-wrap gap-2 mt-6">
              <Link to="/login"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-medium transition-colors">
                Consumer Login
              </Link>
              <Link to="/login-ht"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors">
                HT Portal
              </Link>
              <Link to="/cgrf"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors">
                CGRF
              </Link>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-brand-400 mb-4 pb-2 border-b border-brand-800">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to}
                      className="text-sm text-brand-300 hover:text-white transition-colors flex items-center gap-1">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 py-8 border-y border-brand-800 mb-8">
          {[
            { v: '47 Lakh+', l: 'Consumers Served' },
            { v: '13',       l: 'Districts Covered' },
            { v: '1,42,000+', l: 'Circuit km Network' },
            { v: '2000',     l: 'Year Established' },
            { v: '180+',     l: '33 KV Feeders' },
            { v: '4,200+',   l: '11 KV Feeders' },
            { v: '350+',     l: 'Substations' },
            { v: '1,25,000+', l: 'Transformers' },
            { v: '3,500 MW', l: 'Peak MD' },
            { v: '9.5%',     l: 'AT&C Losses (Improved)' },
          ].map(({ v, l }) => (
            <div key={l} className="text-center">
              <p className="text-xl font-bold text-white">{v}</p>
              <p className="text-xs text-brand-400 mt-0.5">{l}</p>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-500 text-center sm:text-left">
            © {year} APEPDCL — Andhra Pradesh Eastern Power Distribution Company Limited.
            CIN: U40109AP2000SGC034117. All Rights Reserved.
          </p>
          <div className="flex items-center gap-5">
            {[
              { to: '/policies', label: 'Privacy' },
              { to: '/eodb',     label: 'Terms' },
              { to: '/rti',      label: 'RTI' },
              { to: '/sitemap',  label: 'Sitemap' },
            ].map(({ to, label }) => (
              <Link key={to} to={to}
                className="text-xs text-brand-500 hover:text-brand-300 transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
