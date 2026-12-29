import React, { useState } from 'react';
import { Search, MapPin, Calendar, AlertCircle, CheckCircle2, Plus, ShieldAlert } from 'lucide-react';

export default function LostAndFoundPage() {
  const [items, setItems] = useState([
    {
      id: 1,
      title: 'Apple MacBook Pro M2 Charger (White)',
      status: 'Lost',
      location: 'Central Library 3rd Floor',
      date: '06 Aug 2026',
      contact: 'Roshni S. (CS Dept)',
      claimed: false,
      category: 'Electronics'
    },
    {
      id: 2,
      title: 'Scientific Calculator Casio FX-991ES',
      status: 'Found',
      location: 'Lecture Hall Complex Room 102',
      date: '05 Aug 2026',
      contact: 'Security Desk Block A',
      claimed: true,
      category: 'Stationery'
    },
    {
      id: 3,
      title: 'Leather Wallet with University ID Pass',
      status: 'Lost',
      location: 'Hostel Mess Cafeteria',
      date: '04 Aug 2026',
      contact: 'Aman V. (ECE Dept)',
      claimed: false,
      category: 'Valuables'
    }
  ]);

  const [filter, setFilter] = useState('All');
  const [successMsg, setSuccessMsg] = useState(false);

  // New Item Form States
  const [newTitle, setNewTitle] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newStatus, setNewStatus] = useState('Lost');

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newLocation.trim()) return;

    const newItem = {
      id: Date.now(),
      title: newTitle,
      status: newStatus,
      location: newLocation,
      date: 'Today',
      contact: 'Current User',
      claimed: false,
      category: 'General'
    };

    setItems([newItem, ...items]);
    setNewTitle('');
    setNewLocation('');
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  const toggleClaim = (id) => {
    setItems(items.map(item => item.id === id ? { ...item, claimed: !item.claimed } : item));
  };

  const filteredItems = items.filter(i => {
    if (filter === 'All') return true;
    return i.status === filter;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            🔍 Lost & Found Desk
          </span>
          <h2 className="text-3xl font-black tracking-tight">Recover Lost Items Across Campus</h2>
          <p className="text-purple-100 text-sm max-w-xl">Report misplaced electronics, wallets, or ID cards or claim found items deposited at the campus security desk.</p>
        </div>
      </div>

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          Item report broadcasted successfully across the student portal!
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Report New Item Form */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 lg:col-span-1 h-fit">
          <h3 className="font-black text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
            <Plus className="w-5 h-5 text-purple-600" /> Report Lost / Found
          </h3>

          <form onSubmit={handleAddItem} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase text-slate-500">Item Title / Description</label>
              <input 
                type="text" 
                placeholder="e.g. Airpods Pro Case (Black)"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-purple-200 font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase text-slate-500">Status</label>
              <select 
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none font-bold text-slate-700">
                <option value="Lost">Lost Item</option>
                <option value="Found">Found Item</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase text-slate-500">Location Last Seen / Found</label>
              <input 
                type="text" 
                placeholder="e.g. Sports Complex Court 2"
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-purple-200 font-medium"
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 rounded-xl text-xs transition shadow-lg shadow-purple-100 flex items-center justify-center gap-2 mt-2">
              Broadcast Report
            </button>
          </form>
        </div>

        {/* Listing & Filters */}
        <div className="space-y-6 lg:col-span-2">
          
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <span className="text-xs font-bold text-slate-700">Filter Reports:</span>
            <div className="flex items-center gap-2">
              {['All', 'Lost', 'Found'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition ${filter === f ? 'bg-purple-600 text-white shadow-md shadow-purple-100' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:shadow-md transition">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-lg ${item.status === 'Lost' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}`}>
                      {item.status}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">&bull; {item.date}</span>
                    <span className="text-[10px] font-bold text-slate-400">&bull; Reported by {item.contact}</span>
                  </div>

                  <h4 className="font-black text-slate-900 text-base">{item.title}</h4>

                  <p className="text-xs text-slate-500 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-purple-600" /> {item.location}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button 
                    onClick={() => toggleClaim(item.id)}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${item.claimed ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-100'}`}>
                    {item.claimed ? <><CheckCircle2 className="w-3.5 h-3.5" /> Claimed / Resolved</> : <><ShieldAlert className="w-3.5 h-3.5" /> Claim Item</>}
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}