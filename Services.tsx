import React from 'react';
import { SERVICES_DATA, ServiceItem } from '../data';
import { Home, Briefcase, Truck, Database, PackageCheck, Layers, CheckCircle, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Home': return <Home className="w-8 h-8 text-yellow-400" />;
      case 'Briefcase': return <Briefcase className="w-8 h-8 text-yellow-400" />;
      case 'Truck': return <Truck className="w-8 h-8 text-yellow-400" />;
      case 'Database': return <Database className="w-8 h-8 text-yellow-400" />;
      case 'PackageCheck': return <PackageCheck className="w-8 h-8 text-yellow-400" />;
      case 'Layers': return <Layers className="w-8 h-8 text-yellow-400" />;
      default: return <Home className="w-8 h-8 text-yellow-400" />;
    }
  };

  return (
    <section id="services-section" className="py-20 bg-slate-50 text-slate-900 relative overflow-hidden">
      
      {/* Absolute decorative backgrounds */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-yellow-500/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Rounded Top Premium Badging */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-slate-900 text-yellow-400 font-mono font-extrabold text-xs px-4 py-1 rounded-full shadow-sm mb-3">
            CORE PROFESSIONAL SERVICES
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 leading-tight">
            Comprehensive Relocation Logistics <br />
            <span className="text-blue-950 underline decoration-yellow-400 decoration-wavy decoration-2">
              Engineered With Absolute Precision
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Every shift is assigned an experienced supervisor who strictly enforces our multi-layer bubble shielding, item coding protocols, and heavy-lifting mechanics.
          </p>
        </div>

        {/* Premium Cards Grid with Glassmorphism highlights and soft shadows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service: ServiceItem) => (
            <div 
              key={service.id}
              className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col justify-between group transform hover:-translate-y-1 relative"
            >
              {/* Top Badge */}
              <div className="absolute top-4 right-4 bg-yellow-100 text-yellow-800 text-[10px] font-bold px-2 py-1 rounded">
                {service.badge}
              </div>

              <div>
                {/* Custom glowing icon holder */}
                <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center shadow-md mb-6 group-hover:scale-110 transition-transform duration-200">
                  {getIcon(service.iconName)}
                </div>

                <h3 className="text-xl font-black text-slate-950 mb-2 group-hover:text-amber-600 transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Bullet Points */}
                <div className="space-y-2 mb-6 pt-4 border-t border-slate-100">
                  <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Premium Package Includes:</p>
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom instant engagement trigger */}
              <button
                onClick={() => onSelectService(service.title)}
                className="w-full bg-slate-50 hover:bg-yellow-400 text-slate-900 hover:text-slate-950 font-bold py-2.5 px-4 rounded-xl text-xs transition-colors duration-150 flex items-center justify-between border border-slate-200"
              >
                <span>Inquire About {service.title}</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* Premium Bottom assurance quote banner */}
        <div className="mt-16 bg-slate-900 rounded-2xl p-8 text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-yellow-400">Need Custom Mixed Consignments?</h4>
            <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
              We provide tailored configurations for combining household items with personal vehicles, corporate equipment, and short-term secure storage options.
            </p>
          </div>
          <button
            onClick={() => onSelectService('Custom Mixed Relocation Pack')}
            className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 px-6 py-3 rounded-xl font-black text-xs whitespace-nowrap shadow-md uppercase tracking-wider"
          >
            Request Custom Consultation
          </button>
        </div>

      </div>

    </section>
  );
};
