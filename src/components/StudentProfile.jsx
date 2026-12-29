import React from 'react';
import { User, Mail, Phone, MapPin, Shield } from 'lucide-react';

export default function StudentProfile() {
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div className="bg-[#2f2f2f] border border-zinc-700 p-8 rounded-3xl shadow-xl flex items-center gap-6">
        <div className="w-20 h-20 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-black text-2xl">
          JD
        </div>
        <div>
          <h1 className="text-xl font-black text-white">John Doe</h1>
          <p className="text-xs text-zinc-400 mt-1">B.Tech Computer Science & Engineering (2023 - 2027)</p>
          <span className="inline-block mt-3 px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-extrabold rounded-full border border-emerald-500/20">
            Verified Student
          </span>
        </div>
      </div>

      <div className="bg-[#2f2f2f] border border-zinc-700 p-6 rounded-3xl shadow-lg space-y-4">
        <h3 className="font-bold text-sm text-white mb-2">Personal & Academic Details</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="bg-[#212121] p-4 rounded-2xl border border-zinc-700 flex items-center gap-3">
            <Mail className="w-4 h-4 text-emerald-400" />
            <div>
              <p className="text-zinc-500 text-[10px]">Email Address</p>
              <p className="text-zinc-200 font-bold">john.doe@university.edu</p>
            </div>
          </div>

          <div className="bg-[#212121] p-4 rounded-2xl border border-zinc-700 flex items-center gap-3">
            <Phone className="w-4 h-4 text-emerald-400" />
            <div>
              <p className="text-zinc-500 text-[10px]">Phone Number</p>
              <p className="text-zinc-200 font-bold">+91 98765 43210</p>
            </div>
          </div>

          <div className="bg-[#212121] p-4 rounded-2xl border border-zinc-700 flex items-center gap-3">
            <MapPin className="w-4 h-4 text-emerald-400" />
            <div>
              <p className="text-zinc-500 text-[10px]">Hostel Block</p>
              <p className="text-zinc-200 font-bold">Block C, Room 402</p>
            </div>
          </div>

          <div className="bg-[#212121] p-4 rounded-2xl border border-zinc-700 flex items-center gap-3">
            <Shield className="w-4 h-4 text-emerald-400" />
            <div>
              <p className="text-zinc-500 text-[10px]">Enrollment ID</p>
              <p className="text-zinc-200 font-bold">CS20230491</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}