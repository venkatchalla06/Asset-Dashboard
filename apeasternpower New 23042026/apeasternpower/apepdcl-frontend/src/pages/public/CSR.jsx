import React from 'react';
import { Heart, Users, BookOpen, Leaf, Shield, Star } from 'lucide-react';

const SCOPE_ITEMS = [
  { icon: Heart,   text: 'Eradicating hunger, poverty and malnutrition, promoting preventive health care and sanitation and making available safe drinking water.' },
  { icon: BookOpen, text: 'Promoting education, including special education and employment enhancing vocation skills especially among children, women, elderly, and the differently abled and livelihood enhancement projects.' },
  { icon: Users,   text: 'Promoting gender equality, empowering women, setting up homes and hostels for women and orphans; setting up old age homes, day care centres and such other facilities for senior citizens.' },
  { icon: Leaf,    text: 'Ensuring environmental sustainability, ecological balance, protection of flora and fauna, animal welfare, agro forestry, conservation of natural resources and maintaining quality of soil, air and water.' },
  { icon: Star,    text: 'Protection of national heritage, art and culture; setting up public libraries; promotion and development of traditional arts and handicrafts.' },
  { icon: Shield,  text: 'Measures for the benefit of armed forces veterans, war widows and their dependents; training to promote rural sports, nationally recognised sports, Paralympics sports; rural and slum area development projects.' },
];

export default function CSR() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Societal Impact</p>
          <h1 className="text-4xl font-light text-white mb-4">Corporate Social Responsibility</h1>
          <p className="text-brand-200 max-w-2xl text-base leading-relaxed italic">
            "To remain a responsible corporate entity mindful of its social responsibilities to all
            stakeholders including consumers, share holders, employees, local community and society at large."
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left */}
          <div className="space-y-10">
            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">Introduction</h2>
              <div className="bg-white border border-neutral-100 border-l-4 border-l-success-500 rounded-r-2xl p-6 space-y-3 text-sm text-neutral-600 leading-relaxed">
                <p>
                  APEPDCL, Visakhapatnam is the leading Indian power utility spread across five districts in the
                  southern state of Andhra Pradesh. EPDCL has the lowest AT&amp;C losses and one of the best in
                  terms of operational efficiency.
                </p>
                <p>
                  APEPDCL supplies power through a network consisting of 366 feeders of 33 KV level, 653
                  sub-stations of 33 KV level, 2709 feeders of 11 KV level and more than 1,50,181 distribution
                  transformers of different levels.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">Applicability &amp; Budget</h2>
              <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6 text-sm text-neutral-600 leading-relaxed space-y-3">
                <p><strong className="text-neutral-800">Applicability:</strong> This CSR Policy has been adopted in consonance with Section 135 of the Companies Act 2013 and the Companies (CSR Policy) Rules 2014.</p>
                <p><strong className="text-neutral-800">CSR Budget:</strong> Total CSR budget for any financial year commencing from 2014-15 shall be for an amount equivalent to 2% of the average net profits of the Company made during the three immediately preceding financial years. Any unspent/unutilised CSR fund shall be carried forward to the following year.</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">CSR Committee</h2>
              <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6">
                <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                  <strong className="text-neutral-800">Composition:</strong> The CSR Committee consists of Chairman and Managing Director, Director (HRD) and Director (Projects) with at least one independent director.
                </p>
                <p className="text-sm font-semibold text-neutral-800 mb-3">The CSR Committee is responsible for:</p>
                <ul className="space-y-2 text-sm text-neutral-600">
                  {['Formulating the CSR policy in compliance to Section 135 of the Act.', 'Identifying activities as per Schedule VII of the Companies Act 2013.', 'Recommending to the Board the CSR expenditure to be incurred.', 'Recommending modifications to the CSR policy as and when required.', 'Regularly monitoring the implementation of the CSR policy.'].map(item => (
                    <li key={item} className="flex gap-2"><span className="text-success-600 mt-0.5">✓</span>{item}</li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Right */}
          <div className="space-y-10">
            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">Scope of Activities</h2>
              <div className="space-y-3">
                {SCOPE_ITEMS.map(({ icon: Icon, text }) => (
                  <div key={text.slice(0, 30)} className="flex gap-3 bg-white border border-neutral-100 rounded-xl p-4">
                    <div className="w-8 h-8 rounded-lg bg-success-50 flex items-center justify-center flex-shrink-0">
                      <Icon size={15} className="text-success-700" />
                    </div>
                    <p className="text-sm text-neutral-600 leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900 mb-4">Board Responsibilities</h2>
              <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6">
                <ul className="space-y-2 text-sm text-neutral-600">
                  {['Approving the CSR policy as recommended by the CSR Committee.', 'Ensuring that in each financial year the Company spends at least 2% of average net profit on CSR activities.', 'Ensuring that every financial year funds committed are utilised effectively.', 'Disclosing in its Annual Report the names of CSR Committee members and the content of CSR policy.', 'Ensuring annual reporting of CSR policy to the Ministry of Corporate Affairs.'].map(item => (
                    <li key={item} className="flex gap-2"><span className="text-brand-600 mt-0.5">✓</span>{item}</li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
