import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, ShieldCheck, Zap, Users, BookOpen, 
  Activity, Compass, Award, TrendingUp, CheckCircle2, Star, Globe 
} from 'lucide-react';
import { AppContext } from '../context/AppContext';

export default function HomePage() {
  const { user } = useContext(AppContext);

  return (
    <div className="space-y-16 max-w-7xl mx-auto pb-16">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-950 to-indigo-950 rounded-3xl p-8 md:p-14 text-white shadow-2xl border border-purple-500/20">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-600/30 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-xs font-extrabold text-purple-300 uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-purple-400 animate-spin" /> Next-Gen University Super-App Ecosystem
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none">
            Empowering Global Campuses with <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-300 bg-clip-text text-transparent">Intelligence & Speed</span>
          </h1>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Welcome back, <strong className="text-white">{user?.name || 'Roshni Singh'}</strong>. StudentCare unifies academics, smart transit, health support, financial ledgers, and AI assistance into a single elite workspace.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link 
              to="/gpa-calculator"
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-7 py-3.5 rounded-2xl text-xs transition shadow-lg shadow-purple-600/30 flex items-center gap-2">
              Explore SGPA Calculator <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              to="/digital-id"
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-7 py-3.5 rounded-2xl text-xs transition backdrop-blur-md border border-white/15 flex items-center gap-2">
              View Digital ID Pass
            </Link>
          </div>
        </div>

        {/* Quick Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 relative z-10">
          <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10">
            <span className="text-[10px] uppercase font-bold text-purple-300">Registered CGPA</span>
            <h3 className="text-2xl font-black mt-1">{user?.cgpa || '8.51'}</h3>
          </div>
          <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10">
            <span className="text-[10px] uppercase font-bold text-purple-300">Attendance Status</span>
            <h3 className="text-2xl font-black mt-1 text-emerald-400">92.4% Safe</h3>
          </div>
          <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10">
            <span className="text-[10px] uppercase font-bold text-purple-300">Active Shuttles</span>
            <h3 className="text-2xl font-black mt-1 text-purple-400">3 Online</h3>
          </div>
          <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10">
            <span className="text-[10px] uppercase font-bold text-purple-300">AI Copilot Status</span>
            <h3 className="text-2xl font-black mt-1 text-indigo-400">24/7 Active</h3>
          </div>
        </div>
      </div>

      {/* Core Ecosystem Modules */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-extrabold text-purple-600 uppercase tracking-widest">Enterprise Architecture</span>
            <h2 className="text-2xl font-black text-slate-900 mt-1">Core Startup Ecosystem Modules</h2>
          </div>
          <span className="text-xs font-bold text-slate-500 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100">
            Live Modules: 20+ Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <Link to="/attendance" className="bg-white p-7 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group space-y-4">
            <div className="w-12 h-12 bg-purple-50 group-hover:bg-purple-600 text-purple-600 group-hover:text-white rounded-2xl flex items-center justify-center transition-colors">
              <Activity className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-black text-slate-900 text-base">Attendance & Timetable</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Track subject-wise lecture attendance, maintain 75% thresholds, and log classes instantly.</p>
            </div>
            <span className="text-xs font-bold text-purple-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Launch Module <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link to="/shuttles" className="bg-white p-7 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group space-y-4">
            <div className="w-12 h-12 bg-purple-50 group-hover:bg-purple-600 text-purple-600 group-hover:text-white rounded-2xl flex items-center justify-center transition-colors">
              <Compass className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-black text-slate-900 text-base">Shuttle & Transit GPS</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Real-time telemetry tracking for campus battery carts, electric shuttles, and transit buses.</p>
            </div>
            <span className="text-xs font-bold text-purple-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Launch Module <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link to="/expenses" className="bg-white p-7 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group space-y-4">
            <div className="w-12 h-12 bg-purple-50 group-hover:bg-purple-600 text-purple-600 group-hover:text-white rounded-2xl flex items-center justify-center transition-colors">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-black text-slate-900 text-base">Roommate Expense Splitter</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Split mess bills, group hangouts, and printing costs effortlessly with peer calculation tools.</p>
            </div>
            <span className="text-xs font-bold text-purple-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Launch Module <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

        </div>
      </div>

      {/* Global Startup Value Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="bg-white/20 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-widest backdrop-blur-md">
            🚀 Global Enterprise Ready
          </span>
          <h2 className="text-2xl md:text-3xl font-black">Built for High-Performance Campuses</h2>
          <p className="text-purple-100 text-xs md:text-sm leading-relaxed">
            StudentCare delivers enterprise-grade security, lightning-fast React architecture, and intuitive UI to streamline university life worldwide.
          </p>
        </div>
        <Link 
          to="/forum"
          className="bg-white text-purple-900 hover:bg-purple-50 font-black px-8 py-4 rounded-2xl text-xs transition shadow-xl shrink-0 flex items-center gap-2">
          Join Community Forum <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
}