import React, { useContext, useState } from 'react';
import { QrCode, Shield, CheckCircle2, User, Copy, Award, Building2 } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export default function DigitalIdPage() {
  const { user } = useContext(AppContext);
  const [copied, setCopied] = useState(false);

  const handleCopyId = () => {
    navigator.clipboard.writeText(user?.studentId || 'SC24001');
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            🆔 Virtual Identity
          </span>
          <h2 className="text-3xl font-black tracking-tight">Campus Digital ID Card</h2>
          <p className="text-purple-100 text-sm">Official secure student pass for library entry, mess verification, and university events.</p>
        </div>
      </div>

      {/* Digital ID Card Container */}
      <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-slate-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden max-w-xl mx-auto border border-purple-500/30">
        
        {/* Background Watermark/Glow */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>

        {/* Card Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-purple-900 font-black text-xl shadow-md">
              S
            </div>
            <div>
              <h3 className="font-black text-base tracking-wide">StudentCare University</h3>
              <p className="text-[10px] text-purple-300 uppercase tracking-widest font-bold">Official Student Pass</p>
            </div>
          </div>
          <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-extrabold px-3 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md">
            <CheckCircle2 className="w-3 h-3" /> Active & Verified
          </span>
        </div>

        {/* Card Body */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 items-center relative z-10">
          <div className="sm:col-span-1 flex flex-col items-center">
            <img 
              src="https://randomuser.me/api/portraits/women/44.jpg" 
              alt="Student" 
              className="w-28 h-28 rounded-2xl object-cover border-4 border-white/20 shadow-xl"
            />
          </div>
          
          <div className="sm:col-span-2 space-y-3">
            <div>
              <span className="text-[10px] uppercase font-bold text-purple-300 tracking-wider">Student Name</span>
              <h4 className="text-xl font-black">{user?.name || 'Roshni Singh'}</h4>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-purple-300 tracking-wider">Student ID</span>
                <div className="flex items-center gap-2 mt-0.5">
                  <p className="text-sm font-mono font-bold">{user?.studentId || 'SC24001'}</p>
                  <button onClick={handleCopyId} className="text-purple-300 hover:text-white transition">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-purple-300 tracking-wider">Program</span>
                <p className="text-sm font-bold mt-0.5">B.Tech CSE</p>
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-purple-300 tracking-wider">Valid Thru</span>
              <p className="text-xs font-bold mt-0.5">June 2028</p>
            </div>
          </div>
        </div>

        {/* QR Code Section */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 flex items-center justify-between relative z-10 border border-white/10 mt-2">
          <div className="space-y-1">
            <h5 className="font-extrabold text-xs text-white">Secure Gate Pass QR</h5>
            <p className="text-[11px] text-purple-200">Scan at library turnstiles & hostel gates.</p>
            {copied && <p className="text-[10px] text-emerald-300 font-bold">ID Copied to clipboard!</p>}
          </div>
          <div className="bg-white p-2 rounded-xl shadow-lg">
            <QrCode className="w-12 h-12 text-slate-900" />
          </div>
        </div>

      </div>

    </div>
  );
}