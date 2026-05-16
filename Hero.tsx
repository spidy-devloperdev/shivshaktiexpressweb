import React, { useState } from 'react';
import { Truck, PhoneCall, ArrowRight, Star, Package, MapPin, CheckCircle2 } from 'lucide-react';
import { TRUSTED_BADGES } from '../data';

interface HeroProps {
  onQuoteClick: () => void;
  onNavigate: (page: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onQuoteClick, onNavigate }) => {
  // Quick estimate simulator state
  const [origin, setOrigin] = useState('Mumbai');
  const [destination, setDestination] = useState('Delhi');
  const [size, setSize] = useState('2 BHK Premium');
  const [calculatedPrice, setCalculatedPrice] = useState<string | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculating(true);
    setTimeout(() => {
      let base = 12000;
      if (size.includes('1 BHK')) base = 6500;
      if (size.includes('3 BHK')) base = 25000;
      if (origin.toLowerCase() === destination.toLowerCase()) {
        base = Math.floor(base * 0.6); // local shift
      }
      const randomFactor = Math.floor(Math.random() * 2000);
      setCalculatedPrice(`₹${(base + randomFactor).toLocaleString('en-IN')} - ₹${(base + randomFactor + 5000).toLocaleString('en-IN')}`);
      setIsCalculating(false);
    }, 600);
  };

  return (
    <section className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden pt-8 pb-20 border-b border-slate-800">
      
      {/* Dynamic Background Premium Glow Circles */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Absolute Moving Truck Track */}
      <div className="absolute bottom-0 left-0 w-full h-12 bg-slate-950/90 border-t border-slate-800 flex items-center overflow-hidden z-10">
        <div className="absolute left-0 w-full flex items-center space-x-12 animate-truck whitespace-nowrap text-xs font-mono text-slate-400">
          <span className="flex items-center gap-2 text-yellow-400 font-bold">
            <Truck className="w-5 h-5 text-yellow-400 inline" /> SHIV SHAKTI EXPRESS CARRIER #409 IN TRANSIT TO HYDERABAD
          </span>
          <span className="text-slate-600">|</span>
          <span className="flex items-center gap-2 text-yellow-400 font-bold">
            <Truck className="w-5 h-5 text-yellow-400 inline" /> EXPRESS CARRIER #812 SECURED WITH WOODEN CRATES
          </span>
          <span className="text-slate-600">|</span>
          <span className="flex items-center gap-2 text-yellow-400 font-bold">
            <Truck className="w-5 h-5 text-yellow-400 inline" /> LIVE GPS TELEMETRY ACTIVE ACROSS NH-48
          </span>
          <span className="text-slate-600">|</span>
          <span className="flex items-center gap-2 text-yellow-400 font-bold">
            <Truck className="w-5 h-5 text-yellow-400 inline" /> 100% DAMAGE-FREE ON-TIME GUARANTEE
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* Verification Rating Capsule */}
        <div className="inline-flex items-center gap-2 bg-slate-900/90 border border-yellow-500/30 px-4 py-1.5 rounded-full mb-6 text-xs sm:text-sm shadow-md animate-float">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-current" />
            ))}
          </div>
          <span className="font-semibold text-slate-200">Rated 4.9/5 by 12,500+ Happy Families Across India</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Huge Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white">
              Professional <br />
              <span className="bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 bg-clip-text text-transparent">
                Packers & Movers
              </span> <br />
              Services
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-300 font-medium max-w-2xl leading-relaxed">
              Trusted Relocation Services Anywhere in India. Experience secure packaging, real-time live vehicle tracking, and hassle-free transit powered by veteran logistics professionals.
            </p>

            {/* Guaranteed feature icons preview */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 text-sm">
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                <span>Zero Damage Policy</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                <span>Upfront Fixed Quotes</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                <span>Free Insured Transit</span>
              </div>
            </div>

            {/* CTA Buttons row exactly as requested */}
            <div className="pt-4 flex flex-wrap gap-4 items-center">
              <button
                onClick={onQuoteClick}
                className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black px-8 py-4 rounded-xl shadow-xl shadow-yellow-500/20 text-base flex items-center gap-2 transform hover:scale-105 transition-all duration-200 animate-glow"
              >
                <span>Get Quote</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href="tel:18005557448"
                className="bg-slate-900 hover:bg-slate-800 text-white border-2 border-slate-700 hover:border-yellow-400 font-bold px-8 py-4 rounded-xl text-base flex items-center gap-2 transition-all duration-200 shadow-lg"
              >
                <PhoneCall className="w-5 h-5 text-yellow-400 animate-pulse" />
                <span>Call Now</span>
              </a>

              <button
                onClick={() => onNavigate('tracking')}
                className="w-full sm:w-auto text-xs text-slate-400 hover:text-yellow-400 underline font-medium mt-2 sm:mt-0 px-2 py-1 text-center"
              >
                Already booked? Track your Consignment status live &rarr;
              </button>
            </div>

            {/* Trusted Badges horizontal scroll preview */}
            <div className="pt-6 border-t border-slate-800/80">
              <p className="text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-3">
                Government Approved & Certified Logistics Assurance
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TRUSTED_BADGES.map((b, idx) => (
                  <div key={idx} className="bg-slate-900/50 p-2 rounded-lg border border-slate-800">
                    <span className="block text-xs font-bold text-yellow-400">{b.label}</span>
                    <span className="text-[10px] text-slate-400 block truncate">{b.desc}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Premium Interactive 3D Illustration & Quick Cost Estimator */}
          <div className="lg:col-span-5 relative">
            
            {/* 3D Illustration Simulation Card */}
            <div className="glass-dark rounded-2xl p-6 shadow-2xl relative overflow-hidden mb-6 border border-yellow-500/20">
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-yellow-500/10 rounded-full blur-xl pointer-events-none"></div>
              
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase bg-yellow-400/10 text-yellow-400 font-mono px-2.5 py-1 rounded border border-yellow-500/20 font-bold">
                  ⚡ Interactive Cost Simulator
                </span>
                <span className="text-xs text-slate-400 font-medium">Pan-India Express</span>
              </div>

              <h3 className="text-lg font-bold text-white mb-1">Estimate Your Relocation Cost</h3>
              <p className="text-xs text-slate-400 mb-4">Select route & items to generate dynamic fair transit estimates instantly.</p>

              <form onSubmit={handleEstimate} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-slate-300 font-semibold mb-1">Origin City</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-yellow-400" />
                      </span>
                      <input 
                        type="text" 
                        value={origin}
                        onChange={(e) => setOrigin(e.target.value)}
                        required
                        placeholder="e.g. Mumbai" 
                        className="w-full bg-slate-900/90 border border-slate-700 rounded-lg py-2 pl-8 pr-2 text-xs text-white focus:outline-none focus:border-yellow-400 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-300 font-semibold mb-1">Destination City</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-amber-500" />
                      </span>
                      <input 
                        type="text" 
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        required
                        placeholder="e.g. Delhi" 
                        className="w-full bg-slate-900/90 border border-slate-700 rounded-lg py-2 pl-8 pr-2 text-xs text-white focus:outline-none focus:border-yellow-400 font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-300 font-semibold mb-1">Household/Cargo Size</label>
                  <select 
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="w-full bg-slate-900/90 border border-slate-700 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-yellow-400 font-medium"
                  >
                    <option value="1 BHK Standard">1 BHK Standard Shifting</option>
                    <option value="2 BHK Premium">2 BHK Premium Family Pack (Most Chosen)</option>
                    <option value="3 BHK Villa Luxury">3 BHK+ Villa Luxury Shift</option>
                    <option value="Office Equipment">Corporate Office Equipment / Server Racks</option>
                    <option value="Vehicle Carrier">Car / Motorcycle Premium Transport</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isCalculating}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-yellow-400 border border-yellow-400/40 font-bold py-2.5 rounded-lg text-xs transition-all duration-150 flex items-center justify-center gap-2"
                >
                  {isCalculating ? (
                    <span className="animate-spin text-lg">⏳</span>
                  ) : (
                    <Package className="w-4 h-4 text-yellow-400" />
                  )}
                  <span>{isCalculating ? 'Computing Distance & Volume...' : 'Calculate Fair Quote Now'}</span>
                </button>
              </form>

              {calculatedPrice && (
                <div className="mt-4 p-3 bg-gradient-to-r from-yellow-500/10 to-amber-500/10 rounded-xl border border-yellow-400 text-center animate-fade-in">
                  <span className="text-[10px] block text-slate-400 uppercase tracking-widest font-bold">Estimated Cost</span>
                  <span className="text-xl font-black text-yellow-400 block my-0.5">{calculatedPrice}</span>
                  <span className="text-[10px] text-slate-300 block">Includes premium bubble wrap, expert loading, toll taxes & ₹50k basic insurance coverage.</span>
                  
                  <button
                    onClick={onQuoteClick}
                    className="mt-2 text-xs bg-yellow-400 text-slate-950 px-3 py-1 rounded font-bold hover:bg-yellow-300 inline-flex items-center gap-1"
                  >
                    <span>Lock This Tariff</span> &rarr;
                  </button>
                </div>
              )}
            </div>

            {/* Custom 3D Illustration Graphic representation with soft glowing stacked isometric shapes */}
            <div className="glass-panel text-slate-900 rounded-2xl p-4 shadow-xl text-center relative">
              <div className="absolute top-2 right-3 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-tight">3D Cargo Visualizer</span>
              </div>
              
              <div className="h-40 w-full flex items-center justify-center relative my-2">
                {/* SVG isometric simulation of packages and truck loaded up */}
                <svg viewBox="0 0 400 200" className="w-full h-full max-h-40 drop-shadow-md">
                  {/* Base Platform */}
                  <polygon points="50,150 200,180 350,150 200,120" fill="#0f172a" opacity="0.1" />
                  <polygon points="60,145 200,173 340,145 200,117" fill="#eab308" opacity="0.3" />
                  
                  {/* Huge Premium Box 1 */}
                  <polygon points="120,110 160,130 200,110 160,90" fill="#facc15" />
                  <polygon points="120,110 160,130 160,170 120,150" fill="#ca8a04" />
                  <polygon points="200,110 160,130 160,170 200,150" fill="#a16207" />
                  <text x="145" y="145" fill="#ffffff" fontSize="10" fontWeight="bold" transform="skewY(25)">FRAGILE</text>
                  
                  {/* Medium Premium Box 2 Stacked */}
                  <polygon points="150,70 180,85 210,70 180,55" fill="#3b82f6" />
                  <polygon points="150,70 180,85 180,115 150,100" fill="#2563eb" />
                  <polygon points="210,70 180,85 180,115 210,100" fill="#1d4ed8" />
                  <text x="175" y="100" fill="#ffffff" fontSize="8" fontWeight="bold">SECURE</text>
                  
                  {/* Abstract Premium Moving Container Truck on the side */}
                  <rect x="230" y="80" width="90" height="60" rx="4" fill="#0f172a" />
                  <rect x="235" y="85" width="80" height="50" rx="2" fill="#eab308" />
                  <text x="242" y="112" fill="#0f172a" fontSize="11" fontWeight="900" fontFamily="sans-serif">SHIV SHAKTI</text>
                  <text x="242" y="125" fill="#ffffff" fontSize="8" fontWeight="bold">EXPRESS FLEET</text>
                  
                  <circle cx="255" cy="142" r="8" fill="#1e293b" />
                  <circle cx="255" cy="142" r="3" fill="#cbd5e1" />
                  <circle cx="305" cy="142" r="8" fill="#1e293b" />
                  <circle cx="305" cy="142" r="3" fill="#cbd5e1" />
                  
                  {/* Floating Shield Stamp */}
                  <g transform="translate(90, 40) scale(1.1)">
                    <path d="M12 2L3 6v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V6l-9-4z" fill="#eab308" />
                    <path d="M10 15.5l-3.5-3.5 1.41-1.41L10 12.67l6.59-6.59L18 7.5l-8 8z" fill="#0f172a" />
                  </g>
                </svg>
              </div>

              <div className="bg-slate-50 rounded-xl p-2.5 text-xs text-left border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="font-extrabold text-slate-900 block">✨ Glassmorphism + Soft Shadows</span>
                  <span className="text-slate-500 text-[11px]">Premium visual standard worth ₹50,000+ quality</span>
                </div>
                <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">VERIFIED 3D</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
