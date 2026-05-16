import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Features } from './components/Features';
import { Pricing } from './components/Pricing';
import { Tracking } from './components/Tracking';
import { AboutUs } from './components/AboutUs';
import { Gallery } from './components/Gallery';
import { TestimonialsFAQ } from './components/TestimonialsFAQ';
import { ContactFooter } from './components/ContactFooter';
import { ShieldAlert, ArrowLeft, Truck, Package, PhoneCall, Sparkles } from 'lucide-react';

export default function App() {
  // Navigation State for the 7 requested premium pages
  // 'home' | 'about' | 'services' | 'pricing' | 'gallery' | 'tracking' | 'contact'
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [prefillService, setPrefillService] = useState<string>('');
  const [showToast, setShowToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setShowToast(msg);
    setTimeout(() => {
      setShowToast(null);
    }, 4000);
  };

  // Scroll to inquiry section prefilled
  const handleSelectService = (serviceName: string) => {
    setPrefillService(serviceName);
    triggerToast(`Selected "${serviceName}". Inquiry details updated.`);
    setCurrentPage('contact');
    setTimeout(() => {
      const el = document.getElementById('inquiry-form-card');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleSelectPlan = (planDetail: string) => {
    setPrefillService(`Plan: ${planDetail}`);
    triggerToast(`Locked tariff tier: "${planDetail}". Complete inquiry below.`);
    setCurrentPage('contact');
    setTimeout(() => {
      const el = document.getElementById('inquiry-form-card');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleQuoteClick = () => {
    triggerToast("Scroll directly to our ₹0 Upfront Fair Evaluation Desk.");
    setCurrentPage('contact');
    setTimeout(() => {
      const el = document.getElementById('inquiry-form-card');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Keep track of scroll positions or top triggers
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 font-sans selection:bg-yellow-400 selection:text-slate-950">
      
      {/* Dynamic Toast feedback */}
      {showToast && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 bg-gradient-to-r from-yellow-400 to-amber-500 text-slate-950 px-6 py-3 rounded-full font-black text-xs shadow-2xl animate-bounce flex items-center gap-2 border-2 border-slate-950">
          <Sparkles className="w-4 h-4 text-slate-950" />
          <span>{showToast}</span>
        </div>
      )}

      {/* Sticky Top Navbar */}
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        onQuoteClick={handleQuoteClick} 
      />

      {/* Conditional Active View Status Banner for clarity */}
      {currentPage !== 'home' && (
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-yellow-500/30 py-4 px-4 text-center">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-yellow-400">
              <span className="text-xs uppercase font-mono font-bold text-slate-400">Current Focused View:</span>
              <span className="text-sm font-black capitalize bg-slate-800 px-3 py-1 rounded border border-slate-700 text-white tracking-wide">
                {currentPage === 'about' ? 'About Us Story' : currentPage === 'tracking' ? 'Live Tracking System' : currentPage === 'contact' ? 'Contact Desk & Maps' : currentPage} Page
              </span>
            </div>

            <button 
              onClick={() => setCurrentPage('home')}
              className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1 rounded-full flex items-center gap-1 transition-colors border border-slate-700"
            >
              <ArrowLeft className="w-3 h-3 text-yellow-400" />
              <span>Back to Master Home Flow</span>
            </button>
          </div>
        </div>
      )}

      {/* RENDER PAGES CONDITIONALLY OR COMBINED AS PREMIUM VIEW */}
      
      {/* PAGE 1: HOME (Renders the entire premium top tier masterpiece for stunning complete scrolling conversions) */}
      {currentPage === 'home' && (
        <main className="animate-fade-in">
          <Hero onQuoteClick={handleQuoteClick} onNavigate={setCurrentPage} />
          
          {/* Quick core metrics summary */}
          <div className="bg-yellow-400 text-slate-950 py-4 text-center text-xs font-black tracking-widest uppercase overflow-hidden border-b border-amber-500 shadow-inner">
            <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center items-center gap-6 sm:gap-12">
              <span>🛡️ ₹0 DAMAGE RECORD</span>
              <span>•</span>
              <span>⚡ PAN-INDIA 24H DELIVERY CHANNELS</span>
              <span>•</span>
              <span>📦 ISO LEVEL MULTI-WRAP PROTECTION</span>
              <span>•</span>
              <span>🛰️ LIVE SATCOM ENCRYPTED TELEMETRY</span>
            </div>
          </div>

          <Services onSelectService={handleSelectService} />
          <Features />
          <Pricing onSelectPlan={handleSelectPlan} />
          
          {/* Visual Divider block */}
          <div className="bg-gradient-to-b from-white via-slate-100 to-slate-50 py-12 text-center text-slate-900 border-t border-slate-200">
            <div className="max-w-3xl mx-auto px-4">
              <span className="text-xs font-mono font-bold bg-slate-900 text-yellow-400 px-3 py-1 rounded-full uppercase tracking-wider">
                Authorized Checkpoint
              </span>
              <h3 className="text-xl font-black tracking-tight text-slate-950 mt-3">
                Verify Your Live Tracking or Review Sample Execution Footage Below
              </h3>
            </div>
          </div>

          <Tracking />
          <AboutUs />
          <Gallery />
          <TestimonialsFAQ />
        </main>
      )}

      {/* PAGE 2: ABOUT US */}
      {currentPage === 'about' && (
        <main className="animate-fade-in bg-white pt-8">
          <div className="max-w-4xl mx-auto px-4 text-center py-6">
            <h1 className="text-3xl font-black text-slate-950">About Shiv Shakti Express</h1>
            <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-mono font-bold">Safe, Fast & Reliable Relocation Across India</p>
          </div>
          <AboutUs />
          <div className="bg-slate-50 py-12 border-t border-slate-200 text-center">
            <p className="text-xs text-slate-600 mb-4 font-bold">Review our IBA certified insurance credentials & support systems</p>
            <button onClick={() => setCurrentPage('contact')} className="bg-yellow-400 text-slate-950 font-black text-xs px-6 py-3 rounded-xl uppercase tracking-wider">
              Request Full Corporate Portfolio PDF
            </button>
          </div>
          <TestimonialsFAQ />
        </main>
      )}

      {/* PAGE 3: SERVICES */}
      {currentPage === 'services' && (
        <main className="animate-fade-in bg-slate-50 pt-8">
          <div className="max-w-4xl mx-auto px-4 text-center py-6">
            <h1 className="text-3xl font-black text-slate-950">Our Relocation Services</h1>
            <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-mono font-bold">Every shift assigned an experienced packing specialist</p>
          </div>
          <Services onSelectService={handleSelectService} />
          <div className="bg-white py-16 text-slate-900 text-center border-t border-slate-200">
            <h3 className="text-2xl font-black mb-3 text-slate-950">Need standalone custom crating support?</h3>
            <p className="text-xs text-slate-600 max-w-lg mx-auto mb-6">We provide customized standalone heavy wooden crating for expensive marble dining sets, high-end IT infrastructure, and museum-grade artifacts.</p>
            <button onClick={() => handleSelectService('Custom Wooden Crating')} className="bg-slate-900 text-yellow-400 font-bold text-xs px-6 py-3 rounded-lg hover:bg-slate-800">
              Inquire Custom Standalone Crating
            </button>
          </div>
        </main>
      )}

      {/* PAGE 4: PRICING */}
      {currentPage === 'pricing' && (
        <main className="animate-fade-in bg-white pt-8">
          <div className="max-w-4xl mx-auto px-4 text-center py-6">
            <h1 className="text-3xl font-black text-slate-950">Upfront Transparent Tariffs</h1>
            <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-mono font-bold">Toll taxes included • zero hidden fuel surge charges</p>
          </div>
          <Pricing onSelectPlan={handleSelectPlan} />
          <div className="bg-slate-900 text-white py-16 text-center">
            <h3 className="text-xl font-bold text-yellow-400 mb-2">Are you looking for long term commercial rates?</h3>
            <p className="text-xs text-slate-300 max-w-md mx-auto mb-4">We offer specialized recurring credit frameworks for corporate enterprise groups shifting employees quarterly.</p>
            <a href="tel:18005557448" className="bg-yellow-400 text-slate-950 px-4 py-2 rounded text-xs font-bold inline-block">Speak to Corporate Desk</a>
          </div>
        </main>
      )}

      {/* PAGE 5: GALLERY */}
      {currentPage === 'gallery' && (
        <main className="animate-fade-in bg-slate-50 pt-8">
          <div className="max-w-4xl mx-auto px-4 text-center py-6">
            <h1 className="text-3xl font-black text-slate-950">Operational Photographic Proof</h1>
            <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-mono font-bold">High quality packing standards worth ₹50,000+ quality</p>
          </div>
          <Gallery />
        </main>
      )}

      {/* PAGE 6: TRACKING PAGE */}
      {currentPage === 'tracking' && (
        <main className="animate-fade-in bg-slate-50 pt-8">
          <div className="max-w-4xl mx-auto px-4 text-center py-6">
            <h1 className="text-3xl font-black text-slate-950">Secure Tracking Gateway</h1>
            <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-mono font-bold">Real-time GPS telemetry feed & satcom pings</p>
          </div>
          <Tracking />
          <div className="bg-white py-12 text-center border-t border-slate-200">
            <p className="text-xs text-slate-500 max-w-md mx-auto font-medium">If your tracking ID does not trigger instant live telemetry, please contact your allocated packaging crew supervisor directly via WhatsApp.</p>
          </div>
        </main>
      )}

      {/* PAGE 7: CONTACT PAGE */}
      {currentPage === 'contact' && (
        <main className="animate-fade-in bg-slate-900 pt-8">
          <div className="max-w-4xl mx-auto px-4 text-center py-6 text-white">
            <h1 className="text-3xl font-black text-white">Contact & Inquiry Desk</h1>
            <p className="text-xs text-yellow-400 mt-1 uppercase tracking-widest font-mono font-bold">Lock your customized prefill assessment or visit our regional depots</p>
          </div>
          {/* We rely on ContactFooter to show the glorious form and maps */}
        </main>
      )}

      {/* FOOTER SECTION COMPONENT (Persistently renders the Contact Form, Simulated Google Maps, Navigation map, WhatsApp widget, and stylish developer credit exactly as requested) */}
      <ContactFooter 
        initialService={prefillService} 
        onNavigate={setCurrentPage} 
      />

    </div>
  );
}
