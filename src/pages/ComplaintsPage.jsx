import React, { useState } from 'react';
import { Wrench, Plus, CheckCircle2, AlertCircle, Clock, ShieldCheck } from 'lucide-react';

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState([
    { id: 1, title: 'AC Water Leakage in Room 304', category: 'Plumbing', hostel: 'Block A', status: 'In Progress', date: '05 Aug 2026' },
    { id: 2, title: 'Study Table Lamp Socket Sparking', category: 'Electrical', hostel: 'Block B', status: 'Resolved', date: '02 Aug 2026' },
    { id: 3, title: 'High-speed Wi-Fi Packet Loss', category: 'Internet / IT', hostel: 'Block C', status: 'Pending', date: '06 Aug 2026' },
  ]);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Plumbing');
  const [hostel, setHostel] = useState('Block A');
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newComplaint = {
      id: Date.now(),
      title,
      category,
      hostel,
      status: 'Pending',
      date: 'Today'
    };

    setComplaints([newComplaint, ...complaints]);
    setTitle('');
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            🛠️ Hostel Maintenance Desk
          </span>
          <h2 className="text-3xl font-black tracking-tight">Lodge & Track Campus Complaints</h2>
          <p className="text-purple-100 text-sm max-w-xl">Raise repair requests for your hostel room. Our maintenance crew resolves issues within 24 working hours.</p>
        </div>
      </div>

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          Complaint lodged successfully! Ticket assigned to maintenance supervisor.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Raise New Complaint Form */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 lg:col-span-1 h-fit">
          <h3 className="font-black text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
            <Plus className="w-5 h-5 text-purple-600" /> Raise New Ticket
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase text-slate-500">Issue Description</label>
              <input 
                type="text" 
                placeholder="e.g. Fan regulator broken in Room 202"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-purple-200 font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase text-slate-500">Category</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none font-bold text-slate-700">
                <option value="Plumbing">Plumbing</option>
                <option value="Electrical">Electrical</option>
                <option value="Internet / IT">Internet / IT</option>
                <option value="Carpentry">Carpentry</option>
                <option value="Cleaning">Hostel Cleaning</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase text-slate-500">Hostel Block</label>
              <select 
                value={hostel}
                onChange={(e) => setHostel(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none font-bold text-slate-700">
                <option value="Block A">Block A (Boys)</option>
                <option value="Block B">Block B (Girls)</option>
                <option value="Block C">Block C (International)</option>
                <option value="Block D">Block D (PG Wing)</option>
              </select>
            </div>

            <button 
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 rounded-xl text-xs transition shadow-lg shadow-purple-100 flex items-center justify-center gap-2 mt-2">
              Submit Complaint Ticket
            </button>
          </form>
        </div>

        {/* Complaints Listing Table / Cards */}
        <div className="space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-slate-900 text-lg">Active Maintenance Tickets</h3>
            <span className="text-xs font-bold text-slate-500 bg-white px-3 py-1.5 rounded-xl border border-slate-100 shadow-sm">
              Total Tickets: {complaints.length}
            </span>
          </div>

          <div className="space-y-4">
            {complaints.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:shadow-md transition">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase bg-purple-50 text-purple-700 px-2.5 py-1 rounded-lg">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">&bull; {item.hostel}</span>
                    <span className="text-[10px] font-bold text-slate-400">&bull; {item.date}</span>
                  </div>
                  <h4 className="font-black text-slate-900 text-base">{item.title}</h4>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className={`px-4 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 
                    ${item.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 
                      item.status === 'In Progress' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 
                      'bg-purple-50 text-purple-700 border border-purple-200'}`}>
                    {item.status === 'Resolved' && <CheckCircle2 className="w-3.5 h-3.5" />}
                    {item.status === 'In Progress' && <Clock className="w-3.5 h-3.5" />}
                    {item.status === 'Pending' && <AlertCircle className="w-3.5 h-3.5" />}
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}