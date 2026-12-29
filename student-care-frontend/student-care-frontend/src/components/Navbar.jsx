import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Sparkles, Briefcase, Stethoscope, ShoppingBag, BookOpen, 
  TrendingUp, ShieldCheck, Zap, Calendar, Calculator, Utensils, 
  Award, Library, CreditCard, Key, Activity, Terminal, 
  FileCheck, Coins, UserCheck, HeartPulse, Leaf, Package, Search, Menu, X, Home, Sun, Moon
} from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Dark / Light Mode State sync with Dashboard
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('dash_theme');
    return saved !== null ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    // Listen for theme changes or sync with localStorage
    const handleStorageChange = () => {
      const saved = localStorage.getItem('dash_theme');
      if (saved !== null) {
        setDarkMode(JSON.parse(saved));
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const toggleTheme = () => {
    const newTheme = !darkMode;
    setDarkMode(newTheme);
    localStorage.setItem('dash_theme', JSON.stringify(newTheme));
    
    if (newTheme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    // Trigger custom event so other components or windows update instantly
    window.dispatchEvent(new Event('storage'));
  };

  // Saare 26 modules ki list unke routes aur icons ke sath
  const navItems = [
    { title: "Dashboard Home", path: "/", icon: <Home className="w-4 h-4 text-emerald-400" /> },
    { title: "Blockchain Credential", path: "/credential-locker", icon: <FileCheck className="w-4 h-4 text-cyan-400" /> },
    { title: "Scholarship Hub", path: "/scholarship-hub", icon: <Coins className="w-4 h-4 text-yellow-400" /> },
    { title: "AI Study-Buddy", path: "/study-buddy", icon: <UserCheck className="w-4 h-4 text-pink-400" /> },
    { title: "P2P Co-Shopping", path: "/co-shopping", icon: <ShoppingBag className="w-4 h-4 text-indigo-400" /> },
    { title: "AI Auto-Negotiator", path: "/auto-negotiator", icon: <Sparkles className="w-4 h-4 text-amber-400" /> },
    { title: "ZKP Privacy Verify", path: "/zkp-verify", icon: <ShieldCheck className="w-4 h-4 text-teal-400" /> },
    { title: "0ms Predictive Pre-Fetch", path: "/predictive-prefetch", icon: <Zap className="w-4 h-4 text-emerald-400" /> },
    { title: "Placement & Career", path: "/placements", icon: <Briefcase className="w-4 h-4 text-indigo-400" /> },
    { title: "Medical & OPD Wing", path: "/medical", icon: <Stethoscope className="w-4 h-4 text-emerald-400" /> },
    { title: "Hostel Gate Pass", path: "/gate-pass", icon: <Key className="w-4 h-4 text-blue-400" /> },
    { title: "Official Campus Store", path: "/store", icon: <ShoppingBag className="w-4 h-4 text-amber-400" /> },
    { title: "Academic Vault & PYQs", path: "/study-material", icon: <BookOpen className="w-4 h-4 text-purple-400" /> },
    { title: "Smart Attendance", path: "/attendance", icon: <Calendar className="w-4 h-4 text-cyan-400" /> },
    { title: "SGPA / CGPA Calculator", path: "/gpa", icon: <Calculator className="w-4 h-4 text-rose-400" /> },
    { title: "Hostel Mess Menu", path: "/mess", icon: <Utensils className="w-4 h-4 text-orange-400" /> },
    { title: "Campus Event Radar", path: "/events", icon: <Award className="w-4 h-4 text-yellow-400" /> },
    { title: "Digital Central Library", path: "/library", icon: <Library className="w-4 h-4 text-teal-400" /> },
    { title: "Fee & Dues Portal", path: "/fees", icon: <CreditCard className="w-4 h-4 text-emerald-400" /> },
    { title: "Alumni Network", path: "/alumni", icon: <Sparkles className="w-4 h-4 text-pink-400" /> },
    { title: "AI Code Reviewer", path: "/ai-code-reviewer", icon: <Terminal className="w-4 h-4 text-emerald-400" /> },
    { title: "Hostel Laundry Hub", path: "/laundry-tracker", icon: <Zap className="w-4 h-4 text-yellow-400" /> },
    { title: "Mental Wellness", path: "/wellness-circle", icon: <HeartPulse className="w-4 h-4 text-rose-400" /> },
    { title: "Green Campus", path: "/green-campus", icon: <Leaf className="w-4 h-4 text-emerald-400" /> },
    { title: "Smart Locker", path: "/smart-locker", icon: <Package className="w-4 h-4 text-blue-400" /> },
    { title: "AI Lost & Found", path: "/lost-found", icon: <Search className="w-4 h-4 text-amber-400" /> },
    { title: "Startup Micro-Gigs", path: "/micro-gigs", icon: <Coins className="w-4 h-4 text-purple-400" /> }
  ];

  return (
    <>
      {/* Top Navbar Header for Mobile & Desktop */}
      <nav className={`px-4 py-3 sticky top-0 z-50 flex items-center justify-between border-b shadow-md transition-colors duration-300 ${
        darkMode ? 'bg-[#202024] border-zinc-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
      }`}>
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-sm">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-black tracking-wide">StudentCare <span className="text-emerald-400">Global</span></h1>
            <p className={`text-[10px] font-bold uppercase ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>27 Modules Connected</p>
          </div>
        </div>

        {/* Right Side Actions: Theme Toggle & Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <button 
            onClick={toggleTheme}
            className={`p-2.5 rounded-xl border transition shadow-sm flex items-center justify-center ${
              darkMode 
                ? 'bg-zinc-800 border-zinc-700 text-yellow-400 hover:bg-zinc-700' 
                : 'bg-zinc-100 border-zinc-200 text-slate-700 hover:bg-zinc-200'
            }`}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2.5 rounded-xl border transition shadow-sm ${
              darkMode ? 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:text-white' : 'bg-zinc-100 border-zinc-200 text-zinc-700 hover:text-zinc-900'
            }`}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Responsive Sidebar / Drawer */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 border-r transform transition-transform duration-300 ease-in-out overflow-y-auto pt-20 pb-6 px-4 space-y-1.5 shadow-2xl ${
        darkMode ? 'bg-[#18181b] border-zinc-800 text-zinc-100' : 'bg-white border-zinc-200 text-zinc-900'
      } ${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        <p className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500 px-3 pb-2">Navigation Modules</p>
        
        {navItems.map((item, idx) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={idx}
              onClick={() => {
                navigate(item.path);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition text-left ${
                isActive 
                  ? 'bg-emerald-500 text-black shadow-lg font-black' 
                  : darkMode 
                    ? 'text-zinc-400 hover:bg-[#202024] hover:text-zinc-100' 
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
              }`}
            >
              <span className={isActive ? 'text-black' : ''}>{item.icon}</span>
              <span className="truncate">{item.title}</span>
            </button>
          );
        })}
      </aside>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)} 
          className="fixed inset-0 bg-black/60 z-30 md:hidden backdrop-blur-sm"
        ></div>
      )}
    </>
  );
}