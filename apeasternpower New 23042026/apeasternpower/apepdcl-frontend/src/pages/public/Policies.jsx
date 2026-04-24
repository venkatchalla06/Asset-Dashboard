import React from 'react';
import { Download, FileText } from 'lucide-react';

const SECTIONS = [
  { title: 'Personal Information', body: 'We do not require personal information to obtain access to most of our website. We collect personal information on a voluntary basis. Personal information may include name, title, company, address, phone number, email address, and other relevant data. We collect and use personal information to provide tender downloads, information, grievance services; to provide information through this website to your email address; to seek feedback or contact you in relation to services offered on our website; and to process and respond to requests, improve our operations, and communicate with visitors.' },
  { title: 'Non-Personal Information', body: 'Information sent by your web browser may be automatically collected. This includes your domain name, IP address, operating system and platform, average time spent on our website, pages viewed, and other relevant statistics. We use this information in the aggregate to measure the use of our website and to administer and improve our website.' },
  { title: 'Information Placed on Your Computer', body: 'We may store cookies on your computer when you visit our website. This information facilitates your use and ensures you do not need to re-enter details every visit. You can erase or block this information from your computer at any time.' },
  { title: 'Security', body: 'We have implemented technology and policies with the objective of protecting your privacy from unauthorized access and improper use. However, APEPDCL does not warrant that the contents of the Site are free from viruses or anything which has contaminating or destructive properties.' },
  { title: 'Service Providers & Third Parties', body: 'We share your information with people and companies that help us provide our services (outside vendors, Meeseva, GSWS etc.). This page may contain hyperlinks to other DISCOMS pages. We are not responsible for the privacy policies and practices of other websites outside APEPDCL.' },
  { title: 'Contacting Us', body: 'We aim to keep information about you as accurate as possible. If you desire to review or change the details supplied to us, or wish to delete any personal information, please contact us. Privacy policy is subject to change at the discretion of APEPDCL.' },
];

export default function Policies() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Standards &amp; Compliance</p>
          <h1 className="text-4xl font-light text-white mb-4">APEPDCL Policies</h1>
          <p className="text-brand-200 max-w-xl text-base leading-relaxed">
            Our commitment to maintain the privacy and security of the personal information
            of all visitors to this website.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 py-16 space-y-16">

        {/* Privacy policy */}
        <div>
          <h2 className="text-2xl font-semibold text-neutral-900 mb-8 pb-4 border-b border-neutral-200">Privacy Policy</h2>
          <p className="text-sm text-neutral-500 leading-relaxed mb-8">
            We at APEPDCL respect the privacy of everyone who visits this website and are committed to maintain
            the privacy and security of the personal information of all visitors to this website.
          </p>
          <div className="space-y-6">
            {SECTIONS.map(s => (
              <div key={s.title} className="bg-white border border-neutral-100 rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-neutral-800 mb-3">{s.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick policy links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex gap-4 bg-white border border-neutral-100 border-l-4 border-l-brand-500 rounded-r-2xl p-5 shadow-sm">
            <FileText size={18} className="text-brand-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-neutral-800 mb-1">Citizen's Charter</h4>
              <p className="text-xs text-neutral-500 mb-3">Official standards for service delivery and timelines.</p>
              <button className="flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-800 transition-colors">
                <Download size={12} /> Download PDF
              </button>
            </div>
          </div>
          <div className="flex gap-4 bg-white border border-neutral-100 border-l-4 border-l-success-500 rounded-r-2xl p-5 shadow-sm">
            <FileText size={18} className="text-success-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-neutral-800 mb-1">Quality Policy</h4>
              <p className="text-xs text-neutral-500 mb-3">Adherence to ISO standards and technical excellence.</p>
              <button className="flex items-center gap-1.5 text-xs font-semibold text-success-600 hover:text-success-800 transition-colors">
                <Download size={12} /> Download PDF
              </button>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8 text-center">
          <h3 className="font-semibold text-neutral-900 mb-3">Legal Disclaimer</h3>
          <p className="text-sm text-neutral-500 max-w-xl mx-auto italic leading-relaxed">
            "The information provided on this portal is for the convenience of the public.
            While every effort is made to ensure accuracy, APEPDCL is not responsible for
            any inadvertent errors or omissions."
          </p>
        </div>
      </div>
    </div>
  );
}
