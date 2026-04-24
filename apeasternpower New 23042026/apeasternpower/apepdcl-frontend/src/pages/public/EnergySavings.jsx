import React, { useState } from 'react';
import { Download, Sun, Lightbulb, Wind, Zap } from 'lucide-react';

const SOLAR_RESOURCES = [
  { title: 'Benefits of Solar Energy', desc: 'Environmental and financial advantages of switching to solar power for your home or business.', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//customers/ENERGYSAVINGSAFETY/customers-energysavingsafety-greentips/&fileName=Benefits of Solar Energy sources-1.pdf' },
  { title: 'How to Apply for Solar Rooftop', desc: 'Step-by-step guide on the application process, technical requirements, and net metering integration.', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//customers/ENERGYSAVINGSAFETY/customers-energysavingsafety-greentips/&fileName=How to Apply solar rooftop-2.pdf' },
  { title: 'Consumer Support for Installation', desc: 'APEPDCL support, empanelled vendors, and subsidy schemes available for residential consumers.', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//customers/ENERGYSAVINGSAFETY/customers-energysavingsafety-greentips/&fileName=Solar Rooftops-3.pdf' },
  { title: 'Solar Rooftop Maintenance', desc: 'Best practices for panel cleaning, inverter monitoring, and ensuring maximum yield.', href: 'https://www.apeasternpower.com/MqKfcSkRsjsSlg0NlDDHYCT7dKQ=?filePath=/upload/External_Files//customers/ENERGYSAVINGSAFETY/customers-energysavingsafety-greentips/&fileName=Maintain Solar Rooftop-4.pdf' },
];

const TIPS = [
  { icon: Lightbulb, title: 'Lighting Efficiency', desc: 'Switch to LED bulbs to save 80% more energy compared to incandescent ones.' },
  { icon: Wind, title: 'Cooling Optimization', desc: 'Set your AC to 24-26°C. Every degree below 24 increases consumption by ~6%.' },
  { icon: Zap, title: 'Phantom Loads', desc: 'Unplug chargers and appliances when not in use to avoid "vampire" energy drain.' },
];

export default function EnergySavings() {
  const [calc, setCalc] = useState({ watts: 100, hours: 5, days: 30 });
  const [result, setResult] = useState(null);

  function calculate(e) {
    e.preventDefault();
    setResult((calc.watts * calc.hours * calc.days) / 1000);
  }

  return (
    <div>
      {/* Hero */}
      <div className="bg-success-700 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-success-200 mb-3">Sustainability &amp; Efficiency</p>
          <h1 className="text-4xl font-light text-white mb-4">Green Power &amp; Savings</h1>
          <p className="text-success-100 max-w-xl text-base leading-relaxed">
            Conservation is as good as generation. Explore our solar initiatives and use our
            calculator to optimize your monthly energy consumption.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Solar resources */}
          <div>
            <h2 className="text-xl font-semibold text-neutral-900 mb-5 pb-4 border-b border-neutral-200">Solar Rooftop Resources</h2>
            <div className="space-y-3">
              {SOLAR_RESOURCES.map(res => (
                <a key={res.title} href={res.href} target="_blank" rel="noreferrer"
                  className="group flex items-center justify-between bg-white border border-neutral-100 hover:border-success-300 rounded-xl p-4 transition-all no-underline">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-success-50 flex items-center justify-center flex-shrink-0">
                      <Sun size={15} className="text-success-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-neutral-800 group-hover:text-success-700 transition-colors">{res.title}</p>
                      <p className="text-xs text-neutral-400 mt-0.5">{res.desc}</p>
                    </div>
                  </div>
                  <Download size={13} className="text-neutral-300 group-hover:text-success-500 flex-shrink-0 ml-3 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Calculator */}
          <div className="bg-white border border-neutral-100 border-t-4 border-t-success-500 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-neutral-900 mb-5">Energy Consumption Calculator</h2>
            <form onSubmit={calculate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1.5">Average Power Rating (Watts)</label>
                <input type="number" value={calc.watts} onChange={e => setCalc({ ...calc, watts: +e.target.value })} required
                  className="w-full h-10 px-3 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-success-500" />
                <p className="text-xs text-neutral-400 mt-1 italic">e.g. AC (1500W), Fridge (200W), Fan (75W)</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1.5">Hours Used (Per Day)</label>
                <input type="number" value={calc.hours} onChange={e => setCalc({ ...calc, hours: +e.target.value })} max={24} required
                  className="w-full h-10 px-3 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-success-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1.5">Days Used (Per Month)</label>
                <input type="number" value={calc.days} onChange={e => setCalc({ ...calc, days: +e.target.value })} max={31} required
                  className="w-full h-10 px-3 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-success-500" />
              </div>
              <button type="submit" className="w-full py-2.5 bg-success-600 hover:bg-success-700 text-white text-sm font-semibold rounded-xl transition-colors">
                Calculate Estimated Units
              </button>
            </form>
            {result !== null && (
              <div className="mt-6 text-center bg-success-50 border border-success-100 rounded-xl p-6">
                <p className="text-xs font-semibold text-success-700 uppercase tracking-wide mb-1">Estimated Monthly Consumption</p>
                <p className="text-4xl font-bold text-success-800">{result.toFixed(2)}</p>
                <p className="text-sm text-neutral-500 mt-1">kWh (Units) / Month</p>
                <p className="text-xs text-neutral-400 mt-3 leading-relaxed">
                  Actual consumption depends on power factor, appliance efficiency, and line losses.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Tips */}
        <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8">
          <h2 className="text-xl font-semibold text-neutral-900 text-center mb-2">Quick Efficiency Checks</h2>
          <p className="text-sm text-neutral-500 text-center mb-8">Simple habits that lead to significant long-term savings.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TIPS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white border border-neutral-100 rounded-xl p-5 flex gap-3 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-success-50 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-success-700" />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-800 mb-1">{title}</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
