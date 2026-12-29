import React, { useState, useEffect } from 'react';

const MicroGigs = () => {
  const [activeTab, setActiveTab] = useState('market');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Wallet & Reputation State Matrix
  const [userWallet, setUserWallet] = useState(() => {
    const saved = localStorage.getItem('yc_wallet_balance');
    return saved ? parseInt(saved) : 1250; // Initial starter balance in ₹
  });

  const [userReputation, setUserReputation] = useState({
    rating: 4.92,
    completedTasksCount: 14,
    disputesWon: 2
  });

  // Gig State Matrix
  const [gigs, setGigs] = useState(() => {
    const saved = localStorage.getItem('yc_micro_gigs_v2');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [
      { 
        id: 1, 
        title: 'React Native Bug Fix for Campus App', 
        category: 'Development', 
        budget: 450, 
        deadline: '2 Hours', 
        client: 'Aman (CS Dept)', 
        status: 'Open', 
        skills: ['React', 'Mobile', 'Tailwind'], 
        escrowLocked: true,
        chat: [
          { sender: 'Aman (Client)', message: 'Need this fixed urgently before evaluation!', time: '10:30 AM' }
        ]
      },
      { 
        id: 2, 
        title: 'Data Analytics Python Script for Survey', 
        category: 'Data Science', 
        budget: 300, 
        deadline: '4 Hours', 
        client: 'Dr. Sharma (AI Lab)', 
        status: 'Open', 
        skills: ['Python', 'Pandas', 'Stats'], 
        escrowLocked: true,
        chat: [
          { sender: 'Dr. Sharma', message: 'Clean CSV datasets provided inside repository.', time: '11:15 AM' }
        ]
      },
    ];
  });

  const [form, setForm] = useState({ title: '', category: 'Development', budget: '250', deadline: '3 Hours', skills: 'React, Tailwind' });
  const [activeGig, setActiveGig] = useState(null);
  const [submissionProof, setSubmissionProof] = useState('');
  const [proofStatus, setProofStatus] = useState(null);
  const [chatMessage, setChatMessage] = useState('');

  useEffect(() => {
    localStorage.setItem('yc_micro_gigs_v2', JSON.stringify(gigs));
  }, [gigs]);

  useEffect(() => {
    localStorage.setItem('yc_wallet_balance', userWallet.toString());
  }, [userWallet]);

  const handlePostGig = (e) => {
    e.preventDefault();
    if (!form.title) return;
    const budgetVal = parseInt(form.budget) || 200;
    
    if (userWallet < budgetVal) {
      alert('Insufficient wallet balance to lock smart escrow bounty!');
      return;
    }

    setUserWallet(prev => prev - budgetVal); // Deduct and lock in escrow

    const newGig = {
      id: Date.now(),
      ...form,
      budget: budgetVal,
      client: 'You (Autonomous Creator)',
      status: 'Open',
      skills: form.skills.split(',').map(s => s.trim()),
      escrowLocked: true,
      chat: [{ sender: 'System', message: 'Smart escrow locked successfully.', time: 'Just now' }]
    };
    setGigs([newGig, ...gigs]);
    setForm({ title: '', category: 'Development', budget: '250', deadline: '3 Hours', skills: 'React, Tailwind' });
    setActiveTab('market');
  };

  const handleSubmitWork = (e) => {
    e.preventDefault();
    if (!submissionProof) return;
    setProofStatus('verifying');

    setTimeout(() => {
      setProofStatus('success');
      setUserWallet(prev => prev + activeGig.budget); // Payout released to wallet
      setUserReputation(prev => ({ ...prev, completedTasksCount: prev.completedTasksCount + 1 }));
      
      setGigs(gigs.map(g => g.id === activeGig.id ? {...g, status: 'Completed & Escrow Released'} : g));
      setTimeout(() => {
        setActiveGig(null);
        setProofStatus(null);
        setSubmissionProof('');
      }, 2500);
    }, 2000);
  };

  const handleRaiseDispute = (gigId) => {
    setGigs(gigs.map(g => g.id === gigId ? {...g, status: '⚠️ Disputed (Under Admin Review)'} : g));
    alert('Dispute logged successfully. Decentralized Arbitration Council will review submission proofs within 24 hours.');
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatMessage.trim() || !activeGig) return;
    
    const updatedChat = [...(activeGig.chat || []), { sender: 'You (Freelancer)', message: chatMessage, time: 'Just now' }];
    const updatedGig = { ...activeGig, chat: updatedChat };
    
    setActiveGig(updatedGig);
    setGigs(gigs.map(g => g.id === activeGig.id ? updatedGig : g));
    setChatMessage('');
  };

  const filteredGigs = gigs.filter(gig => {
    const matchesSearch = gig.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || gig.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 font-sans">
      {/* Header with Wallet & Reputation Metrics */}
      <div className="bg-gradient-to-r from-cyan-600/25 via-blue-600/25 to-indigo-600/25 p-6 rounded-3xl border border-cyan-500/40 backdrop-blur-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-cyan-600 text-white rounded-lg text-[10px] font-black uppercase tracking-wider animate-pulse">Startup Micro-Gigs v2.0 Pro</span>
            <span className="text-xs text-blue-400 font-mono">Live Escrow & Dispute Mesh</span>
          </div>
          <h1 className="text-2xl font-black text-zinc-900 dark:text-white mt-1">
            ⚡ Decentralized Campus Gig Economy
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Complete micro-tasks, chat in real-time, and manage automated escrow funds.</p>
        </div>
        
        {/* Wallet & Trust Score Badges */}
        <div className="flex items-center gap-3 bg-zinc-900/60 dark:bg-black/60 p-3 rounded-2xl border border-zinc-700/60 backdrop-blur-md">
          <div className="text-right">
            <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-mono">Escrow Wallet</p>
            <p className="text-sm font-black text-emerald-400">₹{userWallet}</p>
          </div>
          <div className="h-8 w-[1px] bg-zinc-700"></div>
          <div className="text-right">
            <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-mono">Trust Score</p>
            <p className="text-sm font-black text-amber-400">⭐ {userReputation.rating} ({userReputation.completedTasksCount})</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex bg-zinc-200/60 dark:bg-zinc-900/80 p-1 rounded-2xl border border-zinc-300 dark:border-zinc-800 w-fit">
        <button onClick={() => setActiveTab('market')} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'market' ? 'bg-cyan-600 text-white shadow-lg' : 'text-zinc-600 dark:text-zinc-400'}`}>💼 Live Gigs ({gigs.length})</button>
        <button onClick={() => setActiveTab('post')} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'post' ? 'bg-cyan-600 text-white shadow-lg' : 'text-zinc-600 dark:text-zinc-400'}`}>+ Post Micro-Gig</button>
      </div>

      {/* Tab 1: Marketplace */}
      {activeTab === 'market' && (
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <input type="text" placeholder="Search micro-gigs by skills or title..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="flex-1 px-4 py-2.5 bg-white dark:bg-[#1a1a1a] rounded-2xl text-xs border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:border-cyan-500" />
            <div className="flex gap-2 overflow-x-auto pb-1">
              {['All', 'Development', 'Data Science', 'Design'].map((cat) => (
                <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-3 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${selectedCategory === cat ? 'bg-cyan-600 text-white shadow-md' : 'bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'}`}>{cat}</button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGigs.map((gig) => (
              <div key={gig.id} className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-5 rounded-3xl shadow-xl space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black px-2.5 py-1 rounded-xl bg-cyan-500/10 text-cyan-500">{gig.category}</span>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-lg">🎁 ₹{gig.budget} Escrowed</span>
                  </div>
                  <h3 className="font-bold text-sm text-zinc-900 dark:text-white">{gig.title}</h3>
                  <div className="text-xs text-zinc-500 space-y-1 bg-zinc-50 dark:bg-zinc-900/60 p-3 rounded-2xl border border-zinc-200/50 dark:border-zinc-800">
                    <p>⏳ Deadline: {gig.deadline}</p>
                    <p className="text-blue-400 font-semibold">👤 Client: {gig.client}</p>
                    <p className="font-semibold text-amber-500">📌 Status: {gig.status}</p>
                    <div className="flex gap-1 flex-wrap pt-1">
                      {gig.skills.map((s, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-zinc-200 dark:bg-zinc-800 text-[10px] rounded-lg text-zinc-700 dark:text-zinc-300">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => setActiveGig(gig)}
                    disabled={gig.status.includes('Completed') || gig.status.includes('Disputed')}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold shadow-md transition-all ${gig.status.includes('Completed') || gig.status.includes('Disputed') ? 'bg-zinc-300 dark:bg-zinc-800 text-zinc-500 cursor-not-allowed' : 'bg-cyan-600 hover:bg-cyan-500 text-white'}`}>
                    {gig.status.includes('Completed') ? 'Completed' : 'Chat & Submit'}
                  </button>
                  {!gig.status.includes('Completed') && !gig.status.includes('Disputed') && (
                    <button 
                      onClick={() => handleRaiseDispute(gig.id)}
                      className="px-3 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 rounded-xl text-xs font-bold transition-all"
                      title="Raise Dispute with Arbitration">
                      ⚠️ Dispute
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Post Gig */}
      {activeTab === 'post' && (
        <form onSubmit={handlePostGig} className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-xl space-y-4">
          <h2 className="font-bold text-sm text-zinc-900 dark:text-white">Post a Micro-Gig with Smart Escrow Funding</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold text-zinc-500">Gig Title</label>
              <input type="text" placeholder="e.g., Fix CSS bug in dashboard" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} className="w-full mt-1 px-3 py-2 bg-zinc-100 dark:bg-zinc-900 rounded-xl text-xs border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white" />
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-500">Category</label>
              <select value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} className="w-full mt-1 px-3 py-2 bg-zinc-100 dark:bg-zinc-900 rounded-xl text-xs border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white">
                <option value="Development">Development</option>
                <option value="Data Science">Data Science</option>
                <option value="Design">Design</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-500">Budget (₹) - Deducted from Wallet</label>
              <input type="number" placeholder="300" value={form.budget} onChange={(e) => setForm({...form, budget: e.target.value})} className="w-full mt-1 px-3 py-2 bg-zinc-100 dark:bg-zinc-900 rounded-xl text-xs border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white" />
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-500">Deadline</label>
              <input type="text" placeholder="e.g., 3 Hours" value={form.deadline} onChange={(e) => setForm({...form, deadline: e.target.value})} className="w-full mt-1 px-3 py-2 bg-zinc-100 dark:bg-zinc-900 rounded-xl text-xs border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white" />
            </div>
            <div className="md:col-span-2">
              <label className="text-[11px] font-bold text-zinc-500">Required Skills (Comma separated)</label>
              <input type="text" placeholder="React, Node, Python" value={form.skills} onChange={(e) => setForm({...form, skills: e.target.value})} className="w-full mt-1 px-3 py-2 bg-zinc-100 dark:bg-zinc-900 rounded-xl text-xs border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white" />
            </div>
          </div>
          <button type="submit" className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-black shadow-lg">Lock Escrow from Wallet & Broadcast</button>
        </form>
      )}

      {/* Interactive Modal for Chat & Work Submission */}
      {activeGig && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-2xl max-w-lg w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-sm text-zinc-900 dark:text-white">{activeGig.title}</h3>
                <p className="text-[10px] text-emerald-400 font-mono">Escrow Bounty: ₹{activeGig.budget}</p>
              </div>
              <button onClick={() => { setActiveGig(null); setProofStatus(null); }} className="text-zinc-400 text-xs font-bold">✕ Close</button>
            </div>

            {/* Real-Time Negotiation Chat Channel */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-zinc-500">💬 Client & Freelancer Negotiation Log</label>
              <div className="bg-zinc-50 dark:bg-zinc-900 p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 h-32 overflow-y-auto space-y-2 text-xs">
                {activeGig.chat?.map((c, i) => (
                  <div key={i} className="flex flex-col">
                    <span className="text-[10px] font-bold text-cyan-500">{c.sender} <span className="text-[9px] text-zinc-400">{c.time}</span></span>
                    <span className="text-zinc-700 dark:text-zinc-300">{c.message}</span>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendChat} className="flex gap-2">
                <input type="text" placeholder="Ask client a query..." value={chatMessage} onChange={(e) => setChatMessage(e.target.value)} className="flex-1 px-3 py-2 bg-zinc-100 dark:bg-zinc-900 rounded-xl text-xs border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white" />
                <button type="submit" className="px-4 py-2 bg-zinc-800 text-white rounded-xl text-xs font-bold">Send</button>
              </form>
            </div>

            <hr className="border-zinc-200 dark:border-zinc-800" />

            {/* Proof Submission Section */}
            {proofStatus === 'verifying' && <div className="p-4 bg-cyan-500/10 text-cyan-500 rounded-2xl text-center text-xs font-bold animate-pulse">🤖 Autonomous AI validating cryptographic proof...</div>}
            {proofStatus === 'success' && <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-2xl text-center text-xs font-bold">🎉 Work Verified & ₹{activeGig.budget} Transferred to Wallet!</div>}

            {!proofStatus && (
              <form onSubmit={handleSubmitWork} className="space-y-3">
                <label className="text-[11px] font-bold text-zinc-500">📦 Submit Work Proof (GitHub PR / Loom / Link)</label>
                <textarea rows="2" placeholder="Paste proof URL here..." value={submissionProof} onChange={(e) => setSubmissionProof(e.target.value)} className="w-full p-3 bg-zinc-100 dark:bg-zinc-900 rounded-xl text-xs border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white" />
                <button type="submit" className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-black shadow-lg">Submit Proof & Release Escrow</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MicroGigs;