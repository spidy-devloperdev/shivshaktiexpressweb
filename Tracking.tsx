import React, { useState } from 'react';
import { MOCK_TRACKINGS, TrackingRecord } from '../data';
import { Search, MapPin, Truck, Calendar, UserCheck, AlertCircle, RefreshCw } from 'lucide-react';

export const Tracking: React.FC = () => {
  const [query, setQuery] = useState('SSE-992314');
  const [activeRecord, setActiveRecord] = useState<TrackingRecord | null>(MOCK_TRACKINGS['SSE-992314']);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = query.trim().toUpperCase();
    setIsLoading(true);

    setTimeout(() => {
      if (MOCK_TRACKINGS[clean]) {
        setActiveRecord(MOCK_TRACKINGS[clean]);
      } else {
        // Generate a pseudo-live record for any input to ensure gorgeous premium feedback!
        const randomRecord: TrackingRecord = {
          consignmentNo: clean || 'SSE-CUSTOM',
          sender: 'Registered Corporate Client',
          receiver: 'Verified Premium Receiver',
          origin: 'Origin Logistics Hub',
          destination: 'National Transit Hub',
          status: 'In Transit',
          currentLocation: 'Interstate Transport Terminal, Sector 4',
          estimatedDelivery: 'Within 48 Hours',
          updates: [
            { date: 'Yesterday', time: '10:00 AM', remark: 'Consignment evaluated, packed, and barcoded.' },
            { date: 'Today', time: '06:30 AM', remark: 'Loaded onto specialized heavy transport vehicle.' },
            { date: 'Today', time: 'Just Now', remark: 'Telemetry confirmed. Moving at steady speed.' }
          ]
        };
        setActiveRecord(randomRecord);
      }
      setIsLoading(false);
    }, 500);
  };

  const getStatusPercentage = (status: string) => {
    switch (status) {
      case 'Booked': return 25;
      case 'In Transit': return 60;
      case 'Out for Delivery': return 85;
      case 'Delivered': return 100;
      default: return 50;
    }
  };

  return (
    <section className="py-16 bg-slate-50 text-slate-900 min-h-[70vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div className="bg-slate-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl mb-10 relative overflow-hidden border-t-4 border-yellow-400">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Truck className="w-48 h-48 text-yellow-400" />
          </div>

          <span className="text-xs font-mono bg-yellow-400/20 text-yellow-400 px-2.5 py-1 rounded font-bold uppercase tracking-widest block w-fit mb-2">
            🛰️ GPS SATCOM LINK ACTIVE
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-2">
            Live Shipment Tracking Dashboard
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mb-6">
            Enter your 10-digit consignment number to pull real-time location logs, driver contact status, and estimated delivery telemetry instantly.
          </p>

          {/* Search Box */}
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4 text-yellow-400" />
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter Consignment ID (e.g. SSE-992314, SSE-441092)"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-sm text-white font-mono placeholder-slate-500 focus:outline-none focus:border-yellow-400 font-bold tracking-wider uppercase"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={isLoading}
              className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-black px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
              ) : (
                <MapPin className="w-4 h-4 text-slate-950" />
              )}
              <span>{isLoading ? 'Querying Satellite...' : 'Track Package'}</span>
            </button>
          </form>

          {/* Quick demo pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-400 pt-3 border-t border-slate-800">
            <span className="font-bold text-slate-500">Test Consignments:</span>
            {['SSE-992314', 'SSE-441092', 'SSE-118855'].map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setQuery(id);
                  // Auto trigger search
                  const rec = MOCK_TRACKINGS[id];
                  if (rec) setActiveRecord(rec);
                }}
                className={`px-2 py-0.5 rounded font-mono text-[11px] transition-colors ${
                  query === id ? 'bg-yellow-400 text-slate-950 font-bold' : 'bg-slate-900 hover:bg-slate-800 text-slate-300'
                }`}
              >
                {id}
              </button>
            ))}
          </div>
        </div>

        {/* Tracking Output display panel */}
        {activeRecord ? (
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-200 animate-fade-in">
            
            {/* Metadata header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block">Consignment Reference</span>
                <h3 className="text-2xl font-black text-slate-950 font-mono tracking-tight">{activeRecord.consignmentNo}</h3>
              </div>
              
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  activeRecord.status === 'Delivered' 
                    ? 'bg-emerald-100 text-emerald-800' 
                    : activeRecord.status === 'Out for Delivery'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  ● {activeRecord.status}
                </span>

                <span className="text-xs bg-slate-100 px-3 py-1 rounded text-slate-700 font-medium font-mono">
                  🔒 Encrypted Transit Log
                </span>
              </div>
            </div>

            {/* Route summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex items-start gap-3">
                <div className="bg-slate-200 p-2 rounded-lg text-slate-800 mt-0.5 font-bold text-xs">FROM</div>
                <div>
                  <span className="block text-xs font-bold text-slate-900">{activeRecord.origin}</span>
                  <span className="block text-[11px] text-slate-500">Sender: {activeRecord.sender}</span>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-yellow-400 p-2 rounded-lg text-slate-950 mt-0.5 font-bold text-xs">TO</div>
                <div>
                  <span className="block text-xs font-bold text-slate-900">{activeRecord.destination}</span>
                  <span className="block text-[11px] text-slate-500">Receiver: {activeRecord.receiver}</span>
                </div>
              </div>
            </div>

            {/* Animated Progress bar */}
            <div className="my-8">
              <div className="flex justify-between items-center text-xs font-bold text-slate-400 mb-2">
                <span className="text-blue-900">Booked</span>
                <span className={activeRecord.status === 'In Transit' || activeRecord.status === 'Out for Delivery' || activeRecord.status === 'Delivered' ? 'text-blue-900' : ''}>In Transit</span>
                <span className={activeRecord.status === 'Out for Delivery' || activeRecord.status === 'Delivered' ? 'text-amber-600' : ''}>Out for Delivery</span>
                <span className={activeRecord.status === 'Delivered' ? 'text-emerald-600 font-black' : ''}>Delivered</span>
              </div>
              
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden relative shadow-inner">
                <div 
                  className="h-full bg-gradient-to-r from-yellow-400 via-amber-500 to-emerald-500 transition-all duration-1000"
                  style={{ width: `${getStatusPercentage(activeRecord.status)}%` }}
                ></div>
              </div>

              <div className="mt-3 flex justify-between items-center text-xs text-slate-600">
                <span className="flex items-center gap-1 font-medium text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-red-500 inline" /> Current Location: <strong>{activeRecord.currentLocation}</strong>
                </span>
                <span className="bg-slate-900 text-yellow-400 px-2 py-0.5 rounded text-[10px] font-bold font-mono">
                  ETA: {activeRecord.estimatedDelivery}
                </span>
              </div>
            </div>

            {/* Detailed Updates check list */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" /> Checkpoint History Log
              </h4>

              <div className="space-y-4">
                {activeRecord.updates.map((up, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="flex-shrink-0 text-right w-20">
                      <span className="block text-xs font-bold text-slate-900">{up.date}</span>
                      <span className="block text-[10px] text-slate-500 font-mono">{up.time}</span>
                    </div>

                    <div className="mt-1 w-2 h-2 rounded-full bg-yellow-500 flex-shrink-0 ring-4 ring-yellow-100"></div>

                    <div className="flex-grow">
                      <p className="text-xs text-slate-800 font-medium">{up.remark}</p>
                      {idx === activeRecord.updates.length - 1 && (
                        <span className="inline-block mt-1 text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                          LATEST SATCOM PING
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Driver assurance info */}
            <div className="mt-8 bg-gradient-to-r from-slate-900 to-slate-800 text-white p-4 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-xs text-yellow-400">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-400 uppercase tracking-wider font-bold">Assigned Crew Chief</span>
                  <span className="text-sm font-bold text-white">Shri Devendra Singh + 3 Packers</span>
                </div>
              </div>

              <a 
                href="tel:18005557448"
                className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold text-xs px-3 py-1.5 rounded transition-colors whitespace-nowrap"
              >
                Call Driver Desk
              </a>
            </div>

          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl p-8 border border-slate-200">
            <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-800">No telemetry found matching your query.</p>
            <p className="text-xs text-slate-500 mt-1">Please enter a valid active 10-digit consignment bar code.</p>
          </div>
        )}

      </div>
    </section>
  );
};
