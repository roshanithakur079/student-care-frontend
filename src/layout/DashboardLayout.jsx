import React, { useState, useContext } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Activity, Compass, TrendingUp, GraduationCap, 
  Shield, ShoppingBag, Briefcase, BookOpen, Wrench, Calendar, 
  Car, Utensils, Search, MapPin, Users, FileText, Award, 
  Building, Sparkles, Settings, Menu, X, Bell, ShoppingCart, Stethoscope,
  Coins, UserCheck, Zap, Key, Terminal, HeartPulse, Leaf, Package
} from 'lucide-react';
import { AppContext } from '../context/AppContext';
import AIChatDrawer from '../components/AIChatDrawer';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { user, cart } = useContext(AppContext);

  const navigation = [
    { name: 'Dashboard Home', path: '/', icon: LayoutDashboard },
    { name: 'Attendance & Timetable', path: '/attendance', icon: Activity },
    { name: 'Medical & OPD Wing', path: '/medical', icon: Stethoscope },
    { name: 'Shuttle & GPS Tracker', path: '/shuttles', icon: Compass },
    { name: 'Expense Splitter', path: '/expenses', icon: TrendingUp },
    { name: 'SGPA / CGPA Calculator', path: '/gpa-calculator', icon: GraduationCap },
    { name: 'Digital ID Pass', path: '/digital-id', icon: Shield },
    { name: 'Campus Store & Merch', path: '/store', icon: ShoppingBag },
    { name: 'Placements & Jobs', path: '/placements', icon: Briefcase },
    { name: 'Study Material & PYQs', path: '/study-material', icon: BookOpen },
    { name: 'Hostel Complaints', path: '/complaints', icon: Wrench },
    { name: 'Campus Events & Fests', path: '/events', icon: Calendar },
    { name: 'Ride Share & Carpool', path: '/ride-share', icon: Car },
    { name: 'Mess Menu & Food', path: '/mess-menu', icon: Utensils },
    { name: 'Lost & Found Desk', path: '/lost-found', icon: Search },
    { name: 'Interactive Campus Map', path: '/campus-map', icon: MapPin },
    { name: 'Alumni Mentorship', path: '/alumni', icon: Users },
    { name: 'Fee Ledger & Payments', path: '/fee-ledger', icon: FileText },
    { name: 'Academic Gradebook', path: '/gradebook', icon: Award },
    { name: 'Clubs & Societies', path: '/clubs', icon: Building },
    { name: 'Community Forum', path: '/forum', icon: Sparkles },
    // Naye Advanced Global Modules
    { name: 'Blockchain Credential', path: '/credential-locker', icon: FileText },
    { name: 'Scholarship Hub', path: '/scholarship-hub', icon: Coins },
    { name: 'AI Study-Buddy', path: '/study-buddy', icon: UserCheck },
    { name: 'P2P Co-Shopping', path: '/co-shopping', icon: ShoppingBag },
    { name: 'AI Auto-Negotiator', path: '/auto-negotiator', icon: Sparkles },
    { name: 'ZKP Privacy Verify', path: '/zkp-verify', icon: Shield },
    { name: '0ms Predictive Pre-Fetch', path: '/predictive-prefetch', icon: Zap },
    { name: 'Hostel Gate Pass', path: '/gate-pass', icon: Key },
    { name: 'AI Code Reviewer', path: '/ai-code-reviewer', icon: Terminal },
    { name: 'Hostel Laundry Hub', path: '/laundry-tracker', icon: Zap },
    { name: 'Mental Wellness', path: '/wellness-circle', icon: HeartPulse },
    { name: 'Green Campus', path: '/green-campus', icon: Leaf },
    { name: 'Smart Locker', path: '/smart-locker', icon: Package },
    { name: 'Startup Micro-Gigs', path: '/micro-gigs', icon: Coins },
    { name: 'Settings & Profile', path: '/settings', icon: Settings },
  ];

  const totalCartCount = cart.reduce((acc, item) => acc + (item.qty || 1), 0);

  return (
    <div className="min-h-screen bg-slate-900/5 flex font-sans antialiased text-slate-800">
      
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-slate-100 shrink-0 sticky top-0 h-screen shadow-sm">
        <div className="p-6 flex items-center justify-between border-b border-slate-100">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-600 rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-lg shadow-purple-600/30">
              SC
            </div>
            <div>
              <h1 className="font-black text-slate-900 tracking-tight text-base">StudentCare</h1>
              <span className="text-[10px] font-extrabold text-purple-600 uppercase tracking-widest">Global Ecosystem</span>
            </div>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-1.5 scrollbar-thin scrollbar-thumb-slate-200">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-200 ${isActive ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={user?.avatar || "https://randomuser.me/api/portraits/women/44.jpg"} alt="User" className="w-10 h-10 rounded-full object-cover border border-purple-200" />
            <div className="overflow-hidden">
              <h4 className="font-bold text-xs text-slate-900 truncate">{user?.name || 'Roshni Singh'}</h4>
              <span className="text-[10px] text-slate-400 font-medium truncate block">{user?.studentId || 'SC24001'}</span>
            </div>
          </div>
          <Link to="/settings" className="p-2 text-slate-400 hover:text-purple-600 rounded-xl transition">
            <Settings className="w-4 h-4" />
          </Link>
        </div>
      </aside>

      {/* Main Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-40 px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition">
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h2 className="font-black text-slate-900 text-lg hidden sm:block">Enterprise Workspace</h2>
              <p className="text-[11px] text-slate-400 hidden sm:block">Welcome back to your high-performance university portal.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link 
              to="/cart"
              className="relative p-3 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-2xl border border-slate-200 transition flex items-center justify-center">
              <ShoppingCart className="w-4 h-4 text-slate-600" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-purple-600 text-white font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                  {totalCartCount}
                </span>
              )}
            </Link>

            <div className="p-3 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-2xl border border-slate-200 transition cursor-pointer relative">
              <Bell className="w-4 h-4 text-slate-600" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-purple-600 rounded-full animate-ping"></span>
            </div>

            <Link to="/settings" className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <img src={user?.avatar || "https://randomuser.me/api/portraits/women/44.jpg"} alt="Avatar" className="w-9 h-9 rounded-full object-cover border border-purple-300" />
            </Link>
          </div>
        </header>

        {/* Mobile Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden bg-slate-900/40 backdrop-blur-sm">
            <div className="w-80 bg-white h-full shadow-2xl flex flex-col p-4 space-y-2 overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-purple-600 rounded-xl flex items-center justify-center text-white font-black">SC</div>
                  <span className="font-black text-slate-900">StudentCare</span>
                </div>
                <button onClick={() => setSidebarOpen(false)} className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition ${isActive ? 'bg-purple-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}>
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
            <div className="flex-1" onClick={() => setSidebarOpen(false)}></div>
          </div>
        )}

        <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">
          <Outlet />
        </main>

        <AIChatDrawer />
      </div>
    </div>
  );
}