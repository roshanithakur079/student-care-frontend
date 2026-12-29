import React, { useState } from 'react';
import { CalendarDays, MapPin, Clock, Users, CheckCircle2, Ticket, ArrowRight } from 'lucide-react';

export default function EventsPage() {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Global GenAI Hackathon 2026',
      category: 'Tech & Coding',
      date: '18 Aug 2026',
      time: '10:00 AM - 08:00 PM',
      venue: 'Main Auditorium Block 1',
      attendees: 340,
      registered: false,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 2,
      title: 'Annual Cultural Fest - SYNAPSE 2026',
      category: 'Fest & Music',
      date: '25 Aug 2026',
      time: '05:00 PM Onwards',
      venue: 'Open Air Amphitheatre',
      attendees: 1250,
      registered: true,
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 3,
      title: 'Venture Capital & Startup Pitch Day',
      category: 'Entrepreneurship',
      date: '02 Sep 2026',
      time: '02:00 PM - 06:00 PM',
      venue: 'Incubation Centre Hall B',
      attendees: 180,
      registered: false,
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=600&q=80'
    }
  ]);

  const toggleRegister = (id) => {
    setEvents(events.map(ev => ev.id === id ? { ...ev, registered: !ev.registered, attendees: ev.registered ? ev.attendees - 1 : ev.attendees + 1 } : ev));
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            🎉 Campus Events & Fests
          </span>
          <h2 className="text-3xl font-black tracking-tight">Explore & RSVP for University Fests</h2>
          <p className="text-purple-100 text-sm max-w-xl">Register for hackathons, cultural concerts, and startup summits. Secure your digital pass instantly.</p>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div key={event.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
            <div>
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                />
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-purple-700 text-[10px] font-extrabold px-3 py-1 rounded-full shadow-sm">
                  {event.category}
                </span>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-purple-600">
                  <CalendarDays className="w-4 h-4" />
                  <span>{event.date}</span>
                  <span className="text-slate-300">&bull;</span>
                  <Clock className="w-4 h-4 ml-1" />
                  <span className="text-slate-500">{event.time}</span>
                </div>

                <h3 className="font-black text-slate-900 text-lg leading-snug">{event.title}</h3>

                <div className="space-y-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{event.venue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{event.attendees} Students Registered</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-100 mt-4">
              <span className="text-[11px] font-bold text-slate-400">Entry: Free via App Pass</span>
              
              <button 
                onClick={() => toggleRegister(event.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${event.registered ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-100'}`}>
                {event.registered ? <><CheckCircle2 className="w-4 h-4" /> Registered Pass</> : <><Ticket className="w-4 h-4" /> RSVP Now</>}
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}