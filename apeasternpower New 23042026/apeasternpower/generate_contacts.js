const fs = require('fs');
const path = require('path');

const regions = [
  { id: 'vizag', name: 'Visakhapatnam', email: 'ce-vsp@apeasternpower.com', phone: '0891-2582312', address: 'Seethammadhara, Visakhapatnam - 530 013', map: 'https://maps.google.com/?q=Seethammadhara+Visakhapatnam' },
  { id: 'srikakulam', name: 'Srikakulam', email: 'ce-skl@apeasternpower.com', phone: '08942-222359', address: 'Near RIMS, Srikakulam', map: 'https://maps.google.com/?q=Near+RIMS+Srikakulam' },
  { id: 'eluru', name: 'Eluru', email: 'ce-wgz@apeasternpower.com', phone: '08812-232533', address: 'Powerpet, Eluru', map: 'https://maps.google.com/?q=Powerpet+Eluru' },
  { id: 'rajahmundry', name: 'Rajahmundry', email: 'ce-rjme@apeasternpower.com', phone: '0883-2478333', address: 'Rajahmundry Circle Office', map: 'https://maps.google.com/?q=Rajahmundry' },
  { id: 'vizianagaram', name: 'Vizianagaram', email: 'ce-vzm@apeasternpower.com', phone: '08922-227289', address: 'Dasannapeta, Vizianagaram', map: 'https://maps.google.com/?q=Dasannapeta+Vizianagaram' },
  { id: 'ugc', name: 'Underground Cable (UGC)', email: 'se-ugc@apeasternpower.com', phone: '0891-2521122', address: 'UGC Division, Visakhapatnam', map: 'https://maps.google.com/?q=Visakhapatnam' }
];

const dir = 'd:/code/apeasternpower New 23042026/apeasternpower/apepdcl-frontend/src/pages/public/contacts';
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

regions.forEach(r => {
  const content = `import React from 'react';
import { Phone, Mail, MapPin, Building2, UserCircle } from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../../../components/ui/Card';

export default function ${r.id.charAt(0).toUpperCase() + r.id.slice(1)}Contact() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-brand-900 to-brand-800 text-white py-12">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-brand-300 text-xs font-semibold uppercase tracking-widest mb-2">Regional Contacts</p>
          <h1 className="text-3xl font-light mb-3">{r.name} Circle Office</h1>
          <p className="text-brand-200 text-sm">Direct contact information for the {r.name} circle administration and consumer services.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 size={18} className="text-brand-600" />
                Office Details
              </CardTitle>
            </CardHeader>
            <CardBody className="space-y-4">
              <div className="flex gap-3 items-start">
                <MapPin size={16} className="text-neutral-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-neutral-500 uppercase">Address</p>
                  <p className="text-sm text-neutral-800 mt-0.5">{r.address}</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <Phone size={16} className="text-neutral-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-neutral-500 uppercase">Phone</p>
                  <p className="text-sm font-medium text-brand-700 mt-0.5">{r.phone}</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <Mail size={16} className="text-neutral-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-neutral-500 uppercase">Email</p>
                  <a href={"mailto:" + r.email} className="text-sm text-brand-600 hover:underline mt-0.5 block">{r.email}</a>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCircle size={18} className="text-success-600" />
                Key Officials
              </CardTitle>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <div className="p-3 bg-neutral-50 rounded-lg border border-neutral-100">
                  <p className="text-sm font-semibold text-neutral-900">Superintending Engineer (SE)</p>
                  <p className="text-xs text-neutral-500 mt-1">Operation Circle, {r.name}</p>
                  <div className="flex gap-4 mt-2">
                    <span className="text-xs text-neutral-600 flex items-center gap-1"><Phone size={12}/> {r.phone}</span>
                  </div>
                </div>
                <div className="p-3 bg-neutral-50 rounded-lg border border-neutral-100">
                  <p className="text-sm font-semibold text-neutral-900">Divisional Engineer (DE) - Technical</p>
                  <p className="text-xs text-neutral-500 mt-1">Operation Circle, {r.name}</p>
                  <div className="flex gap-4 mt-2">
                    <span className="text-xs text-neutral-600 flex items-center gap-1"><Phone size={12}/> {r.phone.replace(/.$/, "4")}</span>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
`;
  fs.writeFileSync(path.join(dir, `${r.id.charAt(0).toUpperCase() + r.id.slice(1)}Contact.jsx`), content);
});

console.log("Created contact pages.");
