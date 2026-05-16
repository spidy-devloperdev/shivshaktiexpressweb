import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../data';
import { CheckCircle2, Maximize2 } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const filters = ['All', 'Packing', 'Vehicle Transport', 'Office Relocation', 'Transit', 'Loading', 'Storage'];

  const filteredImages = selectedFilter === 'All' 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category.toLowerCase() === selectedFilter.toLowerCase());

  return (
    <section className="py-20 bg-slate-50 text-slate-900 min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="bg-slate-900 text-yellow-400 font-mono font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-3">
            📷 Impeccable Operational Proof
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 leading-tight">
            Premium Execution Gallery
          </h2>
          <p className="mt-3 text-slate-600 text-xs sm:text-sm">
            Witness our high-grade imported corrugated wrappers, custom hydraulic carriers, and systematic warehouse stacking protocols in action.
          </p>

          {/* Quick interactive filter pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {filters.map((f, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedFilter(f)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                  selectedFilter === f 
                    ? 'bg-yellow-400 text-slate-950 shadow-md font-black scale-105' 
                    : 'bg-white hover:bg-slate-200 text-slate-700 border border-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-white rounded-2xl overflow-hidden shadow-xl border border-slate-200 group transform hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-56 overflow-hidden bg-slate-900">
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                
                {/* Category absolute badge */}
                <span className="absolute top-3 left-3 bg-slate-900/90 text-yellow-400 font-mono text-[10px] font-bold px-2.5 py-1 rounded border border-slate-700">
                  {item.category}
                </span>

                <div className="absolute bottom-3 right-3 bg-yellow-400/90 text-slate-950 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="p-5 flex-grow flex flex-col justify-between bg-white">
                <div>
                  <h4 className="font-extrabold text-sm text-slate-950 mb-1 line-clamp-1 group-hover:text-amber-600 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                  <span>Standard Quality Benchmark</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-0.5">
                    <CheckCircle2 className="w-3 h-3 inline" /> IBA Certified Grade
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl p-6 border border-slate-200">
            <p className="text-sm font-bold text-slate-700">No showcase items match this specific operational tag right now.</p>
            <button onClick={() => setSelectedFilter('All')} className="text-xs text-yellow-600 underline font-bold mt-2">
              Reset filter to view all
            </button>
          </div>
        )}

        {/* Real life commitment highlight */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl p-8 text-center max-w-4xl mx-auto shadow-2xl border border-yellow-500/20">
          <h3 className="text-lg font-black text-yellow-400 mb-2">Want to evaluate our custom heavy packaging directly?</h3>
          <p className="text-xs text-slate-300 max-w-xl mx-auto leading-relaxed mb-4">
            We provide physical preview visits where our agent brings sample cellular foam sheets, double-wall corrugated crates, and tamper-proof security locks directly to your living room for absolute reassurance.
          </p>
          <a 
            href="tel:18005557448"
            className="bg-yellow-400 text-slate-950 px-6 py-2.5 rounded-lg font-bold text-xs hover:bg-yellow-300 inline-block uppercase tracking-wider"
          >
            Request Free Home Packaging Trial
          </a>
        </div>

      </div>
    </section>
  );
};
