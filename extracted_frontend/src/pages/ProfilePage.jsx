import React from 'react';
import { Mail, ShieldCheck, MapPin, Phone, Award, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
          <img 
            src="https://randomuser.me/api/portraits/women/44.jpg" 
            alt="Roshni Singh" 
            className="w-24 h-24 rounded-3xl object-cover border-4 border-white/30 shadow-2xl" 
          />
          <div className="text-center sm:text-left space-y-1">
            <span className="bg-white/20 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-md">
              Verified Student
            </span>
            <h2 className="text-3xl font-black tracking-tight mt-1">Roshni Singh</h2>
            <p className="text-purple-200 text-xs">Student ID: SC24001 • B.Tech Computer Science (3rd Year)</p>
          </div>
        </div>
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-7 rounded-3xl border border-slate-100 shadow-sm space-y-5">
          <h4 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3">Personal & Academic Info</h4>
          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-3 text-slate-600">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold">Email Address</span>
                <span className="font-bold text-slate-900">roshni.singh@college.edu</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-slate-600">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold">Contact Number</span>
                <span className="font-bold text-slate-900">+91 98765 43210</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-slate-600">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold">Hostel & Room</span>
                <span className="font-bold text-slate-900">Block B, Room 304, Campus Hostel</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-7 rounded-3xl border border-slate-100 shadow-sm space-y-5 flex flex-col justify-between">
          <div>
            <h4 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3">Membership & Security</h4>
            <div className="space-y-4 mt-4 text-xs">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-purple-50 border border-purple-100">
                <div className="flex items-center gap-2 font-bold text-purple-900">
                  <Award className="w-4 h-4 text-purple-600" /> Premium Student Care
                </div>
                <span className="bg-purple-600 text-white px-2.5 py-1 rounded-xl text-[10px] font-extrabold">Active</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-2 font-bold text-slate-700">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Two-Factor Authentication
                </div>
                <span className="text-emerald-600 font-bold">Enabled</span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate('/auth')}
            className="w-full bg-red-50 hover:bg-red-100 text-red-600 font-bold py-3 rounded-2xl text-xs transition flex items-center justify-center gap-2">
            <LogOut className="w-4 h-4" /> Sign Out from Account
          </button>
        </div>
      </div>
    </div>
  );
}