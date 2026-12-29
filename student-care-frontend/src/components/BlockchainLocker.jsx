import React, { useState } from 'react';
import { ShieldCheck, Lock, Cpu, Globe, Key, FileCheck, CheckCircle2, Sparkles, AlertCircle, Share2, Award, Zap, Scale, Terminal, Layers, Radio } from 'lucide-react';

export default function BlockchainLocker() {
  const [activeTab, setActiveTab] = useState('vault');
  const [isVerifying, setIsVerifying] = useState(false);
  const [zkProofGenerated, setZkProofGenerated] = useState(false);
  const [daoDisputeActive, setDaoDisputeActive] = useState(false);
  const [quantumShieldActive, setQuantumShieldActive] = useState(false);
  const [atsBridgeDispatched, setAtsBridgeDispatched] = useState(false);

  const credentials = [
    { 
      id: 'cred-01', 
      title: 'B.Tech Computer Science & Engineering Degree', 
      issuer: 'Apex Global University (Quantum-Secured)', 
      date: 'May 2026', 
      hash: '0x8f4c39a19921f...bc74', 
      status: 'Lattice-X Encrypted & Soulbound',
      category: 'Degree',
      stakingYield: '18.5% APY Yield',
      quantumStatus: 'Post-Quantum Safe'
    },
    { 
      id: 'cred-02', 
      title: 'Advanced Data Analytics & AI Fellowship', 
      issuer: 'Codec Technologies Global', 
      date: 'June 2026', 
      hash: '0x3b9e77ff8102a...1109', 
      status: 'ZKP Groth16 Verified',
      category: 'Experience',
      stakingYield: '14.2% APY Yield',
      quantumStatus: 'Post-Quantum Safe'
    },
    { 
      id: 'cred-03', 
      title: 'Global Cybersecurity & Ethical Hacking Master Badge', 
      issuer: 'EC-Council International', 
      date: 'Jan 2026', 
      hash: '0x1a2b90cc4412e...8831', 
      status: 'Multi-Sig Immutable',
      category: 'Certification',
      stakingYield: '22.0% APY Yield',
      quantumStatus: 'Post-Quantum Safe'
    }
  ];

  const handleGenerateZkProof = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setZkProofGenerated(true);
    }, 1500);
  };

  const handleTriggerDao = () => {
    setDaoDisputeActive(true);
    setTimeout(() => {
      setDaoDisputeActive(false);
    }, 2500);
  };

  const handleActivateQuantum = () => {
    setQuantumShieldActive(true);
    setTimeout(() => {
      setQuantumShieldActive(false);
    }, 2000);
  };

  const handleAtsDispatch = () => {
    setAtsBridgeDispatched(true);
    setTimeout(() => {
      setAtsBridgeDispatched(false);
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      
      {/* Unicorn Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-zinc-950 via-indigo-950 to-purple-950 p-8 rounded-3xl border border-indigo-500/40 text-white shadow-2xl">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 text-[10px] font-black uppercase tracking-wider rounded-full flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" /> Unicorn Startup Enterprise Core
              </span>
              <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/40 text-purple-300 text-[10px] font-black uppercase tracking-wider rounded-full">
                Quantum-Resistant Lattices ⚛️
              </span>
              <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[10px] font-black uppercase tracking-wider rounded-full">
                Zero-Ecommerce Benchmark 🚀
              </span>
            </div>
            <h1 className="text-3xl font-black tracking-tight">ChainVault OS - Decentralized Global Credential & Staking Engine</h1>
            <p className="text-xs text-zinc-400 max-w-2xl">
              The world's most advanced cryptographic credential infrastructure featuring Post-Quantum Cryptography, Autonomous DAO Arbitration, and Zero-Click Global ATS Webhooks.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs rounded-2xl shadow-lg shadow-indigo-600/30 transition flex items-center gap-2">
              <Key className="w-4 h-4" /> Connect Web3 Wallet
            </button>
          </div>
        </div>
      </div>

      {/* Advanced Navigation Tabs */}
      <div className="flex gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2 overflow-x-auto">
        <button 
          onClick={() => setActiveTab('vault')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition whitespace-nowrap ${activeTab === 'vault' ? 'bg-indigo-600 text-white shadow-md' : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}>
          📦 Quantum SBT Vault
        </button>
        <button 
          onClick={() => setActiveTab('zkp')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition whitespace-nowrap ${activeTab === 'zkp' ? 'bg-indigo-600 text-white shadow-md' : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}>
          🔐 Zero-Knowledge (ZKP) Engine
        </button>
        <button 
          onClick={() => setActiveTab('dao')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition whitespace-nowrap ${activeTab === 'dao' ? 'bg-indigo-600 text-white shadow-md' : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}>
          ⚖️ DAO Arbitration
        </button>
        <button 
          onClick={() => setActiveTab('staking')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition whitespace-nowrap ${activeTab === 'staking' ? 'bg-indigo-600 text-white shadow-md' : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}>
          💎 Yield & Credit Staking
        </button>
        <button 
          onClick={() => setActiveTab('quantum')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition whitespace-nowrap ${activeTab === 'quantum' ? 'bg-indigo-600 text-white shadow-md' : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}>
          ⚛️ Quantum-Safe Lattice
        </button>
        <button 
          onClick={() => setActiveTab('ats')}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition whitespace-nowrap ${activeTab === 'ats' ? 'bg-indigo-600 text-white shadow-md' : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}>
          🌐 Zero-Click ATS Bridge
        </button>
      </div>

      {/* Tab 1: Quantum Vault Credentials */}
      {activeTab === 'vault' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {credentials.map((cred) => (
            <div key={cred.id} className="bg-white dark:bg-[#1a1a1a] p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 space-y-4 hover:border-indigo-500/50 transition group shadow-sm">
              <div className="flex items-center justify-between">
                <span className="p-3 bg-indigo-500/10 text-indigo-500 rounded-2xl group-hover:scale-110 transition">
                  <ShieldCheck className="w-6 h-6" />
                </span>
                <span className="text-[10px] font-bold px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full">
                  {cred.stakingYield}
                </span>
              </div>
              <div className="space-y-1">
                <h3 className="font-black text-base text-zinc-900 dark:text-white leading-snug">{cred.title}</h3>
                <p className="text-xs text-zinc-500">{cred.issuer}</p>
              </div>
              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-2 text-[11px] text-zinc-400">
                <div className="flex justify-between">
                  <span>Issued Date:</span>
                  <span className="font-semibold text-zinc-700 dark:text-zinc-300">{cred.date}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Lattice Tx Hash:</span>
                  <code className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded text-indigo-500 font-mono">{cred.hash}</code>
                </div>
              </div>
              <div className="pt-2">
                <button className="w-full py-2.5 bg-zinc-900 dark:bg-zinc-800 hover:bg-indigo-600 dark:hover:bg-indigo-600 text-white font-black text-xs rounded-xl transition flex items-center justify-center gap-2">
                  <Share2 className="w-3.5 h-3.5" /> Share Cryptographic Proof
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Zero-Knowledge Proof Engine */}
      {activeTab === 'zkp' && (
        <div className="bg-white dark:bg-[#1a1a1a] p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 max-w-3xl mx-auto space-y-6 shadow-sm">
          <div className="space-y-2 text-center">
            <h2 className="text-xl font-black text-zinc-900 dark:text-white">Zero-Knowledge Proof (zk-SNARKs) Confidentiality</h2>
            <p className="text-xs text-zinc-500">
              Prove your exact academic merit to global employers without exposing underlying sensitive transcripts or roll numbers.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-indigo-500/5 border border-indigo-500/20 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <span>Target Credential: B.Tech Degree Soulbound Token</span>
              <span>Protocol: Groth16 Lattice-Proof</span>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-zinc-700 dark:text-zinc-300">Select Confidentiality Claim Parameter:</label>
              <select className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs font-bold text-zinc-800 dark:text-white focus:outline-none focus:border-indigo-500">
                <option>Verify CGPA &gt; 8.5 (Keep Exact Grades Hidden)</option>
                <option>Verify University Accreditation Status (Keep Roll Number Hidden)</option>
                <option>Verify Clean Disciplinary History (Keep Log Files Hidden)</option>
              </select>
            </div>
            <button 
              onClick={handleGenerateZkProof}
              disabled={isVerifying}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition flex items-center justify-center gap-2">
              {isVerifying ? (
                <>Computing Lattice Zero-Knowledge Circuit...</>
              ) : (
                <>Generate Verified ZK-Proof Hash 🛡️</>
              )}
            </button>
          </div>

          {zkProofGenerated && (
            <div className="p-5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl space-y-2 animate-fadeIn text-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
              <h4 className="font-black text-sm text-emerald-600 dark:text-emerald-400">ZK-Proof Successfully Compiled on Mainnet!</h4>
              <p className="text-[11px] text-zinc-500">Global employers can verify cryptographic authenticity instantly without inspecting raw documents.</p>
              <code className="block text-[10px] bg-white dark:bg-zinc-900 p-2.5 rounded-xl border border-emerald-500/20 font-mono text-emerald-600 select-all">
                zk_lattice_proof_0x8891a277bc110022ff99aa
              </code>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: DAO Peer Arbitration */}
      {activeTab === 'dao' && (
        <div className="bg-white dark:bg-[#1a1a1a] p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 max-w-3xl mx-auto space-y-6 shadow-sm text-center">
          <div className="w-16 h-16 bg-amber-500/10 text-amber-500 rounded-3xl flex items-center justify-center mx-auto">
            <Scale className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-black text-zinc-900 dark:text-white">Decentralized Autonomous Organization (DAO) Arbitration</h2>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">
              In case of academic credential disputes or institutional validation conflicts, global decentralized jurors review metadata proofs via automated smart contracts.
            </p>
          </div>
          <div className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex justify-between text-xs font-bold text-zinc-600 dark:text-zinc-400">
              <span>Active Dispute Cases: 0 (All Clean)</span>
              <span>Global Validator Quorum: 2,450 Nodes</span>
            </div>
            <button 
              onClick={handleTriggerDao}
              disabled={daoDisputeActive}
              className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-white font-black text-xs rounded-xl shadow transition">
              {daoDisputeActive ? 'Broadcasting to Global Validator Network...' : 'Simulate Decentralized Audit Request ⚖️'}
            </button>
            {daoDisputeActive && (
              <p className="text-xs text-emerald-500 font-bold animate-pulse">Consensus Reached: All Credentials Validated 100% On-Chain!</p>
            )}
          </div>
        </div>
      )}

      {/* Tab 4: Staking & Micro-Credit */}
      {activeTab === 'staking' && (
        <div className="bg-white dark:bg-[#1a1a1a] p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 max-w-3xl mx-auto space-y-6 shadow-sm text-center">
          <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto">
            <Award className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-black text-zinc-900 dark:text-white">Soulbound Token Staking & Micro-Credit Liquidity</h2>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">
              Stake your verified academic credentials into institutional liquidity pools to unlock zero-collateral career grants and student credit lines.
            </p>
          </div>
          <div className="p-6 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl space-y-3">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-zinc-500">Staked Credential Value:</span>
              <span className="text-emerald-500">18.5% APY Yield Active</span>
            </div>
            <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs rounded-xl shadow transition">
              Claim Staking Rewards 💎
            </button>
          </div>
        </div>
      )}

      {/* Tab 5: Quantum-Safe Lattice Cryptography */}
      {activeTab === 'quantum' && (
        <div className="bg-white dark:bg-[#1a1a1a] p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 max-w-3xl mx-auto space-y-6 shadow-sm text-center">
          <div className="w-16 h-16 bg-purple-500/10 text-purple-400 rounded-3xl flex items-center justify-center mx-auto">
            <Terminal className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-black text-zinc-900 dark:text-white">Post-Quantum Lattice-Based Cryptography Shield</h2>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">
              Protect your credentials against future quantum computing decryption attacks using high-dimensional mathematical lattice algorithms.
            </p>
          </div>
          <div className="p-6 bg-purple-500/5 border border-purple-500/20 rounded-2xl space-y-4">
            <div className="flex justify-between text-xs font-bold text-zinc-400">
              <span>Encryption Standard: CRYSTALS-Kyber / Dilithium</span>
              <span className="text-purple-400">Status: Active ⚛️</span>
            </div>
            <button 
              onClick={handleActivateQuantum}
              disabled={quantumShieldActive}
              className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-black text-xs rounded-xl shadow transition">
              {quantumShieldActive ? 'Recalibrating Lattice Nodes...' : 'Run Quantum-Residency Diagnostic Audit ⚛️'}
            </button>
            {quantumShieldActive && (
              <p className="text-xs text-purple-400 font-bold animate-pulse">Lattice Encryption Verified: Immune to Shor's Algorithm!</p>
            )}
          </div>
        </div>
      )}

      {/* Tab 6: Zero-Click ATS Bridge */}
      {activeTab === 'ats' && (
        <div className="bg-white dark:bg-[#1a1a1a] p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 max-w-3xl mx-auto space-y-6 shadow-sm text-center">
          <div className="w-16 h-16 bg-indigo-500/10 text-indigo-400 rounded-3xl flex items-center justify-center mx-auto">
            <Radio className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-black text-zinc-900 dark:text-white">Zero-Click Global ATS Webhook Bridge</h2>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">
              Instantly sync your verified on-chain credentials to multinational corporate applicant tracking systems (Workday, Greenhouse, Lever) without manual PDF uploads.
            </p>
          </div>
          <div className="p-6 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl space-y-4">
            <div className="flex justify-between text-xs font-bold text-zinc-400">
              <span>Target Corporate Portals: 4,200+ Global Enterprises</span>
              <span className="text-indigo-400">API Status: Ready</span>
            </div>
            <button 
              onClick={handleAtsDispatch}
              disabled={atsBridgeDispatched}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs rounded-xl shadow-lg transition">
              {atsBridgeDispatched ? 'Dispatches Verified Webhooks to Global HR Systems...' : 'Dispatch Verified Credentials via Zero-Click Webhook 🌐'}
            </button>
            {atsBridgeDispatched && (
              <p className="text-xs text-emerald-500 font-bold animate-pulse">Successfully Dispatched to Top-Tier Corporate ATS Pipelines!</p>
            )}
          </div>
        </div>
      )}

    </div>
  );
}