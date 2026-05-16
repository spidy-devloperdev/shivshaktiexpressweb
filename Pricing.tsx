import React from 'react';
import { PRICING_PLANS, PricingPlan } from '../data';
import { Check, PhoneCall, Gift, Zap } from 'lucide-react';

interface PricingProps {
  onSelectPlan: (planName: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  return (
    <section id="pricing-section" className="py-20 bg-white text-slate-900 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Headers */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-yellow-400 text-slate-950 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-3">
            💰 Upfront Transparent Tariffs
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 leading-tight">
            Premium Pricing Cards <br />
            <span className="text-yellow-600">With Absolute Guarantee</span>
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base">
            No toll tax surprises. No fuel charge surges. Choose the exact container grade you need, complete with dedicated loading crew and pre-negotiated insurance tiers.
          </p>
        </div>

        {/* Pricing Cards Grid exactly with premium hover effects */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan: PricingPlan) => {
            return (
              <div
                key={plan.id}
                className={`rounded-2xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-2 hover:shadow-2xl relative ${
                  plan.isPopular 
                    ? 'bg-slate-950 text-white border-2 border-yellow-400 shadow-xl lg:-mt-4 lg:mb-0 z-20' 
                    : 'bg-slate-50 text-slate-900 border border-slate-200 shadow-md'
                }`}
              >
                {/* Popular badge */}
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-amber-500 text-slate-950 font-black text-xs px-4 py-1 rounded-full shadow-md uppercase tracking-wider flex items-center gap-1">
                    <Zap className="w-3 h-3 fill-current" /> MOST CHOSEN PREMIUM TIER
                  </div>
                )}

                <div className="p-8">
                  
                  {/* Top identifier */}
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h3 className="text-xl font-black tracking-tight">{plan.name}</h3>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      plan.isPopular ? 'bg-slate-800 text-yellow-400' : 'bg-slate-200 text-slate-800'
                    }`}>
                      {plan.transitTime}
                    </span>
                  </div>

                  <p className={`text-xs mb-6 ${plan.isPopular ? 'text-slate-400' : 'text-slate-500'}`}>
                    {plan.subtitle}
                  </p>

                  {/* Price Tag */}
                  <div className="mb-6 pb-6 border-b border-slate-200/20">
                    <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Estimated Outlay</span>
                    <div className="text-2xl sm:text-3xl font-black tracking-tight my-1 text-amber-500 font-mono">
                      {plan.priceRange}
                    </div>
                    <span className={`text-[10px] block ${plan.isPopular ? 'text-slate-400' : 'text-slate-500'}`}>
                      Ideal for: <strong>{plan.idealFor}</strong>
                    </span>
                  </div>

                  {/* Features listing */}
                  <div className="space-y-3">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Guaranteed Deliverables:</p>
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs">
                        <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                          plan.isPopular ? 'text-yellow-400' : 'text-emerald-600'
                        }`} />
                        <span className={plan.isPopular ? 'text-slate-200' : 'text-slate-700 font-medium'}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Card CTA Footer */}
                <div className="p-8 pt-0">
                  <button
                    onClick={() => onSelectPlan(`${plan.name} (${plan.priceRange})`)}
                    className={`w-full py-3 px-4 rounded-xl font-black text-xs uppercase tracking-wider transition-all duration-150 shadow-md ${
                      plan.isPopular 
                        ? 'bg-yellow-400 hover:bg-yellow-300 text-slate-950 animate-glow' 
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    Select {plan.name}
                  </button>
                  <p className="text-[9px] text-center mt-2 text-slate-400">
                    * Final quote finalized post simple video or list verification.
                  </p>
                </div>

              </div>
            );
          })}
        </div>

        {/* Bonus guarantee row */}
        <div className="mt-12 bg-yellow-50 rounded-2xl p-6 border border-yellow-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-400 p-2 rounded-lg text-slate-950 font-black">
              <Gift className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-bold text-sm text-slate-900">Complimentary Privilege for Corporate Employees</h5>
              <p className="text-xs text-slate-600">Show your corporate ID badge during physical evaluation to get an extra ₹1,000 off instantly.</p>
            </div>
          </div>
          <a
            href="tel:18005557448"
            className="bg-slate-900 text-white hover:bg-slate-800 text-xs px-4 py-2 rounded-lg font-bold whitespace-nowrap flex items-center gap-1"
          >
            <PhoneCall className="w-3.5 h-3.5 text-yellow-400" />
            <span>Speak to Pricing Agent</span>
          </a>
        </div>

      </div>

    </section>
  );
};
