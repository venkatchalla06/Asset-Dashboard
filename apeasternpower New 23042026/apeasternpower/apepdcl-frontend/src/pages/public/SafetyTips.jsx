import React from 'react';
import { AlertTriangle, Phone, Download } from 'lucide-react';

const RULES = [
  'Never climb utility poles or play on fences around substations.',
  'Keep electrical cords and wires away from heat and water.',
  'If you are touching water, never touch electrical devices such as light switches, hair dryers, or toasters.',
  "Don't pull on electric cords to unplug them.",
  'Keep kites away from power lines, and never fly metallic balloons outside.',
  "Don't put your fingers in a light bulb socket.",
  'If you see a fallen electrical wire, stay away and call 1912.',
  'Disconnect appliances before cleaning them.',
  'Tell someone if you see a frayed cord.',
  "Don't swim during an electrical storm.",
  "Don't touch overhead wires when carrying a ladder, pool skimmer, or any long object.",
  "Don't climb a tree that has power lines running through or near it.",
  "Don't use an electrical appliance when you're wet.",
  "Don't touch anyone or anything that is touching a downed wire.",
];

const HAZARDS = [
  {
    title: 'Contact with Power Lines',
    desc: 'Overhead and buried power lines are especially hazardous because they carry extremely high voltage. Fatal electrocution is the main risk.',
    tips: ['Look for overhead power lines and buried power line indicators.', 'Stay at least 10 feet away from overhead power lines.', 'Assume that overhead lines are energized.', 'Use non-conductive wood or fiberglass ladders when working near power lines.'],
  },
  {
    title: 'Ground Fault Protection',
    desc: 'Without proper protection, a ground fault can result in electrical burns, explosions, fire, or death.',
    tips: ['Use ground-fault circuit interrupters (GFCI) on all 120-volt receptacles.', 'Use double-insulated tools and equipment.', 'Visually inspect all electrical equipment before use. Remove equipment with frayed cords.'],
  },
  {
    title: 'Pad-mount Transformers',
    desc: 'Green electrical boxes in yards are Pad-mount Transformers. They lower voltage from distribution levels to the 120/240-volt level used in homes.',
    tips: ['Follow the safety signs on the transformer.', 'Keep curious children away from these units.', 'Contact the utility before landscaping or fencing around transformers.'],
  },
];

export default function SafetyTips() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-danger-700 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-danger-200 mb-3">Security &amp; Prevention</p>
          <h1 className="text-4xl font-light text-white mb-4">Safety First</h1>
          <p className="text-danger-100 max-w-xl text-base leading-relaxed">
            Guidelines for the safe usage of electricity at home, in urban areas, and around
            infrastructure. Your vigilance saves lives.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-16 space-y-16">

        {/* Science + Rules */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold text-neutral-900 mb-5 pb-4 border-b-2 border-danger-400">Why does electricity hurt?</h2>
            <div className="space-y-4 text-sm text-neutral-600 leading-relaxed">
              <p>Electric current is the flow of incredibly tiny particles called electrons. Electric current is always going right back where it came from, in a circle.</p>
              <p>There are two ways electricity can hurt you:</p>
              <p><strong className="text-neutral-800">Burns:</strong> Electrons flowing through your body create heat. Electron heat is not a good thing to have in your arm or anywhere else in your body. Only materials called insulators can stop the flow of electricity.</p>
              <p><strong className="text-neutral-800">Heart interference:</strong> Electrons can interfere with your heart, making it beat incorrectly, or not at all. Your heart cannot tell the difference between good impulses from your brain and bad impulses from a wire. So it's very important to keep your body away from electrons when they're on the way home.</p>
            </div>
          </div>
          <div className="bg-danger-50 border-l-4 border-danger-500 rounded-r-2xl p-6">
            <h2 className="text-xl font-semibold text-neutral-900 mb-5">The Truth about Electric Shock</h2>
            <ul className="space-y-2.5">
              {RULES.map((rule, i) => (
                <li key={i} className="flex gap-3 text-sm text-neutral-700">
                  <AlertTriangle size={13} className="text-danger-500 flex-shrink-0 mt-0.5" />
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Hazards */}
        <div>
          <h2 className="text-2xl font-semibold text-neutral-900 text-center mb-2">Avoid Hazards</h2>
          <p className="text-sm text-neutral-500 text-center mb-8">Some 350 electrical-related fatalities occur each year. Know how to stay safe.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HAZARDS.map(h => (
              <div key={h.title} className="flex flex-col bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-6 flex-1">
                  <h3 className="font-semibold text-neutral-900 mb-2">{h.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{h.desc}</p>
                </div>
                <div className="bg-neutral-50 border-t border-neutral-100 p-5">
                  <p className="text-xs font-semibold text-danger-600 uppercase tracking-wide mb-3">How to Avoid</p>
                  <ul className="space-y-2">
                    {h.tips.map((tip, i) => (
                      <li key={i} className="flex gap-2 text-xs text-neutral-600">
                        <span className="text-danger-400 mt-0.5 flex-shrink-0">—</span>{tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency CTA */}
        <div className="bg-danger-600 rounded-2xl p-10 text-white text-center">
          <AlertTriangle size={32} className="mx-auto mb-4 text-danger-200" />
          <h2 className="text-2xl font-light mb-3">Report an Unsafe Condition</h2>
          <p className="text-danger-100 max-w-lg mx-auto mb-6 text-sm">
            Seen a dangling wire, open feeder pillar, or sparking transformer?
            Contact our 24/7 centralized emergency helpline immediately.
          </p>
          <a href="tel:1912" className="inline-flex items-center gap-2 px-8 py-3 bg-white text-danger-700 font-bold text-lg rounded-xl hover:bg-danger-50 transition-colors no-underline">
            <Phone size={20} /> 1912
          </a>
        </div>

        {/* Posters */}
        <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8 text-center">
          <h4 className="font-semibold text-neutral-900 mb-2">Electrical Safety Posters</h4>
          <p className="text-sm text-neutral-500 mb-5">Download and distribute these visual safety guides for your local community.</p>
          <div className="flex justify-center gap-3">
            <button className="flex items-center gap-1.5 px-5 py-2 border border-neutral-300 hover:border-neutral-500 text-neutral-700 text-sm rounded-xl transition-colors">
              <Download size={14} /> English Poster (PDF)
            </button>
            <button className="flex items-center gap-1.5 px-5 py-2 border border-neutral-300 hover:border-neutral-500 text-neutral-700 text-sm rounded-xl transition-colors">
              <Download size={14} /> Telugu Poster (PDF)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
