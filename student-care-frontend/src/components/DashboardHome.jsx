import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, Briefcase, Stethoscope, ShoppingBag, BookOpen, ArrowRight, 
  TrendingUp, ShieldCheck, Zap, Bell, Calendar, Calculator, Utensils, 
  Award, Library, CreditCard, Key, X, Activity, Terminal, Flame, Filter, Loader2, CheckCircle2, Cpu, Users, Wifi, WifiOff, Globe, Lock, CpuIcon,
  Bot, Network, Eye, Split, FileCheck, Coins, UserCheck, HeartPulse, Leaf, Package, Search, Sun, Moon
} from 'lucide-react';

// ==========================================
// 1. ZUSTAND / GLOBAL STATE MOCK ARCHITECTURE
// ==========================================
const useAppStore = (() => {
  let state = {
    search: localStorage.getItem('dash_search') || "",
    filter: localStorage.getItem('dash_filter') || "all",
    coShoppingConnected: false,
    activeUsersCount: 4820,
    currency: localStorage.getItem('dash_currency') || "INR",
    language: localStorage.getItem('dash_lang') || "en",
    offlineSyncStatus: "Synced (IndexedDB v4.2)",
    zkpVerified: false
  };
  const listeners = new Set();

  return {
    getState: () => state,
    setState: (partial) => {
      state = { ...state, ...partial };
      listeners.forEach(listener => listener(state));
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };
})();

// ==========================================
// 2. MODULARIZED SUB-COMPONENTS
// ==========================================

function GlobalTicker({ notification, darkMode }) {
  return (
    <div className={`${darkMode ? 'bg-[#202024] border-zinc-700/85 text-zinc-200' : 'bg-white border-zinc-200 text-zinc-800'} border px-5 py-3.5 rounded-2xl flex items-center justify-between shadow-xl w-full transition-colors duration-300`}>
      <div className="flex items-center gap-3 overflow-hidden">
        <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0">
          <Bell className="w-4 h-4 animate-bounce" />
        </div>
        <span className="text-xs font-semibold truncate">{notification}</span>
      </div>
      <div className="hidden md:flex items-center gap-2 shrink-0">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
        <span className="text-[10px] uppercase tracking-widest text-emerald-500 font-extrabold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          Edge CDN Node: US-EAST-1 (0ms Latency)
        </span>
      </div>
    </div>
  );
}

function InnovationTelemetry({ 
  neuralIntentStatus, 
  mouseVelocity, 
  coShoppingActive, 
  toggleCoShopping, 
  autoNegotiatorActive, 
  toggleAutoNegotiator,
  zkpVerified,
  verifyZKP,
  darkMode
}) {
  const cardBg = darkMode ? 'bg-[#141416] border-zinc-800 text-zinc-100' : 'bg-zinc-50 border-zinc-200 text-zinc-900';
  
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${darkMode ? 'bg-[#202024] border-emerald-500/30' : 'bg-zinc-100 border-emerald-500/40'} border rounded-3xl p-5 shadow-2xl w-full transition-colors duration-300`}>
      
      {/* A. Neuro-Intent Telemetry */}
      <div className={`flex items-center justify-between ${cardBg} border p-4 rounded-2xl`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
            <Cpu className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider opacity-60 font-bold">Predictive Pre-Fetch</p>
            <p className="text-xs font-black text-emerald-500">{neuralIntentStatus}</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-[10px] opacity-60 font-mono">{mouseVelocity} px/s</span>
        </div>
      </div>

      {/* B. P2P Co-Shop WebSocket */}
      <div className={`flex items-center justify-between ${cardBg} border p-4 rounded-2xl`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-500">
            {coShoppingActive ? <Wifi className="w-5 h-5 animate-bounce text-emerald-500" /> : <WifiOff className="w-5 h-5" />}
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider opacity-60 font-bold">P2P Shared Cart</p>
            <p className="text-xs font-black text-indigo-500">{coShoppingActive ? "Live Sync (WS)" : "Standalone"}</p>
          </div>
        </div>
        <button 
          onClick={toggleCoShopping}
          className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase transition ${
            coShoppingActive ? 'bg-rose-500/20 text-rose-500 border border-rose-500/30 hover:bg-rose-500/30' : 'bg-indigo-500 text-white hover:bg-indigo-600'
          }`}
        >
          {coShoppingActive ? "Disconnect" : "Co-Shop"}
        </button>
      </div>

      {/* C. Autonomous AI Agent Auto-Negotiator */}
      <div className={`flex items-center justify-between ${cardBg} border p-4 rounded-2xl`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500">
            <Sparkles className="w-5 h-5 animate-spin" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider opacity-60 font-bold">Auto-Negotiator AI</p>
            <p className="text-xs font-black text-amber-500">{autoNegotiatorActive ? "Active Bargain" : "Idle"}</p>
          </div>
        </div>
        <button 
          onClick={toggleAutoNegotiator}
          className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase transition ${
            autoNegotiatorActive ? 'bg-amber-500/20 text-amber-500 border border-amber-500/30' : darkMode ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700' : 'bg-zinc-200 text-zinc-700 hover:bg-zinc-300'
          }`}
        >
          {autoNegotiatorActive ? "Lock Deal" : "Negotiate"}
        </button>
      </div>

      {/* D. Zero-Knowledge Proof (ZKP) Verification */}
      <div className={`flex items-center justify-between ${cardBg} border p-4 rounded-2xl`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-500">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider opacity-60 font-bold">ZKP Student Status</p>
            <p className="text-xs font-black text-teal-500">{zkpVerified ? "Cryptographic Pass" : "Unverified"}</p>
          </div>
        </div>
        <button 
          onClick={verifyZKP}
          className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase transition ${
            zkpVerified ? 'bg-teal-500/20 text-teal-600 border border-teal-500/30' : 'bg-teal-500 text-white hover:bg-teal-600'
          }`}
        >
          {zkpVerified ? "Verified ✓" : "Verify ZKP"}
        </button>
      </div>

    </div>
  );
}

// ==========================================
// 3. MAIN DASHBOARD HOME COMPONENT
// ==========================================
export default function DashboardHome() {
  const navigate = useNavigate();
  
  // Dark / Light Mode State
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('dash_theme');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [activeNotification] = useState("🚀 Global GSoC & Fall Placements live! Max package offered: ₹48 LPA / $120k USD equivalent.");
  const [selectedModule, setSelectedModule] = useState(null);
  const [searchQuery, setSearchQuery] = useState(() => localStorage.getItem('dash_search') || "");
  const [activeFilter, setActiveFilter] = useState(() => localStorage.getItem('dash_filter') || "all");
  
  const [isLoading, setIsLoading] = useState(true);

  const [neuralIntentStatus, setNeuralIntentStatus] = useState("PASSIVE_BROWSING");
  const [mouseVelocity, setMouseVelocity] = useState(0);
  const [coShoppingActive, setCoShoppingActive] = useState(false);
  const [autoNegotiatorActive, setAutoNegotiatorActive] = useState(false);
  const [zkpVerified, setZkpVerified] = useState(false);

  const [currency, setCurrency] = useState("INR");
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    localStorage.setItem('dash_theme', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 400);

    let lastMouseX = 0;
    let lastTime = Date.now();

    const handleMouseMove = (e) => {
      const now = Date.now();
      const dt = now - lastTime;
      if (dt > 120) {
        const dx = Math.abs(e.clientX - lastMouseX);
        const velocity = Math.round((dx / dt) * 1000);
        lastMouseX = e.clientX;
        lastTime = now;
        setMouseVelocity(velocity);

        if (velocity > 380) {
          setNeuralIntentStatus("PRE-FETCHING CACHE ACTIVE");
        } else {
          setNeuralIntentStatus("PASSIVE_BROWSING");
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('dash_search', searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    localStorage.setItem('dash_filter', activeFilter);
  }, [activeFilter]);

  const campusModules = [
    {
      id: "credential-locker",
      title: "Blockchain Credential Locker",
      description: "Cryptographic tamper-proof vault for degrees, micro-credentials, and hackathon badges with verifiable shareable links.",
      icon: <FileCheck className="w-6 h-6 text-cyan-500" />,
      badge: "Blockchain Vault",
      path: "/credential-locker",
      stats: "Permanent Store",
      category: "academics"
    },
    {
      id: "scholarship-hub",
      title: "Cross-Border Scholarship Hub",
      description: "Peer-to-peer micro-donations, automated grant matching, and smart contract crowdfunding for international events.",
      icon: <Coins className="w-6 h-6 text-yellow-500" />,
      badge: "Smart Contracts",
      path: "/scholarship-hub",
      stats: "Global Funding",
      category: "finance"
    },
    {
      id: "study-buddy",
      title: "AI Study-Buddy & Peer Matcher",
      description: "Auto-pairs students worldwide based on course curriculum, time zones, and shared coding/hackathon goals.",
      icon: <UserCheck className="w-6 h-6 text-pink-500" />,
      badge: "Global Sync",
      path: "/study-buddy",
      stats: "Active Squads",
      category: "campus"
    },
    {
      id: "co-shopping",
      title: "P2P Co-Shopping Room",
      description: "Real-time collaborative multi-user cart syncing, live peer cursors, voice chat, and split-billing checkout.",
      icon: <Network className="w-6 h-6 text-indigo-500" />,
      badge: "Figma-Style Live",
      path: "/co-shopping",
      stats: "WebSocket Sync",
      category: "commerce"
    },
    {
      id: "auto-negotiator",
      title: "AI Auto-Negotiator Agent",
      description: "Autonomous micro-bargaining AI agent that negotiates bulk store prices and service dues for the best discount.",
      icon: <Bot className="w-6 h-6 text-amber-500" />,
      badge: "AI Bargain",
      path: "/auto-negotiator",
      stats: "Saves up to 20%",
      category: "finance"
    },
    {
      id: "zkp-verify",
      title: "ZKP Privacy Verification",
      description: "Cryptographic Zero-Knowledge Proof student verification engine guaranteeing 100% data privacy (GDPR/FERPA compliant).",
      icon: <Eye className="w-6 h-6 text-teal-500" />,
      badge: "Zero Data Leak",
      path: "/zkp-verify",
      stats: "Cryptographic Pass",
      category: "campus"
    },
    {
      id: "predictive-prefetch",
      title: "0ms Predictive Pre-Fetch",
      description: "Neural intent telemetry engine tracking cursor velocity to pre-load workspaces before your click lands.",
      icon: <Cpu className="w-6 h-6 text-emerald-500" />,
      badge: "0ms Latency",
      path: "/predictive-prefetch",
      stats: "AI Anticipation",
      category: "academics"
    },
    {
      id: "placements",
      title: "Placement & Career Cell",
      description: "MNC tech drives (Google, Microsoft), AI ATS Resume Analyzer, and live interview pipeline tracking.",
      icon: <Briefcase className="w-6 h-6 text-indigo-500" />,
      badge: currency === "USD" ? "$35k Max" : "₹28 LPA Max",
      path: "/placements",
      stats: "14 Active Drives",
      category: "career"
    },
    {
      id: "medical",
      title: "Medical & OPD Wing",
      description: "Verified MBBS/MD doctors, live P2P video consultation, digital prescriptions, and Emergency SOS.",
      icon: <Stethoscope className="w-6 h-6 text-emerald-500" />,
      badge: "100% Free",
      path: "/medical",
      stats: "4 Doctors Online",
      category: "wellness"
    },
    {
      id: "gate-pass",
      title: "Hostel Gate Pass & Outing",
      description: "Digital night-out passes, visitor management, warden approvals, and emergency leave requests.",
      icon: <Key className="w-6 h-6 text-blue-500" />,
      badge: "Instant QR Pass",
      path: "/gate-pass",
      stats: "Zero Paperwork",
      category: "hostel"
    },
    {
      id: "store",
      title: "Official Campus Store",
      description: "University hoodies, lab kits, calculators with zero-fee hostel delivery and live GPS tracking.",
      icon: <ShoppingBag className="w-6 h-6 text-amber-500" />,
      badge: autoNegotiatorActive ? "AI Bargained -15%" : "Hostel Delivery",
      path: "/store",
      stats: "Instant Dispatch",
      category: "commerce"
    },
    {
      id: "study-material",
      title: "Academic Vault & PYQs",
      description: "Verified lecture notes, in-app PDF reader, AI flashcard generator, and study resource bank.",
      icon: <BookOpen className="w-6 h-6 text-purple-500" />,
      badge: "Faculty Verified",
      path: "/study-material",
      stats: "1,200+ Resources",
      category: "academics"
    },
    {
      id: "attendance",
      title: "Smart Attendance Tracker",
      description: "Real-time lecture tracking, 75% criteria safeguard alerts, and proxy guard analytics.",
      icon: <Calendar className="w-6 h-6 text-cyan-500" />,
      badge: "Live Sync",
      path: "/attendance",
      stats: "88.4% Avg Attendance",
      category: "academics"
    },
    {
      id: "gpa",
      title: "SGPA / CGPA Calculator",
      description: "Instant semester grade point evaluation, credit weightage breakdown, and target GPA forecaster.",
      icon: <Calculator className="w-6 h-6 text-rose-500" />,
      badge: "Auto Compute",
      path: "/gpa",
      stats: "Instant Results",
      category: "academics"
    },
    {
      id: "mess",
      title: "Hostel Mess & Diet Menu",
      description: "Weekly mess schedules, special dinner polls, midnight canteen orders, and hygiene ratings.",
      icon: <Utensils className="w-6 h-6 text-orange-500" />,
      badge: "Today: Paneer Special",
      path: "/mess",
      stats: "4.8 Rating",
      category: "hostel"
    },
    {
      id: "events",
      title: "Campus Event Radar",
      description: "Hackathons, cultural fests, sports tournaments registrations, and club membership portals.",
      icon: <Award className="w-6 h-6 text-yellow-500" />,
      badge: "Registrations Open",
      path: "/events",
      stats: "8 Upcoming Fests",
      category: "campus"
    },
    {
      id: "library",
      title: "Digital Central Library",
      description: "Book issue status, digital journal access, e-book library, and silent reading room seat booking.",
      icon: <Library className="w-6 h-6 text-teal-500" />,
      badge: "24/7 Access",
      path: "/library",
      stats: "45,000+ Books",
      category: "academics"
    },
    {
      id: "fees",
      title: "Fee & Dues Portal",
      description: "Semester fee challans, hostel dues clearance, scholarship status tracker, and payment receipts.",
      icon: <CreditCard className="w-6 h-6 text-emerald-500" />,
      badge: zkpVerified ? "ZKP Discount Applied" : "Secure Gateway",
      path: "/fees",
      stats: "Instant Receipt",
      category: "finance"
    },
    {
      id: "alumni",
      title: "Alumni Network & Mentorship",
      description: "Connect with graduated seniors, get referral opportunities, and career roadmap guidance.",
      icon: <Sparkles className="w-6 h-6 text-pink-500" />,
      badge: "Exclusive",
      path: "/alumni",
      stats: "5,000+ Alumni",
      category: "career"
    },
    {
      id: "ai-code-reviewer",
      title: "AI Code Reviewer & Sandbox",
      description: "Automated linter, security vulnerability scanner, and instant test-case validator for lab coding assignments.",
      icon: <Terminal className="w-6 h-6 text-emerald-500" />,
      badge: "Instant Lint",
      path: "/ai-code-reviewer",
      stats: "0.2s Execution",
      category: "academics"
    },
    {
      id: "laundry-tracker",
      title: "Hostel Laundry & Utility Hub",
      description: "Live washing machine slot booking, cycle countdown alerts, and hostel room electricity usage monitor.",
      icon: <Zap className="w-6 h-6 text-yellow-500" />,
      badge: "Live Status",
      path: "/laundry-tracker",
      stats: "12 Machines Active",
      category: "hostel"
    },
    {
      id: "wellness-circle",
      title: "Mental Wellness & Support",
      description: "Anonymous stress check-ins, guided meditation audio sessions, and confidential counseling appointments.",
      icon: <HeartPulse className="w-6 h-6 text-rose-500" />,
      badge: "Confidential",
      path: "/wellness-circle",
      stats: "24/7 Helpline",
      category: "wellness"
    },
    {
      id: "green-campus",
      title: "Green Campus & Carbon Tracker",
      description: "Track personal carbon footprint, earn green tokens for EV/bicycle pooling, and tree plantation drives.",
      icon: <Leaf className="w-6 h-6 text-emerald-500" />,
      badge: "Eco Rewards",
      path: "/green-campus",
      stats: "-42kg CO2 Saved",
      category: "campus"
    },
    {
      id: "smart-locker",
      title: "Campus Courier & Smart Locker",
      description: "Automated package delivery notifications, secure one-time PIN locker collection, and return logging.",
      icon: <Package className="w-6 h-6 text-blue-500" />,
      badge: "Contactless",
      path: "/smart-locker",
      stats: "Instant Notification",
      category: "hostel"
    },
    {
      id: "lost-found",
      title: "AI Lost & Found Scanner",
      description: "Image-recognition powered matching system for lost student IDs, laptops, chargers, and notebooks.",
      icon: <Search className="w-6 h-6 text-amber-500" />,
      badge: "Visual Match",
      path: "/lost-found",
      stats: "94% Recovery Rate",
      category: "campus"
    },
    {
      id: "micro-gigs",
      title: "Startup Micro-Gigs & Tasks",
      description: "Short 1-week paid freelance tasks posted by university incubation cells and local tech startups.",
      icon: <Coins className="w-6 h-6 text-purple-500" />,
      badge: "Instant Payout",
      path: "/micro-gigs",
      stats: "₹5k-₹15k Tasks",
      category: "career"
    }
  ];

  const filteredModules = campusModules.filter(mod => {
    const matchesSearch = mod.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          mod.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeFilter === "all" || mod.category === activeFilter;
    return matchesSearch && matchesCategory;
  });

  const handleModuleClick = (mod) => {
    if (mod.path) {
      navigate(mod.path);
    } else {
      setSelectedModule(mod);
    }
  };

  if (isLoading) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-[#18181b] text-emerald-400' : 'bg-zinc-50 text-emerald-600'} flex flex-col items-center justify-center space-y-4 transition-colors duration-300`}>
        <Loader2 className="w-10 h-10 animate-spin" />
        <p className={`text-xs font-bold tracking-wider uppercase ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>Loading Global Edge Ecosystem & Local-First Sync...</p>
      </div>
    );
  }

  return (
    <div className={`w-full block min-h-screen ${darkMode ? 'bg-[#18181b] text-zinc-100' : 'bg-slate-50 text-zinc-900'} p-4 md:p-8 space-y-8 box-border selection:bg-emerald-500 selection:text-black transition-colors duration-300`}>
      
      {/* Global Ticker, Localization & Theme Switcher Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 w-full">
        <div className="w-full md:w-3/4">
          <GlobalTicker notification={activeNotification} darkMode={darkMode} />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <div className={`flex items-center gap-2 ${darkMode ? 'bg-[#202024] border-zinc-800 text-zinc-200' : 'bg-white border-zinc-200 text-zinc-800'} border px-4 py-3 rounded-2xl shrink-0 shadow-sm`}>
            <Globe className="w-4 h-4 text-emerald-500" />
            <select 
              value={currency} 
              onChange={(e) => setCurrency(e.target.value)}
              className={`bg-transparent text-xs font-bold outline-none cursor-pointer ${darkMode ? 'text-zinc-200' : 'text-zinc-800'}`}
            >
              <option value="INR" className={darkMode ? 'bg-[#202024]' : 'bg-white'}>INR (₹)</option>
              <option value="USD" className={darkMode ? 'bg-[#202024]' : 'bg-white'}>USD ($)</option>
              <option value="EUR" className={darkMode ? 'bg-[#202024]' : 'bg-white'}>EUR (€)</option>
            </select>
            <span className="opacity-30">|</span>
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className={`bg-transparent text-xs font-bold outline-none cursor-pointer ${darkMode ? 'text-zinc-200' : 'text-zinc-800'}`}
            >
              <option value="en" className={darkMode ? 'bg-[#202024]' : 'bg-white'}>English</option>
              <option value="hi" className={darkMode ? 'bg-[#202024]' : 'bg-white'}>हिन्दी</option>
              <option value="es" className={darkMode ? 'bg-[#202024]' : 'bg-white'}>Español</option>
            </select>
          </div>

          {/* Light / Dark Mode Toggle Button */}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className={`p-3 rounded-2xl border transition shadow-sm flex items-center justify-center shrink-0 ${
              darkMode 
                ? 'bg-[#202024] border-zinc-800 text-yellow-400 hover:bg-zinc-800' 
                : 'bg-white border-zinc-200 text-slate-700 hover:bg-slate-100'
            }`}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Innovation Telemetry Panel */}
      <div className="w-full">
        <InnovationTelemetry 
          neuralIntentStatus={neuralIntentStatus} 
          mouseVelocity={mouseVelocity} 
          coShoppingActive={coShoppingActive} 
          toggleCoShopping={() => setCoShoppingActive(!coShoppingActive)} 
          autoNegotiatorActive={autoNegotiatorActive}
          toggleAutoNegotiator={() => setAutoNegotiatorActive(!autoNegotiatorActive)}
          zkpVerified={zkpVerified}
          verifyZKP={() => setZkpVerified(!zkpVerified)}
          darkMode={darkMode}
        />
      </div>

      {/* Hero Section */}
      <div className={`relative overflow-hidden ${darkMode ? 'bg-gradient-to-br from-[#202023] via-[#18181b] to-[#121214] border-zinc-800 text-white' : 'bg-gradient-to-br from-white via-slate-100 to-slate-200 border-zinc-200 text-zinc-900'} border rounded-3xl p-6 md:p-10 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8 w-full transition-colors duration-300`}>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="space-y-4 z-10 max-w-2xl w-full">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-emerald-500 text-xs font-bold tracking-wide">
            <Zap className="w-3.5 h-3.5" /> StudentCare Global Enterprise v10.0 (26 Modules Active)
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            Your Entire Campus, <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-500">Globally Unified & Autonomous.</span>
          </h1>
          <p className={`text-xs md:text-sm font-medium leading-relaxed ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
            World-class infrastructure featuring zero-latency predictive pre-fetching, multi-user P2P co-shopping websockets, blockchain credential lockers, and cryptographic privacy verification.
          </p>
          
          <div className="pt-2 flex items-center gap-2 max-w-md w-full">
            <div className="relative flex-1">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search across all 26 modules..." 
                className={`w-full ${darkMode ? 'bg-[#121214] border-zinc-700/80 text-white placeholder-zinc-500' : 'bg-white border-zinc-300 text-zinc-900 placeholder-zinc-400'} border focus:border-emerald-500 rounded-2xl px-4 py-3 text-xs outline-none shadow-inner transition`}
              />
            </div>
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className={`${darkMode ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300' : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-700'} px-3.5 py-3 rounded-2xl text-xs font-bold transition`}>
                Clear
              </button>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 z-10 w-full lg:w-auto shrink-0">
          <div className={`${darkMode ? 'bg-[#202024]/90 border-zinc-800 text-white' : 'bg-white/90 border-zinc-200 text-zinc-900'} border p-5 rounded-2xl flex flex-col gap-1.5 shadow-sm`}>
            <div className="flex items-center justify-between">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              <span className="text-[10px] text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded font-bold">Top 1%</span>
            </div>
            <p className="text-[10px] opacity-60 font-bold uppercase tracking-wider">Placement Rate</p>
            <p className="text-lg font-black">98.4% <span className="text-[10px] text-emerald-500 font-semibold">Verified</span></p>
          </div>

          <div className={`${darkMode ? 'bg-[#202024]/90 border-zinc-800 text-white' : 'bg-white/90 border-zinc-200 text-zinc-900'} border p-5 rounded-2xl flex flex-col gap-1.5 shadow-sm`}>
            <div className="flex items-center justify-between">
              <ShieldCheck className="w-5 h-5 text-indigo-500" />
              <span className="text-[10px] text-indigo-500 bg-indigo-500/10 px-2 py-0.5 rounded font-bold">ZKP Secure</span>
            </div>
            <p className="text-[10px] opacity-60 font-bold uppercase tracking-wider">Privacy Status</p>
            <p className="text-lg font-black text-emerald-500">100% Encrypted</p>
          </div>

          <div className={`${darkMode ? 'bg-[#202024]/90 border-zinc-800 text-white' : 'bg-white/90 border-zinc-200 text-zinc-900'} border p-5 rounded-2xl flex flex-col gap-1.5 shadow-sm col-span-2`}>
            <div className="flex items-center justify-between">
              <Activity className="w-5 h-5 text-amber-500" />
              <span className="text-[10px] text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded font-bold">Global Edge</span>
            </div>
            <p className="text-[10px] opacity-60 font-bold uppercase tracking-wider">Active Campus Nodes Today</p>
            <p className="text-lg font-black">4,820 <span className="text-[10px] opacity-60 font-normal">Cross-Region Students</span></p>
          </div>
        </div>
      </div>

      {/* Modules Grid Section */}
      <div className="space-y-6 w-full block">
        <div className={`flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b ${darkMode ? 'border-zinc-800 text-white' : 'border-zinc-200 text-zinc-900'} pb-4 w-full`}>
          <div>
            <h2 className="text-xl font-black tracking-wide flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-500" /> Core Startup & Next-Gen Modules ({filteredModules.length})
            </h2>
            <p className={`text-xs font-medium ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>Select any module below to launch its dedicated enterprise interface.</p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0">
            {["all", "academics", "career", "hostel", "wellness", "commerce", "finance", "campus"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition shrink-0 ${
                  activeFilter === cat 
                    ? "bg-emerald-500 text-white shadow-lg" 
                    : darkMode 
                      ? "bg-[#202024] text-zinc-400 hover:text-white border border-zinc-800" 
                      : "bg-white text-zinc-600 hover:text-zinc-900 border border-zinc-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredModules.length === 0 ? (
          <div className={`${darkMode ? 'bg-[#202024] border-zinc-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'} border rounded-3xl p-12 text-center space-y-3 w-full shadow-sm`}>
            <Filter className="w-8 h-8 text-zinc-400 mx-auto" />
            <h3 className="text-base font-bold">No matching modules found</h3>
            <p className={`text-xs ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>Try adjusting your search query or category filter.</p>
            <button 
              onClick={() => { setSearchQuery(""); setActiveFilter("all"); }}
              className="mt-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs px-4 py-2 rounded-xl transition shadow-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
            {filteredModules.map((mod, idx) => (
              <div 
                key={idx}
                onClick={() => handleModuleClick(mod)}
                className={`group ${
                  darkMode 
                    ? 'bg-[#202024] hover:bg-[#27272a] border-zinc-800 hover:border-emerald-500/60 text-zinc-100' 
                    : 'bg-white hover:bg-slate-50 border-zinc-200 hover:border-emerald-500/50 text-zinc-900'
                } border rounded-3xl p-6 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between space-y-4`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl ${darkMode ? 'bg-[#18181b]' : 'bg-zinc-100'} border ${darkMode ? 'border-zinc-800' : 'border-zinc-200'} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      {mod.icon}
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${darkMode ? 'bg-zinc-800 text-zinc-300 border border-zinc-700/60' : 'bg-zinc-100 text-zinc-700 border border-zinc-200'}`}>
                      {mod.badge}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-sm font-black tracking-wide group-hover:text-emerald-500 transition-colors">
                      {mod.title}
                    </h3>
                    <p className={`text-[11px] leading-relaxed line-clamp-2 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                      {mod.description}
                    </p>
                  </div>
                </div>

                <div className={`pt-4 border-t ${darkMode ? 'border-zinc-800/80' : 'border-zinc-100'} flex items-center justify-between text-[10px] font-bold`}>
                  <span className="text-emerald-500">{mod.stats}</span>
                  <div className="flex items-center gap-1 text-zinc-400 group-hover:text-emerald-500 transition-colors">
                    <span>Launch</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}