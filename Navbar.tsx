import React from 'react';
import { Truck, PhoneCall, ShieldCheck, MapPin } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  onQuoteClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage, onQuoteClick }) => {
  const pages = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'tracking', label: 'Tracking Page' },
    { id: 'contact', label: 'Contact Page' }
  ];

  return (
    <header className="sticky top-0 z-50 glass-dark text-white border-b border-slate-800 shadow-xl transition-all duration-300">
      {/* Top quick alert ticker */}
      <div className="bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-slate-900 font-bold text-xs py-1.5 px-4 sm:px-8 flex justify-between items-center tracking-wide overflow-hidden">
        <div className="flex items-center gap-2 animate-pulse">
          <span className="bg-slate-900 text-yellow-400 px-1.5 py-0.5 rounded text-[10px]">LIVE</span>
          <span>🚚 Safe, Fast & Reliable Relocation Across India</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> 100% Insured Shifting</span>
          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Pan-India Express Delivery</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="bg-gradient-to-br from-yellow-400 to-amber-600 p-2.5 rounded-xl text-slate-950 font-black shadow-lg shadow-yellow-500/20 transform group-hover:rotate-6 transition-transform duration-300">
              <Truck className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-1">
                SHIV SHAKTI <span className="text-yellow-400 font-bold">EXPRESS</span>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-400 font-medium tracking-widest uppercase">
                Premium Packers & Movers
              </p>
            </div>
          </div>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/90 p-1.5 rounded-full border border-slate-800">
            {pages.map((page) => {
              const isActive = currentPage === page.id;
              return (
                <button
                  key={page.id}
                  onClick={() => {
                    setCurrentPage(page.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    isActive 
                      ? 'bg-gradient-to-r from-yellow-500 to-amber-500 text-slate-950 shadow-md font-bold scale-105' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {page.label}
                </button>
              );
            })}
          </nav>

          {/* Right side emergency CTA buttons */}
          <div className="flex items-center gap-3">
            <a 
              href="tel:18005557448"
              className="hidden sm:flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-yellow-400 px-3.5 py-2 rounded-lg text-sm font-bold border border-slate-700 transition-colors duration-200"
            >
              <PhoneCall className="w-4 h-4 animate-bounce text-yellow-400" />
              <div className="text-left">
                <span className="block text-[9px] text-slate-400 uppercase leading-none font-normal">Toll Free 24/7</span>
                <span className="text-white text-xs tracking-tight">1800-555-SHIV</span>
              </div>
            </a>

            <button
              onClick={onQuoteClick}
              className="bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 px-4 py-2.5 rounded-lg text-sm font-extrabold shadow-lg shadow-amber-500/20 transform hover:-translate-y-0.5 transition-all duration-200 active:translate-y-0 animate-glow"
            >
              Get Quote
            </button>
          </div>
        </div>

        {/* Mobile secondary tab row for hyper-responsive usability */}
        <div className="lg:hidden flex items-center justify-between overflow-x-auto py-2.5 border-t border-slate-800/80 gap-2 no-scrollbar">
          {pages.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setCurrentPage(p.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`whitespace-nowrap px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                currentPage === p.id 
                  ? 'bg-yellow-400 text-slate-950 font-bold' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
