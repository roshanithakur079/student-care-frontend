import React, { useState } from 'react';
import { Compass, Navigation, Clock, MapPin, CheckCircle2, ShieldCheck, Bus } from 'lucide-react';

export default function ShuttleTrackerPage() {
  const [shuttles, setShuttles] = useState([
    { id: 1, route: 'Route A (North Campus & Hostels)', status: 'On Time', eta: '3 Mins', driver: 'Rakesh Kumar', speed: '32 km/h', latLong: 'Main Gate Crossing' },
    { id: 2, route: 'Route B (Engineering & Science Block)', status: 'Delayed (Traffic)', eta: '12 Mins', driver: 'Suresh Singh', speed: '18 km/h', latLong: 'Library Square' },
    { id: 3, route: 'Route C (City Metro Station Feeder)', status: 'On Time', eta: '5 Mins', driver: 'Amit Verma', speed: '40 km/h', latLong: 'Gate No. 2' },
  ]);

  const [pinged, setPinged] = useState(false);

  const handlePing = () => {
    setPinged(true);
    setTimeout(() => setPinged(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            🚌 Real-Time GPS Transport
          </span>
          <h2 className="text-3xl font-black tracking-tight">Live Campus Shuttle Tracker</h2>
          <p className="text-purple-100 text-sm">Track university electric buses and transit shuttles in real-time with precise GPS coordinates.</p>
        </div>
      </div>

      {pinged && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          GPS coordinates refreshed successfully! All shuttle locations are synced.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {shuttles.map((bus) => (
          <div key={bus.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 bg-purple-50 text-purple-700 rounded-2xl flex items-center justify-center font-black">
                  <Bus className="w-5 h-5" />
                </span>
                <span className={`text-[11px] font-bold px-3 py-1 rounded-lg ${bus.status.includes('On Time') ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                  {bus.status}
                </span>
              </div>

              <h3 className="font-black text-slate-900 text-base">{bus.route}</h3>

              <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-purple-600" /> Estimated Arrival: <strong>{bus.eta}</strong>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-400" /> Current Spot: {bus.latLong}
                </p>
                <p className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-slate-400" /> Driver: {bus.driver} ({bus.speed})
                </p>
              </div>
            </div>

            <button 
              onClick={handlePing}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl text-xs transition shadow-md shadow-purple-100 mt-4">
              Refresh Live Map Ping
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}