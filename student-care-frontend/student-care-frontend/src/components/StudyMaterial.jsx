// 1
import React, { useState, useEffect, useRef } from 'react';
// 2
import { 
// 3
  Search, BookOpen, Upload, Award, MessageSquare, ShieldCheck, 
// 4
  Cpu, Globe, Terminal, FileText, Download, ThumbsUp, Trash2, 
// 5
  X, Send, Plus, CheckCircle, Flame, Layers, Zap, User, 
// 6
  BarChart2, Video, Wifi, ArrowRight, Sparkles, Mic, RefreshCw
// 7
} from 'lucide-react';
// 8

// 9
export default function App() {
// 10
  // Theme State
// 11
  const [isDarkMode, setIsDarkMode] = useState(true);
// 12

// 13
  // Navigation & Search State
// 14
  const [activeTab, setActiveTab] = useState('vault');
// 15
  const [searchQuery, setSearchQuery] = useState('');
// 16
  const [selectedSubject, setSelectedSubject] = useState('All');
// 17
  const [selectedUniversity, setSelectedUniversity] = useState('All');
// 18
  const [selectedSemester, setSelectedSemester] = useState('All');
// 19

// 20
  // User Profile & Gamification State
// 21
  const [userXP, setUserXP] = useState(1450);
// 22
  const [userStreak, setUserStreak] = useState(14);
// 23
  const [userBadge, setUserBadge] = useState('Quantum Scholar');
// 24

// 25
  // Modal States
// 26
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
// 27
  const [myUploadsModal, setMyUploadsModal] = useState(false);
// 28
  const [discussionModal, setDiscussionModal] = useState(null); // holds discussion object
// 29
  const [arModalOpen, setArModalOpen] = useState(false);
// 30
  const [telepathicModalOpen, setTelepathicModalOpen] = useState(false);
// 31
  const [liveStreamModal, setLiveStreamModal] = useState(false);
// 32
  const [nftModalOpen, setNftModalOpen] = useState(false);
// 33
  const [bountyModalOpen, setBountyModalOpen] = useState(false);
// 34
  const [flashcardModal, setFlashcardModal] = useState(false);
// 35
  const [analyticsModal, setAnalyticsModal] = useState(false);
// 36
  const [pomodoroModal, setPomodoroModal] = useState(false);
// 37
  const [offlineSyncModal, setOfflineSyncModal] = useState(false);
// 38
  const [flashQuizModal, setFlashQuizModal] = useState(false);
// 39
  const [smartNotesModal, setSmartNotesModal] = useState(false);
// 40

// 41
  // Form / Input States for Upload
// 42
  const [newTitle, setNewTitle] = useState('');
// 43
  const [newSubject, setNewSubject] = useState('Distributed Systems');
// 44
  const [newUniv, setNewUniv] = useState('MIT');
// 45
  const [newSem, setNewSem] = useState('Sem 6');
// 46
  const [newType, setNewType] = useState('Lecture Notes');
// 47
  const [newAuthor, setNewAuthor] = useState('');
// 48
  const [uploadedFile, setUploadedFile] = useState(null);
// 49

// 50
  // Discussion Comment Input
// 51
  const [commentText, setCommentText] = useState('');
// 52

// 53
  // Bounties State
// 54
  const [bounties, setBounties] = useState([
// 55
    { id: 1, title: 'Oxford Advanced Cryptography Final Exam PYQs (2024-2025)', reward: '500 XP', author: 'Prof. Alistair', status: 'Active' },
    { id: 2, title: 'Stanford Quantum Computing Lecture Notes Module 3', reward: '350 XP', author: 'Elena R.', status: 'Active' },
    { id: 3, title: 'ETH Zurich Neural Networks Cheat Sheet', reward: '400 XP', author: 'Marcus V.', status: 'Active' }
  ]);
  const [newBountyTitle, setNewBountyTitle] = useState('');

  // Flashcards State
  const [flashcardsList, setFlashcardsList] = useState([
    { id: 1, q: 'What is the primary role of Raft consensus algorithm?', a: 'Managing replicated log and leader election in distributed systems.' },
    { id: 2, q: 'Define Byzantine Fault Tolerance (BFT).', a: 'The ability of a distributed system to function even if some nodes fail or act maliciously.' },
    { id: 3, q: 'What is memoization in dynamic programming?', a: 'An optimization technique that stores the results of expensive function calls.' }
  ]);
  const [currentFlashcardIndex, setCurrentFlashcardIndex] = useState(0);
  const [showFlashcardAnswer, setShowFlashcardAnswer] = useState(false);

  // Pomodoro Timer State
  const [pomodoroTime, setPomodoroTime] = useState(25 * 60);
  const [pomodoroActive, setPomodoroActive] = useState(false);

  // Quiz Battle State
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizQuestionIndex, setQuizQuestionIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const quizQuestions = [
    { q: 'Which consensus protocol uses leader election and term numbers?', options: ['Paxos', 'Raft', 'PBFT', 'Two-Phase Commit'], correct: 1 },
    { q: 'What is the time complexity of Dijkstra shortest path with Min-Heap?', options: ['O(V^2)', 'O(E log V)', 'O(V + E)', 'O(N log N)'], correct: 1 },
    { q: 'In React, what hook is used to perform side effects?', options: ['useState', 'useEffect', 'useMemo', 'useContext'], correct: 1 }
  ];

  // Materials Database State (Mock Study Repository)
  const [materials, setMaterials] = useState([
    {
      id: 101,
      title: 'Advanced Distributed Systems Architecture & Raft Protocol',
      subject: 'Distributed Systems',
      university: 'MIT',
      semester: 'Sem 6',
      type: 'Lecture Notes',
      author: 'Dr. Sarah Jenkins',
      downloads: 1420,
      upvotes: 389,
      isCustomUpload: false,
      isVerifiedNft: true,
      comments: [
        { id: 1, author: 'Alex Chen', text: 'Incredible notes! The Raft explanation cleared all my doubts.' },
        { id: 2, author: 'Neha Gupta', text: 'Does anyone have assignment 2 solution based on this?' }
      ]
    },
    {
      id: 102,
      title: 'Quantum Computing & Qubit Entanglement Masterclass',
      subject: 'Quantum Physics',
      university: 'Stanford',
      semester: 'Sem 5',
      type: 'Lecture Notes',
      author: 'Prof. Richard Feynman Jr.',
      downloads: 980,
      upvotes: 275,
      isCustomUpload: false,
      isVerifiedNft: true,
      comments: [
        { id: 1, author: 'Liam Smith', text: 'Mind-blowing mathematical depth.' }
      ]
    },
    {
      id: 103,
      title: 'Artificial Intelligence & Neural Network Architectures PYQs',
      subject: 'AI & Machine Learning',
      university: 'ETH Zurich',
      semester: 'Sem 7',
      type: 'Previous Year Papers',
      author: 'Dr. Hans Weber',
      downloads: 2300,
      upvotes: 612,
      isCustomUpload: false,
      isVerifiedNft: true,
      comments: []
    },
    {
      id: 104,
      title: 'Compiler Design Syntax Trees & Optimization Cheat Sheet',
      subject: 'Computer Science',
      university: 'Oxford',
      semester: 'Sem 4',
      type: 'Cheat Sheet',
      author: 'Prof. Arthur Pendelton',
      downloads: 1150,
      upvotes: 410,
      isCustomUpload: false,
      isVerifiedNft: false,
      comments: []
    }
  ]);

  // Verified NFT Certificate State
  const [verifiedNftCert, setVerifiedNftCert] = useState({
    id: '0x7F9...3B21',
    subject: 'Distributed Systems & Cloud Architecture',
    date: 'June 2026',
    issuer: 'Global Academic Vault Protocol'
  });

  // Pomodoro Interval Effect
  useEffect(() => {
    let interval = null;
    if (pomodoroActive && pomodoroTime > 0) {
      interval = setInterval(() => {
        setPomodoroTime(prev => prev - 1);
      }, 1000);
    } else if (pomodoroTime === 0) {
      setPomodoroActive(false);
      setUserXP(prev => prev + 100);
      alert('Pomodoro session completed! +100 XP earned.');
      setPomodoroTime(25 * 60);
    }
    return () => clearInterval(interval);
  }, [pomodoroActive, pomodoroTime]);

  // Handle File Upload Simulation
  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
    }
  };

  const handlePublishUpload = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      alert('Please enter a document title.');
      return;
    }
    const newDoc = {
      id: Date.now(),
      title: newTitle,
      subject: newSubject,
      university: newUniv,
      semester: newSem,
      type: newType,
      author: newAuthor || 'You (Scholar)',
      downloads: 1,
      upvotes: 5,
      isCustomUpload: true,
      isVerifiedNft: true,
      comments: []
    };
    setMaterials([newDoc, ...materials]);
    setUserXP(prev => prev + 100);
    setUploadModalOpen(false);
    setNewTitle('');
    setNewAuthor('');
    setUploadedFile(null);
    alert('Document successfully published to Global Vault! +100 XP');
  };

  const handleDeleteMaterial = (id) => {
    setMaterials(materials.filter(m => m.id !== id));
    alert('Document deleted from your uploads.');
  };

  const handleUpvote = (id) => {
    setMaterials(materials.map(m => m.id === id ? { ...m, upvotes: m.upvotes + 1 } : m));
  };

  const handleAddComment = (materialId) => {
    if (!commentText.trim()) return;
    setMaterials(materials.map(m => {
      if (m.id === materialId) {
        const updatedComments = [...m.comments, { id: Date.now(), author: 'You (Scholar)', text: commentText }];
        return { ...m, comments: updatedComments };
      }
      return m;
    }));
    setCommentText('');
    if (discussionModal) {
      setDiscussionModal({
        ...discussionModal,
        comments: [...discussionModal.comments, { id: Date.now(), author: 'You (Scholar)', text: commentText }]
      });
    }
  };

  // Filtered materials
  const filteredMaterials = materials.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.university.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || item.subject === selectedSubject;
    const matchesUniv = selectedUniversity === 'All' || item.university === selectedUniversity;
    const matchesSem = selectedSemester === 'All' || item.semester === selectedSemester;
    return matchesSearch && matchesSubject && matchesUniv && matchesSem;
  });

  // Theme styles
  const bgMain = isDarkMode ? 'bg-[#09090b] text-zinc-100' : 'bg-slate-50 text-slate-900';
  const bgCard = isDarkMode ? 'bg-[#121215] border-zinc-800/80' : 'bg-white border-slate-200 shadow-sm';
  const bgInner = isDarkMode ? 'bg-[#18181b] border-zinc-800' : 'bg-slate-100 border-slate-200';
  const textMuted = isDarkMode ? 'text-zinc-400' : 'text-slate-500';

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${bgMain}`}>
      {/* Top Header Navbar */}
      <header className={`sticky top-0 z-40 backdrop-blur-xl border-b px-4 lg:px-8 py-4 flex items-center justify-between ${isDarkMode ? 'bg-[#09090b]/80 border-zinc-800/80' : 'bg-white/80 border-slate-200'}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-black text-base md:text-lg tracking-tight bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                GLOBAL ACADEMIC VAULT
              </h1>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                v4.8 PRO
              </span>
            </div>
            <p className={`text-[11px] font-medium ${textMuted}`}>Decentralized University Notes & Research Repository</p>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          {/* XP & Streak Display */}
          <div className={`hidden md:flex items-center gap-3 px-3.5 py-1.5 rounded-2xl border ${bgInner}`}>
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
              <Flame className="w-4 h-4 fill-amber-400" />
              <span>{userStreak}d Streak</span>
            </div>
            <div className="w-[1px] h-4 bg-zinc-700"></div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-purple-400">
              <Award className="w-4 h-4" />
              <span>{userXP} XP</span>
            </div>
          </div>

          {/* Upload Button */}
          <button 
            onClick={() => setUploadModalOpen(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 text-white font-black px-4 py-2.5 rounded-2xl text-xs transition shadow-lg shadow-purple-500/25">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Upload Notes</span>
          </button>

          {/* Theme Toggle */}
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2.5 rounded-2xl border transition ${bgInner}`}>
            {isDarkMode ? <Sparkles className="w-4 h-4 text-amber-400" /> : <Cpu className="w-4 h-4 text-purple-600" />}
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-6 space-y-6">
        
        {/* Quick Access Futuristic Feature Toolbar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          <button onClick={() => setArModalOpen(true)} className={`p-4 rounded-3xl border flex flex-col items-center text-center gap-2 transition hover:border-purple-500/50 ${bgCard}`}>
            <Globe className="w-5 h-5 text-purple-400" />
            <span className="text-xs font-bold">Holographic AR</span>
          </button>
          <button onClick={() => setTelepathicModalOpen(true)} className={`p-4 rounded-3xl border flex flex-col items-center text-center gap-2 transition hover:border-amber-500/50 ${bgCard}`}>
            <Cpu className="w-5 h-5 text-amber-400" />
            <span className="text-xs font-bold">Neural 1200 WPM</span>
          </button>
          <button onClick={() => setLiveStreamModal(true)} className={`p-4 rounded-3xl border flex flex-col items-center text-center gap-2 transition hover:border-rose-500/50 ${bgCard}`}>
            <Video className="w-5 h-5 text-rose-400" />
            <span className="text-xs font-bold">Live Study Room</span>
          </button>
          <button onClick={() => setNftModalOpen(true)} className={`p-4 rounded-3xl border flex flex-col items-center text-center gap-2 transition hover:border-emerald-500/50 ${bgCard}`}>
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span className="text-xs font-bold">Web3 NFT Badge</span>
          </button>
          <button onClick={() => setBountyModalOpen(true)} className={`p-4 rounded-3xl border flex flex-col items-center text-center gap-2 transition hover:border-blue-500/50 ${bgCard}`}>
            <Award className="w-5 h-5 text-blue-400" />
            <span className="text-xs font-bold">Peer Bounties</span>
          </button>
          <button onClick={() => setMyUploadsModal(true)} className={`p-4 rounded-3xl border flex flex-col items-center text-center gap-2 transition hover:border-indigo-500/50 ${bgCard}`}>
            <FileText className="w-5 h-5 text-indigo-400" />
            <span className="text-xs font-bold">My Uploads</span>
          </button>
        </div>

        {/* AI Study Tools Mini Toolbar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          <button onClick={() => setFlashcardModal(true)} className={`p-3.5 rounded-2xl border flex items-center gap-3 transition hover:border-purple-500/50 ${bgCard}`}>
            <Layers className="w-4 h-4 text-purple-400" />
            <span className="text-xs font-bold">Auto Flashcards</span>
          </button>
          <button onClick={() => setAnalyticsModal(true)} className={`p-3.5 rounded-2xl border flex items-center gap-3 transition hover:border-blue-500/50 ${bgCard}`}>
            <BarChart2 className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-bold">Academic Heatmap</span>
          </button>
          <button onClick={() => setPomodoroModal(true)} className={`p-3.5 rounded-2xl border flex items-center gap-3 transition hover:border-emerald-500/50 ${bgCard}`}>
            <Zap className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold">Quantum Pomodoro</span>
          </button>
          <button onClick={() => setOfflineSyncModal(true)} className={`p-3.5 rounded-2xl border flex items-center gap-3 transition hover:border-amber-500/50 ${bgCard}`}>
            <Wifi className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold">P2P Mesh Sync</span>
          </button>
          <button onClick={() => setFlashQuizModal(true)} className={`p-3.5 rounded-2xl border flex items-center gap-3 transition hover:border-rose-500/50 ${bgCard}`}>
            <Award className="w-4 h-4 text-rose-400" />
            <span className="text-xs font-bold">AI Quiz Battles</span>
          </button>
          <button onClick={() => setSmartNotesModal(true)} className={`p-3.5 rounded-2xl border flex items-center gap-3 transition hover:border-indigo-500/50 ${bgCard}`}>
            <Mic className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-bold">Voice Mind Map</span>
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className={`p-4 md:p-6 rounded-3xl border space-y-4 ${bgCard}`}>
          <div className="relative">
            <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${textMuted}`} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by lecture title, subject, university, or professor..." 
              className={`w-full pl-12 pr-4 py-3.5 rounded-2xl border text-xs md:text-sm font-medium outline-none transition ${bgInner}`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[10px] font-black uppercase tracking-wider text-purple-400">Subject</label>
              <select 
                value={selectedSubject} 
                onChange={(e) => setSelectedSubject(e.target.value)}
                className={`w-full border px-3 py-2.5 rounded-xl text-xs font-bold outline-none mt-1 ${bgInner}`}>
                <option value="All">All Subjects</option>
                <option value="Distributed Systems">Distributed Systems</option>
                <option value="Quantum Physics">Quantum Physics</option>
                <option value="AI & Machine Learning">AI & Machine Learning</option>
                <option value="Computer Science">Computer Science</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-wider text-purple-400">University</label>
              <select 
                value={selectedUniversity} 
                onChange={(e) => setSelectedUniversity(e.target.value)}
                className={`w-full border px-3 py-2.5 rounded-xl text-xs font-bold outline-none mt-1 ${bgInner}`}>
                <option value="All">All Universities</option>
                <option value="MIT">MIT</option>
                <option value="Stanford">Stanford</option>
                <option value="ETH Zurich">ETH Zurich</option>
                <option value="Oxford">Oxford</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-wider text-purple-400">Semester</label>
              <select 
                value={selectedSemester} 
                onChange={(e) => setSelectedSemester(e.target.value)}
                className={`w-full border px-3 py-2.5 rounded-xl text-xs font-bold outline-none mt-1 ${bgInner}`}>
                <option value="All">All Semesters</option>
                <option value="Sem 4">Sem 4</option>
                <option value="Sem 5">Sem 5</option>
                <option value="Sem 6">Sem 6</option>
                <option value="Sem 7">Sem 7</option>
              </select>
            </div>
          </div>
        </div>

        {/* Materials Grid / Repository */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black">Available Study Documents ({filteredMaterials.length})</h2>
            <span className={`text-xs ${textMuted}`}>Showing verified academic resources</span>
          </div>

          {filteredMaterials.length === 0 ? (
            <div className={`p-12 rounded-3xl border text-center space-y-3 ${bgCard}`}>
              <BookOpen className={`w-12 h-12 mx-auto ${textMuted}`} />
              <h3 className="font-bold text-sm">No study materials found</h3>
              <p className={`text-xs ${textMuted}`}>Try adjusting your filters or search keywords.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMaterials.map((item) => (
                <div key={item.id} className={`p-6 rounded-3xl border flex flex-col justify-between space-y-4 transition hover:border-purple-500/40 ${bgCard}`}>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                          {item.subject}
                        </span>
                        <span className={`text-[10px] font-bold ${textMuted}`}>
                          {item.university} • {item.semester}
                        </span>
                      </div>
                      {item.isVerifiedNft && (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                          <ShieldCheck className="w-3 h-3" /> NFT Verified
                        </span>
                      )}
                    </div>

                    <h3 className="font-extrabold text-sm md:text-base leading-snug">{item.title}</h3>
                    <p className={`text-xs ${textMuted}`}>Author / Professor: <span className="font-semibold text-zinc-300">{item.author}</span> • Type: <span className="font-semibold text-zinc-300">{item.type}</span></p>
                  </div>

                  <div className="pt-4 border-t border-zinc-800/60 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => handleUpvote(item.id)}
                        className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition ${bgInner} hover:border-purple-500/50 text-purple-400`}>
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{item.upvotes}</span>
                      </button>
                      <button 
                        onClick={() => setDiscussionModal(item)}
                        className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition ${bgInner} hover:border-purple-500/50`}>
                        <MessageSquare className="w-3.5 h-3.5 text-zinc-400" />
                        <span>{item.comments.length}</span>
                      </button>
                    </div>

                    <button 
                      onClick={() => {
                        setUserXP(prev => prev + 25);
                        alert(`Downloading "${item.title}". +25 XP earned!`);
                      }}
                      className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-bold px-4 py-2 rounded-xl text-xs transition shadow-lg shadow-purple-500/20">
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* MODAL 1: Upload Notes */}
      {uploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border p-6 md:p-8 space-y-6 shadow-2xl ${bgCard}`}>
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <div>
                <h2 className="text-lg font-black">Upload Study Document</h2>
                <p className={`text-xs mt-1 ${textMuted}`}>Contribute lecture notes or PYQs to earn +100 XP and Web3 badges.</p>
              </div>
              <button onClick={() => setUploadModalOpen(false)} className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <form onSubmit={handlePublishUpload} className="space-y-4">
              <div>
                <label className="text-[10px] font-black uppercase tracking-wider text-purple-400">Document Title</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Advanced Operating Systems Midterm Notes" 
                  className={`w-full border px-4 py-3 rounded-2xl text-xs outline-none mt-1 font-medium ${bgInner}`}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-wider text-purple-400">Subject</label>
                  <select 
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    className={`w-full border px-4 py-3 rounded-2xl text-xs outline-none mt-1 font-bold ${bgInner}`}>
                    <option value="Distributed Systems">Distributed Systems</option>
                    <option value="Quantum Physics">Quantum Physics</option>
                    <option value="AI & Machine Learning">AI & Machine Learning</option>
                    <option value="Computer Science">Computer Science</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-wider text-purple-400">University</label>
                  <select 
                    value={newUniv}
                    onChange={(e) => setNewUniv(e.target.value)}
                    className={`w-full border px-4 py-3 rounded-2xl text-xs outline-none mt-1 font-bold ${bgInner}`}>
                    <option value="MIT">MIT</option>
                    <option value="Stanford">Stanford</option>
                    <option value="ETH Zurich">ETH Zurich</option>
                    <option value="Oxford">Oxford</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-wider text-purple-400">Semester</label>
                  <select 
                    value={newSem}
                    onChange={(e) => setNewSem(e.target.value)}
                    className={`w-full border px-4 py-3 rounded-2xl text-xs outline-none mt-1 font-bold ${bgInner}`}>
                    <option value="Sem 4">Sem 4</option>
                    <option value="Sem 5">Sem 5</option>
                    <option value="Sem 6">Sem 6</option>
                    <option value="Sem 7">Sem 7</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-wider text-purple-400">Material Type</label>
                  <select 
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className={`w-full border px-4 py-3 rounded-2xl text-xs outline-none mt-1 font-bold ${bgInner}`}>
                    <option value="Lecture Notes">Lecture Notes</option>
                    <option value="Cheat Sheet">Cheat Sheet</option>
                    <option value="Previous Year Papers">Previous Year Papers</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-wider text-purple-400">Author / Professor Name</label>
                <input 
                  type="text" 
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  placeholder="e.g., Prof. Robert Miller"
                  className={`w-full border px-4 py-3 rounded-2xl text-xs outline-none mt-1 font-medium ${bgInner}`}
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-wider text-purple-400">Upload PDF Document</label>
                <input 
                  type="file" 
                  accept=".pdf"
                  onChange={handleFileChange}
                  className={`w-full border px-4 py-3 rounded-2xl text-xs outline-none mt-1 ${bgInner} file:mr-4 file:py-1 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-purple-600 file:text-white cursor-pointer`}
                />
              </div>

              <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 text-white font-black py-3.5 rounded-2xl text-xs transition shadow-xl mt-4">
                Publish to Global Vault (+100 XP)
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: My Uploads & Contributions */}
      {myUploadsModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`w-full max-w-2xl max-h-[80vh] rounded-3xl border p-6 md:p-8 flex flex-col shadow-2xl ${bgCard}`}>
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <div>
                <h2 className="text-lg font-black">My Uploaded Documents</h2>
                <p className={`text-xs mt-1 ${textMuted}`}>Manage or delete your contributions to the global repository.</p>
              </div>
              <button onClick={() => setMyUploadsModal(false)} className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {materials.filter(m => m.isCustomUpload).length === 0 ? (
                <div className="text-center py-12">
                  <FileText className={`w-12 h-12 mx-auto mb-3 ${textMuted}`} />
                  <p className={`text-xs font-semibold ${textMuted}`}>You haven't uploaded any custom study materials yet.</p>
                </div>
              ) : (
                materials.filter(m => m.isCustomUpload).map(item => (
                  <div key={item.id} className={`flex items-center justify-between p-4 rounded-2xl border ${bgInner}`}>
                    <div>
                      <span className="text-[10px] font-black uppercase text-purple-400">{item.subject} • {item.university}</span>
                      <h4 className="font-bold text-xs md:text-sm mt-0.5">{item.title}</h4>
                      <p className={`text-[10px] mt-1 ${textMuted}`}>Downloads: {item.downloads} | Upvotes: {item.upvotes}</p>
                    </div>
                    <button 
                      onClick={() => handleDeleteMaterial(item.id)}
                      className="p-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-xl transition">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: Peer Discussion & Q&A */}
      {discussionModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`w-full max-w-xl max-h-[80vh] rounded-3xl border p-6 md:p-8 flex flex-col shadow-2xl ${bgCard}`}>
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <div>
                <span className="text-[10px] font-black uppercase text-purple-400">Discussion Room</span>
                <h2 className="text-base font-black mt-0.5">{discussionModal.title}</h2>
              </div>
              <button onClick={() => setDiscussionModal(null)} className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {discussionModal.comments.length === 0 ? (
                <p className={`text-xs text-center py-8 ${textMuted}`}>No comments yet. Start the peer discussion below!</p>
              ) : (
                discussionModal.comments.map(c => (
                  <div key={c.id} className={`p-3.5 rounded-2xl border ${bgInner}`}>
                    <span className="text-[10px] font-bold text-purple-400">{c.author}</span>
                    <p className="text-xs mt-1 font-medium">{c.text}</p>
                  </div>
                ))
              )}
            </div>

            <div className="pt-4 border-t border-zinc-800 flex items-center gap-2">
              <input 
                type="text" 
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Share your insight or ask doubt..."
                className={`flex-1 border px-4 py-3 rounded-2xl text-xs outline-none font-medium ${bgInner}`}
              />
              <button 
                onClick={() => handleAddComment(discussionModal.id)}
                className="p-3 bg-purple-600 hover:bg-purple-500 text-white rounded-2xl transition shadow-lg">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: Holographic AR 3D Document Projection */}
      {arModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4">
          <div className={`w-full max-w-2xl rounded-3xl border p-6 md:p-8 space-y-6 shadow-2xl ${bgCard}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe className="w-6 h-6 text-purple-400 animate-spin" />
                <div>
                  <h2 className="text-lg font-black">Holographic AR 3D Document Engine</h2>
                  <p className={`text-xs ${textMuted}`}>Project lecture notes into immersive 3D spatial space.</p>
                </div>
              </div>
              <button onClick={() => setArModalOpen(false)} className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            <div className="bg-zinc-950 p-8 rounded-2xl border border-purple-500/30 text-center space-y-4">
              <div className="w-24 h-24 mx-auto rounded-full bg-purple-600/20 border border-purple-500/50 flex items-center justify-center animate-pulse">
                <Layers className="w-10 h-10 text-purple-400" />
              </div>
              <h3 className="text-sm font-bold text-purple-300">AR Headset / Spatial Projector Connected</h3>
              <p className={`text-xs max-w-md mx-auto ${textMuted}`}>
                Point your AR glasses toward any flat surface to render interactive 3D mind-maps and floating PDF chapters instantly.
              </p>
              <button onClick={() => { setUserXP(prev => prev + 100); setArModalOpen(false); alert('AR Projection initialized! +100 XP'); }} className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-3 rounded-2xl text-xs transition shadow-lg">
                Calibrate 3D Projection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: Neural Subvocal AI Speed-Reading */}
      {telepathicModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4">
          <div className={`w-full max-w-2xl rounded-3xl border p-6 md:p-8 space-y-6 shadow-2xl ${bgCard}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="w-6 h-6 text-amber-400 animate-pulse" />
                <div>
                  <h2 className="text-lg font-black">Neural Subvocal AI Speed-Reading</h2>
                  <p className={`text-xs ${textMuted}`}>Process 1,200+ WPM via direct cognitive visual flashing.</p>
                </div>
              </div>
              <button onClick={() => setTelepathicModalOpen(false)} className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            <div className="bg-zinc-950 p-8 rounded-2xl border border-amber-500/30 text-center space-y-4">
              <div className="text-3xl font-black text-amber-400 tracking-wider">
                "DISTRIBUTED_CONSENSUS_ALGORITHM"
              </div>
              <p className={`text-xs max-w-md mx-auto ${textMuted}`}>
                Rapid Serial Visual Presentation (RSVP) streams text directly to your visual cortex without sub-vocal micro-eye movements.
              </p>
              <div className="flex justify-center gap-3">
                <button onClick={() => { setUserXP(prev => prev + 75); setTelepathicModalOpen(false); alert('Neural reading session completed! +75 XP'); }} className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-black px-6 py-3 rounded-2xl text-xs transition shadow-lg">
                  Start 1,200 WPM Stream
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 6: Decentralized Live Study Stream */}
      {liveStreamModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4">
          <div className={`w-full max-w-2xl rounded-3xl border p-6 md:p-8 space-y-6 shadow-2xl ${bgCard}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Video className="w-6 h-6 text-rose-400 animate-pulse" />
                <div>
                  <h2 className="text-lg font-black">Decentralized Live Study Stream</h2>
                  <p className={`text-xs ${textMuted}`}>Join global silent study rooms with 1,400+ active scholars.</p>
                </div>
              </div>
              <button onClick={() => setLiveStreamModal(false)} className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            <div className="bg-zinc-950 p-6 rounded-2xl border border-rose-500/30 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-rose-400 flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span> ROOM #402: MIT Distributed Systems Deep-Work</span>
                <span className="text-zinc-400">342 Scholars Online</span>
              </div>
              <div className="h-40 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xs text-zinc-400">
                [WebRTC P2P Video Feed: Live Pomodoro & Ambient Lo-Fi Audio Stream Active]
              </div>
              <button onClick={() => { setUserXP(prev => prev + 50); setLiveStreamModal(false); alert('Joined live study room! +50 XP'); }} className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold py-3 rounded-2xl text-xs transition shadow-lg">
                Join Live Session
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 7: Web3 NFT Credential Badge */}
      {nftModalOpen && verifiedNftCert && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4">
          <div className={`w-full max-w-md rounded-3xl border p-6 md:p-8 space-y-6 shadow-2xl ${bgCard} text-center`}>
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
              <ShieldCheck className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400">Verified Blockchain Credential</span>
              <h2 className="text-lg font-black mt-1">Master Scholar NFT Badge</h2>
              <p className={`text-xs mt-1 ${textMuted}`}>Issued on Polygon / Ethereum Vault Network</p>
            </div>
            <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 text-xs space-y-2 text-left font-mono">
              <div className="flex justify-between"><span className="text-zinc-500">Token ID:</span> <span className="text-emerald-400">{verifiedNftCert.id}</span></div>
              <div className="flex justify-between"><span className="text-zinc-500">Subject:</span> <span className="text-white">{verifiedNftCert.subject}</span></div>
              <div className="flex justify-between"><span className="text-zinc-500">Issued:</span> <span className="text-white">{verifiedNftCert.date}</span></div>
            </div>
            <button onClick={() => setNftModalOpen(false)} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-2xl text-xs transition shadow-lg">
              Close Certificate
            </button>
          </div>
        </div>
      )}

      {/* MODAL 8: Peer Bounties */}
      {bountyModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4">
          <div className={`w-full max-w-xl rounded-3xl border p-6 md:p-8 space-y-6 shadow-2xl ${bgCard}`}>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black">Peer Knowledge Bounties</h2>
                <p className={`text-xs mt-1 ${textMuted}`}>Request specific notes or PYQs from global scholars.</p>
              </div>
              <button onClick={() => setBountyModalOpen(false)} className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="space-y-3">
              {bounties.map(b => (
                <div key={b.id} className={`p-4 rounded-2xl border flex items-center justify-between ${bgInner}`}>
                  <div>
                    <span className="text-[10px] font-black text-amber-400">{b.reward} Bounty • By {b.author}</span>
                    <h4 className="font-bold text-xs md:text-sm mt-0.5">{b.title}</h4>
                  </div>
                  <button onClick={() => { setUserXP(prev => prev + 100); alert('Claimed bounty task! Upload notes to receive reward.'); }} className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-3 py-2 rounded-xl text-xs transition">
                    Fulfill
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-zinc-800 flex items-center gap-2">
              <input 
                type="text" 
                value={newBountyTitle}
                onChange={(e) => setNewBountyTitle(e.target.value)}
                placeholder="Request notes (e.g., Oxford Sem 4 Compiler Design)..."
                className={`flex-1 border px-4 py-3 rounded-2xl text-xs outline-none font-medium ${bgInner}`}
              />
              <button onClick={() => {
                if (!newBountyTitle.trim()) return;
                setBounties([...bounties, { id: Date.now(), title: newBountyTitle, reward: "300 XP", author: "You (Scholar)", status: "Active" }]);
                setNewBountyTitle('');
              }} className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-4 py-3 rounded-2xl text-xs transition shadow-lg">
                Post Bounty
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 9: AI Auto-Flashcard Generator */}
      {flashcardModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4">
          <div className={`w-full max-w-xl rounded-3xl border p-6 md:p-8 space-y-6 shadow-2xl ${bgCard}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="w-6 h-6 text-purple-400" />
                <div>
                  <h2 className="text-lg font-black">AI Auto-Flashcard Generator</h2>
                  <p className={`text-xs ${textMuted}`}>Active recall spaced repetition for deep retention.</p>
                </div>
              </div>
              <button onClick={() => setFlashcardModal(false)} className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="bg-zinc-950 p-6 rounded-2xl border border-purple-500/30 text-center space-y-6">
              <div className="text-xs font-bold text-purple-400">
                Card {currentFlashcardIndex + 1} of {flashcardsList.length}
              </div>
              <div className="min-h-[100px] flex items-center justify-center text-sm md:text-base font-bold px-4">
                {showFlashcardAnswer ? flashcardsList[currentFlashcardIndex].a : flashcardsList[currentFlashcardIndex].q}
              </div>
              <div className="flex justify-center gap-3">
                <button onClick={() => setShowFlashcardAnswer(!showFlashcardAnswer)} className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition">
                  {showFlashcardAnswer ? 'Show Question' : 'Flip to Answer'}
                </button>
                <button onClick={() => {
                  setShowFlashcardAnswer(false);
                  setCurrentFlashcardIndex((prev) => (prev + 1) % flashcardsList.length);
                }} className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition">
                  Next Card
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 10: Global Student Academic Heatmap & Analytics */}
      {analyticsModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4">
          <div className={`w-full max-w-xl rounded-3xl border p-6 md:p-8 space-y-6 shadow-2xl ${bgCard}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart2 className="w-6 h-6 text-blue-400" />
                <div>
                  <h2 className="text-lg font-black">Academic Heatmap & Analytics</h2>
                  <p className={`text-xs ${textMuted}`}>Your global study consistency & XP breakdown.</p>
                </div>
              </div>
              <button onClick={() => setAnalyticsModal(false)} className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="bg-zinc-950 p-6 rounded-2xl border border-blue-500/30 space-y-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-zinc-900 rounded-xl border border-zinc-800">
                  <div className="text-lg font-black text-blue-400">{userXP}</div>
                  <div className="text-[10px] text-zinc-400 mt-1">Total XP</div>
                </div>
                <div className="p-4 bg-zinc-900 rounded-xl border border-zinc-800">
                  <div className="text-lg font-black text-emerald-400">14 Days</div>
                  <div className="text-[10px] text-zinc-400 mt-1">Streak</div>
                </div>
                <div className="p-4 bg-zinc-900 rounded-xl border border-zinc-800">
                  <div className="text-lg font-black text-purple-400">Top 5%</div>
                  <div className="text-[10px] text-zinc-400 mt-1">Global Rank</div>
                </div>
              </div>
              <div className="text-center text-xs text-zinc-400 pt-2">
                🔥 Consistency Heatmap: 98% active study hours logged this month across Distributed Systems & AI.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 11: Quantum Focus Pomodoro & Binaural Beats Engine */}
      {pomodoroModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4">
          <div className={`w-full max-w-xl rounded-3xl border p-6 md:p-8 space-y-6 shadow-2xl ${bgCard}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-6 h-6 text-emerald-400 animate-pulse" />
                <div>
                  <h2 className="text-lg font-black">Quantum Focus Pomodoro</h2>
                  <p className={`text-xs ${textMuted}`}>Binaural alpha-wave focus timer.</p>
                </div>
              </div>
              <button onClick={() => setPomodoroModal(false)} className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="bg-zinc-950 p-8 rounded-2xl border border-emerald-500/30 text-center space-y-6">
              <div className="text-4xl md:text-5xl font-black text-emerald-400 font-mono">
                {Math.floor(pomodoroTime / 60).toString().padStart(2, '0')}:{(pomodoroTime % 60).toString().padStart(2, '0')}
              </div>
              <div className="flex justify-center gap-3">
                <button onClick={() => setPomodoroActive(!pomodoroActive)} className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-black px-6 py-3 rounded-xl text-xs transition shadow-lg">
                  {pomodoroActive ? 'Pause Session' : 'Start Focus Session'}
                </button>
                <button onClick={() => { setPomodoroTime(25 * 60); setPomodoroActive(false); }} className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold px-6 py-3 rounded-xl text-xs transition">
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 12: P2P Bluetooth / Local Mesh Offline Vault Sync */}
      {offlineSyncModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4">
          <div className={`w-full max-w-xl rounded-3xl border p-6 md:p-8 space-y-6 shadow-2xl ${bgCard}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe className="w-6 h-6 text-amber-400" />
                <div>
                  <h2 className="text-lg font-black">P2P Mesh Offline Vault Sync</h2>
                  <p className={`text-xs ${textMuted}`}>Share notes without internet via local Bluetooth mesh.</p>
                </div>
              </div>
              <button onClick={() => setOfflineSyncModal(false)} className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="bg-zinc-950 p-6 rounded-2xl border border-amber-500/30 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/20 border border-amber-500/50 flex items-center justify-center animate-pulse">
                <Wifi className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-sm font-bold text-amber-300">Scanning for Nearby Study Peers...</h3>
              <p className={`text-xs max-w-md mx-auto ${textMuted}`}>
                Connected devices within 10 meters can instantly broadcast and download semester lecture notes offline.
              </p>
              <button onClick={() => { setUserXP(prev => prev + 50); setOfflineSyncModal(false); alert('P2P Mesh Broadcast active! +50 XP'); }} className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-6 py-3 rounded-2xl text-xs transition shadow-lg">
                Broadcast Vault Notes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 13: Adaptive AI Multi-Player Quiz Battles */}
      {flashQuizModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4">
          <div className={`w-full max-w-xl rounded-3xl border p-6 md:p-8 space-y-6 shadow-2xl ${bgCard}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-6 h-6 text-rose-400" />
                <div>
                  <h2 className="text-lg font-black">AI Multi-Player Quiz Battles</h2>
                  <p className={`text-xs ${textMuted}`}>Test your knowledge against global scholars in real-time.</p>
                </div>
              </div>
              <button onClick={() => setFlashQuizModal(false)} className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="bg-zinc-950 p-6 rounded-2xl border border-rose-500/30 space-y-6">
              {!quizStarted ? (
                <div className="text-center space-y-4">
                  <p className={`text-xs ${textMuted}`}>Ready to battle for XP and climb the global academic leaderboard?</p>
                  <button onClick={() => setQuizStarted(true)} className="bg-rose-600 hover:bg-rose-500 text-white font-bold px-6 py-3 rounded-2xl text-xs transition shadow-lg">
                    Start Quiz Battle
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-xs font-bold text-rose-400">Question {quizQuestionIndex + 1} of {quizQuestions.length}</div>
                  <div className="text-sm font-bold">{quizQuestions[quizQuestionIndex].q}</div>
                  <div className="grid grid-cols-1 gap-2">
                    {quizQuestions[quizQuestionIndex].options.map((opt, idx) => (
                      <button key={idx} onClick={() => {
                        if (idx === quizQuestions[quizQuestionIndex].correct) {
                          setQuizScore(prev => prev + 50);
                          setUserXP(prev => prev + 50);
                          alert('Correct! +50 XP');
                        } else {
                          alert('Incorrect!');
                        }
                        if (quizQuestionIndex + 1 < quizQuestions.length) {
                          setQuizQuestionIndex(prev => prev + 1);
                        } else {
                          setQuizStarted(false);
                          setQuizQuestionIndex(0);
                          alert('Quiz Battle Finished!');
                        }
                      }} className="p-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-xs font-medium text-left transition">
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 14: Voice-to-Mind Map / Auto Summary Synthesizer */}
      {smartNotesModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4">
          <div className={`w-full max-w-xl rounded-3xl border p-6 md:p-8 space-y-6 shadow-2xl ${bgCard}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mic className="w-6 h-6 text-indigo-400" />
                <div>
                  <h2 className="text-lg font-black">Voice-to-Mind Map Synthesizer</h2>
                  <p className={`text-xs ${textMuted}`}>Convert lecture voice recordings into structured mind-maps.</p>
                </div>
              </div>
              <button onClick={() => setSmartNotesModal(false)} className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="bg-zinc-950 p-6 rounded-2xl border border-indigo-500/30 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-indigo-500/20 border border-indigo-500/50 flex items-center justify-center animate-pulse">
                <Mic className="w-8 h-8 text-indigo-400" />
              </div>
              <h3 className="text-sm font-bold text-indigo-300">Ready to Transcribe Lecture Audio</h3>
              <p className={`text-xs max-w-md mx-auto ${textMuted}`}>
                AI will automatically transcribe professor lecture audio into bullet points, key formulas, and visual mind maps.
              </p>
              <button onClick={() => { setUserXP(prev => prev + 100); setSmartNotesModal(false); alert('Voice mind-map generated! +100 XP'); }} className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-3 rounded-2xl text-xs transition shadow-lg">
                Record & Synthesize
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}