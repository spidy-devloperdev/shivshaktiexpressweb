import React, { useState } from 'react';
import { Phone, Mail, Send, CheckCircle, Clock, Building2 } from 'lucide-react';

interface ContactFooterProps {
  initialService?: string;
  onNavigate: (page: string) => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ initialService = '', onNavigate }) => {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: initialService || 'Home Shifting',
    movingDate: '',
    origin: '',
    destination: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [activeHubTab, setActiveHubTab] = useState<'mumbai' | 'delhi' | 'bangalore'>('mumbai');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      // Keep state available but let client admire the ₹50,000+ quality feedback
    }, 100);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormState({
      name: '',
      phone: '',
      email: '',
      serviceType: 'Home Shifting',
      movingDate: '',
      origin: '',
      destination: '',
      message: ''
    });
  };

  return (
    <footer className="bg-slate-950 text-white relative overflow-hidden pt-16 border-t-2 border-yellow-400">
      
      {/* Absolute ambient backgrounds */}
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upper Grid: Comprehensive Inquiry Form + Interactive Simulated Google Maps Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-800/80">
          
          {/* Left Column: Direct Inquiry / Contact Form */}
          <div id="inquiry-form-card" className="lg:col-span-7 bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative">
            
            <div className="absolute -top-3 left-6 bg-gradient-to-r from-yellow-400 to-amber-500 text-slate-950 text-xs font-black px-3 py-1 rounded shadow uppercase tracking-widest">
              Instant Priority Booking Desk
            </div>

            <h3 className="text-2xl font-black tracking-tight text-white mt-2 mb-1">
              Request Your ₹0 Upfront Evaluation
            </h3>
            <p className="text-xs text-slate-400 mb-6 font-normal leading-relaxed">
              Fill out this secure telemetry inquiry form. A tenured shipping executive will review your route and contact you within 15 minutes with guaranteed toll-included tariffs.
            </p>

            {submitted ? (
              <div className="bg-slate-950 p-8 rounded-2xl border-2 border-emerald-500 text-center animate-scale-up">
                <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto mb-3 animate-bounce" />
                <span className="text-xs font-mono bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full uppercase font-bold block w-fit mx-auto mb-2">
                  CONSIGNMENT INQUIRY RECEIVED
                </span>
                <h4 className="text-xl font-black text-white">Thank You, {formState.name}!</h4>
                <p className="text-xs text-slate-300 mt-2 max-w-md mx-auto leading-relaxed">
                  We have locked priority assessment for your upcoming shift from <strong>{formState.origin || 'Specified Origin'}</strong> to <strong>{formState.destination || 'Specified Destination'}</strong>. A verification notification has been routed to your number.
                </p>

                <div className="mt-6 p-4 bg-slate-900 rounded-xl text-left border border-slate-800 text-xs text-slate-400 space-y-1">
                  <div><strong>Registered Name:</strong> {formState.name}</div>
                  <div><strong>Phone / WhatsApp Link:</strong> {formState.phone}</div>
                  <div><strong>Requested Protocol:</strong> {formState.serviceType}</div>
                  {formState.movingDate && <div><strong>Preferred Schedule:</strong> {formState.movingDate}</div>}
                </div>

                <button
                  onClick={resetForm}
                  className="mt-6 text-xs bg-slate-800 hover:bg-slate-700 text-yellow-400 font-bold px-4 py-2 rounded-lg transition-colors inline-block"
                >
                  &larr; Submit Another Consignment Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase text-slate-300 mb-1">Full Name *</label>
                    <input 
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Ramesh K. Patel"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-yellow-400 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-extrabold uppercase text-slate-300 mb-1">Mobile / WhatsApp Number *</label>
                    <input 
                      type="tel"
                      name="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      required
                      placeholder="e.g. +91 98765 43210"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-yellow-400 font-medium font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase text-slate-300 mb-1">Email Address</label>
                    <input 
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-yellow-400 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-extrabold uppercase text-slate-300 mb-1">Required Logistics</label>
                    <select 
                      name="serviceType"
                      value={formState.serviceType}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2 py-2.5 text-xs text-white focus:outline-none focus:border-yellow-400 font-medium"
                    >
                      <option value="Home Shifting">Home Shifting</option>
                      <option value="Office Relocation">Office Relocation</option>
                      <option value="Vehicle Transport">Vehicle Transport</option>
                      <option value="Warehouse Storage">Warehouse Storage</option>
                      <option value="Loading & Unloading">Loading & Unloading</option>
                      <option value="Packing & Unpacking">Packing & Unpacking</option>
                      <option value="Custom Mixed Relocation Pack">Custom Mixed Relocation Pack</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-extrabold uppercase text-slate-300 mb-1">Tentative Move Date</label>
                    <input 
                      type="date"
                      name="movingDate"
                      value={formState.movingDate}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2 py-2.5 text-xs text-white focus:outline-none focus:border-yellow-400 font-medium font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase text-slate-300 mb-1">Origin Landmark / City *</label>
                    <input 
                      type="text"
                      name="origin"
                      value={formState.origin}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Bandra West, Mumbai"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-yellow-400 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-extrabold uppercase text-slate-300 mb-1">Destination Landmark / City *</label>
                    <input 
                      type="text"
                      name="destination"
                      value={formState.destination}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Civil Lines, Jaipur"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-yellow-400 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-extrabold uppercase text-slate-300 mb-1">Valuable Cargo Description or Message</label>
                  <textarea 
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder="List heavy furniture items, fragile antiques, or specific parking constraints..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-400 font-medium"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 font-black py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-all duration-150 shadow-lg flex items-center justify-center gap-2 animate-glow transform hover:-translate-y-0.5"
                >
                  <Send className="w-4 h-4 text-slate-950" />
                  <span>Submit Secure Telemetry Inquiry Now</span>
                </button>
                
                <p className="text-[10px] text-slate-500 text-center">
                  🔒 We adhere to robust anti-spam laws. Your coordinates are strictly assigned to our tenured loading managers only.
                </p>
              </form>
            )}

          </div>

          {/* Right Column: Google Maps Section & Premium Hub Selector */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs uppercase font-mono text-yellow-400 font-extrabold tracking-widest block mb-1">
                📍 Strategic Reach
              </span>
              <h3 className="text-2xl font-black tracking-tight text-white mb-2">
                Google Maps & Control Hubs
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                Our heavy cargo control dispatchers oversee 24/7 loading queues across the major transit nodes of the nation.
              </p>
            </div>

            {/* Interactive Hub Tab Buttons */}
            <div className="grid grid-cols-3 gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveHubTab('mumbai')}
                className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeHubTab === 'mumbai' 
                    ? 'bg-yellow-400 text-slate-950 shadow-sm' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Mumbai HQ
              </button>
              <button
                onClick={() => setActiveHubTab('delhi')}
                className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeHubTab === 'delhi' 
                    ? 'bg-yellow-400 text-slate-950 shadow-sm' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Delhi NCR Hub
              </button>
              <button
                onClick={() => setActiveHubTab('bangalore')}
                className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeHubTab === 'bangalore' 
                    ? 'bg-yellow-400 text-slate-950 shadow-sm' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Bangalore Hub
              </button>
            </div>

            {/* Custom Interactive Map Graphic Box mimicking a sleek live embedded interactive GPS dashboard */}
            <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 shadow-xl overflow-hidden relative">
              
              {/* Custom SVG Map Visualization */}
              <div className="h-48 w-full bg-slate-950 rounded-xl relative overflow-hidden flex items-center justify-center border border-slate-800">
                
                {/* Stylized dark map roads overlay */}
                <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 400 200">
                  <path d="M0,40 Q100,50 200,20 T400,80" fill="none" stroke="#eab308" strokeWidth="2" />
                  <path d="M50,0 V200" fill="none" stroke="#3b82f6" strokeWidth="1" />
                  <path d="M180,0 L220,200" fill="none" stroke="#3b82f6" strokeWidth="1" />
                  <path d="M0,150 Q150,180 300,120 T400,160" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4,4" />
                  <circle cx="200" cy="100" r="40" fill="#0f172a" opacity="0.8" />
                </svg>

                <div className="absolute top-2 left-2 bg-slate-900/90 text-[10px] text-slate-400 font-mono px-2 py-0.5 rounded border border-slate-700">
                  🛰️ Google Satcom Simulation
                </div>

                {/* Hub marker details based on state */}
                <div className="text-center z-10 p-2">
                  <div className="inline-flex w-10 h-10 rounded-full bg-yellow-400 text-slate-950 items-center justify-center font-black text-sm shadow-lg mb-2 animate-bounce">
                    <Building2 className="w-5 h-5" />
                  </div>
                  
                  {activeHubTab === 'mumbai' && (
                    <div>
                      <span className="block font-black text-xs text-white uppercase tracking-wider">Shiv Shakti Main Terminus</span>
                      <span className="block text-[11px] text-slate-400 font-mono">Plot 42-B, Andheri Kurla Road, near Metro Node, Mumbai</span>
                      <span className="inline-block mt-1 bg-emerald-500/20 text-emerald-400 text-[9px] font-bold px-2 py-0.5 rounded">
                        ● DISPATCHING TRUCKS EVERY 15 MINS
                      </span>
                    </div>
                  )}

                  {activeHubTab === 'delhi' && (
                    <div>
                      <span className="block font-black text-xs text-white uppercase tracking-wider">Northern Express Compound</span>
                      <span className="block text-[11px] text-slate-400 font-mono">Sector 18 Warehouse Block, NH-48 Expressway, Gurgaon / Delhi NCR</span>
                      <span className="inline-block mt-1 bg-blue-500/20 text-blue-400 text-[9px] font-bold px-2 py-0.5 rounded">
                        ● IBA COMPLIANCE REGISTERED
                      </span>
                    </div>
                  )}

                  {activeHubTab === 'bangalore' && (
                    <div>
                      <span className="block font-black text-xs text-white uppercase tracking-wider">Deccan Premium Vaults</span>
                      <span className="block text-[11px] text-slate-400 font-mono">Hosur Road Transit Yard, Electronic City Phase 2, Bangalore</span>
                      <span className="inline-block mt-1 bg-amber-500/20 text-amber-400 text-[9px] font-bold px-2 py-0.5 rounded">
                        ● IT CONTAINER SECURE RACKS ACTIVE
                      </span>
                    </div>
                  )}
                </div>

                {/* Zoom tools */}
                <div className="absolute bottom-2 right-2 flex flex-col gap-1">
                  <span className="w-6 h-6 bg-slate-900 rounded text-xs flex items-center justify-center font-bold text-slate-300 select-none cursor-pointer hover:bg-slate-800">+</span>
                  <span className="w-6 h-6 bg-slate-900 rounded text-xs flex items-center justify-center font-bold text-slate-300 select-none cursor-pointer hover:bg-slate-800">-</span>
                </div>
              </div>

              {/* Verified Contact Details Row */}
              <div className="mt-4 pt-3 border-t border-slate-800 space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0" />
                  <span>Primary Desk: <a href="tel:18005557448" className="text-white font-bold hover:underline">1800-555-SHIV (7448)</a></span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0" />
                  <span>Corporate Auditing: <a href="mailto:info@shivshaktiexpress.demo" className="text-white hover:underline font-mono">info@shivshaktiexpress.demo</a></span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0" />
                  <span>Operations Time: <strong>24/7 Constant Telemetry Monitoring</strong></span>
                </div>
              </div>

            </div>

            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 text-xs text-slate-400 leading-relaxed text-left">
              ⚠️ <strong>Notice on Fake Imitators:</strong> Please verify your billing counter code. Real Shiv Shakti Express drivers will always hand over the dual digital token ID prior to unpacking.
            </div>

          </div>

        </div>

        {/* Lower Links & Navigation Matrix */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-left border-b border-slate-800">
          
          <div className="space-y-3">
            <div className="text-lg font-black tracking-tight text-white flex items-center gap-1">
              SHIV SHAKTI <span className="text-yellow-400 font-bold">EXPRESS</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Safe, Fast & Reliable Relocation Across India. Premium packing standards developed to impress top tier commercial and high-net-worth clients.
            </p>
            <p className="text-[10px] text-yellow-400 font-bold">
              ★ Premium Logistics Standard Worth ₹50,000+ Quality
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase font-black text-slate-300 tracking-wider mb-4">Quick Page Navigation</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {['home', 'about', 'services', 'pricing', 'gallery', 'tracking', 'contact'].map((pageId) => (
                <li key={pageId}>
                  <button 
                    onClick={() => {
                      onNavigate(pageId);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-yellow-400 transition-colors capitalize font-medium flex items-center gap-1"
                  >
                    <span>&bull;</span> {pageId === 'about' ? 'About Us' : pageId === 'tracking' ? 'Tracking Page' : pageId === 'contact' ? 'Contact Page' : pageId}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase font-black text-slate-300 tracking-wider mb-4">Service Scope</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><span className="text-slate-500 font-mono">01.</span> Home Household Shifting</li>
              <li><span className="text-slate-500 font-mono">02.</span> Server & Office Transfer</li>
              <li><span className="text-slate-500 font-mono">03.</span> Enclosed Vehicle Car Carriers</li>
              <li><span className="text-slate-500 font-mono">04.</span> Climate Control Warehousing</li>
              <li><span className="text-slate-500 font-mono">05.</span> Triple-Layer Bubble Wrapping</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase font-black text-slate-300 tracking-wider mb-4">Integrity Certification</h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              We certify that our vehicle cargo dispatch protocols meet ISO level safety benchmarks. Toll receipts are fully reimbursable.
            </p>
            <div className="bg-slate-900 p-2 rounded border border-slate-800 text-[10px] font-mono text-slate-300">
              📜 IBA LOGISTICS CODE: <span className="text-yellow-400 font-bold">SSE-8821-IND</span>
            </div>
          </div>

        </div>

        {/* BOTTOM STYLISH DEVELOPER CREDIT EXACTLY AS REQUESTED */}
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between text-center gap-4 text-xs">
          <p className="text-slate-500 font-medium tracking-tight text-center sm:text-left">
            &copy; {new Date().getFullYear()} Shiv Shakti Express Packers & Movers. All pan-India transit rights reserved.
          </p>

          {/* Requested Developer Credit styling text */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-2.5 rounded-full border border-yellow-500/30 shadow-md">
            <span className="block sm:inline text-slate-400 font-medium">
              Designed & Developed by{' '}
            </span>
            <span className="font-black text-yellow-400 tracking-wide block sm:inline">
              WEB DEVELOPER 🧑‍💻-DEV
            </span>
            <span className="mx-2 hidden sm:inline text-slate-600">|</span>
            <a 
              href="https://instagram.com/dev.webdeveloper" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white font-bold hover:text-amber-400 underline tracking-wider mt-1 sm:mt-0 block sm:inline"
            >
              Instagram: @dev.webdeveloper
            </a>
          </div>
        </div>

      </div>

      {/* FLOATING WHATSAPP BUTTON AS REQUESTED */}
      <a
        href="https://wa.me/919876543210?text=Hi%20Shiv%20Shakti%20Express,%20I%20want%20to%20get%20a%20premium%20moving%20quotation."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center group transition-all duration-300 transform hover:scale-110 animate-float border-2 border-white"
        title="Chat Live with Packing Expert on WhatsApp"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.297 1.591 5.462-.001 9.912-4.452 9.914-9.916.001-2.646-1.028-5.134-2.898-7.004-1.871-1.87-4.36-2.901-7.016-2.903-5.462.001-9.913 4.452-9.915 9.914-.001 1.954.509 3.845 1.48 5.485l-.946 3.456 3.584-.941zm10.021-6.071c-.276-.138-1.633-.807-1.885-.899-.253-.092-.437-.138-.621.138-.184.276-.713.899-.874 1.083-.161.184-.322.207-.598.069-.276-.138-1.165-.43-2.22-1.371-.82-.731-1.374-1.634-1.535-1.91-.161-.276-.017-.425.121-.563.125-.125.276-.322.414-.483.138-.161.184-.276.276-.46.092-.184.046-.345-.023-.483-.069-.138-.621-1.496-.851-2.049-.224-.538-.452-.465-.621-.474-.161-.008-.345-.008-.529-.008-.184 0-.483.069-.736.345-.253.276-.966.944-.966 2.302 0 1.358.989 2.671 1.127 2.855.138.184 1.944 2.967 4.712 4.162.659.285 1.173.455 1.573.582.661.21 1.262.18 1.736.109.529-.079 1.633-.667 1.863-1.312.23-.645.23-1.197.161-1.312-.069-.115-.253-.184-.529-.322z"/>
        </svg>
        
        {/* Hover expanding text */}
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap pl-0 group-hover:pl-2 font-bold text-xs">
          Live Master Packer Desk
        </span>
      </a>

    </footer>
  );
};
