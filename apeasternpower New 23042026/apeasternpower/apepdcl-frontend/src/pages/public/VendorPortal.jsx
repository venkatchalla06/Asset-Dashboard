import React from 'react';
import { ExternalLink, Users, ShieldAlert, List } from 'lucide-react';

const VENDOR_GROUPS = [
  {
    icon: Users,
    title: 'Registration & Onboarding',
    items: [
      { title: 'Vendor Registration',                 link: 'https://www.apeasternpower.com/footerVendorRegistration' },
      { title: 'Contractor Registration Procedure',   link: 'https://www.apeasternpower.com/footerRegistrationprocedure' },
      { title: 'Suppliers Information',               link: 'https://www.apeasternpower.com/footerSuppliersinfo' },
    ],
  },
  {
    icon: ShieldAlert,
    title: 'Compliance & Accountability',
    items: [
      { title: 'Blacklisted Firms',       link: 'https://www.apeasternpower.com/footerBlacklistedfirms' },
      { title: 'Blacklisted Contractors', link: 'https://www.apeasternpower.com/footerBlacklistedcontractors' },
    ],
  },
  {
    icon: List,
    title: 'Active Partner Lists',
    items: [
      { title: 'List of Vendors',      link: 'https://www.apeasternpower.com/footerListoftendors' },
      { title: 'List of Contractors',  link: 'https://www.apeasternpower.com/footerListofcontractorsData' },
    ],
  },
];

export default function VendorPortal() {
  return (
    <div>
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Partner Ecosystem</p>
          <h1 className="text-4xl font-light text-white mb-4">Vendor &amp; Contractor Central</h1>
          <p className="text-brand-200 max-w-2xl text-base leading-relaxed">
            APEPDCL values its partnerships with manufacturers and contractors. Access registration procedures, compliance lists, and empanelled partner data.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-14">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VENDOR_GROUPS.map(({ icon: Icon, title, items }) => (
            <div key={title}>
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center">
                  <Icon size={16} className="text-brand-600" />
                </div>
                <h3 className="font-semibold text-neutral-900 text-sm">{title}</h3>
              </div>
              <div className="space-y-3">
                {items.map(item => (
                  <a key={item.title} href={item.link} target="_blank" rel="noreferrer"
                    className="flex items-center justify-between p-4 bg-white border border-neutral-200 rounded-2xl hover:border-brand-400 hover:shadow-sm transition-all group">
                    <div>
                      <p className="text-xs text-neutral-400 mb-0.5">Portal Access</p>
                      <p className="text-sm font-medium text-neutral-900 group-hover:text-brand-600 transition-colors">{item.title}</p>
                    </div>
                    <ExternalLink size={13} className="text-neutral-300 group-hover:text-brand-400 flex-shrink-0 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-brand-50 border border-brand-100 rounded-2xl p-10 text-center">
          <h3 className="text-xl font-semibold text-brand-900 mb-3">Technical Specifications</h3>
          <p className="text-sm text-brand-700 max-w-xl mx-auto mb-6 leading-relaxed">
            All vendors must adhere to APEPDCL's standardized technical specifications for materials including Transformers, Conductors, and Smart Meters. Review the Standardization archive for the latest updates.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="/standardization"
              className="px-6 py-2.5 bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium rounded-xl transition-colors">
              Standardization Hub
            </a>
            <a href="/material-rates"
              className="px-6 py-2.5 border border-brand-600 text-brand-600 text-sm font-medium rounded-xl hover:bg-brand-50 transition-colors">
              Finalized Rates
            </a>
          </div>
        </div>

        <div className="bg-neutral-900 text-white rounded-2xl p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="font-semibold text-lg mb-1">E-Procurement Submissions</h4>
              <p className="text-neutral-400 text-sm">APEPDCL bids are processed exclusively via the Government of AP portal.</p>
            </div>
            <a href="https://www.apeprocurement.gov.in/" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-neutral-900 text-sm font-medium rounded-xl hover:bg-neutral-100 transition-colors flex-shrink-0">
              Visit e-Procurement <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
