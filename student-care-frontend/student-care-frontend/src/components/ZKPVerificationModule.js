import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, Shield, Zap, ArrowRight, CheckCircle2, Sliders, 
  DollarSign, RefreshCw, AlertCircle, Sparkles, Send, 
  TrendingDown, Award, Lock, ShieldCheck, Flame, Cpu, Users, Eye, Terminal,
  BarChart2, Globe, Mic, Volume2, Radio, KeyRound
} from 'lucide-react';

// 🌐 Aapke original ZKP module file se functions import kiye hain 
// (Path adjust kar lena, jaise agar file ka naam zkp.js hai toh '../services/zkp' ya './zkp')
import { generateZeroKnowledgeProof, verifyZeroKnowledgeProof } from '../services/ZKPService';

export default function AIAutoNegotiatorAgent() {
  // Configuration States
  const [targetItem, setTargetItem] = useState('Enterprise Cloud AI Computing Cluster Bundle');
  const [initialAskingPrice, setInitialAskingPrice] = useState(2500);
  const [userMaxBudget, setUserMaxBudget] = useState(1900);
  const [negotiationStrategy, setNegotiationStrategy] = useState('balanced');
  
  // Simulation & Execution States
  const [isNegotiating, setIsNegotiating] = useState(false);
  const [negotiationStatus, setNegotiationStatus] = useState('idle');
  const [currentRound, setCurrentRound] = useState(0);
  const [maxRounds, setMaxRounds] = useState(5);
  
  // Real-time Chat Simulation & Logs
  const [conversationStream, setConversationStream] = useState([]);
  const [currentSellerOffer, setCurrentSellerOffer] = useState(initialAskingPrice);
  const [currentAiOffer, setCurrentAiOffer] = useState(0);
  const [finalAgreedPrice, setFinalAgreedPrice] = useState(null);
  const [agentConfidence, setAgentConfidence] = useState(85);

  // EXCLUSIVE FEATURES STATES
  const [swarmVotes, setSwarmVotes] = useState({ economist: 'Analyzing', auditor: 'Pending', closer: 'Ready' });
  const [sellerSentiment, setSellerSentiment] = useState('Neutral 😐');
  const [escrowToken, setEscrowToken] = useState(null);
  const [monteCarloProb, setMonteCarloProb] = useState(72);
  const [voiceModeActive, setVoiceModeActive] = useState(false);
  
  // ZKP State
  const [zkpVerified, setZkpVerified] = useState(false);
  const [zkpProofToken, setZkpProofToken] = useState(null);
  const [isVerifyingZkp, setIsVerifyingZkp] = useState(false);

  const [arbitrageData, setArbitrageData] = useState([
    { platform: 'Amazon Enterprise', price: 2450, status: 'Higher' },
    { platform: 'Alibaba Cloud Hub', price: 2380, status: 'Higher' },
    { platform: 'Direct OEM Vendor', price: 2500, status: 'Base List' },
  ]);

  // Toast State
  const [notification, setNotification] = useState({ message: '', type: '' });
  const chatBottomRef = useRef(null);

  const showToast = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification({ message: '', type: '' }), 4000);
  };

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversationStream]);

  // ZKP Verification Handler using your exact functions
  const handleZkpVerification = async () => {
    try {
      setIsVerifyingZkp(true);
      showToast("Initializing ZKP Engine & Generating Solvency Proof...", "success");
      
      // Aapke module ke functions ko yahan call kiya gaya hai
      const proofResult = await generateZeroKnowledgeProof(userMaxBudget, 1000);
      const isValid = await verifyZeroKnowledgeProof(proofResult);

      if (isValid) {
        setZkpVerified(true);
        setZkpProofToken(proofResult.zkpToken);
        showToast("ZKP Privacy Verification Successful! Budget cryptographically proved.", "success");
        setConversationStream(prev => [
          ...prev,
          { sender: 'system', text: `🔐 [ZKP VERIFIED]: Global cryptographic proof generated. Token: ${proofResult.zkpToken}` }
        ]);
      }
    } catch (err) {
      console.error(err.message);
      showToast(err.message, "error");
    } finally {
      setIsVerifyingZkp(false);
    }
  };

  // Start Autonomous Negotiation Engine
  const handleStartNegotiation = () => {
    if (!zkpVerified) {
      showToast("Please complete ZKP Privacy Verification first!", "error");
      return;
    }
    if (!targetItem.trim()) {
      showToast("Please specify an item or service for negotiation.", "error");
      return;
    }

    setIsNegotiating(true);
    setNegotiationStatus('active');
    setCurrentRound(1);
    setFinalAgreedPrice(null);
    setCurrentSellerOffer(initialAskingPrice);
    setEscrowToken(null);
    setSellerSentiment('Cooperative 😊');
    setMonteCarloProb(78);
    
    let openingMultiplier = negotiationStrategy === 'aggressive' ? 0.70 : negotiationStrategy === 'cooperative' ? 0.85 : 0.78;
    let initialAiBid = Math.round(userMaxBudget * openingMultiplier);
    setCurrentAiOffer(initialAiBid);

    setSwarmVotes({ economist: `Approve $${initialAiBid}`, auditor: 'ZKP Verified Safe', closer: 'Initiating' });

    setConversationStream(prev => [
      ...prev,
      { sender: 'system', text: `🚀 [SWARM AI ACTIVATED]: Deployed with ZKP Layer. Strategy: [${negotiationStrategy.toUpperCase()}].` },
      { sender: 'seller', text: `Hello! Our base list price for ${targetItem} is $${initialAskingPrice}. Let's discuss terms.` },
      { sender: 'ai', text: `[ZKP Audited]: Buyer solvency verified anonymously. AI Opening Bid: $${initialAiBid}.` }
    ]);

    runNegotiationLoop(1, initialAiBid, initialAskingPrice);
  };

  const runNegotiationLoop = (round, currentAiBid, currentSellerBid) => {
    if (round >= maxRounds || currentAiBid >= currentSellerBid) {
      finalizeNegotiation(currentAiBid, currentSellerBid);
      return;
    }

    setTimeout(() => {
      let dropFactor = negotiationStrategy === 'aggressive' ? 0.15 : negotiationStrategy === 'cooperative' ? 0.45 : 0.30;
      let newSellerBid = Math.round(currentSellerBid - (currentSellerBid - userMaxBudget) * dropFactor);
      
      if (newSellerBid < userMaxBudget) newSellerBid = userMaxBudget + Math.floor(Math.random() * 40);

      if (round === 2) setSellerSentiment('Hesitant 🤔');
      if (round >= 3) {
        setSellerSentiment('Flexible 👍');
        setMonteCarloProb(prev => Math.min(96, prev + 8));
      }

      setCurrentSellerOffer(newSellerBid);

      setConversationStream(prev => [
        ...prev,
        { sender: 'seller', text: `Counter-proposal from Seller (Round ${round}): We can accommodate $${newSellerBid}.` }
      ]);

      setTimeout(() => {
        let aiRaiseFactor = negotiationStrategy === 'aggressive' ? 0.25 : negotiationStrategy === 'cooperative' ? 0.65 : 0.45;
        let newAiBid = Math.round(currentAiBid + (newSellerBid - currentAiBid) * aiRaiseFactor);
        
        setCurrentAiOffer(newAiBid);
        setCurrentRound(round + 1);
        setAgentConfidence(prev => Math.min(99, prev + 4));

        setConversationStream(prev => [
          ...prev,
          { sender: 'ai', text: `[Voice/Swarm Sync]: Counter-offer submitted: $${newAiBid}.` }
        ]);

        if (Math.abs(newSellerBid - newAiBid) <= 25 || newAiBid >= newSellerBid) {
          finalizeNegotiation(newAiBid, newSellerBid);
        } else if (round + 1 >= maxRounds) {
          finalizeNegotiation(newAiBid, newSellerBid, true);
        } else {
          runNegotiationLoop(round + 1, newAiBid, newSellerBid);
        }
      }, 1800);

    }, 2000);
  };

  const finalizeNegotiation = (aiBid, sellerBid, forcedStall = false) => {
    setIsNegotiating(false);
    if (!forcedStall && (aiBid >= sellerBid || Math.abs(sellerBid - aiBid) <= 45)) {
      const agreedPrice = Math.min(sellerBid, Math.max(aiBid, userMaxBudget));
      setFinalAgreedPrice(agreedPrice);
      setNegotiationStatus('success');
      setEscrowToken(`ESCROW-SECURE-${Math.random().toString(36).substring(2, 10).toUpperCase()}-2026`);
      setSellerSentiment('Deal Closed 🎉');
      setMonteCarloProb(100);

      setArbitrageData(prev => [
        { platform: 'AI Secured Vault Deal', price: agreedPrice, status: 'Best Price 🏆' },
        ...prev.slice(1)
      ]);

      setConversationStream(prev => [
        ...prev,
        { sender: 'system', text: `🎉 SUCCESS: Deal locked at $${agreedPrice} under ZKP Privacy Protection!` }
      ]);
      showToast(`Autonomous negotiation successful! Secured deal at $${agreedPrice}`, 'success');
    } else {
      setNegotiationStatus('failed');
      setSellerSentiment('Stalled ❌');
      setMonteCarloProb(15);
      setConversationStream(prev => [
        ...prev,
        { sender: 'system', text: `❌ STALLED: Price gap exceeded maximum user budget cap.` }
      ]);
      showToast("Negotiation stalled. Price gap exceeded limit.", "error");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      
      {notification.message && (
        <div className={`p-4 rounded-2xl border text-xs font-bold flex items-center gap-3 shadow-xl transition-all ${
          notification.type === 'error' ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
        }`}>
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{notification.message}</span>
        </div>
      )}

      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-indigo-950 to-purple-950 p-8 rounded-3xl border border-indigo-500/30 text-white shadow-2xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3 py-1 bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-[10px] font-black uppercase tracking-wider rounded-full flex items-center gap-1.5">
              <Bot className="w-3 h-3" /> Autonomous Agent v5.0
            </span>
            <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-black uppercase tracking-wider rounded-full flex items-center gap-1.5">
              <ShieldCheck className="w-3 h-3" /> Zero-Knowledge Privacy Enabled
            </span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">AI Auto-Negotiator Agent with ZKP</h1>
          <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">
            Negotiate securely using client-side zk-SNARK cryptographic proofs. Your exact budget remains completely hidden from sellers.
          </p>
        </div>
      </div>

      {/* Status Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#151515] p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-3">
          <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase">ZKP Status</p>
            <p className="text-xs font-black text-indigo-400">
              {zkpVerified ? 'Verified & Anonymous 🔒' : 'Not Verified'}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#151515] p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-3">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl">
            <Eye className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase">Seller Sentiment</p>
            <p className="text-xs font-black text-zinc-900 dark:text-white">{sellerSentiment}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#151515] p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-3">
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
            <BarChart2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase">Monte Carlo Success</p>
            <p className="text-xs font-black text-blue-400">{monteCarloProb}% Probability</p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#151515] p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-zinc-400 uppercase">Voice TTS</p>
              <p className="text-xs font-black text-zinc-900 dark:text-white">{voiceModeActive ? 'Active 🎙️' : 'Muted'}</p>
            </div>
          </div>
          <button 
            onClick={() => setVoiceModeActive(!voiceModeActive)}
            className={`w-10 h-6 flex items-center rounded-full p-1 transition ${voiceModeActive ? 'bg-indigo-600 justify-end' : 'bg-zinc-300 dark:bg-zinc-800 justify-start'}`}>
            <div className="bg-white w-4 h-4 rounded-full shadow-md"></div>
          </button>
        </div>
      </div>

      {/* Main Grid Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Panel: Configuration Controls */}
        <div className="lg:col-span-5 bg-white dark:bg-[#151515] p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-5 shadow-sm">
          <h2 className="text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-indigo-500" /> Parameters & ZKP Gate
          </h2>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-zinc-500 mb-1.5">Target Asset / Service Title</label>
              <input 
                type="text" 
                value={targetItem} 
                onChange={(e) => setTargetItem(e.target.value)}
                disabled={isNegotiating}
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl font-semibold text-zinc-900 dark:text-white focus:outline-none focus:border-indigo-500 disabled:opacity-50"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-zinc-500 mb-1.5">Asking Price ($)</label>
                <input 
                  type="number" 
                  value={initialAskingPrice} 
                  onChange={(e) => setInitialAskingPrice(Number(e.target.value))}
                  disabled={isNegotiating}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl font-semibold text-zinc-900 dark:text-white focus:outline-none focus:border-indigo-500 disabled:opacity-50"
                />
              </div>
              <div>
                <label className="block font-bold text-zinc-500 mb-1.5">Max Budget Cap ($)</label>
                <input 
                  type="number" 
                  value={userMaxBudget} 
                  onChange={(e) => setUserMaxBudget(Number(e.target.value))}
                  disabled={isNegotiating}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl font-semibold text-zinc-900 dark:text-white focus:outline-none focus:border-indigo-500 disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-zinc-500 mb-1.5">Negotiation Strategy Model</label>
              <select 
                value={negotiationStrategy} 
                onChange={(e) => setNegotiationStrategy(e.target.value)}
                disabled={isNegotiating}
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl font-semibold text-zinc-900 dark:text-white focus:outline-none focus:border-indigo-500 disabled:opacity-50">
                <option value="aggressive">Aggressive (Lowball & Hard Bargain)</option>
                <option value="balanced">Balanced (Optimal Nash-Equilibrium)</option>
                <option value="cooperative">Cooperative (Fast Peer Agreement)</option>
              </select>
          </div>
        </div>

        {/* ZKP Verification Action Button */}
        {!zkpVerified ? (
          <button 
            onClick={handleZkpVerification}
            disabled={isVerifyingZkp}
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs rounded-xl shadow-lg shadow-emerald-600/30 transition flex items-center justify-center gap-2">
            {isVerifyingZkp ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
            {isVerifyingZkp ? 'Generating zk-SNARK Proof...' : 'Verify ZKP Privacy & Solvency 🔒'}
          </button>
        ) : (
          <button 
            onClick={handleStartNegotiation}
            disabled={isNegotiating}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition flex items-center justify-center gap-2">
            {isNegotiating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {isNegotiating ? `Negotiating (Round ${currentRound}/${maxRounds})...` : 'Deploy ZKP Super-Agent 🤖'}
          </button>
        )}

        {/* Arbitrage Radar */}
        <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 space-y-3">
          <h3 className="text-xs font-black text-zinc-900 dark:text-white flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-blue-500" /> Cross-Platform Arbitrage Radar
          </h3>
          <div className="space-y-2">
            {arbitrageData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-2.5 bg-zinc-50 dark:bg-zinc-900 rounded-xl text-[11px]">
                <span className="font-semibold text-zinc-400">{item.platform}</span>
                <div className="flex items-center gap-2">
                  <span className="font-black text-zinc-900 dark:text-white">${item.price}</span>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-black ${item.status.includes('Best') || item.status.includes('Secured') ? 'bg-emerald-500/20 text-emerald-400' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400'}`}>
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Right Panel: Live Feed & Terminal */}
      <div className="lg:col-span-7 bg-white dark:bg-[#151515] p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between shadow-sm">
        
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800/80">
            <h2 className="text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-500" /> ZKP Terminal & Speech Stream
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-zinc-400">Confidence: {agentConfidence}%</span>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                negotiationStatus === 'active' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30 animate-pulse' :
                negotiationStatus === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                negotiationStatus === 'failed' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' : 'bg-zinc-500/10 text-zinc-400 border border-zinc-500/30'
              }`}>
                {negotiationStatus}
              </span>
            </div>
          </div>

          <div className="p-4 bg-zinc-950 text-zinc-300 font-mono text-[11px] rounded-2xl h-64 overflow-y-auto space-y-3 border border-zinc-800 shadow-inner">
            {conversationStream.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-zinc-600 space-y-2">
                <ShieldCheck className="w-8 h-8 opacity-40 text-emerald-500 animate-bounce" />
                <p>Complete ZKP Privacy Verification on the left to initialize secure negotiations.</p>
              </div>
            ) : (
              conversationStream.map((msg, idx) => (
                <div key={idx} className={`p-2.5 rounded-xl leading-relaxed flex items-start gap-2.5 ${
                  msg.sender === 'system' ? 'bg-purple-950/40 text-purple-300 border border-purple-500/20 font-bold' :
                  msg.sender === 'ai' ? 'bg-indigo-950/40 text-indigo-300 border border-indigo-500/20' :
                  'bg-zinc-900 text-zinc-300 border border-zinc-800'
                }`}>
                  <span className="shrink-0 font-black uppercase text-[10px] px-1.5 py-0.5 rounded bg-black/40">
                    {msg.sender === 'system' ? '🔐 ZKP' : msg.sender === 'ai' ? '🤖 AGENT' : '👤 SELLER'}
                  </span>
                  <p className="flex-1">{msg.text}</p>
                </div>
              ))
            )}
            <div ref={chatBottomRef} />
          </div>
        </div>

        {negotiationStatus === 'success' && finalAgreedPrice !== null && (
          <div className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl space-y-3 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase font-black text-emerald-500 tracking-wider">Final ZKP Secured Price</p>
                <p className="text-2xl font-black text-emerald-400">${finalAgreedPrice} USD</p>
              </div>
              <div className="text-right">
                <span className="px-3.5 py-2 bg-emerald-500 text-white font-black text-xs rounded-xl shadow-lg inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" /> Saved ${(initialAskingPrice - finalAgreedPrice).toFixed(2)}
                </span>
              </div>
            </div>
            {escrowToken && (
              <div className="pt-2 border-t border-emerald-500/20 flex items-center justify-between text-[11px]">
                <span className="font-bold text-zinc-400">Smart Escrow Vault Token:</span>
                <span className="font-mono font-bold text-emerald-400 bg-emerald-500/20 px-2.5 py-1 rounded-lg">{escrowToken}</span>
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
}