import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Phone } from 'lucide-react';

const SECTIONS = [
  {
    title: 'Consumer Services',
    links: [
      { name: 'Home',                    path: '/' },
      { name: 'View / Pay Bill',         path: '/bill-fetch' },
      { name: 'New Connection',          path: '/new-connection' },
      { name: 'Solar Rooftop',           path: '/solar-registration' },
      { name: 'Complaint Registration',  path: '/complaint-registration' },
      { name: 'Service Status',          path: '/service-status' },
      { name: 'Load Change Request',     path: '/load-change' },
      { name: 'Payment Options',         path: '/payment-options' },
    ],
  },
  {
    title: 'Grievance Redressal',
    links: [
      { name: 'CGRF Home',              path: '/cgrf' },
      { name: 'Register CGRF Complaint',path: '/cgrf/complaint' },
      { name: 'Track CGRF Status',      path: '/cgrf/status' },
      { name: 'PFA Portal',             path: '/pfa' },
      { name: 'Policies',               path: '/policies' },
      { name: 'Outage Status',          path: '/outages' },
    ],
  },
  {
    title: 'Business Area',
    links: [
      { name: 'Vendor Portal',          path: '/vendors' },
      { name: 'Tenders',                path: '/tenders' },
      { name: 'Material Rates',         path: '/material-rates' },
      { name: 'Standardization',        path: '/standardization' },
      { name: 'Business Reform (EoDB)', path: '/eodb' },
      { name: 'Finance Resources',      path: '/finance-resources' },
      { name: 'Regulatory',             path: '/regulatory' },
    ],
  },
  {
    title: 'Technical & Info',
    links: [
      { name: 'Technical Hub',          path: '/technical-hub' },
      { name: 'Engineering Materials',  path: '/engineering' },
      { name: 'Project Reports',        path: '/project-reports' },
      { name: 'Safety Tips',            path: '/safety-tips' },
      { name: 'Energy Savings',         path: '/energy-savings' },
      { name: 'District Map',           path: '/district-map' },
      { name: 'Downloads',              path: '/downloads' },
      { name: 'RTI Act',                path: '/rti' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About APEPDCL',          path: '/about' },
      { name: 'Contacts',               path: '/contacts' },
      { name: 'Vision & Mission',       path: '/vision' },
      { name: 'Achievements',           path: '/achievements' },
      { name: 'CSR Activities',         path: '/csr' },
      { name: 'Careers',                path: '/careers' },
      { name: 'Training (EPTI)',        path: '/training' },
      { name: 'Reports',                path: '/reports' },
    ],
  },
];

export default function Sitemap() {
  return (
    <div>
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Navigation</p>
          <h1 className="text-4xl font-light text-white mb-4">Site Index</h1>
          <p className="text-brand-200 max-w-2xl text-base leading-relaxed">
            Comprehensive hierarchical map of all digital resources and services available on the APEPDCL Enterprise Portal.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {SECTIONS.map(section => (
            <div key={section.title}>
              <h3 className="text-xs font-bold uppercase tracking-widest text-brand-600 border-b-2 border-brand-600 pb-2 mb-5">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map(link => (
                  <li key={link.name}>
                    <Link to={link.path}
                      className="flex items-center gap-1.5 text-sm text-neutral-600 hover:text-brand-600 transition-colors group">
                      <ChevronRight size={12} className="text-neutral-300 group-hover:text-brand-400 flex-shrink-0" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-neutral-50 border-t border-neutral-100 py-10">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <p className="text-sm text-neutral-500 mb-4">Need immediate assistance?</p>
          <div className="flex items-center justify-center gap-3">
            <a href="tel:1912"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium rounded-xl transition-colors">
              <Phone size={14} /> Call 1912
            </a>
            <Link to="/contacts"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-neutral-200 text-neutral-700 text-sm font-medium rounded-xl hover:bg-neutral-100 transition-colors">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
