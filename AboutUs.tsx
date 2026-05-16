import React from 'react';
import { PARTNER_LOGOS } from '../data';
import { ShieldCheck, Award, Target, Users } from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <section className="py-20 bg-white text-slate-900 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left image stack simulating high quality logistics operations */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative">
              {/* Premium rounded picture holder */}
              <div className="bg-gradient-to-br from-slate-900 to-blue-950 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden border border-slate-800">
                <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-yellow-500/20 rounded-full blur-2xl pointer-events-none"></div>
                
                <span className="text-xs font-mono text-yellow-400 font-extrabold uppercase tracking-widest block mb-2">
                  Established Excellence
                </span>
                <h3 className="text-3xl font-black tracking-tight leading-tight mb-4">
                  Delivering Over a Decade of Peace of Mind
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                  Founded with a vision to streamline household and commercial transit, <strong>Shiv Shakti Express</strong> operates on strict IBA audited frameworks. We maintain our own premium dedicated transport fleet, advanced hydraulic loading machinery, and multi-tier dry climate warehouses.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800 text-xs">
                  <div>
                    <span className="block text-2xl font-black text-yellow-400">100%</span>
                    <span className="text-slate-400 text-[11px]">Trained Staff Verification</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-black text-white">Zero</span>
                    <span className="text-slate-400 text-[11px]">Hidden Toll Surprises</span>
                  </div>
                </div>
              </div>

              {/* Floating feature overlay badge */}
              <div className="absolute -bottom-6 -right-2 sm:-right-6 bg-yellow-400 text-slate-950 p-4 rounded-2xl shadow-xl max-w-xs border border-yellow-300 animate-float">
                <div className="flex items-center gap-3">
                  <Award className="w-8 h-8 flex-shrink-0 text-slate-900" />
                  <div>
                    <span className="block font-black text-xs uppercase">₹50,000+ Quality Grade</span>
                    <span className="text-[10px] text-slate-800 block leading-tight">ISO certified packaging material standard guaranteed.</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right details content */}
          <div className="lg:col-span-6 space-y-6 lg:pl-6 text-left">
            <span className="bg-blue-50 text-blue-900 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider inline-block">
              🏢 Corporate Overview
            </span>

            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 leading-tight">
              Safe, Fast & Reliable <br />
              <span className="bg-gradient-to-r from-blue-900 to-amber-600 bg-clip-text text-transparent">
                Relocation Across India
              </span>
            </h2>

            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Unlike ordinary booking agents, we own full administrative custody of your goods from pickup to uncrating. Our state-of-the-art closed carriers prevent rain infiltration, road grit, and extreme temperature fluctuations.
            </p>

            {/* Core Values checklist */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-slate-50 rounded-lg text-amber-600 border border-slate-100 flex-shrink-0 mt-1">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Mission Zero Micro-Vibrations</h4>
                  <p className="text-xs text-slate-500">Every single fragile glass item is cocooned in anti-static air bubble cellular wraps to neutralize highway bumps.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-slate-50 rounded-lg text-emerald-600 border border-slate-100 flex-shrink-0 mt-1">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Upfront Fixed Contracts</h4>
                  <p className="text-xs text-slate-500">Your quotation includes loading, premium cushioning, transport fees, regional toll taxes, and door-step setup.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-slate-50 rounded-lg text-blue-600 border border-slate-100 flex-shrink-0 mt-1">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Background Checked Workforce</h4>
                  <p className="text-xs text-slate-500">No outsourced temporary laborers. Only tenured packing supervisors enter your sacred private home space.</p>
                </div>
              </div>
            </div>

            {/* Partner Logos requested */}
            <div className="pt-8 border-t border-slate-100">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-4">
                Trusted by Top Enterprises & Corporate Relocations
              </p>
              
              <div className="flex flex-wrap gap-2 sm:gap-4 items-center">
                {PARTNER_LOGOS.map((logo, index) => (
                  <span 
                    key={index} 
                    className="bg-slate-50 text-slate-700 hover:bg-slate-900 hover:text-yellow-400 transition-colors font-bold text-xs px-3 py-1.5 rounded-md border border-slate-200 cursor-default"
                  >
                    {logo}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
