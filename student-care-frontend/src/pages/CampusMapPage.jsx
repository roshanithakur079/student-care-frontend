import React, { useState } from 'react';
import { MapPin, ShieldAlert, Compass, Navigation, PhoneCall, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function CampusMapPage() {
  const [sosActive, setSosActive] = useState(false);
  const [selectedZone, setSelectedZone] = useState('Academic Block A');

  const zones = [
    { name: 'Academic Block A', type: 'Lectures & Labs', status: 'Open', color: 'bg-emerald-100 text-emerald-700' },
    { name: 'Central Library', type: 'Reading & Research', status: 'Open (24x7)', color: 'bg-emerald-100 text-emerald-700' },
    { name: 'Hostel Complex Alpha', type: 'Residential Area', status: 'Secure', color: 'bg-purple-100 text-purple-700' },
    { name: 'University Medical Center', type: 'Healthcare & Emergency', status: 'Active Doctors Available', color: 'bg-blue-100 text-blue-700' },
    { name: 'Sports Stadium & Gym', type: 'Recreation', status: 'Closes at 10 PM', color: 'bg-amber-100 text-amber-700' }
  ];

  const handleSosTrigger = () => {
    setSosActive(true);
    setTimeout(() => setSosActive(false), 5000);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            🌐 Global Campus Nav & Safety
          </span>
          <h2 className="text-3xl font-black tracking-tight">Interactive Map & Emergency SOS</h2>
          <p className="text-purple-100 text-sm">Real-time campus zoning, building directories, and 1-tap emergency security dispatch.</p>
        </div>
      </div>

      {sosActive && (
        <div className="bg-red-50 border border-red-200 text-red-800 p-5 rounded-2xl flex items-center gap-4 shadow-lg animate-pulse">
          <AlertTriangle className="w-6 h-6 text-red-600 shrink-0" />
          <div>
            <h4 className="font-extrabold text-sm">EMERGENCY SOS SIGNAL BROADCASTED!</h4>
            <p className="text-xs">Campus security team and medical unit have received your live GPS coordinates. Help is on the way.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Emergency SOS Control Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 h-fit">
          <div className="space-y-2">
            <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-red-600" /> Emergency Security SOS
            </h3>
            <p className="text-xs text-slate-500">In case of any urgent danger, medical emergency, or ragging incident, trigger immediate response.</p>
          </div>

          <button 
            onClick={handleSosTrigger}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-2xl transition shadow-lg shadow-red-200 text-sm flex items-center justify-center gap-2">
            <PhoneCall className="w-5 h-5 animate-bounce" /> TRIGGER INSTANT SOS
          </button>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-xs text-slate-600">
            <span className="font-bold text-slate-900 block">Direct Helplines:</span>
            <div className="flex justify-between items-center">
              <span>Campus Security Control</span>
              <span className="font-extrabold text-purple-700">+91 98765 00111</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Hostel Warden Desk</span>
              <span className="font-extrabold text-purple-700">+91 98765 00222</span>
            </div>
          </div>
        </div>

        {/* Campus Zones Directory */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
            <Compass className="w-5 h-5 text-purple-600" /> Campus Buildings & Zones
          </h3>

          <div className="space-y-3">
            {zones.map((zone, idx) => (
              <div 
                key={idx} 
                onClick={() => setSelectedZone(zone.name)}
                className={`p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-4 ${
                  selectedZone === zone.name ? 'bg-purple-50/60 border-purple-300 shadow-sm' : 'bg-slate-50 border-slate-100 hover:bg-slate-100/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm">{zone.name}</h4>
                    <p className="text-[11px] text-slate-500">{zone.type}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full ${zone.color}`}>
                  {zone.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}