import React, { useState } from 'react';
import { FEATURES_DATA } from '../data';
import { Headphones, Zap, ShieldCheck, MapPin, CreditCard, Users, ShieldAlert, Award, Clock } from 'lucide-react';

export const Features: React.FC = () => {
  // Simple state counters to let clients trigger interactive counters
  const [counters, setCounters] = useState({
    shifts: 12500,
    cities: 640,
    staff: 180,
    satisfaction: 99
  });

  const incrementCounters = () => {
    setCounters(prev => ({
      shifts: prev.shifts + 15,
      cities: prev.cities + 1,
      staff: prev.staff + 2,
      satisfaction: 100
    }));
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'Headphones': return <Headphones className="w-6 h-6 text-yellow-400" />;
      case 'Zap': return <Zap className="w-6 h-6 text-yellow-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-yellow-400" />;
      case 'MapPin': return <MapPin className="w-6 h-6 text-yellow-400" />;
      case 'CreditCard': return <CreditCard className="w-6 h-6 text-yellow-400" />;
      case 'Users': return <Users className="w-6 h-6 text-yellow-400" />;
      default: return <ShieldCheck className="w-6 h-6 text-yellow-400" />;
    }
  };

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden border-b border-slate-800">
      
      {/* Background visual graphics */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Animated Counters Banner */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-8 rounded-3xl border border-yellow-500/30 shadow-2xl mb-20 text-center">
          <span className="text-xs font-mono text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full uppercase tracking-widest font-bold block w-fit mx-auto mb-4">
            📊 Real-Time Premium Operations Meter
          </span>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 my-6">
            <div className="p-4 bg-slate-900/80 rounded-xl border border-slate-800">
              <span className="block text-3xl sm:text-4xl font-black text-white">{counters.shifts.toLocaleString()}+</span>
              <span className="block text-xs text-slate-400 mt-1 font-medium">Safe Relocations Done</span>
            </div>
            <div className="p-4 bg-slate-900/80 rounded-xl border border-slate-800">
              <span className="block text-3xl sm:text-4xl font-black text-yellow-400">{counters.cities}+</span>
              <span className="block text-xs text-slate-400 mt-1 font-medium">Indian Cities Served</span>
            </div>
            <div className="p-4 bg-slate-900/80 rounded-xl border border-slate-800">
              <span className="block text-3xl sm:text-4xl font-black text-white">{counters.staff}+</span>
              <span className="block text-xs text-slate-400 mt-1 font-medium">Experienced Personnel</span>
            </div>
            <div className="p-4 bg-slate-900/80 rounded-xl border border-slate-800">
              <span className="block text-3xl sm:text-4xl font-black text-emerald-400">{counters.satisfaction}%</span>
              <span className="block text-xs text-slate-400 mt-1 font-medium">Zero-Damage Rating</span>
            </div>
          </div>

          <button 
            onClick={incrementCounters}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-1.5 rounded-full border border-slate-700 transition-all active:scale-95 inline-flex items-center gap-1"
          >
            <span>⚡ Click to simulate live completion ticker</span>
          </button>
        </div>

        {/* Section Headers */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight">
            Why Choose Shiv Shakti Express?
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            We merge absolute punctuality with transparent accountability. Every packing protocol is formulated to look and feel premium like a real high-end logistics firm.
          </p>
        </div>

        {/* 6 Requested Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES_DATA.map((feat, idx) => (
            <div 
              key={idx}
              className="bg-slate-950/80 p-6 rounded-2xl border border-slate-800 hover:border-yellow-500/40 transition-all duration-300 flex items-start gap-4 group"
            >
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 group-hover:bg-yellow-400 group-hover:text-slate-950 transition-all duration-200 flex-shrink-0">
                {getIcon(feat.icon)}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-yellow-400 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional trust factors */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center pt-8 border-t border-slate-800">
          <div className="space-y-2">
            <Award className="w-8 h-8 text-yellow-400 mx-auto" />
            <h4 className="font-bold text-sm text-slate-200">IBA Approved & Audited</h4>
            <p className="text-xs text-slate-500">Authorized by Indian Banks' Association guidelines.</p>
          </div>
          <div className="space-y-2">
            <ShieldAlert className="w-8 h-8 text-yellow-400 mx-auto" />
            <h4 className="font-bold text-sm text-slate-200">Comprehensive Escort Option</h4>
            <p className="text-xs text-slate-500">Security escort available for highly sensitive goods.</p>
          </div>
          <div className="space-y-2">
            <Clock className="w-8 h-8 text-yellow-400 mx-auto" />
            <h4 className="font-bold text-sm text-slate-200">Instant Digital Sign-off</h4>
            <p className="text-xs text-slate-500">Paperless receipt & post-delivery digital signatures.</p>
          </div>
        </div>

      </div>

    </section>
  );
};
