import React, { useState } from 'react';
import { X, ZoomIn, Image } from 'lucide-react';

const CATEGORIES = ['All', 'Infrastructure', 'Awards', 'CSR', 'Events', 'Safety'];

const GALLERY = [
  { id: 1, cat: 'Infrastructure', title: 'RDSS Smart Meter Installation Drive',    year: '2024', desc: 'Mass installation of smart prepaid meters across Visakhapatnam district under RDSS.' },
  { id: 2, cat: 'Infrastructure', title: '33/11 kV Indoor Substation — Gajuwaka', year: '2024', desc: 'Inauguration of compact indoor GIS substation improving urban supply reliability.' },
  { id: 3, cat: 'Awards',         title: 'Best Distribution Utility Award — MoP',  year: '2024', desc: 'APEPDCL received the Ministry of Power award for lowest AT&C losses in Category-B utilities.' },
  { id: 4, cat: 'Awards',         title: 'SKOCH Award — Digital Initiatives',       year: '2023', desc: 'Recognition for consumer-facing digital transformation under APEPDCL Smart Portal.' },
  { id: 5, cat: 'CSR',            title: 'Solar Study Lamps Distribution',          year: '2024', desc: 'Distribution of 10,000 solar study lamps to tribal students in Alluri Sitarama Raju district.' },
  { id: 6, cat: 'CSR',            title: 'Skill Development — Electrician Training', year: '2023', desc: 'Free ITI-aligned electrician training for 500 youth under APEPDCL CSR program.' },
  { id: 7, cat: 'Events',         title: 'National Energy Conservation Day 2024',   year: '2024', desc: 'Awareness rally and pledge ceremony at Visakhapatnam Corporate Office.' },
  { id: 8, cat: 'Events',         title: 'EPTI Foundation Day — 15th Anniversary',  year: '2023', desc: 'Annual celebration of the Eastern Power Training Institute with alumni keynotes.' },
  { id: 9, cat: 'Safety',         title: 'SURAKSHA Safety Drive — Srikakulam',      year: '2024', desc: 'Line staff safety training covering PPE use, live-line work protocols, and hazard awareness.' },
  { id: 10, cat: 'Safety',        title: 'Safe Electricity Campaign — Schools',      year: '2023', desc: 'Electrical safety awareness sessions conducted in 300+ schools across 5 circles.' },
  { id: 11, cat: 'Infrastructure', title: 'HVDS Energization — Vizianagaram',       year: '2023', desc: 'High Voltage Distribution System energized for 4,200 agriculture connections reducing losses.' },
  { id: 12, cat: 'CSR',           title: 'Tree Plantation — Green Campus',           year: '2024', desc: '5,000 saplings planted at EPTI campus and 11 substation premises across circles.' },
];

const BG_COLORS = [
  'bg-brand-100', 'bg-success-100', 'bg-warning-100', 'bg-neutral-200',
  'bg-brand-200', 'bg-amber-100', 'bg-sky-100', 'bg-emerald-100',
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = activeCategory === 'All' ? GALLERY : GALLERY.filter(g => g.cat === activeCategory);

  return (
    <div>
      <div className="bg-brand-900 pt-16 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300 mb-3">Media Archive</p>
          <h1 className="text-4xl font-light text-white mb-4">Photo Gallery</h1>
          <p className="text-brand-200 max-w-2xl text-base leading-relaxed">
            A visual record of APEPDCL's infrastructure milestones, awards, CSR activities, safety campaigns, and community events.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-12">

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
                activeCategory === cat
                  ? 'bg-brand-700 text-white border-brand-700'
                  : 'border-neutral-200 text-neutral-600 hover:border-neutral-400'
              }`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, idx) => (
            <button key={item.id} onClick={() => setLightbox(item)}
              className="group text-left bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-card hover:shadow-md transition-all">
              <div className={`${BG_COLORS[idx % BG_COLORS.length]} h-44 flex items-center justify-center relative`}>
                <Image size={48} className="text-white/40" />
                <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/20 transition-colors flex items-center justify-center">
                  <ZoomIn size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <span className="absolute top-3 right-3 text-xs font-semibold bg-white/90 text-neutral-700 px-2 py-0.5 rounded-full">{item.cat}</span>
              </div>
              <div className="p-4">
                <p className="font-medium text-neutral-900 text-sm leading-snug mb-1">{item.title}</p>
                <p className="text-xs text-neutral-400">{item.year}</p>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-neutral-400">
            <Image size={48} className="mx-auto mb-3 opacity-30" />
            <p>No items in this category.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-neutral-900/90 flex items-center justify-center p-6" onClick={() => setLightbox(null)}>
          <div className="bg-white rounded-2xl overflow-hidden max-w-lg w-full" onClick={e => e.stopPropagation()}>
            <div className={`${BG_COLORS[GALLERY.findIndex(g => g.id === lightbox.id) % BG_COLORS.length]} h-64 flex items-center justify-center`}>
              <Image size={72} className="text-white/30" />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="font-semibold text-neutral-900">{lightbox.title}</h3>
                <button onClick={() => setLightbox(null)} className="text-neutral-400 hover:text-neutral-700 flex-shrink-0">
                  <X size={18} />
                </button>
              </div>
              <p className="text-xs font-medium text-brand-600 mb-2">{lightbox.cat} · {lightbox.year}</p>
              <p className="text-sm text-neutral-600 leading-relaxed">{lightbox.desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
