import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Search, ExternalLink, ChevronRight } from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';

const OFFICES = [
  { region: 'Corporate Office',          address: 'P & T Colony, Seethammadhara, Visakhapatnam - 530 013', phone: '0891-2582392', email: 'cmde@apeasternpower.com' },
  { region: 'Visakhapatnam Circle',      address: 'Seethammadhara, Visakhapatnam - 530 013',               phone: '0891-2582312', email: 'ce-vsp@apeasternpower.com', link: '/contacts/vizag' },
  { region: 'Srikakulam Circle',         address: 'Near RIMS, Srikakulam',                                 phone: '08942-222359', email: 'ce-skl@apeasternpower.com', link: '/contacts/srikakulam' },
  { region: 'Vizianagaram Circle',       address: 'Dasannapeta, Vizianagaram',                             phone: '08922-227289', email: 'ce-vzm@apeasternpower.com', link: '/contacts/vizianagaram' },
  { region: 'East Godavari Circle',      address: 'Near JNTU, Kakinada',                                   phone: '0884-2365412', email: 'ce-egz@apeasternpower.com' },
  { region: 'West Godavari (Eluru)',     address: 'Powerpet, Eluru',                                       phone: '08812-232533', email: 'ce-wgz@apeasternpower.com', link: '/contacts/eluru' },
  { region: 'Alluri Sitharamaraju',      address: 'Paderu Main Road, Paderu',                              phone: '08932-228020', email: 'ce-asr@apeasternpower.com' },
  { region: 'Anakapalli Circle',         address: 'Nukaambica Temple Rd, Anakapalli',                      phone: '08924-222409', email: 'ce-akp@apeasternpower.com' },
  { region: 'DR.B.R.A. Konaseema',       address: 'Amalapuram',                                            phone: '08856-235122', email: 'ce-kon@apeasternpower.com' },
  { region: 'Kakinada Circle',           address: 'Ramanayyapeta, Kakinada',                               phone: '0884-2343011', email: 'ce-kkd@apeasternpower.com' },
  { region: 'Parvathipuram Manyam',      address: 'Parvathipuram',                                         phone: '08963-221233', email: 'ce-pvp@apeasternpower.com' },
  { region: 'Rajahmundry Circle',        address: 'Rajahmundry Circle Office',                             phone: '0883-2478333', email: 'ce-rjme@apeasternpower.com', link: '/contacts/rajahmundry' },
  { region: 'Underground Cable (UGC)',   address: 'UGC Division, Visakhapatnam',                           phone: '0891-2521122', email: 'se-ugc@apeasternpower.com', link: '/contacts/ugc' },
];

const HELPLINES = [
  { label: 'Power Emergency',   number: '1912',          note: '24×7 Toll-Free',        color: 'bg-danger-600' },
  { label: 'Consumer Helpline', number: '1800-425-9119', note: 'Mon–Sat 8AM–8PM',        color: 'bg-brand-600' },
  { label: 'Vigilance',         number: '1800-425-7333', note: 'Anti-theft & corruption', color: 'bg-warning-600' },
];

export default function Contacts() {
  const [search, setSearch] = useState('');

  const filtered = OFFICES.filter(o =>
    o.region.toLowerCase().includes(search.toLowerCase()) ||
    o.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Get In Touch</p>
          <h1 className="text-3xl font-light text-white mb-3">Contact APEPDCL</h1>
          <p className="text-brand-200 text-sm max-w-xl leading-relaxed">
            Reach our headquarters, regional offices, or use our 24×7 helplines for any electricity
            service queries, emergencies, or grievances.
          </p>
        </div>
      </div>

      {/* Helplines */}
      <div className="max-w-7xl mx-auto px-6 -mt-5 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {HELPLINES.map(({ label, number, note, color }) => (
            <div key={label} className={`${color} text-white rounded-2xl p-5 shadow-sm`}>
              <p className="text-xs font-semibold uppercase tracking-wide opacity-75 mb-1">{label}</p>
              <p className="text-3xl font-bold mb-0.5">{number}</p>
              <p className="text-xs opacity-70">{note}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">

        {/* Contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardBody>
              <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center mb-4">
                <MapPin size={18} className="text-brand-600" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-2">Headquarters</h3>
              <p className="text-sm text-neutral-600 leading-relaxed mb-3">
                Eastern Power Distribution Company of AP Limited (APEPDCL)<br />
                Srinagar Colony, Visakhapatnam<br />
                Andhra Pradesh — 530 002
              </p>
              <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                <Clock size={12} /> Mon–Fri 10:30 AM – 5:00 PM
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <div className="w-10 h-10 rounded-xl bg-danger-50 flex items-center justify-center mb-4">
                <Phone size={18} className="text-danger-600" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-2">Phone Contacts</h3>
              <div className="space-y-2 text-sm">
                <div>
                  <p className="text-xs text-neutral-400">Emergency (24×7)</p>
                  <p className="font-bold text-2xl text-danger-600">1912</p>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>CMD Office</span>
                  <span className="font-medium">0891-2582392</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Consumer Affairs</span>
                  <span className="font-medium">1800-425-9119</span>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <div className="w-10 h-10 rounded-xl bg-success-50 flex items-center justify-center mb-4">
                <Mail size={18} className="text-success-600" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-3">Email Contacts</h3>
              <div className="space-y-2.5 text-sm">
                {[
                  { label: 'General',    email: 'info@apeasternpower.com' },
                  { label: 'CMD Office', email: 'cmde@apeasternpower.com' },
                  { label: 'Grievances', email: 'cgrf@apeasternpower.com' },
                  { label: 'Legal',      email: 'legal@apeasternpower.com' },
                ].map(({ label, email }) => (
                  <div key={label}>
                    <p className="text-xs text-neutral-400">{label}</p>
                    <a href={`mailto:${email}`} className="text-brand-600 hover:text-brand-700 text-xs font-medium">{email}</a>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Regional offices */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-semibold text-neutral-900">Regional Circle Offices</h2>
              <p className="text-sm text-neutral-500 mt-0.5">Contact the circle office for your district</p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by region or district…"
                className="w-full h-10 pl-9 pr-4 rounded-xl border border-neutral-200 text-sm text-neutral-900 placeholder-neutral-400 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <Card>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-neutral-100 bg-neutral-50">
                    <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">Region</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">Address</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">Phone</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">Email</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((office, i) => (
                    <tr key={i} className="border-b border-neutral-50 hover:bg-neutral-50 transition-colors">
                      <td className="px-5 py-3.5 font-medium text-neutral-900 whitespace-nowrap">
                        {office.link ? (
                          <Link to={office.link} className="text-brand-600 hover:text-brand-800 flex items-center gap-1">
                            {office.region} <ExternalLink size={12} />
                          </Link>
                        ) : (
                          office.region
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-neutral-500 max-w-xs">{office.address}</td>
                      <td className="px-5 py-3.5 text-neutral-700 whitespace-nowrap">{office.phone}</td>
                      <td className="px-5 py-3.5">
                        <a href={`mailto:${office.email}`} className="text-brand-600 hover:text-brand-700 text-xs">
                          {office.email}
                        </a>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-5 py-10 text-center text-neutral-400 text-sm">
                        No offices found for "{search}"
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'File a Complaint',   link: '/complaint-registration', desc: 'Register service issues online' },
            { label: 'CGRF Grievance',      link: '/cgrf',                    desc: 'Formal grievance redressal forum' },
            { label: 'RTI Information',     link: '/rti',                     desc: 'Access public information' },
          ].map(({ label, link, desc }) => (
            <Link key={label} to={link}
              className="flex items-center justify-between p-4 bg-white rounded-xl border border-neutral-200 hover:border-brand-300 hover:shadow-sm transition-all">
              <div>
                <p className="font-medium text-neutral-800 text-sm">{label}</p>
                <p className="text-xs text-neutral-400 mt-0.5">{desc}</p>
              </div>
              <ChevronRight size={16} className="text-neutral-300" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
