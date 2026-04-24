import React from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, Search, Download, Clock, CheckCircle, AlertTriangle,
  ChevronRight, Shield, Phone, ArrowRight, Info
} from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';

const GRIEVANCE_TYPES = [
  'Billing & Tariff Disputes',
  'Metering Issues & Defective Meters',
  'Power Supply Quality Problems',
  'New Connection Delays',
  'Disconnection Disputes',
  'Security Deposit & ACD Issues',
  'Load Enhancement / Reduction',
  'Other Electricity Related Issues',
];

const TIMELINES = [
  { label: 'Acknowledgment', value: 'Immediate', color: 'success' },
  { label: 'Life & Liberty Claims', value: '48 Hours', color: 'danger' },
  { label: 'Hearing Notice Issued', value: 'Within 30 Days', color: 'warning' },
  { label: 'Final Order Passed', value: '45–60 Days', color: 'brand' },
];

const EXCLUSIONS = [
  { section: 'Sec 126', desc: 'Unauthorized use of electricity' },
  { section: 'Sec 135–139', desc: 'Theft of energy or meter tampering' },
  { section: 'Sec 161', desc: 'Electrical accidents & injuries' },
];

export default function CGRFHome() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">
            Consumer Grievance Redressal
          </p>
          <h1 className="text-4xl font-light text-white mb-4">
            CGRF Portal
          </h1>
          <p className="text-brand-200 text-lg max-w-2xl mb-10 leading-relaxed">
            The Consumer Grievance Redressal Forum (CGRF) provides a formal mechanism for resolving
            electricity service disputes as per APERC regulations and the Electricity Act, 2003.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/cgrf/complaint"
              className="inline-flex items-center gap-2 bg-white text-brand-900 px-6 py-3 rounded-xl font-semibold text-sm hover:bg-brand-50 transition-colors shadow-sm">
              <FileText size={16} /> File a Complaint <ArrowRight size={14} />
            </Link>
            <Link to="/cgrf/status"
              className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 rounded-xl font-medium text-sm hover:bg-white/10 transition-colors">
              <Search size={16} /> Track Complaint Status
            </Link>
          </div>
        </div>
      </div>

      {/* Quick action cards */}
      <div className="max-w-7xl mx-auto px-6 -mt-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: FileText, title: 'File New Complaint', color: 'bg-brand-600',
              desc: 'Submit grievance with supporting documents. Processed within 45 days.',
              link: '/cgrf/complaint', linkLabel: 'Start Filing',
            },
            {
              icon: Search, title: 'Track Status', color: 'bg-success-600',
              desc: 'Check resolution status of your existing CGRF complaint by ID.',
              link: '/cgrf/status', linkLabel: 'Check Now',
            },
            {
              icon: Download, title: 'Download Orders', color: 'bg-warning-600',
              desc: 'Access final CGRF orders and resolution documents online.',
              link: '/cgrf/status', linkLabel: 'View Orders',
            },
          ].map(({ icon: Icon, title, color, desc, link, linkLabel }) => (
            <Card key={title} className="shadow-sm hover:shadow-md transition-shadow">
              <CardBody>
                <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-4`}>
                  <Icon size={18} className="text-white" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2">{title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed mb-4">{desc}</p>
                <Link to={link}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700">
                  {linkLabel} <ChevronRight size={14} />
                </Link>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-8">

            {/* About CGRF */}
            <Card>
              <CardHeader>
                <CardTitle>About the Consumer Grievance Redressal Forum</CardTitle>
              </CardHeader>
              <CardBody className="space-y-4 text-sm text-neutral-600 leading-relaxed">
                <p>
                  The CGRF is an independent body established by APEPDCL under the provisions of
                  AP Electricity Regulatory Commission (APERC). It operates under the framework of
                  the Electricity Act, 2003, to provide consumers with a formal redressal mechanism
                  for electricity service complaints that remain unresolved through standard channels.
                </p>
                <p>
                  Before approaching CGRF, consumers must first attempt resolution through the company's
                  internal complaint process (helpline 1912). If the issue remains unresolved or the
                  consumer is dissatisfied with the outcome, a CGRF petition can be filed.
                </p>
                <div className="flex items-start gap-3 p-4 bg-brand-50 rounded-xl border border-brand-100">
                  <Info size={16} className="text-brand-600 flex-shrink-0 mt-0.5" />
                  <p className="text-brand-800 text-sm">
                    If aggrieved by the CGRF's final order, consumers may appeal to the
                    <strong> Electricity Ombudsman</strong> within 30 days of receiving the order.
                  </p>
                </div>
              </CardBody>
            </Card>

            {/* Nature of grievances */}
            <Card>
              <CardHeader>
                <CardTitle>Nature of Grievances Entertained</CardTitle>
              </CardHeader>
              <CardBody>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {GRIEVANCE_TYPES.map((type, i) => (
                    <div key={i} className="flex items-center gap-2.5 p-3 rounded-lg bg-neutral-50 text-sm text-neutral-700">
                      <CheckCircle size={14} className="text-success-600 flex-shrink-0" />
                      {type}
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>

            {/* Exclusions */}
            <Card>
              <CardHeader className="flex items-center gap-2">
                <AlertTriangle size={16} className="text-danger-600" />
                <CardTitle className="text-danger-700">Matters NOT Entertained by CGRF</CardTitle>
              </CardHeader>
              <CardBody>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {EXCLUSIONS.map(({ section, desc }) => (
                    <div key={section} className="p-4 border border-danger-100 bg-danger-50 rounded-xl">
                      <p className="font-semibold text-danger-700 text-xs mb-1">{section}</p>
                      <p className="text-xs text-danger-600">{desc}</p>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>

          </div>

          {/* Right: Sidebar */}
          <div className="space-y-6">

            {/* Resolution timelines */}
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-white text-sm">Resolution Timelines</CardTitle>
              </CardHeader>
              <CardBody className="space-y-3">
                {TIMELINES.map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between py-2.5 border-b border-white/10 last:border-0">
                    <span className="text-sm text-neutral-300">{label}</span>
                    <span className="text-xs font-semibold text-white bg-white/10 px-2.5 py-1 rounded-full">{value}</span>
                  </div>
                ))}
              </CardBody>
            </Card>

            {/* Contact */}
            <Card>
              <CardHeader>
                <CardTitle>Contact CGRF</CardTitle>
              </CardHeader>
              <CardBody className="space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-danger-100 flex items-center justify-center">
                    <Phone size={14} className="text-danger-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">Emergency Helpline</p>
                    <p className="text-neutral-500 text-xs">1912 (24×7 Toll-Free)</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center">
                    <Shield size={14} className="text-brand-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">CGRF Office</p>
                    <p className="text-neutral-500 text-xs">APEPDCL Corporate Office, Vizianagaram</p>
                  </div>
                </div>
                <div className="p-3 bg-neutral-50 rounded-lg text-xs text-neutral-600">
                  <strong>Office Hours:</strong> Mon–Fri 10:30 AM – 5:00 PM<br />
                  (Excluding Public Holidays)
                </div>
              </CardBody>
            </Card>

            {/* CTA */}
            <div className="flex flex-col gap-3">
              <Link to="/cgrf/complaint">
                <Button fullWidth size="lg" className="bg-brand-900 hover:bg-brand-800 border-brand-900">
                  <FileText size={15} /> Register Complaint
                </Button>
              </Link>
              <Link to="/cgrf/status">
                <Button fullWidth variant="outline" size="lg">
                  <Search size={15} /> Track Existing Complaint
                </Button>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
