import React, { useState, useEffect } from 'react';
import {  
  CheckSquare, Square, Plus, Trash2, Timer, Pause, Play,  
  RotateCcw, DollarSign, Cloud, RefreshCw, Download,  
  BrainCircuit, Globe, ShieldCheck, ShoppingBag, Award, Zap, Cpu, Lock, Layers, Briefcase, ArrowRightLeft, Database, Terminal, ShieldAlert, CpuIcon, Network,
  Radio, Sparkles, Eye, Fingerprint, Activity, Compass, Flame, Share2, Wallet, Wifi, FileCode, CheckCircle2, Bot, Sliders, GraduationCap, Users, Calendar, CreditCard, Receipt, MessageSquareCode, TrendingUp
} from 'lucide-react';

export default function GlobalAutonomousVenturePlatformSUPREME_Full() {
  const getInitialState = (key, fallback) => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch (e) {
      return fallback;
    }
  };

  const [isDark, setIsDark] = useState(() => getInitialState('auto_theme_v12', true));
  const [activeTab, setActiveTab] = useState('quantum_negotiator');
  
  // Web3 & Wallet State
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [walletBalance, setWalletBalance] = useState('0.00');
  const [contractWriting, setContractWriting] = useState(false);

  // ZK-KYC Compliance State
  const [kycVerified, setKycVerified] = useState(() => getInitialState('auto_kyc_v12', false));
  const [kycHash, setKycHash] = useState(() => getInitialState('auto_kyc_hash_v12', ''));
  const [ipfsUploading, setIpfsUploading] = useState(false);

  // World-First Quantum Negotiator State
  const [quantumMeshActive, setQuantumMeshActive] = useState(true);
  const [aiNegotiatorActive, setAiNegotiatorActive] = useState(true);
  const [negotiationTranscript, setNegotiationTranscript] = useState([
    { sender: 'AI Sentinel Negotiator', text: 'Quantum escrow handshake initialized. Scanning global peer liquidity pools for optimal pricing...' },
    { sender: 'Market Resonance AI', text: 'Volatility index at 0.014. Recommending dynamic multi-node decentralized escrow lock.' }
  ]);
  const [buyerCounterOffer, setBuyerCounterOffer] = useState('');
  const [marketResonanceScore, setMarketResonanceScore] = useState(96.4);

  // Autonomous Agentic Commerce State
  const [agentActive, setAgentActive] = useState(true);
  const [agentLogs, setAgentLogs] = useState(() => getInitialState('auto_agent_logs_v12', [
    { id: 1, time: '16:20:15', text: 'AI Agent Swarm initialized. Autonomous liquidity hedging active: Hedging cross-border forex exposure.' },
    { id: 2, time: '16:22:00', text: 'Zero-Knowledge Proof verified for Node #701 smart contract execution.' }
  ]));

  // Holographic Product Resonance State
  const [holographicSims, setHolographicSims] = useState(() => getInitialState('auto_holo_v12', [
    { id: 1, itemName: 'ZK-Probability Prediction Core v4', molecularResonance: '99.99%', quantumSync: 'Active', dimension: 'Hyper-Spatial Vector 4', supplyChainHash: '0x39fa...81bc' },
    { id: 2, itemName: 'Autonomous Neural Cross-Border Hedge Engine', molecularResonance: '99.85%', quantumSync: 'Synchronized', dimension: 'Vector-9 Alpha', supplyChainHash: '0x71aa...92ff' }
  ]));

  // Alumni Network & Mentorship State
  const [alumniMentors, setAlumniMentors] = useState(() => getInitialState('auto_alumni_v12', [
    { 
      id: 1, 
      name: 'Dr. Alok Verma', 
      role: 'Principal AI Researcher & Ex-Founding Engineer', 
      company: 'OpenAI / MIT Node #701', 
      expertise: 'Probability & Statistics, Neural Swarms', 
      zkBadge: '0xalumni...88f1',
      sessionBooked: false 
    },
    { 
      id: 2, 
      name: 'Priya Sharma', 
      role: 'Head of Web3 Venture Capital', 
      company: 'Polygon Ecosystem DAO', 
      expertise: 'Tokenomics, Cross-Border Liquidity', 
      zkBadge: '0xalumni...44b2',
      sessionBooked: true 
    }
  ]));

  const [newMentorName, setNewMentorName] = useState('');
  const [newMentorRole, setNewMentorRole] = useState('');
  const [newMentorCompany, setNewMentorCompany] = useState('');
  const [newMentorExpertise, setNewMentorExpertise] = useState('');

  // Digital Central Library State
  const [libraryResources, setLibraryResources] = useState(() => getInitialState('auto_library_v12', [
    { 
      id: 1, 
      title: 'Probability Density Functions & Regression Analysis Handbook', 
      author: 'Node #701 (Mathematics Faculty)', 
      category: 'Lecture Notes', 
      downloads: 412, 
      ipfsCID: 'QmLibrary...89fa',
      aiSummary: 'Covers random variables, probability distributions, and ordinary least squares (OLS) regression coefficients with solved university problems.' 
    }
  ]));

  // Campus Events State
  const [campusEvents, setCampusEvents] = useState(() => getInitialState('auto_campus_events_v12', [
    { id: 1, title: 'Global AI Hackathon 2026', hostNode: 'Node #701 (MIT Campus)', date: '2026-09-25', category: 'Hackathon', registeredCount: 340, zkTicketHash: '0xevt...9a12' }
  ]));

  // Fee Portal State
  const [feeRecords, setFeeRecords] = useState(() => getInitialState('auto_fees_v12', [
    { id: 1, title: 'Fall 2026 Semester Tuition Fee', baseAmount: 1250.00, baseCurrency: 'USD', status: 'Pending', dueDate: '2026-09-30', zkReceipt: '0xfee...71a2', scholarshipApplied: true, scholarshipGrant: 250.00 }
  ]));

  // Persistent Core States
  const [assets, setAssets] = useState(() => getInitialState('auto_assets_v12', [
    { id: 1, title: 'Zero-Knowledge Probability Prediction Core', basePrice: 49.99, baseCurrency: 'USD', author: 'Node #701', salesCount: 128, zkHash: '0x8f9c...3a12', ipfsCID: 'QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco', fractionalShares: 100 }
  ]));

  const [tasks, setTasks] = useState(() => getInitialState('auto_tasks_v12', [
    { id: 1, title: 'Deploy Autonomous ZK-Proof Escrow Contracts', dueDate: '2026-09-15', priority: 'Critical', completed: false },
    { id: 2, title: 'Calibrate Quantum-Neural Price Negotiator Swarm', dueDate: '2026-09-18', priority: 'High', completed: true }
  ]));

  const [expenses, setExpenses] = useState(() => getInitialState('auto_expenses_v12', [
    { id: 1, title: 'Global Edge Cloud Mesh Infrastructure', amount: 120.00, currency: 'USD', category: 'Infrastructure' },
    { id: 2, title: 'Quantum Entropy Generation Nodes', amount: 350.00, currency: 'USD', category: 'Security' }
  ]));

  // Live Forex Sync
  const [targetCurrency, setTargetCurrency] = useState('USD');
  const [exchangeRates, setExchangeRates] = useState({
    USD: 1.0,
    EUR: 0.92,
    GBP: 0.79,
    INR: 83.45,
    JPY: 155.20
  });
  const [isForexSyncing, setIsForexSyncing] = useState(false);

  // Focus Timer & Neural Flow
  const [focusTime, setFocusTime] = useState(25 * 60);
  const [focusRunning, setFocusRunning] = useState(false);
  const [totalFocusHours, setTotalFocusHours] = useState(() => getInitialState('auto_focus_hrs_v12', 54.25));

  // Sync to LocalStorage
  useEffect(() => { localStorage.setItem('auto_theme_v12', JSON.stringify(isDark)); }, [isDark]);
  useEffect(() => { localStorage.setItem('auto_assets_v12', JSON.stringify(assets)); }, [assets]);
  useEffect(() => { localStorage.setItem('auto_tasks_v12', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('auto_expenses_v12', JSON.stringify(expenses)); }, [expenses]);
  useEffect(() => { localStorage.setItem('auto_focus_hrs_v12', JSON.stringify(totalFocusHours)); }, [totalFocusHours]);
  useEffect(() => { localStorage.setItem('auto_kyc_v12', JSON.stringify(kycVerified)); }, [kycVerified]);
  useEffect(() => { localStorage.setItem('auto_kyc_hash_v12', JSON.stringify(kycHash)); }, [kycHash]);
  useEffect(() => { localStorage.setItem('auto_agent_logs_v12', JSON.stringify(agentLogs)); }, [agentLogs]);
  useEffect(() => { localStorage.setItem('auto_campus_events_v12', JSON.stringify(campusEvents)); }, [campusEvents]);
  useEffect(() => { localStorage.setItem('auto_library_v12', JSON.stringify(libraryResources)); }, [libraryResources]);
  useEffect(() => { localStorage.setItem('auto_fees_v12', JSON.stringify(feeRecords)); }, [feeRecords]);
  useEffect(() => { localStorage.setItem('auto_alumni_v12', JSON.stringify(alumniMentors)); }, [alumniMentors]);
  useEffect(() => { localStorage.setItem('auto_holo_v12', JSON.stringify(holographicSims)); }, [holographicSims]);

  useEffect(() => {
    let timer;
    if (focusRunning && focusTime > 0) {
      timer = setInterval(() => setFocusTime(prev => prev - 1), 1000);
    } else if (focusTime === 0) {
      setFocusRunning(false);
      setTotalFocusHours(prev => prev + 0.50);
    }
    return () => clearInterval(timer);
  }, [focusRunning, focusTime]);

  const connectWeb3Wallet = () => {
    setIsForexSyncing(true);
    setTimeout(() => {
      const mockAddr = '0x71C...' + Math.random().toString(16).substring(2, 6);
      setWalletAddress(mockAddr);
      setWalletConnected(true);
      setWalletBalance((Math.random() * 5.4 + 1.2).toFixed(4));
      setIsForexSyncing(false);
    }, 800);
  };

  const handleQuantumNegotiationBid = () => {
    if (!buyerCounterOffer.trim()) return;
    setNegotiationTranscript(prev => [...prev, { sender: 'Buyer (You)', text: `Submitted counter-offer: $${buyerCounterOffer}` }]);
    setIpfsUploading(true);
    setTimeout(() => {
      setNegotiationTranscript(prev => [
        ...prev, 
        { sender: 'AI Sentinel Negotiator', text: `Analyzing market resonance for $${buyerCounterOffer}... Scarcity index validated.` },
        { sender: 'Autonomous Seller Node', text: `Offer accepted! Smart contract escrow minted with -9.2% dynamic rebate.` }
      ]);
      setBuyerCounterOffer('');
      setIpfsUploading(false);
    }, 1200);
  };

  const syncLiveForexRates = () => {
    setIsForexSyncing(true);
    setTimeout(() => {
      setExchangeRates({
        USD: 1.0,
        EUR: (0.91 + Math.random() * 0.02).toFixed(4),
        GBP: (0.78 + Math.random() * 0.02).toFixed(4),
        INR: (83.20 + Math.random() * 0.50).toFixed(2),
        JPY: (154.50 + Math.random() * 1.50).toFixed(2)
      });
      setIsForexSyncing(false);
    }, 600);
  };

  const cardBg = isDark ? 'bg-zinc-900 border-zinc-800 text-zinc-100' : 'bg-white border-zinc-200 text-zinc-900';
  const innerCardBg = isDark ? 'bg-zinc-950 border-zinc-800/60' : 'bg-zinc-50 border-zinc-200/80';
  const inputBg = isDark ? 'bg-zinc-900 border-zinc-800 text-zinc-200 placeholder-zinc-600' : 'bg-white border-zinc-300 text-zinc-800 placeholder-zinc-400';
  const subText = isDark ? 'text-zinc-400' : 'text-zinc-500';

  const convertCurrency = (amount, fromCurr, toCurr) => {
    const amountInUSD = amount / (exchangeRates[fromCurr] || 1.0);
    return (amountInUSD * (exchangeRates[toCurr] || 1.0)).toFixed(2);
  };

  const getCurrencySymbol = (curr) => {
    switch(curr) {
      case 'USD': return '$';
      case 'EUR': return '€';
      case 'GBP': return '£';
      case 'INR': return '₹';
      case 'JPY': return '¥';
      default: return '$';
    }
  };

  const exportFullAutonomousBackup = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ alumniMentors, assets, tasks, expenses, totalFocusHours, holographicSims, exchangeRates, kycVerified, kycHash, agentLogs, campusEvents, libraryResources, feeRecords }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "global_autonomous_platform_supreme_v12.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className={`min-h-screen p-4 sm:p-8 transition-colors duration-300 ${isDark ? 'bg-zinc-950 text-zinc-100' : 'bg-zinc-100 text-zinc-900'}`}>
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-zinc-800/40 gap-3">
          <div>
            <h1 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-2">
              <span className="text-emerald-400"><BrainCircuit className="w-5 h-5 inline animate-pulse" /></span> GLOBAL AUTONOMOUS VENTURE & E-COMMERCE SUPREME <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-mono">v12.0</span>
            </h1>
            <p className={`text-xs mt-0.5 ${subText}`}>Featuring World-First Quantum-Neural Negotiation, Agentic Swarms, Holographic Resonance, and Global Alumni Sync.</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-2">
            {walletConnected ? (
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold ${cardBg} border-emerald-500/40 text-emerald-400`}>
                <Wallet className="w-3.5 h-3.5" />
                <span>{walletAddress} ({walletBalance} ETH)</span>
              </div>
            ) : (
              <button onClick={connectWeb3Wallet} disabled={isForexSyncing} className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition">
                <Wallet className="w-3.5 h-3.5" /> Connect Web3 Wallet
              </button>
            )}

            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${cardBg}`}>
              <ArrowRightLeft className="w-3.5 h-3.5 text-emerald-400" />
              <select 
                value={targetCurrency} 
                onChange={(e) => setTargetCurrency(e.target.value)} 
                className={`bg-transparent outline-none font-bold cursor-pointer ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="INR">INR (₹)</option>
                <option value="JPY">JPY (¥)</option>
              </select>
              <button onClick={syncLiveForexRates} title="Sync Live Exchange API" className="hover:opacity-70 transition">
                <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isForexSyncing ? 'animate-spin' : ''}`} />
              </button>
            </div>

            <button 
              onClick={() => setIsDark(!isDark)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${isDark ? 'bg-zinc-900 border-zinc-700 text-zinc-300 hover:bg-zinc-800' : 'bg-white border-zinc-300 text-zinc-700 hover:bg-zinc-50'}`}
            >
              {isDark ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button onClick={() => setActiveTab('quantum_negotiator')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'quantum_negotiator' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            ⚡ AI Quantum Negotiator (World-First)
          </button>
          <button onClick={() => setActiveTab('agentic_swarm')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'agentic_swarm' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            🤖 Autonomous Agentic Swarm
          </button>
          <button onClick={() => setActiveTab('holographic_resonance')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'holographic_resonance' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            🔮 Holographic Resonance
          </button>
          <button onClick={() => setActiveTab('alumni_mentorship')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'alumni_mentorship' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            👥 Alumni Network & Mentorship
          </button>
          <button onClick={() => setActiveTab('fee_portal')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'fee_portal' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            💳 Fee Portal
          </button>
          <button onClick={() => setActiveTab('digital_library')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'digital_library' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            📚 Digital Library
          </button>
          <button onClick={() => setActiveTab('focus')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'focus' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            Deep Focus Timer
          </button>
          <button onClick={() => setActiveTab('backup')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'backup' ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' : `${cardBg} hover:opacity-80`}`}>
            State Backup & Export
          </button>
        </div>

        {/* Tab: AI Quantum Negotiator (World-First Feature) */}
        {activeTab === 'quantum_negotiator' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className={`lg:col-span-2 border p-6 rounded-3xl shadow-xl space-y-4 ${cardBg}`}>
              <div>
                <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                  <Lock className="w-4 h-4" /> Real-Time Quantum-Neural Price Negotiator
                </h2>
                <p className={`text-xs mt-1 ${subText}`}>No fixed pricing. Our AI Sentinel negotiates live with decentralized seller liquidity pools on your behalf.</p>
              </div>

              <div className={`border p-4 rounded-2xl h-64 overflow-y-auto font-mono text-xs space-y-3 ${innerCardBg}`}>
                {negotiationTranscript.map((log, index) => (
                  <div key={index} className="space-y-1">
                    <span className="text-[10px] text-emerald-400 font-bold">[{log.sender}]</span>
                    <p className={subText}>{log.text}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input 
                  type="number" 
                  placeholder="Enter Counter Offer ($)..." 
                  value={buyerCounterOffer}
                  onChange={(e) => setBuyerCounterOffer(e.target.value)}
                  className={`border text-xs px-4 py-3 rounded-xl outline-none flex-1 ${inputBg}`}
                />
                <button 
                  onClick={handleQuantumNegotiationBid}
                  disabled={ipfsUploading}
                  className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-6 py-3 rounded-xl transition flex items-center gap-1.5"
                >
                  {ipfsUploading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />} Submit Bid
                </button>
              </div>
            </div>

            <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
              <h3 className="text-sm font-black uppercase tracking-wider text-emerald-400">Market Resonance Index</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Global Liquidity Match</span>
                    <span className="text-emerald-400">{marketResonanceScore}%</span>
                  </div>
                  <div className="h-3 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[96.4%]"></div>
                  </div>
                </div>

                <div className={`p-4 rounded-2xl border ${innerCardBg} space-y-2 text-xs`}>
                  <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4" /> Autonomous Hedging Active
                  </div>
                  <p className={subText}>Forex volatility is auto-hedged via smart contracts to lock in zero slippage on international trade.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Autonomous Agentic Swarm */}
        {activeTab === 'agentic_swarm' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-indigo-400">
                <Cpu className="w-4 h-4" /> Autonomous Agentic Commerce Swarm Logs
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Background autonomous agents executing cross-border arbitrage and smart escrow contracts 24/7.</p>
            </div>

            <div className="space-y-3">
              {agentLogs.map((log) => (
                <div key={log.id} className={`border p-4 rounded-2xl flex items-center justify-between gap-4 font-mono text-xs ${innerCardBg}`}>
                  <div className="flex items-center gap-3">
                    <span className="text-emerald-400">[{log.time}]</span>
                    <span className="text-zinc-300">{log.text}</span>
                  </div>
                  <span className="text-[10px] bg-indigo-500/20 text-indigo-400 px-2.5 py-1 rounded-full font-bold">NODE_SECURE</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Holographic Resonance */}
        {activeTab === 'holographic_resonance' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <Sparkles className="w-4 h-4" /> Holographic Product Resonance & ZK-Sync
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>World-first spatial cryptographic verification ensuring physical asset authenticity across global trade nodes.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {holographicSims.map((sim) => (
                <div key={sim.id} className={`border p-5 rounded-2xl space-y-3 ${innerCardBg}`}>
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-sm text-emerald-400">{sim.itemName}</span>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded-full font-bold">{sim.quantumSync}</span>
                  </div>
                  <div className={`text-xs space-y-1 font-mono ${subText}`}>
                    <p>Molecular Resonance: <span className="text-zinc-200">{sim.molecularResonance}</span></p>
                    <p>Dimension Vector: <span className="text-zinc-200">{sim.dimension}</span></p>
                    <p>Supply Chain Hash: <code className="text-emerald-400">{sim.supplyChainHash}</code></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Alumni Network & Mentorship */}
        {activeTab === 'alumni_mentorship' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div className="flex justify-between items-start flex-wrap gap-3">
              <div>
                <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                  <Users className="w-4 h-4" /> Global Alumni Directory & AI Mentorship Swarm
                </h2>
                <p className={`text-xs mt-1 ${subText}`}>Connect with verified alumni leaders, schedule 1-on-1 guidance sessions, and register your own alumni node profile.</p>
              </div>
            </div>

            <div className="space-y-3">
              {alumniMentors.map((mentor) => (
                <div key={mentor.id} className={`border p-5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${innerCardBg}`}>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-emerald-400">{mentor.name}</span>
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold">{mentor.role}</span>
                    </div>
                    <p className={`text-xs ${subText}`}>
                      Affiliation: {mentor.company} | Expertise: <strong className="text-zinc-200">{mentor.expertise}</strong>
                    </p>
                    <p className={`text-[10px] font-mono text-zinc-500`}>
                      ZK Alumni Badge: <code className="text-emerald-400">{mentor.zkBadge}</code>
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-2 rounded-xl border border-emerald-500/20">
                      Connected via Secure Escrow
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Fee Portal */}
        {activeTab === 'fee_portal' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <CreditCard className="w-4 h-4" /> Autonomous Decentralized Fee & Scholarship Portal
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Settle tuition fees and claim automated merit scholarship grants instantly.</p>
            </div>

            <div className="space-y-3">
              {feeRecords.map((fee) => {
                const convertedAmt = convertCurrency(fee.baseAmount, fee.baseCurrency, targetCurrency);
                const sym = getCurrencySymbol(targetCurrency);

                return (
                  <div key={fee.id} className={`border p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${innerCardBg}`}>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm">{fee.title}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${fee.status === 'Paid' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                          {fee.status}
                        </span>
                      </div>
                      <p className={`text-xs ${subText}`}>Due: {fee.dueDate} | ZK-Receipt: <code className="text-emerald-400">{fee.zkReceipt}</code></p>
                    </div>
                    <div className="text-sm font-black text-emerald-400">
                      {sym}{convertedAmt} <span className="text-[10px] font-normal text-zinc-500">({targetCurrency})</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab: Digital Library */}
        {activeTab === 'digital_library' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <Database className="w-4 h-4" /> Digital Central Library & AI Academic Repository
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Access verified faculty notes, research papers, and decentralized IPFS student study materials.</p>
            </div>

            <div className="space-y-3">
              {libraryResources.map((res) => (
                <div key={res.id} className={`border p-5 rounded-2xl space-y-3 ${innerCardBg}`}>
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-emerald-400">{res.title}</span>
                        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded-full font-bold">{res.category}</span>
                      </div>
                      <p className={`text-xs mt-1 ${subText}`}>Author / Host Node: {res.author} | IPFS CID: <code className="text-emerald-400">{res.ipfsCID}</code></p>
                    </div>
                    <span className="text-xs font-bold text-zinc-400">{res.downloads} Downloads</span>
                  </div>
                  <div className="p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-xs text-emerald-300 font-mono">
                    🤖 AI Summary: {res.aiSummary}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Focus Timer */}
        {activeTab === 'focus' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <Timer className="w-4 h-4"/> Neural Deep Focus Engine
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Active focus time accrual for academic & professional throughput.</p>
            </div>

            <div className={`border p-8 rounded-3xl text-center space-y-6 ${innerCardBg}`}>
              <div className="text-6xl font-black tabular-nums font-mono tracking-tighter">
                {Math.floor(focusTime / 60)}:{String(focusTime % 60).padStart(2, '0')}
              </div>
              <div className="flex justify-center gap-3">
                <button 
                  onClick={() => setFocusRunning(!focusRunning)} 
                  className={`px-8 py-3 rounded-2xl font-black text-xs transition flex items-center gap-2 ${focusRunning ? 'bg-amber-500/10 text-amber-500 hover:bg-amber-500/20' : 'bg-emerald-500 hover:bg-emerald-400 text-black'}`}
                >
                  {focusRunning ? <><Pause className="w-4 h-4"/> PAUSE NEURAL-FLOW</> : <><Play className="w-4 h-4"/> START DEEP FOCUS</>}
                </button>
                <button 
                  onClick={() => { setFocusTime(25 * 60); setFocusRunning(false); }} 
                  className={`p-3 rounded-2xl border ${cardBg}`}
                >
                  <RotateCcw className="w-4 h-4"/>
                </button>
              </div>
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                Total Focus Hours Accumulated: <span className="text-emerald-400 text-base">{totalFocusHours.toFixed(2)} hrs</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Backup & State Export */}
        {activeTab === 'backup' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-indigo-400">
                <Download className="w-4 h-4"/> System State Backup & Export
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Export the complete state of your autonomous platform for multi-node synchronization.</p>
            </div>
            <button 
              onClick={exportFullAutonomousBackup}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs py-4 rounded-2xl transition flex items-center justify-center gap-2"
            >
              <FileCode className="w-4 h-4"/> EXPORT FULL SYSTEM STATE (JSON)
            </button>
          </div>
        )}

      </div>
    </div>
  );
}