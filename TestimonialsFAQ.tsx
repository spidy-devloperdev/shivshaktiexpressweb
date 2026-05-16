import React, { useState } from 'react';
import { TESTIMONIALS, FAQS } from '../data';
import { Star, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';

export const TestimonialsFAQ: React.FC = () => {
  // Testimonials interactive state
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  // FAQs interactive state
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0); // first open by default

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const currentT = TESTIMONIALS[currentIndex];

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden border-t border-slate-800">
      
      {/* Absolute ambient lights */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Customer Testimonials Slider */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="bg-yellow-400 text-slate-950 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-3">
                💬 Client Endorsements
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight text-white">
                Customer Testimonials Slider
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-400 font-normal">
                Read direct reviews from top enterprise executives, retired armed forces personnel, and family heads who chose our premium packing channels.
              </p>
            </div>

            {/* Slider Panel */}
            <div className="bg-gradient-to-br from-slate-950 to-slate-900 rounded-2xl p-8 border border-yellow-500/30 shadow-2xl relative min-h-[260px] flex flex-col justify-between">
              
              {/* Quote marks background graphic */}
              <div className="absolute top-4 right-6 text-slate-800 text-8xl font-serif pointer-events-none select-none opacity-40">
                “
              </div>

              <div>
                {/* Rating stars */}
                <div className="flex text-yellow-400 gap-1 mb-4">
                  {[...Array(currentT.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-yellow-400" />
                  ))}
                  <span className="text-xs text-slate-400 ml-2 font-mono">5.0 IBA Verified</span>
                </div>

                <p className="text-sm sm:text-base text-slate-200 italic leading-relaxed mb-6 font-light relative z-10">
                  "{currentT.text}"
                </p>
              </div>

              {/* Client Info footer */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 text-slate-950 font-black flex items-center justify-center text-sm shadow-md">
                    {currentT.avatar}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-white">{currentT.name}</h4>
                    <span className="block text-[11px] text-slate-400 font-medium">{currentT.role}</span>
                    <span className="block text-[10px] text-yellow-400 font-mono">{currentT.location}</span>
                  </div>
                </div>

                {/* Slider trigger arrows */}
                <div className="flex items-center gap-1.5">
                  <button 
                    onClick={prevTestimonial}
                    className="p-2 rounded-lg bg-slate-900 hover:bg-yellow-400 hover:text-slate-950 text-slate-400 border border-slate-800 transition-colors"
                    title="Previous endorsement"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={nextTestimonial}
                    className="p-2 rounded-lg bg-slate-900 hover:bg-yellow-400 hover:text-slate-950 text-slate-400 border border-slate-800 transition-colors"
                    title="Next endorsement"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

            {/* Quick slide tabs indicator */}
            <div className="flex items-center justify-center gap-2 pt-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === idx ? 'w-8 bg-yellow-400' : 'w-2 bg-slate-700'
                  }`}
                ></button>
              ))}
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 text-xs text-slate-400 text-center">
              🛡️ 100% Legitimate signoffs verified digitally post-unpacking delivery.
            </div>

          </div>

          {/* Right Column: FAQ Section */}
          <div className="lg:col-span-6 space-y-6 lg:pl-6">
            <div>
              <span className="bg-blue-900 text-blue-200 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-3">
                ❓ Clarifications Desk
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight text-white">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-400 font-normal">
                Everything you need to know about premium transit, up-front fixed quotations, and comprehensive accidental coverage.
              </p>
            </div>

            {/* FAQ Expandable Accordions */}
            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = expandedFaq === idx;
                return (
                  <div 
                    key={idx}
                    className={`rounded-xl transition-all duration-200 border ${
                      isOpen 
                        ? 'bg-slate-950 border-yellow-500/40 shadow-lg' 
                        : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-white focus:outline-none"
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-yellow-400 text-[10px] font-mono bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                          {faq.category}
                        </span>
                        <span>{faq.question}</span>
                      </span>
                      <ChevronDown className={`w-4 h-4 text-yellow-400 transform transition-transform duration-200 flex-shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`} />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4 text-xs text-slate-300 font-normal leading-relaxed border-t border-slate-900 pt-3 animate-fade-in">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-200 block">Have a unique logistics question?</span>
                <span className="text-[11px] text-slate-400 block">Our master packers are online on WhatsApp right now.</span>
              </div>

              <a 
                href="https://wa.me/919876543210?text=Hello%20Shiv%20Shakti%20Express,%20I%20have%20a%20relocation%20query."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-3 py-2 rounded-lg whitespace-nowrap transition-colors"
              >
                Chat via WhatsApp
              </a>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
