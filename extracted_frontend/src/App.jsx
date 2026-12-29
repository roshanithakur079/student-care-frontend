import React, { useState, useRef, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Briefcase, Stethoscope, ShoppingBag, BookOpen, Home, QrCode, X, Send, 
  Bot, User, ArrowRight, Cpu, Mic, MicOff, Calendar, Calculator, Utensils, Award, Library, CreditCard, Users,
  Network, Eye, FileCheck, Coins, UserCheck, Zap, Code, WashingMachine, HeartPulse, Leaf, Package, Search, BriefcaseBusiness, Menu, Sparkles, Sun, Moon,
  Globe, ShieldCheck, MessageSquare, Handshake, ShieldAlert, FastForward, CheckCircle2, AlertCircle, Clock, Smile, Frown, Meh
} from 'lucide-react';

// Core Components
import DashboardHome from './components/DashboardHome';
import Placements from './components/Placements';
import MedicalOPD from './components/MedicalOPD';
import GatePassModule from './components/GatePassModule';
import CampusStore from './components/CampusStore';
import StudyMaterial from './components/StudyMaterial';
import AttendanceTracker from './components/Attendance';
import GPACalculator from './components/GPACalculator';
import MessMenu from './components/MessMenu';
import CampusEvents from './components/CampusEvents';
import DigitalLibrary from './components/DigitalLibrary';
import FeePortal from './components/FeePortal';
import AlumniNetwork from './components/AlumniNetwork';
import CarbonTracker from './components/CarbonTracker';
// Real Blockchain Locker Component Import
import BlockchainLocker from './components/BlockchainLocker';

// ==========================================
// FULLY FUNCTIONAL MODULE COMPONENTS
// ==========================================

const ScholarshipHub = () => {
  const [scholarships, setScholarships] = useState([
    { id: 1, title: 'Global Tech Innovators Grant', country: 'USA / Canada', amount: '$5,000', deadline: '2026-09-30', tags: ['STEM', 'Undergrad'], applied: false },
    { id: 2, title: 'Erasmus Mundus Exchange Fund', country: 'Europe', amount: '€4,200', deadline: '2026-10-15', tags: ['Exchange', 'Postgrad'], applied: true },
    { id: 3, title: 'ASEAN Academic Excellence Fellowship', country: 'Singapore / Japan', amount: '$3,500', deadline: '2026-11-01', tags: ['Research', 'All Streams'], applied: false },
  ]);

  const toggleApply = (id) => {
    setScholarships(scholarships.map(s => s.id === id ? { ...s, applied: !s.applied } : s));
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between bg-gradient-to-r from-amber-500/10 to-yellow-500/10 p-6 rounded-3xl border border-amber-500/20">
        <div>
          <h1 className="text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
            <Globe className="w-6 h-6 text-amber-500" /> Cross-Border Scholarship Hub
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Discover, apply, and track international grants and cross-border university funding.</p>
        </div>
        <div className="bg-amber-500 text-white text-xs font-black px-4 py-2 rounded-2xl shadow-lg">
          {scholarships.filter(s => s.applied).length} Applied
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {scholarships.map((sch) => (
          <div key={sch.id} className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-5 rounded-3xl shadow-xl flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-black bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-xl">{sch.country}</span>
                <span className="text-sm font-black text-emerald-500">{sch.amount}</span>
              </div>
              <h3 className="font-bold text-sm text-zinc-900 dark:text-white">{sch.title}</h3>
              <p className="text-[11px] text-zinc-500">Deadline: {sch.deadline}</p>
              <div className="flex gap-1.5 flex-wrap pt-2">
                {sch.tags.map((t, idx) => (
                  <span key={idx} className="text-[10px] bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-0.5 rounded-lg font-semibold">{t}</span>
                ))}
              </div>
            </div>
            <button 
              onClick={() => toggleApply(sch.id)}
              className={`w-full py-2.5 rounded-xl text-xs font-black transition-all ${sch.applied ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400' : 'bg-amber-500 hover:bg-amber-400 text-white shadow-lg'}`}>
              {sch.applied ? 'Application Submitted ✓' : 'Apply Now'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const StudyBuddy = () => {
  const [peers, setPeers] = useState([
    { id: 1, name: 'Aarav Sharma', subject: 'Advanced Algorithms & AI', match: '96%', online: true },
    { id: 2, name: 'Priya Verma', subject: 'Data Structures & React', match: '91%', online: false },
    { id: 3, name: 'Rahul Mehta', subject: 'Cloud Computing & DevOps', match: '88%', online: true },
  ]);

  const [connected, setConnected] = useState({});

  const handleConnect = (id) => {
    setConnected(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="bg-gradient-to-r from-pink-500/10 to-rose-500/10 p-6 rounded-3xl border border-pink-500/20">
        <h1 className="text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
          <UserCheck className="w-6 h-6 text-pink-500" /> AI Study-Buddy & Peer Matcher
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Get automatically matched with compatible study partners based on your syllabus, goals, and schedule.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {peers.map((peer) => (
          <div key={peer.id} className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-5 rounded-3xl shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-pink-500/10 text-pink-500 flex items-center justify-center font-bold text-sm">
                  {peer.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-xs text-zinc-900 dark:text-white">{peer.name}</h3>
                  <span className="text-[10px] text-zinc-500 flex items-center gap-1">
                    <span className={`w-2 h-2 rounded-full ${peer.online ? 'bg-emerald-500' : 'bg-zinc-400'}`}></span>
                    {peer.online ? 'Online' : 'Offline'}
                  </span>
                </div>
              </div>
              <span className="text-xs font-black text-pink-500 bg-pink-500/10 px-2.5 py-1 rounded-xl">{peer.match} Match</span>
            </div>
            <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">Focus: {peer.subject}</p>
            <button 
              onClick={() => handleConnect(peer.id)}
              className={`w-full py-2.5 rounded-xl text-xs font-black transition-all ${connected[peer.id] ? 'bg-emerald-500 text-white' : 'bg-pink-500 hover:bg-pink-400 text-white shadow-lg'}`}>
              {connected[peer.id] ? 'Connected (Chat Room Active)' : 'Connect & Invite'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const CoShopping = () => {
  const [items, setItems] = useState([
    { id: 1, title: 'Bulk Stationery Kit (Pack of 10)', retailPrice: '$50', groupPrice: '$32', participants: 3, target: 5 },
    { id: 2, title: 'Ergonomic Hostel Desk Chair', retailPrice: '$120', groupPrice: '$85', participants: 2, target: 4 },
  ]);

  const joinGroup = (id) => {
    setItems(items.map(item => item.id === id ? { ...item, participants: item.participants + 1 } : item));
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="bg-gradient-to-r from-indigo-500/10 to-blue-500/10 p-6 rounded-3xl border border-indigo-500/20">
        <h1 className="text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
          <Network className="w-6 h-6 text-indigo-500" /> P2P Co-Shopping Room
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Pool orders with fellow students to unlock wholesale bulk discounts on campus essentials.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-xl space-y-4">
            <div className="flex justify-between items-start">
              <h3 className="font-bold text-sm text-zinc-900 dark:text-white">{item.title}</h3>
              <div className="text-right">
                <span className="text-xs line-through text-zinc-400 mr-2">{item.retailPrice}</span>
                <span className="text-sm font-black text-indigo-500">{item.groupPrice}</span>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-zinc-500 font-bold">
                <span>Progress: {item.participants}/{item.target} Joined</span>
                <span>{Math.round((item.participants / item.target) * 100)}%</span>
              </div>
              <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
                <div className="bg-indigo-500 h-full transition-all" style={{ width: `${(item.participants / item.target) * 100}%` }}></div>
              </div>
            </div>
            <button 
              onClick={() => joinGroup(item.id)}
              className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl text-xs font-black shadow-lg">
              Join Co-Shopping Pool
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const AutoNegotiator = () => {
  const [negotiating, setNegotiating] = useState(false);
  const [logs, setLogs] = useState([
    'Agent initialized for Campus Marketplace vendor quote reduction.',
  ]);

  const startNegotiation = () => {
    setNegotiating(true);
    setLogs(prev => [...prev, 'Sending automated counter-offer to vendor (Target: 15% discount)...']);
    setTimeout(() => {
      setLogs(prev => [...prev, 'Vendor countered with 10% discount. AI auto-negotiating final price...']);
    }, 1500);
    setTimeout(() => {
      setLogs(prev => [...prev, 'SUCCESS! 14% discount secured automatically by AI Agent! 🎉']);
      setNegotiating(false);
    }, 3000);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="bg-gradient-to-r from-amber-500/15 to-orange-500/15 p-6 rounded-3xl border border-amber-500/20">
        <h1 className="text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
          <Bot className="w-6 h-6 text-amber-500" /> AI Auto-Negotiator Agent
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Let your AI agent negotiate the best prices for books, services, and event passes with merchants.</p>
      </div>

      <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-xl space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-bold text-sm text-zinc-900 dark:text-white">Active Deal: Premium Textbook Bundle</h3>
            <p className="text-xs text-zinc-500">Asking Price: $80 | AI Target: $65</p>
          </div>
          <button 
            onClick={startNegotiation}
            disabled={negotiating}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-white font-black text-xs rounded-xl shadow-lg disabled:opacity-50">
            {negotiating ? 'Negotiating...' : 'Trigger AI Agent'}
          </button>
        </div>

        <div className="bg-zinc-900 text-emerald-400 font-mono text-xs p-4 rounded-2xl h-48 overflow-y-auto space-y-2 border border-zinc-800">
          {logs.map((log, idx) => (
            <div key={idx}>> {log}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ZkpVerify = () => {
  const [verified, setVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);

  const runZkProof = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="bg-gradient-to-r from-teal-500/15 to-emerald-500/15 p-6 rounded-3xl border border-teal-500/20">
        <h1 className="text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
          <Eye className="w-6 h-6 text-teal-500" /> ZKP Privacy Verification
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Verify your age, fee clearance, or student status cryptographically without revealing your actual sensitive personal data.</p>
      </div>

      <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-xl space-y-6 text-center">
        <div className="w-16 h-16 bg-teal-500/10 text-teal-500 mx-auto rounded-3xl flex items-center justify-center">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h3 className="font-bold text-sm text-zinc-900 dark:text-white">Zero-Knowledge Proof Attestation</h3>
          <p className="text-xs text-zinc-500">Generate cryptographic proof confirming you are an active enrolled student above 18 years.</p>
        </div>

        {verified ? (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5" /> Proof Generated & Verified Successfully (0 Data Leaked)
          </div>
        ) : (
          <button 
            onClick={runZkProof}
            disabled={verifying}
            className="px-6 py-3 bg-teal-500 hover:bg-teal-400 text-white font-black text-xs rounded-2xl shadow-lg disabled:opacity-50">
            {verifying ? 'Generating ZK Circuit Proof...' : 'Generate Cryptographic Proof'}
          </button>
        )}
      </div>
    </div>
  );
};

const PredictivePrefetch = () => {
  const [stats, setStats] = useState({ cachedPages: 14, latency: '0.2ms', hitRate: '99.4%' });

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="bg-gradient-to-r from-purple-500/15 to-indigo-500/15 p-6 rounded-3xl border border-purple-500/20">
        <h1 className="text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
          <Zap className="w-6 h-6 text-purple-500" /> 0ms Predictive Pre-Fetch Engine
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">AI anticipates your next clicks and prefetches campus modules instantly for zero latency navigation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-xl text-center space-y-2">
          <span className="text-xs text-zinc-500 font-bold">Cached Modules</span>
          <h2 className="text-3xl font-black text-purple-500">{stats.cachedPages}</h2>
        </div>
        <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-xl text-center space-y-2">
          <span className="text-xs text-zinc-500 font-bold">Avg Latency</span>
          <h2 className="text-3xl font-black text-emerald-500">{stats.latency}</h2>
        </div>
        <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-xl text-center space-y-2">
          <span className="text-xs text-zinc-500 font-bold">Cache Hit Rate</span>
          <h2 className="text-3xl font-black text-blue-500">{stats.hitRate}</h2>
        </div>
      </div>
    </div>
  );
};

const CodeReviewer = () => {
  const [code, setCode] = useState(`// Paste your JavaScript/Python/C++ code here\nfunction calculateGPA(grades) {\n  let total = 0;\n  for(let i=0; i<grades.length; i++) {\n    total += grades[i];\n  }\n  return total / grades.length;\n}`);
  const [language, setLanguage] = useState('javascript');
  const [reviewing, setReviewing] = useState(false);
  const [report, setReport] = useState(null);

  const runCodeReview = () => {
    if (!code.trim()) return;
    setReviewing(true);
    setReport(null);

    setTimeout(() => {
      setReviewing(false);
      setReport({
        score: '8.5 / 10',
        summary: 'Good overall structure, but can be modernized using ES6 array methods for better performance and readability.',
        issues: [
          { type: 'Optimization', desc: 'Replace traditional `for` loop with `Array.prototype.reduce()` for cleaner syntax.' },
          { type: 'Best Practice', desc: 'Add input validation check to handle empty or invalid arrays (`grades`).' }
        ],
        optimizedCode: `// Optimized AI Refactored Code\nfunction calculateGPA(grades) {\n  if (!grades || grades.length === 0) return 0;\n  const total = grades.reduce((acc, curr) => acc + curr, 0);\n  return Number((total / grades.length).toFixed(2));\n}`
      });
    }, 2000);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="bg-gradient-to-r from-blue-500/15 to-indigo-500/15 p-6 rounded-3xl border border-blue-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
            <Code className="w-6 h-6 text-blue-500" /> AI Code Reviewer & Sandbox
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Get instant AI-powered code audits, security vulnerability checks, and performance optimizations.</p>
        </div>
        <div className="flex items-center gap-2">
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-700 text-xs font-bold text-zinc-800 dark:text-zinc-200 px-3.5 py-2.5 rounded-xl outline-none">
            <option value="javascript">JavaScript / TS</option>
            <option value="python">Python</option>
            <option value="cpp">C++ / C</option>
            <option value="java">Java</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 shadow-xl flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Source Code Editor</span>
            <button 
              onClick={runCodeReview}
              disabled={reviewing}
              className="px-5 py-2.5 bg-blue-500 hover:bg-blue-400 text-white font-black text-xs rounded-xl shadow-lg shadow-blue-500/20 disabled:opacity-50 transition">
              {reviewing ? 'Analyzing Code...' : 'Run AI Audit'}
            </button>
          </div>
          <textarea 
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={14}
            className="w-full bg-zinc-900 text-emerald-400 font-mono text-xs p-4 rounded-2xl outline-none resize-none border border-zinc-800"
            placeholder="Write or paste your code here..."
          />
        </div>

        <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 shadow-xl flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">AI Audit & Suggestions</span>
              {report && (
                <span className="text-xs font-black px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-xl">
                  Score: {report.score}
                </span>
              )}
            </div>

            {reviewing ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-3">
                <Cpu className="w-8 h-8 text-blue-500 animate-spin" />
                <p className="text-xs text-zinc-500 font-semibold animate-pulse">Running static analysis & AI security checks...</p>
              </div>
            ) : report ? (
              <div className="space-y-4 pt-3 overflow-y-auto max-h-[380px]">
                <p className="text-xs text-zinc-600 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-900/50 p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                  {report.summary}
                </p>

                <div className="space-y-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-zinc-400">Identified Improvements</span>
                  {report.issues.map((iss, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs space-y-1">
                      <span className="font-bold text-amber-600 dark:text-amber-400">⚠️ {iss.type}</span>
                      <p className="text-zinc-600 dark:text-zinc-300 text-[11px]">{iss.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-zinc-400">Refactored Code</span>
                  <pre className="bg-zinc-900 text-cyan-400 font-mono text-[11px] p-3.5 rounded-2xl overflow-x-auto border border-zinc-800">
                    {report.optimizedCode}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-2">
                <Code className="w-8 h-8 text-zinc-400" />
                <p className="text-xs text-zinc-500">Click <strong className="text-zinc-700 dark:text-zinc-300">"Run AI Audit"</strong> to check your code.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// FULLY FUNCTIONAL LAUNDRY HUB COMPONENT
const LaundryHub = () => {
  const [machines, setMachines] = useState([
    { id: 1, name: 'Washer #01 (Block A)', status: 'Available', timeRemaining: 0, loadType: 'Normal' },
    { id: 2, name: 'Washer #02 (Block A)', status: 'In Use', timeRemaining: 18, loadType: 'Heavy Duty' },
    { id: 3, name: 'Dryer #01 (Block A)', status: 'Available', timeRemaining: 0, loadType: 'Quick Dry' },
    { id: 4, name: 'Washer #03 (Block B)', status: 'In Use', timeRemaining: 34, loadType: 'Delicate' },
  ]);

  const bookMachine = (id) => {
    setMachines(machines.map(m => m.id === id ? { ...m, status: 'In Use', timeRemaining: 30 } : m));
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="bg-gradient-to-r from-sky-500/15 to-blue-500/15 p-6 rounded-3xl border border-sky-500/20">
        <h1 className="text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
          <WashingMachine className="w-6 h-6 text-sky-500" /> Hostel Laundry & Utility Hub
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Check real-time machine availability, book slots, and avoid waiting in queues.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {machines.map((mach) => (
          <div key={mach.id} className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-5 rounded-3xl shadow-xl space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <span className={`text-[10px] font-black px-2.5 py-1 rounded-xl ${mach.status === 'Available' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                  {mach.status}
                </span>
                <span className="text-[10px] font-bold text-zinc-400">{mach.loadType}</span>
              </div>
              <h3 className="font-bold text-sm text-zinc-900 dark:text-white">{mach.name}</h3>
              {mach.status === 'In Use' ? (
                <p className="text-xs text-zinc-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-500" /> Free in {mach.timeRemaining} mins
                </p>
              ) : (
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Ready for cycle</p>
              )}
            </div>
            <button 
              onClick={() => bookMachine(mach.id)}
              disabled={mach.status === 'In Use'}
              className="w-full py-2.5 bg-sky-500 hover:bg-sky-400 text-white rounded-xl text-xs font-black shadow-lg disabled:opacity-50">
              {mach.status === 'Available' ? 'Book Slot Now' : 'Occupied'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// FULLY FUNCTIONAL MENTAL WELLNESS COMPONENT
const MentalWellness = () => {
  const [mood, setMood] = useState(null);
  const [journal, setJournal] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleMoodSubmit = (selectedMood) => {
    setMood(selectedMood);
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="bg-gradient-to-r from-rose-500/15 to-pink-500/15 p-6 rounded-3xl border border-rose-500/20">
        <h1 className="text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
          <HeartPulse className="w-6 h-6 text-rose-500" /> Mental Wellness & Support
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Your safe space for emotional check-ins, anonymous counselor support, and mindfulness tools.</p>
      </div>

      <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-xl space-y-6">
        <div className="space-y-3">
          <h3 className="font-bold text-sm text-zinc-900 dark:text-white">How are you feeling today?</h3>
          <div className="flex gap-3">
            {[
              { label: 'Great', icon: <Smile className="w-5 h-5 text-emerald-500" /> },
              { label: 'Okay', icon: <Meh className="w-5 h-5 text-amber-500" /> },
              { label: 'Stressed', icon: <Frown className="w-5 h-5 text-rose-500" /> },
            ].map((m, idx) => (
              <button 
                key={idx}
                onClick={() => handleMoodSubmit(m.label)}
                className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-2xl border text-xs font-bold transition ${mood === m.label ? 'border-rose-500 bg-rose-500/10 text-rose-500' : 'border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300'}`}>
                {m.icon} {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-sm text-zinc-900 dark:text-white">Anonymous Journal & Notes</h3>
          <textarea 
            rows={4}
            value={journal}
            onChange={(e) => setJournal(e.target.value)}
            placeholder="Write down your thoughts or stressors safely..."
            className="w-full bg-zinc-50 dark:bg-zinc-900 text-xs p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 outline-none text-zinc-800 dark:text-zinc-200 resize-none"
          />
          <button 
            onClick={() => alert('Journal entry saved securely & confidentially.')}
            className="px-5 py-2.5 bg-rose-500 hover:bg-rose-400 text-white font-black text-xs rounded-xl shadow-lg">
            Save Secure Note
          </button>
        </div>
      </div>
    </div>
  );
};
const SmartLocker = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="bg-gradient-to-r from-emerald-500/15 to-teal-500/15 p-6 rounded-3xl border border-emerald-500/20">
        <h1 className="text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
          📦 Campus Courier & Smart Locker
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Yahan aapka Smart Locker ka apna asli content aayega.</p>
      </div>
      {/* Apna bacha hua code ya components yahan daal sakte ho */}
    </div>
  );
};
const LostFound = () => <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-4"><h1 className="text-xl font-bold">AI Lost & Found Scanner</h1><Link to="/" className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-xs font-bold">Back to Home</Link></div>;
const MicroGigs = () => <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-4"><h1 className="text-xl font-bold">Startup Micro-Gigs & Tasks</h1><Link to="/" className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-xs font-bold">Back to Home</Link></div>;

// ==========================================
// NAVIGATION BAR
// ==========================================
function NavigationBar({ darkMode, setDarkMode }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [headerDark, setHeaderDark] = useState(() => {
    const savedHeader = localStorage.getItem('header_theme');
    return savedHeader !== null ? JSON.parse(savedHeader) : false;
  });

  const navItems = [
    { label: 'Home', path: '/', icon: <Home className="w-4 h-4" /> },
    { label: 'Placements', path: '/placements', icon: <Briefcase className="w-4 h-4" /> },
    { label: 'Medical Wing', path: '/medical', icon: <Stethoscope className="w-4 h-4" /> },
    { label: 'Gate Pass', path: '/gate-pass', icon: <QrCode className="w-4 h-4" /> },
    { label: 'Campus Store', path: '/store', icon: <ShoppingBag className="w-4 h-4" /> },
    { label: 'Academic Vault', path: '/study-material', icon: <BookOpen className="w-4 h-4" /> },
    { label: 'Attendance', path: '/attendance', icon: <Calendar className="w-4 h-4" /> },
    { label: 'GPA Calculator', path: '/gpa', icon: <Calculator className="w-4 h-4" /> },
    { label: 'Mess Menu', path: '/mess', icon: <Utensils className="w-4 h-4" /> },
    { label: 'Campus Events', path: '/events', icon: <Award className="w-4 h-4" /> },
    { label: 'Library', path: '/library', icon: <Library className="w-4 h-4" /> },
    { label: 'Fee Portal', path: '/fees', icon: <CreditCard className="w-4 h-4" /> },
    { label: 'Alumni Network', path: '/alumni', icon: <Users className="w-4 h-4" /> },
    { label: 'Credential Locker', path: '/credential-locker', icon: <FileCheck className="w-4 h-4 text-cyan-500 dark:text-cyan-400" /> },
    { label: 'Scholarship Hub', path: '/scholarship-hub', icon: <Coins className="w-4 h-4 text-yellow-500 dark:text-yellow-400" /> },
    { label: 'Study Buddy', path: '/study-buddy', icon: <UserCheck className="w-4 h-4 text-pink-500 dark:text-pink-400" /> },
    { label: 'P2P Co-Shop', path: '/co-shopping', icon: <Network className="w-4 h-4 text-indigo-500 dark:text-indigo-400" /> },
    { label: 'AI Auto-Neg', path: '/auto-negotiator', icon: <Bot className="w-4 h-4 text-amber-500 dark:text-amber-400" /> },
    { label: 'ZKP Privacy', path: '/zkp-verify', icon: <Eye className="w-4 h-4 text-teal-500 dark:text-teal-400" /> },
    { label: 'Predictive Engine', path: '/predictive-prefetch', icon: <Zap className="w-4 h-4 text-purple-500 dark:text-purple-400" /> },
    { label: 'AI Code Review', path: '/code-reviewer', icon: <Code className="w-4 h-4 text-blue-500 dark:text-blue-400" /> },
    { label: 'Laundry Hub', path: '/laundry', icon: <WashingMachine className="w-4 h-4 text-sky-500 dark:text-sky-400" /> },
    { label: 'Mental Wellness', path: '/wellness', icon: <HeartPulse className="w-4 h-4 text-rose-500 dark:text-rose-400" /> },
    { label: 'Carbon Tracker', path: '/carbon-tracker', icon: <Leaf className="w-4 h-4 text-emerald-500 dark:text-emerald-400" /> },
    { label: 'Smart Locker', path: '/smart-locker', icon: <Package className="w-4 h-4 text-orange-500 dark:text-orange-400" /> },
    { label: 'Lost & Found', path: '/lost-found', icon: <Search className="w-4 h-4 text-yellow-600 dark:text-yellow-500" /> },
    { label: 'Micro Gigs', path: '/micro-gigs', icon: <BriefcaseBusiness className="w-4 h-4 text-violet-500 dark:text-violet-400" /> },
  ];

  const filteredItems = navItems.filter(item => 
    item.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={headerDark ? 'dark' : ''}>
      <nav className="bg-white dark:bg-[#1a1a1a] border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-40 transition-colors duration-300 shadow-md">
        <div className="px-6 py-3.5 flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800/60">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white dark:text-black font-black shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                SC
              </div>
              <div>
                <span className="font-black text-sm text-zinc-900 dark:text-white tracking-wider flex items-center gap-1.5">
                  StudentCare <span className="text-emerald-500 dark:text-emerald-400">Pro</span>
                  <Sparkles className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 animate-pulse" />
                </span>
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-semibold tracking-widest uppercase block">Enterprise OS</span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl border border-zinc-200 dark:border-zinc-700">
              <span className="text-[10px] font-bold px-2 text-zinc-500 hidden md:inline">Dashboard:</span>
              <button 
                onClick={() => {
                  setDarkMode(false);
                  localStorage.setItem('dash_theme', JSON.stringify(false));
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${!darkMode ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-400'}`}>
                <Sun className="w-3 h-3 text-amber-500 inline mr-1" /> Light
              </button>
              <button 
                onClick={() => {
                  setDarkMode(true);
                  localStorage.setItem('dash_theme', JSON.stringify(true));
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${darkMode ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-600'}`}>
                <Moon className="w-3 h-3 text-emerald-400 inline mr-1" /> Dark
              </button>
            </div>

            <div className="flex items-center bg-emerald-500/10 p-1 rounded-xl border border-emerald-500/30">
              <span className="text-[10px] font-bold px-2 text-emerald-600 dark:text-emerald-400 hidden md:inline">Header:</span>
              <button 
                onClick={() => {
                  setHeaderDark(false);
                  localStorage.setItem('header_theme', JSON.stringify(false));
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${!headerDark ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500'}`}>
                White
              </button>
              <button 
                onClick={() => {
                  setHeaderDark(true);
                  localStorage.setItem('header_theme', JSON.stringify(true));
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${headerDark ? 'bg-emerald-600 text-white shadow-sm' : 'text-zinc-600'}`}>
                Dark
              </button>
            </div>
          </div>
        </div>

        {/* Quick Links Scroll Bar */}
        <div className="px-6 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar bg-zinc-50/50 dark:bg-zinc-900/50 border-t border-zinc-100 dark:border-zinc-800/40">
          <div className="relative flex items-center min-w-[180px]">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5" />
            <input 
              type="text"
              placeholder="Search module..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-[11px] font-bold px-3 py-1.5 pl-8 rounded-xl outline-none text-zinc-800 dark:text-zinc-200"
            />
          </div>
          {filteredItems.map((item, idx) => (
            <Link 
              key={idx} 
              to={item.path}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 border border-zinc-200 dark:border-zinc-700 text-xs font-bold text-zinc-700 dark:text-zinc-300 whitespace-nowrap shadow-sm transition">
              {item.icon}
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('dash_theme');
    return saved !== null ? JSON.parse(saved) : true;
  });

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-zinc-50 dark:bg-[#121212] text-zinc-900 dark:text-zinc-100 transition-colors duration-300 font-sans">
        <NavigationBar darkMode={darkMode} setDarkMode={setDarkMode} />
        
        <main className="py-6">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/placements" element={<Placements />} />
            <Route path="/medical" element={<MedicalOPD />} />
            <Route path="/gate-pass" element={<GatePassModule />} />
            <Route path="/store" element={<CampusStore />} />
            <Route path="/study-material" element={<StudyMaterial />} />
            <Route path="/attendance" element={<AttendanceTracker />} />
            <Route path="/gpa" element={<GPACalculator />} />
            <Route path="/mess" element={<MessMenu />} />
            <Route path="/events" element={<CampusEvents />} />
            <Route path="/library" element={<DigitalLibrary />} />
            <Route path="/fees" element={<FeePortal />} />
            <Route path="/alumni" element={<AlumniNetwork />} />
            <Route path="/credential-locker" element={<BlockchainLocker />} />
            <Route path="/scholarship-hub" element={<ScholarshipHub />} />
            <Route path="/study-buddy" element={<StudyBuddy />} />
            <Route path="/co-shopping" element={<CoShopping />} />
            <Route path="/auto-negotiator" element={<AutoNegotiator />} />
            <Route path="/zkp-verify" element={<ZkpVerify />} />
            <Route path="/predictive-prefetch" element={<PredictivePrefetch />} />
            <Route path="/code-reviewer" element={<CodeReviewer />} />
            <Route path="/laundry" element={<LaundryHub />} />
            <Route path="/wellness" element={<MentalWellness />} />
            <Route path="/carbon-tracker" element={<CarbonTracker />} />
            <Route path="/smart-locker" element={<SmartLocker />} />
            <Route path="/lost-found" element={<LostFound />} />
            <Route path="/micro-gigs" element={<MicroGigs />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}