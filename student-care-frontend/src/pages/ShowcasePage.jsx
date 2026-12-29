import React from 'react';
import { Bell, ChevronRight, PhoneCall, MapPin, Search, ShoppingBag, Stethoscope, Hospital, Truck, Ambulance, Brain, Shield, ShoppingCart, BookOpen, Utensils, Home, Grid, Heart, MessageSquare, User, Package, Send } from 'lucide-react';

export default function ShowcasePage() {
  return (
    <div className="min-h-screen bg-slate-950 py-10 px-4 font-sans selection:bg-purple-500 selection:text-white">
      
      {/* Website Header Title */}
      <div className="max-w-7xl mx-auto text-center mb-10">
        <span className="bg-purple-900/50 border border-purple-500/30 text-purple-300 text-xs font-semibold px-3 py-1 rounded-full">
          ✨ Web Frontend Showcase
        </span>
        <h1 className="text-3xl font-extrabold text-white mt-3">StudentCare UI Preview</h1>
        <p className="text-sm text-slate-400 mt-1">Perfect layout with fixed image links and proper gaps</p>
      </div>

      {/* Website Container for 3 Phones Side-by-Side with Proper Spacing */}
      <div className="flex flex-wrap justify-center items-start gap-12 max-w-[1250px] mx-auto">
        
        {/* ================= 1. HOME SCREEN ================= */}
        <div className="w-[340px] bg-slate-50 rounded-[45px] shadow-2xl border-[10px] border-slate-900 overflow-hidden flex flex-col h-[740px] relative shrink-0">
          
          <div className="p-4 bg-white flex items-center justify-between border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-purple-600 rounded-xl flex items-center justify-center text-white shadow-md">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-xs font-black text-slate-900 leading-none">StudentCare</h2>
                <p className="text-[8px] text-slate-400">One App, Every Support</p>
              </div>
            </div>
            <div className="relative p-2 bg-slate-100 rounded-full">
              <Bell className="w-4 h-4 text-slate-700" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </div>
          </div>

          <div className="p-4 overflow-y-auto flex-1 pb-4 scrollbar-none">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Hello, Roshni 👋</h3>
                <p className="text-[10px] text-slate-500">Good morning!</p>
              </div>
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="Profile" className="w-9 h-9 rounded-full object-cover border-2 border-purple-400" />
            </div>

            <div className="bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 rounded-2xl p-4 text-white relative overflow-hidden shadow-lg mb-4">
              <div className="relative z-10 max-w-[160px]">
                <h4 className="text-xs font-extrabold leading-snug mb-1">All-in-One Support For Every Student</h4>
                <p className="text-[9px] text-purple-100 mb-3">From academics to daily needs, we've got you covered.</p>
                <span className="bg-white text-purple-700 text-[9px] font-bold px-3 py-1.5 rounded-xl shadow inline-flex items-center gap-1">
                  Explore Services <ChevronRight className="w-3 h-3" />
                </span>
              </div>
              <div className="absolute right-[-10px] bottom-[-10px]">
                <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=120&h=120&fit=crop" alt="Student" className="w-24 h-24 object-cover rounded-tl-2xl opacity-90" />
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold text-slate-900">Quick Services</h4>
                <span className="text-[10px] font-semibold text-purple-600">View All</span>
              </div>
              <div className="grid grid-cols-4 gap-2 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
                {[
                  { name: 'Medical', icon: Stethoscope, bg: 'bg-blue-100 text-blue-600' },
                  { name: 'Grocery', icon: ShoppingCart, bg: 'bg-emerald-100 text-emerald-600' },
                  { name: 'Stationery', icon: BookOpen, bg: 'bg-amber-100 text-amber-600' },
                  { name: 'Food', icon: Utensils, bg: 'bg-orange-100 text-orange-600' },
                  { name: 'PG & Hostel', icon: Home, bg: 'bg-purple-100 text-purple-600' },
                  { name: 'Transport', icon: Truck, bg: 'bg-yellow-100 text-yellow-600' },
                  { name: 'Study', icon: BookOpen, bg: 'bg-indigo-100 text-indigo-600' },
                  { name: 'More', icon: Grid, bg: 'bg-slate-200 text-slate-700' },
                ].map((s, idx) => {
                  const Icon = s.icon;
                  return (
                    <div key={idx} className="flex flex-col items-center gap-1">
                      <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center shadow-sm`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[8px] font-semibold text-slate-700 text-center">{s.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-r from-slate-900 to-indigo-950 rounded-2xl p-3.5 text-white relative shadow-md">
              <div className="flex justify-between items-center">
                <div>
                  <span className="bg-purple-600 text-[8px] font-bold px-2 py-0.5 rounded-full uppercase">Exclusive</span>
                  <h5 className="text-xs font-bold mt-1.5">Exclusive Student Offers</h5>
                  <p className="text-[9px] text-slate-300">Up to 50% OFF on top brands</p>
                </div>
                <div className="text-2xl">🎁</div>
              </div>
            </div>
          </div>

          <div className="bg-white border-t border-slate-100 py-2.5 px-3 flex items-center justify-between text-slate-400">
            <div className="flex flex-col items-center text-purple-600">
              <Home className="w-4 h-4" />
              <span className="text-[8px] font-bold mt-0.5">Home</span>
            </div>
            <div className="flex flex-col items-center">
              <Package className="w-4 h-4" />
              <span className="text-[8px] font-medium mt-0.5">Orders</span>
            </div>
            <div className="flex flex-col items-center">
              <Heart className="w-4 h-4" />
              <span className="text-[8px] font-medium mt-0.5">Wishlist</span>
            </div>
            <div className="flex flex-col items-center relative">
              <MessageSquare className="w-4 h-4" />
              <span className="absolute -top-1 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              <span className="text-[8px] font-medium mt-0.5">Messages</span>
            </div>
            <div className="flex flex-col items-center">
              <User className="w-4 h-4" />
              <span className="text-[8px] font-medium mt-0.5">Profile</span>
            </div>
          </div>
        </div>

        {/* ================= 2. MEDICAL SCREEN ================= */}
        <div className="w-[340px] bg-slate-50 rounded-[45px] shadow-2xl border-[10px] border-slate-900 overflow-hidden flex flex-col h-[740px] relative shrink-0">
          
          <div className="bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-700 text-white p-4 pb-10 rounded-b-[35px] relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold mx-auto">Medical Support</span>
            </div>
            <p className="text-[10px] text-purple-200 text-center">Your health is our priority</p>
            
            <div className="absolute right-2 bottom-[-10px] opacity-90">
              <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=120&h=120&fit=crop" alt="Medical Support" className="w-20 h-20 object-cover rounded-2xl border-2 border-white/20 shadow-lg" />
            </div>
          </div>

          <div className="p-4 overflow-y-auto flex-1 -mt-4 pb-10">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-2 mb-3">
              {[
                { title: 'Online Doctor', desc: 'Consult certified doctors', icon: Stethoscope, color: 'bg-emerald-50 text-emerald-600' },
                { title: 'Find Hospital', desc: 'Near you', icon: Hospital, color: 'bg-blue-50 text-blue-600' },
                { title: 'Medicine Delivery', desc: 'On-time delivery', icon: Truck, color: 'bg-orange-50 text-orange-600' },
                { title: 'Ambulance Service', desc: '24x7 emergency', icon: Ambulance, color: 'bg-amber-50 text-amber-600' },
                { title: 'Mental Health', desc: 'Talk to our experts', icon: Brain, color: 'bg-purple-50 text-purple-600' },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex items-center justify-between p-2.5 border-b border-slate-50 last:border-none">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-xl ${item.color} flex items-center justify-center`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h5 className="text-[11px] font-bold text-slate-900">{item.title}</h5>
                        <p className="text-[8px] text-slate-400">{item.desc}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                );
              })}
            </div>

            <div className="bg-gradient-to-r from-red-500 to-rose-600 text-white p-3 rounded-2xl shadow-md shadow-red-200 flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center animate-pulse">
                  <PhoneCall className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h5 className="text-[11px] font-black uppercase">Emergency SOS</h5>
                  <p className="text-[8px] text-red-100">Tap to call for help</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-white" />
            </div>

            <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-sm flex items-center justify-between">
              <div className="max-w-[150px]">
                <span className="text-[8px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">Stay Healthy</span>
                <h5 className="text-[11px] font-bold text-slate-900 mt-1">Stay Ahead 🩺</h5>
                <p className="text-[9px] text-slate-500">Regular checkups help stay fit.</p>
              </div>
              <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=100&h=100&fit=crop" alt="Doctor" className="w-14 h-14 rounded-xl object-cover shadow" />
            </div>
          </div>
        </div>

        {/* ================= 3. STORE SCREEN WITH CHATBOT INPUT ================= */}
        <div className="w-[340px] bg-slate-50 rounded-[45px] shadow-2xl border-[10px] border-slate-900 overflow-hidden flex flex-col h-[740px] relative shrink-0">
          
          <div className="p-4 bg-white flex items-center justify-between border-b border-slate-100">
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-purple-600" />
              <span className="text-xs font-bold text-slate-900">New Delhi, India</span>
            </div>
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-slate-700" />
              <div className="relative p-1.5 bg-slate-100 rounded-full">
                <ShoppingBag className="w-3.5 h-3.5 text-slate-700" />
              </div>
            </div>
          </div>

          <div className="p-4 overflow-y-auto flex-1 pb-4">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-3.5 text-white relative overflow-hidden shadow-md mb-3">
              <div className="max-w-[150px] relative z-10">
                <span className="bg-white text-emerald-700 font-bold text-[8px] px-2 py-0.5 rounded-full">20% OFF</span>
                <h5 className="text-xs font-black mt-1.5 leading-snug">Groceries Delivered At Your Doorstep</h5>
                <p className="text-[8px] text-emerald-100 mt-1">Fresh essentials for students</p>
              </div>
              <div className="absolute right-[-5px] bottom-[-5px] text-4xl">🛒</div>
            </div>

            <div className="mb-3">
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="text-xs font-bold text-slate-900">Categories</h4>
                <span className="text-[10px] font-semibold text-purple-600">View All</span>
              </div>
              <div className="grid grid-cols-4 gap-2 bg-white p-2.5 rounded-2xl border border-slate-100 shadow-sm">
                {[
                  { name: 'Medical', icon: Stethoscope, bg: 'bg-blue-100 text-blue-600' },
                  { name: 'Grocery', icon: ShoppingCart, bg: 'bg-emerald-100 text-emerald-600' },
                  { name: 'Stationery', icon: BookOpen, bg: 'bg-amber-100 text-amber-600' },
                  { name: 'Food', icon: Utensils, bg: 'bg-orange-100 text-orange-600' },
                ].map((c, idx) => {
                  const Icon = c.icon;
                  return (
                    <div key={idx} className="flex flex-col items-center gap-1">
                      <div className={`w-8 h-8 rounded-xl ${c.bg} flex items-center justify-center shadow-sm`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-[8px] font-semibold text-slate-700 text-center">{c.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-2xl p-3 shadow-sm mb-2">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs">🤖</span>
                  <h5 className="text-[10px] font-bold text-slate-900">AI Student Assistant</h5>
                </div>
                <span className="text-[8px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">● Online</span>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl text-[9px] text-slate-600 mb-2 font-medium">
                Hi Roshni! How can I help you today?
              </div>
              <div className="flex flex-wrap gap-1">
                <span className="text-[8px] bg-purple-50 text-purple-700 font-semibold px-2 py-1 rounded-lg border border-purple-100">Find nearest hospital</span>
                <span className="text-[8px] bg-purple-50 text-purple-700 font-semibold px-2 py-1 rounded-lg border border-purple-100">Best PG near college</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
            <input 
              type="text" 
              placeholder="Type your message..." 
              className="flex-1 bg-slate-100 text-[10px] px-3 py-2 rounded-xl border-none outline-none text-slate-800"
              readOnly 
            />
            <div className="w-7 h-7 bg-purple-600 text-white rounded-xl flex items-center justify-center shadow-sm">
              <Send className="w-3 h-3" />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}