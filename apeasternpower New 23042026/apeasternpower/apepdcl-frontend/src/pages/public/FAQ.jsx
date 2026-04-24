import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';

const CATEGORIES = [
  {
    id: 'general',
    label: 'General',
    faqs: [
      { q: 'What is APEPDCL?', a: 'APEPDCL (Andhra Pradesh Eastern Power Distribution Company Limited) is the electricity distribution company serving the eastern districts of Andhra Pradesh — Visakhapatnam, Vizianagaram, Srikakulam, East Godavari, West Godavari, and allied districts. It was incorporated in 2000 under the AP Electricity Reform Act.' },
      { q: 'How do I contact APEPDCL for a power emergency?', a: 'Dial 1912 (24×7 toll-free) for any power emergency including electrocution hazard, live wire on road, or sudden outage. You can also call 1800-425-9119 for consumer service queries.' },
      { q: 'Where is the APEPDCL corporate office?', a: 'The corporate office is located at P & T Colony, Seethammadhara, Visakhapatnam – 530 013, Andhra Pradesh. Phone: 0891-2582392.' },
      { q: 'How many consumers does APEPDCL serve?', a: 'APEPDCL serves approximately 1.22 crore (12.2 million) consumers across its licensed area comprising 5 major districts and adjoining regions in the northern coastal belt of Andhra Pradesh.' },
      { q: 'What are APEPDCL\'s operational hours?', a: 'The consumer helpline (1800-425-9119) operates Monday to Saturday, 8 AM to 8 PM. The emergency helpline (1912) is available 24×7. Section offices generally work 9 AM to 5 PM on weekdays.' },
    ],
  },
  {
    id: 'billing',
    label: 'Billing & Tariff',
    faqs: [
      { q: 'How do I read my electricity bill?', a: 'Your bill shows: SCNO (Service Connection Number), consumer name & address, meter number, billing period, previous and current meter readings, units consumed, applicable tariff category, energy charges, fixed charges, and total amount due. The due date is printed prominently. A status indicator (L=Live, U=Under Disconnection, S=Surrendered, F=Final) shows your connection status.' },
      { q: 'What is the LT domestic tariff rate?', a: 'For LT Category-I (Domestic) consumers, the current tariff slabs are: 0-50 units at ₹1.45/unit, 51-100 units at ₹2.60/unit, 101-200 units at ₹3.75/unit, and above 200 units at ₹5.00/unit (subject to APERC revision). Fixed charges depend on sanctioned load.' },
      { q: 'Why is my bill higher than usual?', a: 'Higher bills can result from: seasonal usage increase (AC/cooler usage in summer), meter reading errors, previous month estimated bills being settled, additional charges like ACD (Additional Consumption Deposit), or reconnection charges after arrear settlement. Raise a complaint at the section office if you suspect a meter issue.' },
      { q: 'What is ACD (Additional Consumption Deposit)?', a: 'ACD is an Additional Consumption Deposit collected from consumers whose consumption exceeds the security deposit held. It is calculated based on average monthly consumption and acts as collateral against potential default. ACD is refundable when the connection is surrendered.' },
      { q: 'My meter reading seems incorrect. What should I do?', a: 'You can raise a meter dispute at your nearest section office or through the online complaint registration portal. Request a meter test (Meter Efficiency Test – MET). If the meter is found faulty, APEPDCL will revise your bills based on average consumption and replace the meter free of cost.' },
      { q: 'What is bimonthly billing and when does it apply?', a: 'LT domestic consumers with low consumption may be billed bimonthly (once every two months). During the off-month, a provisional amount is collected. The final bill is prepared after the actual meter reading in the billing month.' },
    ],
  },
  {
    id: 'meter',
    label: 'Meter Related',
    faqs: [
      { q: 'How do I apply for a meter test?', a: 'Submit a written application at your nearest section office requesting a Meter Test (MET). An APEPDCL lineman will visit to inspect and test the meter. If found inaccurate, the meter will be replaced and bills adjusted. A nominal fee may apply if the meter is found working correctly.' },
      { q: 'What happens if my meter is defective?', a: 'If the meter is confirmed defective by APEPDCL, the bills will be revised using the average of the 3-6 months preceding the defect period. The defective meter will be replaced at no cost to the consumer. Arrears or credit adjustments will be made in the next bill.' },
      { q: 'What is a smart prepaid meter?', a: 'Smart prepaid meters are digital meters installed under the RDSS scheme that allow consumers to recharge their account before consuming electricity — similar to a mobile recharge. Consumers get real-time consumption data via SMS/app alerts and can monitor usage continuously.' },
      { q: 'My meter is not working (stopped). What do I do?', a: 'Report immediately to your local APEPDCL section office or call 1912. A stopped meter is treated as defective and will be replaced. Bills during the stopped meter period are calculated based on average consumption from prior months.' },
      { q: 'Can I get a meter shifted to a different location?', a: 'Yes. Submit a meter shifting application at the section office with a sketch showing the proposed new location. Shifting charges apply. A Junior Engineer (JE) will inspect and approve the new location before the shift is carried out.' },
    ],
  },
  {
    id: 'supply',
    label: 'Power Supply',
    faqs: [
      { q: 'How do I report a power outage?', a: 'Call 1912 (24×7) or register an outage complaint online at the Complaint Registration page. Provide your SCNO and address. APEPDCL tracks all outages through the Complaint Management System and aims to restore supply within 4 hours for urban and 6 hours for rural areas.' },
      { q: 'What are the scheduled maintenance hours?', a: 'Planned maintenance (shutdown) schedules are published in local newspapers and on this website under Outage Status. Emergency shutdowns are notified via SMS to registered consumers. For real-time outage info, visit the Outage Status page.' },
      { q: 'What is the official power supply schedule for agricultural connections?', a: 'Agricultural (LT-V/LT-VII) connections receive 7-9 hours of free power supply as per the GoAP Free Power scheme. Supply timings are fixed per feeder and notified by the local section office. Timings can vary by season and feeder load.' },
      { q: 'What should I do if I see sparking or a broken wire?', a: 'Do NOT touch or approach any fallen or sparking wire. Immediately call 1912 and keep bystanders away. Mark the area to warn others. APEPDCL will dispatch an emergency crew within 30-60 minutes for hazardous situations.' },
      { q: 'How do I get high voltage/low voltage complaints resolved?', a: 'Report HV/LV complaints at the section office or through the online complaint portal (category: Supply Quality). A lineman will inspect within 3 working days. Permanent voltage issues require feeder/transformer augmentation and are escalated to the divisional engineer.' },
    ],
  },
  {
    id: 'industry',
    label: 'Industry / HT',
    faqs: [
      { q: 'What is the minimum contract demand (MD) for HT consumers?', a: 'For HT consumers, the minimum billable Demand is 75% of the Contract Demand (CD) or actual Recorded Demand — whichever is higher. This is charged as Demand Charges in the monthly bill, regardless of actual consumption.' },
      { q: 'What is power factor (PF) and why does it matter?', a: 'Power Factor is the ratio of real power to apparent power in an electrical system. APEPDCL mandates HT consumers maintain a PF of 0.9 or above. A PF below 0.85 attracts penalty charges. Maintaining high PF improves efficiency, reduces losses, and can earn incentives.' },
      { q: 'How are HT tariff rates structured?', a: 'HT tariffs comprise: (1) Fixed/Demand Charges per kVA of Contract Demand, (2) Energy Charges per kVAh consumed, and (3) Fuel Adjustment Charges (FAC) as applicable. Additional charges for Reactive Energy (MVAR) apply if PF falls below prescribed levels.' },
      { q: 'Can an HT consumer install captive generation?', a: 'Yes. HT consumers can install Captive Power Plants (CPP) with prior intimation to APEPDCL. Open Access provisions under the Electricity Act 2003 allow using the APEPDCL network for wheeling power, subject to applicable charges (transmission, wheeling, cross-subsidy surcharge).' },
      { q: 'What are time-of-day (TOD) tariffs?', a: 'HT industrial consumers are billed under Time-of-Day (TOD) tariff. Peak hours (generally 6 AM–10 AM and 6 PM–10 PM) attract higher rates, while off-peak and night hours are cheaper. Consumers are encouraged to shift loads to off-peak hours to reduce costs.' },
    ],
  },
  {
    id: 'online',
    label: 'Online Services',
    faqs: [
      { q: 'How do I pay my electricity bill online?', a: 'Visit the "View/Pay Bill" section, enter your SCNO, and click Pay. You will be redirected to a secure payment gateway (PayU, BillDesk, SBI ePay, etc.) where you can pay using UPI, Credit/Debit Card, or Net Banking. A receipt is generated instantly.' },
      { q: 'How do I register for e-bill (paperless billing)?', a: 'Log in to your LT consumer portal, go to "E-Bill" section, and provide your email/mobile number. After OTP verification, you will start receiving electronic bills. Physical bill delivery will stop within one billing cycle.' },
      { q: 'What is the CSC (Common Service Center) payment option?', a: 'CSC outlets across all districts accept electricity bill payments on behalf of APEPDCL. Visit any empanelled CSC operator with your SCNO. The operator uses the CSC portal to fetch your bill and collect payment. A service charge of ₹5-10 may be levied.' },
      { q: 'Can I pay my bill through the APEPDCL app?', a: 'Yes. Download the APEPDCL mobile app from the Google Play Store or Apple App Store. The app supports bill viewing, UPI/card payments, outage reporting, and complaint registration. Alternatively, use the BHIM UPI biller ID on any UPI app.' },
      { q: 'How do I track my service request status online?', a: 'Visit the Service Status page and enter your reference number or SCNO. You can track new connection requests, load change applications, name transfer status, and complaint resolution progress. Updates are sent to your registered mobile number as well.' },
      { q: 'Is it safe to make payments online?', a: 'Yes. APEPDCL\'s payment gateway is PCI-DSS compliant with 256-bit SSL encryption. No card data is stored on APEPDCL servers. Payments are processed entirely on the bank\'s secured platform. Always ensure you are on the official portal before entering any payment details.' },
    ],
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-neutral-200 rounded-xl overflow-hidden">
      <button onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left bg-white hover:bg-neutral-50 transition-colors">
        <span className="text-sm font-medium text-neutral-900 leading-snug">{q}</span>
        {open ? <ChevronUp size={16} className="text-brand-600 flex-shrink-0" /> : <ChevronDown size={16} className="text-neutral-400 flex-shrink-0" />}
      </button>
      {open && (
        <div className="px-5 pb-4 pt-1 bg-neutral-50 border-t border-neutral-100">
          <p className="text-sm text-neutral-600 leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [activeTab, setActiveTab] = useState('general');
  const [search, setSearch] = useState('');

  const allFaqs = CATEGORIES.flatMap(c => c.faqs.map(f => ({ ...f, cat: c.id })));
  const searchResults = search.length > 2
    ? allFaqs.filter(f => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase()))
    : null;

  const activeCat = CATEGORIES.find(c => c.id === activeTab);

  return (
    <div>
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Help Center</p>
          <h1 className="text-4xl font-light text-white mb-4">Frequently Asked Questions</h1>
          <p className="text-brand-200 max-w-2xl text-base leading-relaxed mb-8">
            Find answers to common questions about billing, supply, meters, online services, and more.
          </p>
          <div className="relative max-w-lg">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search FAQs…"
              className="w-full pl-11 pr-4 h-11 rounded-xl border border-white/20 bg-white/10 text-white placeholder-brand-300 text-sm focus:outline-none focus:ring-2 focus:ring-white/30" />
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-12">
        {searchResults ? (
          <div>
            <p className="text-sm text-neutral-500 mb-6">{searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for "<strong>{search}</strong>"</p>
            <div className="space-y-3">
              {searchResults.length > 0
                ? searchResults.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)
                : <p className="text-neutral-400 text-sm py-8 text-center">No results found. Try a different search term.</p>
              }
            </div>
          </div>
        ) : (
          <div className="flex gap-8">
            <aside className="hidden md:block w-48 flex-shrink-0">
              <div className="sticky top-6 space-y-1">
                {CATEGORIES.map(c => (
                  <button key={c.id} onClick={() => setActiveTab(c.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      activeTab === c.id ? 'bg-brand-700 text-white' : 'text-neutral-600 hover:bg-neutral-100'
                    }`}>
                    {c.label}
                  </button>
                ))}
              </div>
            </aside>

            <div className="flex-1 min-w-0">
              <div className="flex gap-2 flex-wrap mb-6 md:hidden">
                {CATEGORIES.map(c => (
                  <button key={c.id} onClick={() => setActiveTab(c.id)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      activeTab === c.id ? 'bg-brand-700 text-white border-brand-700' : 'border-neutral-200 text-neutral-600'
                    }`}>
                    {c.label}
                  </button>
                ))}
              </div>

              <h2 className="text-xl font-semibold text-neutral-900 mb-6">{activeCat.label}</h2>
              <div className="space-y-3">
                {activeCat.faqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
              </div>
            </div>
          </div>
        )}

        <div className="mt-14 bg-neutral-50 border border-neutral-200 rounded-2xl p-8 text-center">
          <p className="font-semibold text-neutral-900 mb-2">Didn't find what you're looking for?</p>
          <p className="text-sm text-neutral-500 mb-5">Contact our consumer helpline or register a complaint online.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="tel:1800-425-9119" className="px-5 py-2.5 bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium rounded-xl transition-colors">Call 1800-425-9119</a>
            <a href="/complaint-registration" className="px-5 py-2.5 border border-neutral-200 hover:bg-neutral-100 text-neutral-700 text-sm font-medium rounded-xl transition-colors">Register Complaint</a>
          </div>
        </div>
      </div>
    </div>
  );
}
