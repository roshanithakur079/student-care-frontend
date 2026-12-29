import React, { useState } from 'react';
import { Car, MapPin, Calendar, Users, DollarSign, Plus, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function RideSharePage() {
  const [rides, setRides] = useState([
    {
      id: 1,
      driver: 'Aman Verma',
      from: 'Campus Gate 1',
      to: 'City Railway Station',
      date: '10 Aug 2026, 04:00 PM',
      seats: 2,
      price: '₹120 / seat',
      car: 'Hyundai i20 (AC)',
      booked: false
    },
    {
      id: 2,
      driver: 'Priya Sharma',
      from: 'Hostel Block B',
      to: 'International Airport T3',
      date: '12 Aug 2026, 06:30 AM',
      seats: 1,
      price: '₹350 / seat',
      car: 'Honda City',
      booked: true
    },
    {
      id: 3,
      driver: 'Rahul Dravid',
      from: 'Student Centre',
      to: 'Central Mall & Cinema',
      date: '14 Aug 2026, 02:00 PM',
      seats: 3,
      price: '₹80 / seat',
      car: 'Maruti Swift',
      booked: false
    }
  ]);

  const [success, setSuccess] = useState(false);

  const toggleBook = (id) => {
    setRides(rides.map(r => r.id === id ? { ...r, booked: !r.booked, seats: r.booked ? r.seats + 1 : r.seats - 1 } : r));
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            🚗 Campus Carpool & Ride Share
          </span>
          <h2 className="text-3xl font-black tracking-tight">Travel Together, Save Cost & Carbon</h2>
          <p className="text-purple-100 text-sm">Find verified student carpools for weekend trips, station drops, and daily commutes.</p>
        </div>
      </div>

      {success && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          Ride booking status updated successfully! Driver notified via app alert.
        </div>
      )}

      {/* Rides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rides.map((ride) => (
          <div key={ride.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4 flex flex-col justify-between hover:shadow-md transition">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 bg-purple-50 text-purple-700 rounded-2xl flex items-center justify-center font-black text-sm">
                    {ride.driver[0]}
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 text-sm flex items-center gap-1.5">
                      {ride.driver} <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    </h4>
                    <span className="text-[10px] font-bold text-slate-400">{ride.car}</span>
                  </div>
                </div>
                <span className="text-xs font-black text-purple-700 bg-purple-50 px-3 py-1 rounded-xl">
                  {ride.price}
                </span>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-purple-600 shrink-0" />
                  <span><strong>From:</strong> {ride.from} &rarr; <strong>To:</strong> {ride.to}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{ride.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{ride.seats} seats remaining</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400">Verified Student ID Ride</span>
              <button 
                onClick={() => toggleBook(ride.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${ride.booked ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-100'}`}>
                {ride.booked ? <><CheckCircle2 className="w-3.5 h-3.5" /> Booked</> : <><Car className="w-3.5 h-3.5" /> Book Seat</>}
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}