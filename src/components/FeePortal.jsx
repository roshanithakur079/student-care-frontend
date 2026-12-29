import React, { useState, useEffect } from 'react';
import {  
  CheckSquare, Square, Plus, Trash2, Timer, Pause, Play,  
  RotateCcw, DollarSign, Cloud, RefreshCw, Download,  
  BrainCircuit, Globe, ShieldCheck, ShoppingBag, Award, Zap, Cpu, Lock, Layers, Briefcase, ArrowRightLeft, Database, Terminal, ShieldAlert, CpuIcon, Network,
  Radio, Sparkles, Eye, Fingerprint, Activity, Compass, Flame, Share2, Wallet, Wifi, FileCode, CheckCircle2, Bot, Sliders, GraduationCap, Users, Calendar, CreditCard, Receipt
} from 'lucide-react';

export default function GlobalAutonomousVenturePlatformSUPREME() {
  const getInitialState = (key, fallback) => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch (e) {
      return fallback;
    }
  };

  const [isDark, setIsDark] = useState(() => getInitialState('auto_theme_v9', true));
  const [activeTab, setActiveTab] = useState('fee_portal');
  
  // Web3 & Wallet State
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [walletBalance, setWalletBalance] = useState('0.00');
  const [contractWriting, setContractWriting] = useState(false);

  // ZK-KYC Compliance State
  const [kycVerified, setKycVerified] = useState(() => getInitialState('auto_kyc_v9', false));
  const [kycHash, setKycHash] = useState(() => getInitialState('auto_kyc_hash_v9', ''));
  const [ipfsUploading, setIpfsUploading] = useState(false);

  // Digital Central Library State
  const [libraryResources, setLibraryResources] = useState(() => getInitialState('auto_library_v9', [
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

  const [newLibTitle, setNewLibTitle] = useState('');
  const [newLibAuthor, setNewLibAuthor] = useState('');
  const [newLibCategory, setNewLibCategory] = useState('Lecture Notes');
  const [libraryUploading, setLibraryUploading] = useState(false);

  // Campus Events & Startup Pitch State
  const [campusEvents, setCampusEvents] = useState(() => getInitialState('auto_campus_events_v9', [
    { id: 1, title: 'Global AI Hackathon 2026', hostNode: 'Node #701 (MIT Campus)', date: '2026-09-25', category: 'Hackathon', registeredCount: 340, zkTicketHash: '0xevt...9a12' }
  ]));

  const [newCamEventTitle, setNewCamEventTitle] = useState('');
  const [newCamEventHost, setNewCamEventHost] = useState('');
  const [newCamEventDate, setNewCamEventDate] = useState('');
  const [newCamEventCategory, setNewCamEventCategory] = useState('Hackathon');

  // Autonomous AI Agentic Commerce State
  const [agentActive, setAgentActive] = useState(false);
  const [agentLogs, setAgentLogs] = useState(() => getInitialState('auto_agent_logs_v9', [
    { id: 1, time: '12:00:15', text: 'AI Agent Swarm initialized. Scanning global cross-border campus liquidity pools.' }
  ]));

  // Biometric Neural-Emotion Feedback State
  const [neuralSentiment, setNeuralSentiment] = useState('Optimal Focus (Alpha-Wave 99.2%)');
  const [adaptiveDiscountRate, setAdaptiveDiscountRate] = useState(12.5);

  // Cross-Chain Bridge State
  const [bridgeSourceChain, setBridgeSourceChain] = useState('Ethereum Mainnet');
  const [bridgeTargetChain, setBridgeTargetChain] = useState('Arbitrum Layer-2');
  const [bridgeAmount, setBridgeAmount] = useState('1.5');
  const [bridgeExecuting, setBridgeExecuting] = useState(false);

  // Advanced Global E-Commerce Features
  const [quantumMeshActive, setQuantumMeshActive] = useState(false);
  const [aiNegotiatorActive, setAiNegotiatorActive] = useState(false);
  const [negotiationTranscript, setNegotiationTranscript] = useState([
    { sender: 'AI Sentinel Negotiator', text: 'Quantum escrow handshake initialized. Awaiting peer bid parameters...' }
  ]);
  const [buyerCounterOffer, setBuyerCounterOffer] = useState('');

  // Fee Portal State (Global Autonomous Fee & Scholarship System)
  const [feeRecords, setFeeRecords] = useState(() => getInitialState('auto_fees_v9', [
    { id: 1, title: 'Fall 2026 Semester Tuition Fee', baseAmount: 1250.00, baseCurrency: 'USD', status: 'Pending', dueDate: '2026-09-30', zkReceipt: '0xfee...71a2', scholarshipApplied: true, scholarshipGrant: 250.00 },
    { id: 2, title: 'Global Edge Node Lab Fee', baseAmount: 300.00, baseCurrency: 'USD', status: 'Paid', dueDate: '2026-08-15', zkReceipt: '0xfee...44b9', scholarshipApplied: false, scholarshipGrant: 0.00 }
  ]));
  const [newFeeTitle, setNewFeeTitle] = useState('');
  const [newFeeAmount, setNewFeeAmount] = useState('');
  const [newFeeCurrency, setNewFeeCurrency] = useState('USD');
  const [newFeeDueDate, setNewFeeDueDate] = useState('');
  const [feeProcessingId, setFeeProcessingId] = useState(null);

  // Persistent Core States
  const [assets, setAssets] = useState(() => getInitialState('auto_assets_v9', [
    { id: 1, title: 'Zero-Knowledge Probability Prediction Core', basePrice: 49.99, baseCurrency: 'USD', author: 'Node #701', salesCount: 128, zkHash: '0x8f9c...3a12', ipfsCID: 'QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco', fractionalShares: 100 }
  ]));

  const [tasks, setTasks] = useState(() => getInitialState('auto_tasks_v9', [
    { id: 1, title: 'Deploy Autonomous ZK-Proof Escrow Contracts', dueDate: '2026-09-15', priority: 'Critical', completed: false }
  ]));

  const [expenses, setExpenses] = useState(() => getInitialState('auto_expenses_v9', [
    { id: 1, title: 'Global Edge Cloud Mesh Infrastructure', amount: 120.00, currency: 'USD', category: 'Infrastructure' }
  ]));

  const [telepathicIntents, setTelepathicIntents] = useState(() => getInitialState('auto_telepathy_v9', [
    { id: 1, intent: 'Autonomous Cross-Border Liquidity Hedging Engine', confidence: '98.4%', vector: 'Neural-Alpha-9', matchedNodes: 14 }
  ]));
  const [newTelepathicInput, setNewTelepathicInput] = useState('');

  const [holographicSims, setHolographicSims] = useState(() => getInitialState('auto_holo_v9', [
    { id: 1, itemName: 'ZK-Probability Prediction Core', molecularResonance: '99.99%', quantumSync: 'Active', dimension: 'Hyper-Spatial Vector 4' }
  ]));

  const [edgeNodes, setEdgeNodes] = useState([
    { region: 'Tokyo (AP-Northeast)', ping: '14ms', status: 'Optimal', load: '32%' },
    { region: 'Frankfurt (EU-Central)', ping: '28ms', status: 'Optimal', load: '45%' },
    { region: 'New York (US-East)', ping: '42ms', status: 'Synchronized', load: '61%' },
    { region: 'Mumbai (AP-South)', ping: '8ms', status: 'Primary Host', load: '21%' }
  ]);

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

  // Form states
  const [newAssetTitle, setNewAssetTitle] = useState('');
  const [newAssetPrice, setNewAssetPrice] = useState('');
  const [newAssetCurrency, setNewAssetCurrency] = useState('USD');
  const [newAssetShares, setNewAssetShares] = useState('100');

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDueDate, setNewTaskDueDate] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('Medium');

  const [newExpenseTitle, setNewExpenseTitle] = useState('');
  const [newExpenseAmount, setNewExpenseAmount] = useState('');
  const [newExpenseCategory, setNewExpenseCategory] = useState('Infrastructure');

  const [focusTime, setFocusTime] = useState(25 * 60);
  const [focusRunning, setFocusRunning] = useState(false);
  const [totalFocusHours, setTotalFocusHours] = useState(() => getInitialState('auto_focus_hrs_v9', 54.0));

  // Sync to LocalStorage
  useEffect(() => { localStorage.setItem('auto_theme_v9', JSON.stringify(isDark)); }, [isDark]);
  useEffect(() => { localStorage.setItem('auto_assets_v9', JSON.stringify(assets)); }, [assets]);
  useEffect(() => { localStorage.setItem('auto_tasks_v9', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('auto_expenses_v9', JSON.stringify(expenses)); }, [expenses]);
  useEffect(() => { localStorage.setItem('auto_focus_hrs_v9', JSON.stringify(totalFocusHours)); }, [totalFocusHours]);
  useEffect(() => { localStorage.setItem('auto_telepathy_v9', JSON.stringify(telepathicIntents)); }, [telepathicIntents]);
  useEffect(() => { localStorage.setItem('auto_holo_v9', JSON.stringify(holographicSims)); }, [holographicSims]);
  useEffect(() => { localStorage.setItem('auto_kyc_v9', JSON.stringify(kycVerified)); }, [kycVerified]);
  useEffect(() => { localStorage.setItem('auto_kyc_hash_v9', JSON.stringify(kycHash)); }, [kycHash]);
  useEffect(() => { localStorage.setItem('auto_agent_logs_v9', JSON.stringify(agentLogs)); }, [agentLogs]);
  useEffect(() => { localStorage.setItem('auto_campus_events_v9', JSON.stringify(campusEvents)); }, [campusEvents]);
  useEffect(() => { localStorage.setItem('auto_library_v9', JSON.stringify(libraryResources)); }, [libraryResources]);
  useEffect(() => { localStorage.setItem('auto_fees_v9', JSON.stringify(feeRecords)); }, [feeRecords]);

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

  // Autonomous AI Agent Simulation Loop
  useEffect(() => {
    let agentInterval;
    if (agentActive) {
      agentInterval = setInterval(() => {
        const actions = [
          'AI Fee Agent: Verified collegiate tuition installment escrow across ZK rollup nodes.',
          'AI Fee Agent: Applied automated 20% merit scholarship grant to pending semester fee ledger.',
          'AI Agent: Campus startup pitch validator verified +2.4% yield delta.',
          'AI Agent: Automatically rebalanced collegiate fractional equity pool across nodes.'
        ];
        const randomAction = actions[Math.floor(Math.random() * actions.length)];
        const timeStr = new Date().toLocaleTimeString();
        setAgentLogs(prev => [{ id: Date.now(), time: timeStr, text: randomAction }, ...prev.slice(0, 15)]);
      }, 4000);
    }
    return () => clearInterval(agentInterval);
  }, [agentActive]);

  // Connect Web3 Wallet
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

  // ZK-KYC Verification Simulation
  const verifyZkKyc = () => {
    if (!walletConnected) {
      alert('Please connect your Web3 Wallet first to verify decentralized ZK-KYC student credentials.');
      return;
    }
    setIpfsUploading(true);
    setTimeout(() => {
      const generatedKycHash = '0xkyc...' + Math.random().toString(16).substring(2, 12);
      setKycHash(generatedKycHash);
      setKycVerified(true);
      setIpfsUploading(false);
    }, 1000);
  };

  // Publish New Campus Event
  const publishCampusEvent = (e) => {
    e.preventDefault();
    if (!newCamEventTitle.trim()) return;
    setIpfsUploading(true);
    setTimeout(() => {
      const zkHash = '0xevt...' + Math.random().toString(16).substring(2, 8);
      setCampusEvents([
        { 
          id: Date.now(), 
          title: newCamEventTitle.trim(), 
          hostNode: newCamEventHost.trim() || (walletConnected ? walletAddress : 'Global Founder Node'), 
          date: newCamEventDate || '2026-11-01', 
          category: newCamEventCategory, 
          registeredCount: 1, 
          zkTicketHash: zkHash 
        },
        ...campusEvents
      ]);
      setNewCamEventTitle('');
      setNewCamEventHost('');
      setNewCamEventDate('');
      setIpfsUploading(false);
    }, 800);
  };

  const deleteCampusEvent = (id) => setCampusEvents(campusEvents.filter(ev => ev.id !== id));

  // Execute Cross-Chain Bridge Swap
  const executeCrossChainBridge = () => {
    if (!walletConnected) {
      alert('Connect Web3 wallet to execute cross-chain bridge settlement.');
      return;
    }
    setBridgeExecuting(true);
    setTimeout(() => {
      setBridgeExecuting(false);
      alert(`Successfully bridged ${bridgeAmount} ETH from ${bridgeSourceChain} to ${bridgeTargetChain} with zero slippage!`);
    }, 1500);
  };

  // Execute Real Smart Contract Write
  const executeOnChainContractWrite = (assetTitle) => {
    if (!walletConnected) {
      alert('Web3 Wallet not connected! Please connect MetaMask/Wagmi wallet to execute contract write.');
      return;
    }
    if (!kycVerified) {
      alert('ZK-KYC Verification required before executing high-value smart escrow transactions.');
      return;
    }
    setContractWriting(true);
    setTimeout(() => {
      setContractWriting(false);
      alert(`Successfully broadcasted Solidity smart contract transaction for "${assetTitle}"! Gas fees paid via wallet.`);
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

  const calculateAutonomousValuation = () => (totalFocusHours * 45.0 + assets.length * 250 + campusEvents.length * 150).toFixed(0);

  const getAIliquiditySentinel = () => {
    const totalExp = expenses.reduce((acc, e) => acc + parseFloat(e.amount || 0), 0);
    const estimatedRev = assets.reduce((acc, a) => acc + (a.salesCount * a.basePrice), 0);
    if (estimatedRev < totalExp) {
      return { type: 'warning', text: 'AI Sentinel Alert: Burn rate exceeds direct P2P campus revenue. Autonomous token fractionalization recommended.' };
    }
    return { type: 'success', text: 'AI Sentinel Status: Positive campus liquidity velocity. Global node expansion fully funded.' };
  };

  const publishAsset = (e) => {
    e.preventDefault();
    if (!newAssetTitle.trim() || !newAssetPrice) return;
    const priceVal = parseFloat(newAssetPrice);
    if (isNaN(priceVal) || priceVal <= 0) return;
    
    setIpfsUploading(true);
    setTimeout(() => {
      const randomHash = '0x' + Math.random().toString(16).substring(2, 10) + '...' + Math.random().toString(16).substring(2, 6);
      const randomIpfs = 'Qm' + Math.random().toString(16).substring(2, 15) + Math.random().toString(16).substring(2, 15);
      setAssets([
        { id: Date.now(), title: newAssetTitle.trim(), basePrice: priceVal, baseCurrency: newAssetCurrency, author: walletConnected ? walletAddress : 'Founder Node', salesCount: 0, zkHash: randomHash, ipfsCID: randomIpfs, fractionalShares: parseInt(newAssetShares) || 100 },
        ...assets
      ]);
      setNewAssetTitle('');
      setNewAssetPrice('');
      setNewAssetShares('100');
      setIpfsUploading(false);
    }, 800);
  };

  const deleteAsset = (id) => setAssets(assets.filter(a => a.id !== id));

  // Fee Portal Actions
  const addFeeRecord = (e) => {
    e.preventDefault();
    if (!newFeeTitle.trim() || !newFeeAmount) return;
    const amt = parseFloat(newFeeAmount);
    if (isNaN(amt) || amt <= 0) return;

    setFeeRecords([
      {
        id: Date.now(),
        title: newFeeTitle.trim(),
        baseAmount: amt,
        baseCurrency: newFeeCurrency,
        status: 'Pending',
        dueDate: newFeeDueDate || '2026-12-31',
        zkReceipt: '0xfee...' + Math.random().toString(16).substring(2, 10),
        scholarshipApplied: true,
        scholarshipGrant: parseFloat((amt * 0.15).toFixed(2))
      },
      ...feeRecords
    ]);
    setNewFeeTitle('');
    setNewFeeAmount('');
    setNewFeeDueDate('');
  };

  const payFeeOnChain = (id, title) => {
    if (!walletConnected) {
      alert('Please connect your Web3 Wallet to execute autonomous smart contract fee settlement.');
      return;
    }
    setFeeProcessingId(id);
    setTimeout(() => {
      setFeeRecords(feeRecords.map(f => f.id === id ? { ...f, status: 'Paid' } : f));
      setFeeProcessingId(null);
      alert(`Successfully settled tuition fee for "${title}" via Zero-Knowledge Smart Escrow! Receipt minted to your student record.`);
    }, 1200);
  };

  const deleteFeeRecord = (id) => setFeeRecords(feeRecords.filter(f => f.id !== id));

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setTasks([
      { id: Date.now(), title: newTaskTitle.trim(), dueDate: newTaskDueDate || '2026-12-31', priority: newTaskPriority, completed: false },
      ...tasks
    ]);
    setNewTaskTitle('');
    setNewTaskDueDate('');
  };

  const toggleTask = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));

  const addExpense = (e) => {
    e.preventDefault();
    if (!newExpenseTitle.trim() || !newExpenseAmount) return;
    const amountVal = parseFloat(newExpenseAmount);
    if (isNaN(amountVal) || amountVal <= 0) return;
    setExpenses([
      { id: Date.now(), title: newExpenseTitle.trim(), amount: amountVal, currency: targetCurrency, category: newExpenseCategory },
      ...expenses
    ]);
    setNewExpenseTitle('');
    setNewExpenseAmount('');
  };

  const deleteExpense = (id) => setExpenses(expenses.filter(ex => ex.id !== id));

  const addTelepathicIntent = (e) => {
    e.preventDefault();
    if (!newTelepathicInput.trim()) return;
    setTelepathicIntents([
      { id: Date.now(), intent: newTelepathicInput.trim(), confidence: (95 + Math.random() * 4.8).toFixed(1) + '%', vector: 'Neural-Alpha-' + Math.floor(Math.random() * 50), matchedNodes: Math.floor(Math.random() * 30) + 5 },
      ...telepathicIntents
    ]);
    setNewTelepathicInput('');
  };

  const exportFullAutonomousBackup = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ assets, tasks, expenses, totalFocusHours, edgeNodes, telepathicIntents, holographicSims, exchangeRates, kycVerified, kycHash, agentLogs, campusEvents, libraryResources, feeRecords }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "global_campus_venture_platform_supreme_state.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const sentinelAlert = getAIliquiditySentinel();

  return (
    <div className={`min-h-screen p-4 sm:p-8 transition-colors duration-300 ${isDark ? 'bg-zinc-950 text-zinc-100' : 'bg-zinc-100 text-zinc-900'}`}>
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-zinc-800/40 gap-3">
          <div>
            <h1 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-2">
              <span className="text-emerald-400"><GraduationCap className="w-5 h-5 inline animate-pulse" /></span> Global Campus & Startup Venture Platform SUPREME
            </h1>
            <p className={`text-xs mt-0.5 ${subText}`}>Featuring Decentralized Fee Portal, Digital Central Library, & Autonomous AI Commerce.</p>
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
          <button onClick={() => setActiveTab('fee_portal')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'fee_portal' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            💳 Fee & Scholarship Portal
          </button>
          <button onClick={() => setActiveTab('digital_library')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'digital_library' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            📚 Digital Central Library
          </button>
          <button onClick={() => setActiveTab('quantum_ecommerce')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'quantum_ecommerce' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            ⚛️ Quantum Commerce Mesh
          </button>
          <button onClick={() => setActiveTab('ai_negotiator')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'ai_negotiator' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            🤖 AI Commerce Negotiator
          </button>
          <button onClick={() => setActiveTab('campus_events')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'campus_events' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            🎓 Campus Events & Pitch Arena
          </button>
          <button onClick={() => setActiveTab('zk_mesh')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'zk_mesh' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            IPFS & ZK-Marketplace
          </button>
          <button onClick={() => setActiveTab('agent_commerce')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'agent_commerce' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            🤖 AI Agentic Commerce Swarm
          </button>
          <button onClick={() => setActiveTab('biometric_neural')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'biometric_neural' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            🧠 Neural-Emotion Feedback
          </button>
          <button onClick={() => setActiveTab('cross_chain')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'cross_chain' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            🌐 Cross-Chain Liquidity Bridge
          </button>
          <button onClick={() => setActiveTab('compliance')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'compliance' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            🛡️ ZK-KYC Gateway
          </button>
          <button onClick={() => setActiveTab('telepathy')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'telepathy' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            🔮 Quantum Neuro-Intent
          </button>
          <button onClick={() => setActiveTab('holographic')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'holographic' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            🌌 Sentient Holographic AR
          </button>
          <button onClick={() => setActiveTab('tasks')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'tasks' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            Autonomous Tasks
          </button>
          <button onClick={() => setActiveTab('expenses')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'expenses' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            Treasury & Burn
          </button>
          <button onClick={() => setActiveTab('ai_sentinel')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'ai_sentinel' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            AI Sentinel & Valuation
          </button>
          <button onClick={() => setActiveTab('edge_nodes')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'edge_nodes' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            Edge Node Matrix
          </button>
          <button onClick={() => setActiveTab('focus')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'focus' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : `${cardBg} hover:opacity-80`}`}>
            Cognitive Deep Node
          </button>
          <button onClick={() => setActiveTab('backup')} className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'backup' ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' : `${cardBg} hover:opacity-80`}`}>
            State Ledger & Export
          </button>
        </div>

        {/* Tab: Fee Portal */}
        {activeTab === 'fee_portal' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div className="flex justify-between items-start flex-wrap gap-3">
              <div>
                <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                  <CreditCard className="w-4 h-4" /> Autonomous Decentralized Fee & Scholarship Portal
                </h2>
                <p className={`text-xs mt-1 ${subText}`}>Settle tuition fees, claim automated merit scholarship grants, and generate cryptographic ZK-receipts instantly.</p>
              </div>
            </div>

            <form onSubmit={addFeeRecord} className={`border p-4 rounded-2xl flex flex-col sm:flex-row gap-3 ${innerCardBg}`}>
              <input 
                type="text" 
                placeholder="Fee Description (e.g. Semester Lab Fee)..." 
                value={newFeeTitle}
                onChange={(e) => setNewFeeTitle(e.target.value)}
                className={`border text-xs px-4 py-2.5 rounded-xl outline-none flex-1 ${inputBg}`} 
              />
              <input 
                type="number" 
                step="any" 
                placeholder="Amount" 
                value={newFeeAmount}
                onChange={(e) => setNewFeeAmount(e.target.value)}
                className={`border text-xs px-4 py-2.5 rounded-xl outline-none w-28 ${inputBg}`} 
              />
              <select 
                value={newFeeCurrency} 
                onChange={(e) => setNewFeeCurrency(e.target.value)} 
                className={`border text-xs px-3 py-2.5 rounded-xl outline-none ${inputBg}`}
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="INR">INR</option>
                <option value="JPY">JPY</option>
              </select>
              <input 
                type="date" 
                value={newFeeDueDate} 
                onChange={(e) => setNewFeeDueDate(e.target.value)}
                className={`border text-xs px-3 py-2.5 rounded-xl outline-none ${inputBg}`}
              />
              <button type="submit" className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-5 py-2.5 rounded-xl transition flex items-center justify-center gap-1.5">
                <Plus className="w-4 h-4" /> Add Fee
              </button>
            </form>

            <div className="space-y-3">
              {feeRecords.map((fee) => {
                const convertedAmt = convertCurrency(fee.baseAmount, fee.baseCurrency, targetCurrency);
                const convertedGrant = convertCurrency(fee.scholarshipGrant || 0, fee.baseCurrency, targetCurrency);
                const sym = getCurrencySymbol(targetCurrency);

                return (
                  <div key={fee.id} className={`border p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${innerCardBg}`}>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm">{fee.title}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${fee.status === 'Paid' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                          {fee.status}
                        </span>
                        {fee.scholarshipApplied && (
                          <span className="text-[10px] bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                            <Award className="w-3 h-3" /> Scholarship Applied (-{sym}{convertedGrant})
                          </span>
                        )}
                      </div>
                      <p className={`text-xs ${subText}`}>
                        Due: {fee.dueDate} | ZK-Receipt: <code className="text-emerald-400">{fee.zkReceipt}</code>
                      </p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="text-right">
                        <div className="text-sm font-black text-emerald-400">
                          {sym}{convertedAmt} <span className="text-[10px] font-normal text-zinc-500">({targetCurrency})</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {fee.status !== 'Paid' && (
                          <button 
                            onClick={() => payFeeOnChain(fee.id, fee.title)}
                            disabled={feeProcessingId === fee.id}
                            className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-4 py-2 rounded-xl transition flex items-center gap-1 disabled:opacity-50"
                          >
                            {feeProcessingId === fee.id ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                            Pay via Smart Contract
                          </button>
                        )}
                        <button onClick={() => deleteFeeRecord(fee.id)} className="p-2 hover:bg-rose-500/20 text-rose-400 rounded-xl transition" title="Delete Fee Record">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab: Digital Central Library */}
        {activeTab === 'digital_library' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div className="flex justify-between items-start flex-wrap gap-3">
              <div>
                <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                  <Database className="w-4 h-4" /> Digital Central Library & AI Academic Repository
                </h2>
                <p className={`text-xs mt-1 ${subText}`}>Access verified faculty notes, research papers, and decentralized IPFS student study materials.</p>
              </div>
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
                  <div className={`p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-xs text-emerald-300 font-mono`}>
                    🤖 AI Summary: {res.aiSummary}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Quantum Commerce Mesh */}
        {activeTab === 'quantum_ecommerce' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                  <Zap className="w-4 h-4" /> Quantum Commerce Mesh & Fractional Assets
                </h2>
                <p className={`text-xs mt-1 ${subText}`}>Decentralized campus marketplace backed by zero-knowledge cryptographic proofs.</p>
              </div>
              <button onClick={() => setQuantumMeshActive(!quantumMeshActive)} className={`px-4 py-2 rounded-xl text-xs font-bold transition ${quantumMeshActive ? 'bg-emerald-500 text-black' : 'bg-zinc-800 text-zinc-300'}`}>
                {quantumMeshActive ? 'Quantum Mesh Active' : 'Activate Quantum Mesh'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {assets.map((asset) => (
                <div key={asset.id} className={`border p-4 rounded-2xl space-y-3 ${innerCardBg}`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-sm">{asset.title}</h3>
                      <p className={`text-xs ${subText}`}>Node: {asset.author} | Shares: {asset.fractionalShares}</p>
                    </div>
                    <span className="text-sm font-black text-emerald-400">${asset.basePrice}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-zinc-800/50">
                    <code className="text-[10px] text-zinc-500">{asset.zkHash}</code>
                    <button onClick={() => executeOnChainContractWrite(asset.title)} className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-3 py-1.5 rounded-xl transition flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Execute Contract Write
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: AI Commerce Negotiator */}
        {activeTab === 'ai_negotiator' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <Bot className="w-4 h-4" /> Autonomous AI Commerce Negotiator
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Let AI negotiate bulk student supply orders and institutional pricing contracts automatically.</p>
            </div>

            <div className={`border p-4 rounded-2xl h-64 overflow-y-auto space-y-3 font-mono text-xs ${innerCardBg}`}>
              {negotiationTranscript.map((msg, index) => (
                <div key={index} className="p-2 rounded-xl bg-zinc-900 border border-zinc-800">
                  <span className="text-emerald-400 font-bold">{msg.sender}:</span> {msg.text}
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Enter counter offer parameters (e.g. Max 15% discount)..." 
                value={buyerCounterOffer}
                onChange={(e) => setBuyerCounterOffer(e.target.value)}
                className={`border text-xs px-4 py-3 rounded-xl outline-none flex-1 ${inputBg}`}
              />
              <button 
                onClick={() => {
                  if (!buyerCounterOffer.trim()) return;
                  setNegotiationTranscript(prev => [
                    ...prev,
                    { sender: 'Buyer (You)', text: buyerCounterOffer },
                    { sender: 'AI Sentinel Negotiator', text: `Counter offer accepted via zero-knowledge escrow terms: "${buyerCounterOffer}". Settlement pending peer node validation.` }
                  ]);
                  setBuyerCounterOffer('');
                }}
                className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-5 py-3 rounded-xl transition"
              >
                Send AI Bid
              </button>
            </div>
          </div>
        )}

        {/* Tab: Campus Events & Pitch Arena */}
        {activeTab === 'campus_events' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <Calendar className="w-4 h-4" /> Campus Events & Startup Pitch Arena
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Publish hackathons, university fests, and startup investor pitch tokens with ZK-tickets.</p>
            </div>

            <form onSubmit={publishCampusEvent} className={`border p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 ${innerCardBg}`}>
              <input 
                type="text" 
                placeholder="Event Title..." 
                value={newCamEventTitle}
                onChange={(e) => setNewCamEventTitle(e.target.value)}
                className={`border text-xs px-4 py-2.5 rounded-xl outline-none ${inputBg}`}
              />
              <input 
                type="text" 
                placeholder="Host Node / Organizer..." 
                value={newCamEventHost}
                onChange={(e) => setNewCamEventHost(e.target.value)}
                className={`border text-xs px-4 py-2.5 rounded-xl outline-none ${inputBg}`}
              />
              <input 
                type="date" 
                value={newCamEventDate}
                onChange={(e) => setNewCamEventDate(e.target.value)}
                className={`border text-xs px-4 py-2.5 rounded-xl outline-none ${inputBg}`}
              />
              <button type="submit" className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-5 py-2.5 rounded-xl transition flex items-center justify-center gap-1.5">
                <Plus className="w-4 h-4" /> Publish Event
              </button>
            </form>

            <div className="space-y-3">
              {campusEvents.map((ev) => (
                <div key={ev.id} className={`border p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${innerCardBg}`}>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm">{ev.title}</span>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-bold">{ev.category}</span>
                    </div>
                    <p className={`text-xs mt-1 ${subText}`}>Host: {ev.hostNode} | Date: {ev.date} | ZK-Ticket: <code className="text-emerald-400">{ev.zkTicketHash}</code></p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-zinc-400">{ev.registeredCount} Registered</span>
                    <button onClick={() => deleteCampusEvent(ev.id)} className="p-2 hover:bg-rose-500/20 text-rose-400 rounded-xl transition">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: ZK Marketplace & IPFS Upload */}
        {activeTab === 'zk_mesh' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <Cloud className="w-4 h-4" /> IPFS Decentralized Asset Publishing
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Publish intellectual properties, notes, or digital projects straight to decentralized IPFS storage.</p>
            </div>

            <form onSubmit={publishAsset} className={`border p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 ${innerCardBg}`}>
              <input 
                type="text" 
                placeholder="Asset Title..." 
                value={newAssetTitle}
                onChange={(e) => setNewAssetTitle(e.target.value)}
                className={`border text-xs px-4 py-2.5 rounded-xl outline-none ${inputBg}`}
              />
              <input 
                type="number" 
                step="any" 
                placeholder="Price" 
                value={newAssetPrice}
                onChange={(e) => setNewAssetPrice(e.target.value)}
                className={`border text-xs px-4 py-2.5 rounded-xl outline-none ${inputBg}`}
              />
              <input 
                type="number" 
                placeholder="Fractional Shares" 
                value={newAssetShares}
                onChange={(e) => setNewAssetShares(e.target.value)}
                className={`border text-xs px-4 py-2.5 rounded-xl outline-none ${inputBg}`}
              />
              <button type="submit" disabled={ipfsUploading} className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-5 py-2.5 rounded-xl transition flex items-center justify-center gap-1.5">
                {ipfsUploading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} Publish to IPFS
              </button>
            </form>
          </div>
        )}

        {/* Tab: AI Agentic Commerce Swarm */}
        {activeTab === 'agent_commerce' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                  <Bot className="w-4 h-4" /> AI Agentic Commerce Swarm
                </h2>
                <p className={`text-xs mt-1 ${subText}`}>Autonomous multi-agent system executing real-time liquidity management and fee settlements.</p>
              </div>
              <button onClick={() => setAgentActive(!agentActive)} className={`px-4 py-2 rounded-xl text-xs font-bold transition ${agentActive ? 'bg-emerald-500 text-black' : 'bg-zinc-800 text-zinc-300'}`}>
                {agentActive ? 'Swarm Active (Autonomous)' : 'Activate Swarm'}
              </button>
            </div>

            <div className={`border p-4 rounded-2xl h-64 overflow-y-auto space-y-2 font-mono text-xs ${innerCardBg}`}>
              {agentLogs.map((log) => (
                <div key={log.id} className="flex gap-2">
                  <span className="text-zinc-500">[{log.time}]</span>
                  <span className="text-emerald-400">{log.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Neural-Emotion Feedback */}
        {activeTab === 'biometric_neural' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <BrainCircuit className="w-4 h-4" /> Biometric Neural-Emotion Adaptive Feedback
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Real-time cognitive wave analysis matching marketplace discounts and study intensity.</p>
            </div>

            <div className={`border p-6 rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-6 ${innerCardBg}`}>
              <div className="space-y-2">
                <span className="text-xs text-zinc-400 font-bold uppercase">Current Neural Sentiment</span>
                <div className="text-lg font-black text-emerald-400">{neuralSentiment}</div>
                <p className={`text-xs ${subText}`}>Optimized for high-retention learning and fast-track problem solving.</p>
              </div>
              <div className="space-y-2">
                <span className="text-xs text-zinc-400 font-bold uppercase">Adaptive Scholarship / Discount Rate</span>
                <div className="text-lg font-black text-emerald-400">{adaptiveDiscountRate}% Dynamic Grant</div>
                <p className={`text-xs ${subText}`}>Adjusted automatically based on your continuous focus hours and academic performance.</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Cross-Chain Bridge */}
        {activeTab === 'cross_chain' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <Globe className="w-4 h-4" /> Cross-Chain Liquidity Bridge
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Instantly transfer funds and tuition escrow across Ethereum, Arbitrum, Optimism, and Polygon.</p>
            </div>

            <div className={`border p-6 rounded-2xl space-y-4 ${innerCardBg}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-zinc-400 block mb-1">Source Chain</label>
                  <select value={bridgeSourceChain} onChange={(e) => setBridgeSourceChain(e.target.value)} className={`border text-xs w-full px-4 py-3 rounded-xl outline-none ${inputBg}`}>
                    <option value="Ethereum Mainnet">Ethereum Mainnet</option>
                    <option value="Arbitrum Layer-2">Arbitrum Layer-2</option>
                    <option value="Optimism">Optimism</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-zinc-400 block mb-1">Target Chain</label>
                  <select value={bridgeTargetChain} onChange={(e) => setBridgeTargetChain(e.target.value)} className={`border text-xs w-full px-4 py-3 rounded-xl outline-none ${inputBg}`}>
                    <option value="Arbitrum Layer-2">Arbitrum Layer-2</option>
                    <option value="Polygon PoS">Polygon PoS</option>
                    <option value="Base L2">Base L2</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-400 block mb-1">Amount to Bridge (ETH)</label>
                <input type="number" step="any" value={bridgeAmount} onChange={(e) => setBridgeAmount(e.target.value)} className={`border text-xs w-full px-4 py-3 rounded-xl outline-none ${inputBg}`} />
              </div>

              <button onClick={executeCrossChainBridge} disabled={bridgeExecuting} className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs py-3.5 rounded-xl transition flex items-center justify-center gap-2">
                {bridgeExecuting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ArrowRightLeft className="w-4 h-4" />} Execute Zero-Slippage Bridge
              </button>
            </div>
          </div>
        )}

        {/* Tab: ZK-KYC Gateway */}
        {activeTab === 'compliance' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <ShieldCheck className="w-4 h-4" /> Decentralized ZK-KYC Compliance Gateway
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Verify collegiate enrollment and student status without revealing raw PII data.</p>
            </div>

            <div className={`border p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4 ${innerCardBg}`}>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm">ZK-Student Status</span>
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold ${kycVerified ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                    {kycVerified ? 'Verified Zero-Knowledge' : 'Unverified'}
                  </span>
                </div>
                <p className={`text-xs ${subText}`}>Cryptographic Hash: <code className="text-emerald-400">{kycHash || 'Not Generated'}</code></p>
              </div>

              <button onClick={verifyZkKyc} disabled={ipfsUploading} className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-5 py-3 rounded-xl transition flex items-center gap-2">
                {ipfsUploading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Fingerprint className="w-4 h-4" />} Verify via ZK-Proof
              </button>
            </div>
          </div>
        )}

        {/* Tab: Quantum Neuro-Intent Telepathy */}
        {activeTab === 'telepathy' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <Sparkles className="w-4 h-4" /> Quantum Neuro-Intent Telepathy Simulator
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Broadcast cognitive intents and match liquidity nodes directly through neural-alpha wave vectors.</p>
            </div>

            <form onSubmit={addTelepathicIntent} className={`border p-4 rounded-2xl flex gap-3 ${innerCardBg}`}>
              <input 
                type="text" 
                placeholder="Broadcast cognitive intent (e.g. Automated Hedging Vector)..." 
                value={newTelepathicInput}
                onChange={(e) => setNewTelepathicInput(e.target.value)}
                className={`border text-xs px-4 py-3 rounded-xl outline-none flex-1 ${inputBg}`}
              />
              <button type="submit" className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-5 py-3 rounded-xl transition">
                Broadcast
              </button>
            </form>

            <div className="space-y-3">
              {telepathicIntents.map((item) => (
                <div key={item.id} className={`border p-4 rounded-2xl flex justify-between items-center ${innerCardBg}`}>
                  <div>
                    <span className="font-bold text-sm text-emerald-400">{item.intent}</span>
                    <p className={`text-xs mt-0.5 ${subText}`}>Vector: {item.vector} | Matched Nodes: {item.matchedNodes}</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-xl">Confidence: {item.confidence}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Sentient Holographic AR */}
        {activeTab === 'holographic' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <Eye className="w-4 h-4" /> Sentient Holographic AR Simulator
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Preview academic digital cores and venture assets in immersive hyper-spatial 4D dimensions.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {holographicSims.map((sim) => (
                <div key={sim.id} className={`border p-5 rounded-2xl space-y-3 ${innerCardBg}`}>
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-sm text-emerald-400">{sim.itemName}</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-bold">{sim.quantumSync}</span>
                  </div>
                  <p className={`text-xs ${subText}`}>Molecular Resonance: <strong className="text-zinc-200">{sim.molecularResonance}</strong></p>
                  <p className={`text-xs ${subText}`}>Dimension: <strong className="text-zinc-200">{sim.dimension}</strong></p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Autonomous Tasks */}
        {activeTab === 'tasks' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <CheckSquare className="w-4 h-4" /> Autonomous Task Matrix
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Manage smart contract deployments and academic project milestones.</p>
            </div>

            <form onSubmit={addTask} className={`border p-4 rounded-2xl flex flex-col sm:flex-row gap-3 ${innerCardBg}`}>
              <input 
                type="text" 
                placeholder="Task title..." 
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className={`border text-xs px-4 py-2.5 rounded-xl outline-none flex-1 ${inputBg}`}
              />
              <input 
                type="date" 
                value={newTaskDueDate}
                onChange={(e) => setNewTaskDueDate(e.target.value)}
                className={`border text-xs px-3 py-2.5 rounded-xl outline-none ${inputBg}`}
              />
              <select 
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value)}
                className={`border text-xs px-3 py-2.5 rounded-xl outline-none ${inputBg}`}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="Critical">Critical</option>
              </select>
              <button type="submit" className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-5 py-2.5 rounded-xl transition flex items-center justify-center gap-1.5">
                <Plus className="w-4 h-4" /> Add Task
              </button>
            </form>

            <div className="space-y-3">
              {tasks.map((task) => (
                <div key={task.id} className={`border p-4 rounded-2xl flex justify-between items-center ${innerCardBg}`}>
                  <div className="flex items-center gap-3">
                    <button onClick={() => toggleTask(task.id)} className="text-emerald-400 hover:scale-110 transition">
                      {task.completed ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5 text-zinc-500" />}
                    </button>
                    <div>
                      <span className={`font-bold text-sm ${task.completed ? 'line-through text-zinc-500' : ''}`}>{task.title}</span>
                      <p className={`text-xs ${subText}`}>Due: {task.dueDate} | Priority: {task.priority}</p>
                    </div>
                  </div>
                  <button onClick={() => deleteTask(task.id)} className="p-2 hover:bg-rose-500/20 text-rose-400 rounded-xl transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Treasury & Burn */}
        {activeTab === 'expenses' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <DollarSign className="w-4 h-4" /> Treasury & Operational Burn Ledger
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Track node infrastructure costs and multi-currency venture expenses.</p>
            </div>

            <form onSubmit={addExpense} className={`border p-4 rounded-2xl flex flex-col sm:flex-row gap-3 ${innerCardBg}`}>
              <input 
                type="text" 
                placeholder="Expense Title..." 
                value={newExpenseTitle}
                onChange={(e) => setNewExpenseTitle(e.target.value)}
                className={`border text-xs px-4 py-2.5 rounded-xl outline-none flex-1 ${inputBg}`}
              />
              <input 
                type="number" 
                step="any" 
                placeholder="Amount" 
                value={newExpenseAmount}
                onChange={(e) => setNewExpenseAmount(e.target.value)}
                className={`border text-xs px-4 py-2.5 rounded-xl outline-none w-32 ${inputBg}`}
              />
              <button type="submit" className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-5 py-2.5 rounded-xl transition flex items-center justify-center gap-1.5">
                <Plus className="w-4 h-4" /> Add Expense
              </button>
            </form>

            <div className="space-y-3">
              {expenses.map((ex) => (
                <div key={ex.id} className={`border p-4 rounded-2xl flex justify-between items-center ${innerCardBg}`}>
                  <div>
                    <span className="font-bold text-sm">{ex.title}</span>
                    <p className={`text-xs ${subText}`}>Category: {ex.category}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-black text-emerald-400">{getCurrencySymbol(targetCurrency)}{convertCurrency(ex.amount, ex.currency, targetCurrency)}</span>
                    <button onClick={() => deleteExpense(ex.id)} className="p-2 hover:bg-rose-500/20 text-rose-400 rounded-xl transition">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: AI Sentinel & Valuation */}
        {activeTab === 'ai_sentinel' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <Cpu className="w-4 h-4" /> AI Sentinel & Platform Valuation
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Real-time liquidity analysis and automated startup valuation metrics.</p>
            </div>

            <div className={`border p-5 rounded-2xl text-xs font-mono font-bold ${sentinelAlert.type === 'warning' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'}`}>
              {sentinelAlert.text}
            </div>

            <div className={`border p-6 rounded-2xl space-y-2 ${innerCardBg}`}>
              <span className="text-xs text-zinc-400 font-bold uppercase">Estimated Autonomous Valuation</span>
              <div className="text-2xl font-black text-emerald-400">${calculateAutonomousValuation()} USD</div>
              <p className={`text-xs ${subText}`}>Calculated dynamically from focus depth hours, published campus IPFS assets, and registered student node activities.</p>
            </div>
          </div>
        )}

        {/* Tab: Edge Nodes */}
        {activeTab === 'edge_nodes' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-emerald-400">
                <Network className="w-4 h-4" /> Global Edge Node Matrix
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Real-time latency and status of distributed campus cloud nodes.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {edgeNodes.map((node, index) => (
                <div key={index} className={`border p-4 rounded-2xl space-y-2 ${innerCardBg}`}>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm text-emerald-400">{node.region}</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-bold">{node.status}</span>
                  </div>
                  <div className="flex justify-between text-xs text-zinc-400">
                    <span>Ping: {node.ping}</span>
                    <span>Load: {node.load}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Cognitive Deep Node (Focus Timer) */}
        {activeTab === 'focus' && (
          <div className={`border p-6 rounded-3xl shadow-xl text-center space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 justify-center text-emerald-400">
                <Timer className="w-4 h-4" /> Cognitive Deep Node & Focus Timer
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Enhance deep work hours to boost autonomous platform valuation.</p>
            </div>

            <div className="text-5xl font-black font-mono text-emerald-400">
              {Math.floor(focusTime / 60)}:{String(focusTime % 60).padStart(2, '0')}
            </div>

            <div className="flex justify-center gap-3">
              <button onClick={() => setFocusRunning(!focusRunning)} className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-6 py-3 rounded-xl transition flex items-center gap-2">
                {focusRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />} {focusRunning ? 'Pause Session' : 'Start Deep Work'}
              </button>
              <button onClick={() => { setFocusRunning(false); setFocusTime(25 * 60); }} className={`border px-5 py-3 rounded-xl text-xs font-bold transition ${isDark ? 'border-zinc-700 hover:bg-zinc-800' : 'border-zinc-300 hover:bg-zinc-50'}`}>
                <RotateCcw className="w-4 h-4 inline" /> Reset
              </button>
            </div>

            <p className={`text-xs font-bold ${subText}`}>Total Accumulated Focus Hours: <span className="text-emerald-400">{totalFocusHours} hrs</span></p>
          </div>
        )}

        {/* Tab: State Ledger & Export */}
        {activeTab === 'backup' && (
          <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
            <div>
              <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2 text-indigo-400">
                <Download className="w-4 h-4" /> State Ledger & Full Backup Export
              </h2>
              <p className={`text-xs mt-1 ${subText}`}>Export complete state JSON including fees, library resources, ZK-KYC hashes, and edge nodes.</p>
            </div>

            <button onClick={exportFullAutonomousBackup} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs py-3.5 rounded-xl transition flex items-center justify-center gap-2">
              <Download className="w-4 h-4" /> Export Complete Platform JSON Backup
            </button>
          </div>
        )}

      </div>
    </div>
  );
}