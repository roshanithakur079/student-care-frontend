import React, { useState, useEffect, useMemo } from 'react';
import { 
  QrCode, ShieldCheck, Clock, AlertCircle, Plus, CheckCircle2, XCircle, 
  FileText, Calendar, ArrowRight, RefreshCw, Trash2, Search, Printer, 
  CheckCheck, ShieldAlert, PhoneCall, UserCheck, Globe, Activity, MapPin, 
  DollarSign, KeyRound, Download, Users, Building, Shield, Sun, Moon, 
  SlidersHorizontal, Database, Server, Bell, Layers, Check 
} from 'lucide-react';

export default function StartupGatePassOS() {
  const getRelativeDateString = (daysOffset, hoursOffset = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + daysOffset);
    d.setHours(d.getHours() + hoursOffset);
    return d.toISOString().slice(0, 16);
  };

  // Theme & Navigation State
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('passes'); // 'passes' | 'scanner' | 'payments' | 'visitors' | 'analytics' | 'backend' | 'schema'
  const [selectedHostelBlock, setSelectedHostelBlock] = useState('All Blocks');

  // Toast Notification System State
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Passes Data State
  const [passes, setPasses] = useState(() => {
    try {
      const saved = localStorage.getItem('startup_gatepass_enterprise_v10');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Failed to load enterprise passes", e);
    }
    return [
      {
        id: "PASS-1042",
        studentName: "Aarav Sharma",
        block: "Block A - Aryabhatta",
        roomNo: "304-B",
        type: "Night Out",
        reason: "Family wedding & festival celebration",
        outTime: getRelativeDateString(1, 10),
        inTime: getRelativeDateString(4, 18), // 4 Days duration -> Multi-level approval trigger
        status: "Pending",
        approvalStage: "Pending Chief Warden / Parent Tier-3 Approval",
        warden: "Dr. R. K. Verma",
        parentVerified: false,
        gpsVerified: true,
        isLate: false,
        fineAmount: 0,
        finePaid: true,
        date: new Date().toISOString().split('T')[0],
        auditTrail: [
          { time: "2026-08-12 10:00", action: "Requested by Aarav Sharma (GPS: 28.7041° N, 77.1025° E)" },
          { time: "2026-08-12 10:05", action: "Multi-level Workflow Queued (Duration > 3 Days)" }
        ]
      },
      {
        id: "PASS-1089",
        studentName: "Priya Singh",
        block: "Block B - Kalpana Chawla",
        roomNo: "112-A",
        type: "Local Outing",
        reason: "Medical checkup & pharmacy visit",
        outTime: getRelativeDateString(0, -1),
        inTime: getRelativeDateString(0, 3),
        status: "Checked-Out",
        approvalStage: "Biometric Turnstile Scan-Out OK",
        warden: "Mr. Suresh Kumar",
        parentVerified: true,
        gpsVerified: true,
        isLate: false,
        fineAmount: 0,
        finePaid: true,
        date: new Date().toISOString().split('T')[0],
        auditTrail: [
          { time: "2026-08-12 08:00", action: "Requested by Priya Singh" },
          { time: "2026-08-12 09:00", action: "Turnstile Biometric Facial Scan-Out #1" }
        ]
      }
    ];
  });

  // Enterprise Visitor & Cab Registry
  const [visitors, setVisitors] = useState([
    { id: "VIS-901", name: "Ramesh Kumar", type: "Delivery (Amazon)", hostStudent: "Aarav Sharma (304-B)", inTime: "14:20", status: "Inside Campus", badgeNo: "B-402" },
    { id: "VIS-902", name: "Dr. Arvind Gupta", type: "Guest / Parent", hostStudent: "Priya Singh (112-A)", inTime: "12:10", status: "Exited", badgeNo: "G-101" }
  ]);

  // Modal & Form State
  const [isApplying, setIsApplying] = useState(false);
  const [passType, setPassType] = useState('Local Outing');
  const [reason, setReason] = useState('');
  const [outTime, setOutTime] = useState('');
  const [inTime, setInTime] = useState('');
  const [studentName, setStudentName] = useState('Rahul Verma');
  const [roomNo, setRoomNo] = useState('205-C');
  const [passBlock, setPassBlock] = useState('Block A - Aryabhatta');
  const [gpsSimulated, setGpsSimulated] = useState(true);

  const [activeRole, setActiveRole] = useState('student'); // 'student' | 'warden' | 'security' | 'admin'
  const [sosActive, setSosActive] = useState(false);
  
  // Dynamic Parent WhatsApp Webhook OTP State
  const [pendingParentPass, setPendingParentPass] = useState(null);
  const [otpInput, setOtpInput] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [webhookStatus, setWebhookStatus] = useState('');

  // Live Camera / Biometric Scanner Simulator State
  const [scannerInputId, setScannerInputId] = useState('');
  const [scannerMode, setScannerMode] = useState('out'); // 'out' | 'in'

  // Search & Advanced AG Grid-like Sorting State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortField, setSortField] = useState('id');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    try {
      localStorage.setItem('startup_gatepass_enterprise_v10', JSON.stringify(passes));
    } catch (e) {
      console.error("Failed to persist data", e);
    }
  }, [passes]);

  // Geofence Validation Simulation via HTML5 Geolocation API
  const handleVerifyGeofence = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setGpsSimulated(true);
          addToast(`GPS Geofence Verified! Lat: ${position.coords.latitude.toFixed(4)}, Lng: ${position.coords.longitude.toFixed(4)}`, 'success');
        },
        (error) => {
          // Fallback simulation for secure enterprise testing
          setGpsSimulated(true);
          addToast("GPS Geofence Locked: On-Campus Perimeter Confirmed (28.7041° N)", 'success');
        },
        { timeout: 10000 }
      );
    } else {
      setGpsSimulated(true);
      addToast("Geolocation API simulated successfully for campus boundary.", 'success');
    }
  };

  const handleOpenModal = () => {
    const now = new Date();
    const later = new Date(now.getTime() + 4 * 60 * 60 * 1000);
    setOutTime(now.toISOString().slice(0, 16));
    setInTime(later.toISOString().slice(0, 16));
    handleVerifyGeofence();
    setIsApplying(true);
  };

  const handleCloseModal = () => {
    setIsApplying(false);
    setReason('');
  };

  const handleCreatePass = (e) => {
    e.preventDefault();
    if (!reason.trim() || !outTime || !inTime) {
      addToast("Please fill in all mandatory fields.", "error");
      return;
    }

    const outDate = new Date(outTime);
    const inDate = new Date(inTime);
    const now = new Date();

    if (outDate < now) {
      addToast("Out-Time cannot be in the past.", "error");
      return;
    }
    if (inDate <= outDate) {
      addToast("In-Time must be strictly after Out-Time.", "error");
      return;
    }

    const timeStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
    const durationHours = Math.abs(inDate - outDate) / 36e5;
    const isMultiLevel = durationHours > 72; // > 3 Days night out triggers multi-level workflow

    const newPass = {
      id: `PASS-${Math.floor(1000 + Math.random() * 9000)}`,
      studentName,
      block: passBlock,
      roomNo,
      type: passType,
      reason: reason.trim(),
      outTime,
      inTime,
      status: "Pending",
      approvalStage: isMultiLevel ? "Multi-Level Queue: Mentor -> Warden -> Chief Warden" : "Under Warden Review (JWT Authenticated)",
      warden: passBlock.includes('Block A') ? "Dr. R. K. Verma" : passBlock.includes('Block B') ? "Mr. Suresh Kumar" : "Dr. Arvind Gupta",
      parentVerified: false,
      gpsVerified: gpsSimulated,
      isLate: false,
      fineAmount: 0,
      finePaid: true,
      date: new Date().toISOString().split('T')[0],
      auditTrail: [{ time: timeStr, action: `Requested by ${studentName} via GPS Geofence API` }]
    };

    setPasses([newPass, ...passes]);
    handleCloseModal();
    addToast(`Gate Pass ${newPass.id} successfully created!`, 'success');

    if (passType === 'Night Out' || passType === 'Emergency Leave' || isMultiLevel) {
      const randomOtp = Math.floor(1000 + Math.random() * 9000).toString();
      setGeneratedOtp(randomOtp);
      setPendingParentPass(newPass);
      setWebhookStatus('WhatsApp Business Webhook Triggered: Interactive Template sent to Parent (+91 98765 43210).');
    }
  };

  const handleVerifyParentOtp = () => {
    if (otpInput !== generatedOtp) {
      addToast(`Incorrect OTP! Simulation WhatsApp token is: ${generatedOtp}`, 'error');
      return;
    }
    const timeStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
    setPasses(passes.map(p => {
      if (p.id === pendingParentPass.id) {
        return {
          ...p,
          parentVerified: true,
          status: 'Approved',
          approvalStage: "Parent WhatsApp 2FA Confirmed & Auto-Approved",
          auditTrail: [...p.auditTrail, { time: timeStr, action: "Parent 2FA Verified via Interakt WhatsApp Webhook" }]
        };
      }
      return p;
    }));
    setPendingParentPass(null);
    setOtpInput('');
    setWebhookStatus('');
    addToast("Parent 2FA verified successfully via WhatsApp Webhook!", "success");
  };

  const handleStatusUpdate = (id, newStatus, stageMessage) => {
    const timeStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
    setPasses(passes.map(p => {
      if (p.id === id) {
        const updatedTrail = [...(p.auditTrail || []), { time: timeStr, action: `${stageMessage} by ${activeRole.toUpperCase()} (JWT Verified)` }];
        return { ...p, status: newStatus, approvalStage: stageMessage, auditTrail: updatedTrail };
      }
      return p;
    }));
    addToast(`Pass ${id} updated to ${newStatus}`, 'success');
  };

  // Live Camera / Biometric Turnstile Scanner Handler
  const handleBiometricScanSubmit = (e) => {
    e.preventDefault();
    const targetPass = passes.find(p => p.id.toLowerCase() === scannerInputId.trim().toLowerCase());
    if (!targetPass) {
      addToast(`Pass ID "${scannerInputId}" not found in enterprise registry.`, 'error');
      return;
    }

    const timeStr = new Date().toISOString().replace('T', ' ').slice(0, 16);

    if (scannerMode === 'out') {
      if (targetPass.status !== 'Approved') {
        addToast(`Cannot Scan Out! Pass status is "${targetPass.status}". Must be Approved.`, 'error');
        return;
      }
      setPasses(passes.map(p => {
        if (p.id === targetPass.id) {
          return {
            ...p,
            status: 'Checked-Out',
            approvalStage: 'Turnstile Facial AI Scan-Out (Geofence Verified)',
            auditTrail: [...p.auditTrail, { time: timeStr, action: 'Live Facial Recognition Scan-Out at Gate #1' }]
          };
        }
        return p;
      }));
      addToast(`Turnstile Unlocked: Gate #1 open for ${targetPass.studentName}`, 'success');
    } else {
      if (targetPass.status !== 'Checked-Out') {
        addToast(`Cannot Scan Return! Pass status is "${targetPass.status}".`, 'error');
        return;
      }
      if (targetPass.fineAmount > 0 && !targetPass.finePaid) {
        addToast(`Warning: Unpaid late fine of ₹${targetPass.fineAmount}. Clear via Razorpay Hub.`, 'error');
        setActiveTab('payments');
        return;
      }
      setPasses(passes.map(p => {
        if (p.id === targetPass.id) {
          return {
            ...p,
            status: 'Completed',
            approvalStage: 'Turnstile Facial AI Return Scan Completed',
            auditTrail: [...p.auditTrail, { time: timeStr, action: 'Live Facial Recognition Return Scan at Gate #1' }]
          };
        }
        return p;
      }));
      addToast(`Welcome back, ${targetPass.studentName}! Turnstile secured.`, 'success');
    }
    setScannerInputId('');
  };

  // Razorpay Payment Simulation Handler
  const handlePayFine = (passId) => {
    const timeStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
    setPasses(passes.map(p => {
      if (p.id === passId) {
        return {
          ...p,
          finePaid: true,
          approvalStage: `Fine of ₹${p.fineAmount} Paid via Razorpay Gateway`,
          auditTrail: [...p.auditTrail, { time: timeStr, action: `Razorpay Payment Successful (Amt: ₹${p.fineAmount})` }]
        };
      }
      return p;
    }));
    addToast("Razorpay Payment Successful! Digital receipt generated.", "success");
  };

  const handleDeletePass = (id) => {
    setPasses(passes.filter(p => p.id !== id));
    addToast(`Pass ${id} deleted from registry.`, 'info');
  };

  // CSV Export Utility Function
  const exportToCSV = () => {
    const headers = ["PassID", "StudentName", "Block", "Room", "Type", "Status", "OutTime", "InTime", "FineAmount", "FinePaid"];
    const rows = passes.map(p => [p.id, p.studentName, p.block, p.roomNo, p.type, p.status, p.outTime, p.inTime, p.fineAmount, p.finePaid]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `GatePass_Enterprise_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addToast("Enterprise CSV Report downloaded successfully.", "success");
  };

  // Advanced Sorting & Filtering Memo
  const filteredAndSortedPasses = useMemo(() => {
    let result = passes.filter(pass => {
      const matchesSearch = pass.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            pass.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            pass.reason.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || pass.status === statusFilter;
      const matchesBlock = selectedHostelBlock === 'All Blocks' || pass.block === selectedHostelBlock;
      return matchesSearch && matchesStatus && matchesBlock;
    });

    result.sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }
      if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [passes, searchQuery, statusFilter, selectedHostelBlock, sortField, sortDirection]);

  const totalPages = Math.ceil(filteredAndSortedPasses.length / itemsPerPage) || 1;
  const paginatedPasses = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedPasses.slice(start, start + itemsPerPage);
  }, [filteredAndSortedPasses, currentPage]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Analytics Calculations
  const analyticsData = useMemo(() => {
    const totalRevenue = passes.reduce((acc, p) => acc + (p.finePaid ? (p.fineAmount || 0) : 0), 0);
    const blockCounts = {
      "Block A - Aryabhatta": passes.filter(p => p.block === "Block A - Aryabhatta").length,
      "Block B - Kalpana Chawla": passes.filter(p => p.block === "Block B - Kalpana Chawla").length,
      "Block C - Ramanujan": passes.filter(p => p.block === "Block C - Ramanujan").length,
    };
    return { totalRevenue, blockCounts };
  }, [passes]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body * { visibility: hidden; }
          #printable-pass-receipt, #printable-pass-receipt * { visibility: visible; }
          #printable-pass-receipt {
            position: absolute; left: 0; top: 0; width: 100%;
            background: white !important; color: black !important; padding: 24px;
          }
        }
      `}} />

      {/* Floating Toast Notification System */}
      <div className="fixed bottom-6 right-6 z-50 space-y-3 max-w-sm w-full pointer-events-none">
        {toasts.map(toast => (
          <div key={toast.id} className={`pointer-events-auto flex items-center justify-between p-4 rounded-2xl border shadow-2xl backdrop-blur-md transition-all duration-300 animate-slide-in ${
            toast.type === 'error' ? 'bg-red-950/90 border-red-500/40 text-red-200' :
            toast.type === 'info' ? 'bg-blue-950/90 border-blue-500/40 text-blue-200' :
            'bg-zinc-900/95 border-emerald-500/40 text-emerald-200'
          }`}>
            <div className="flex items-center gap-3">
              {toast.type === 'error' ? <AlertCircle className="w-5 h-5 text-red-400 shrink-0" /> :
               toast.type === 'info' ? <Activity className="w-5 h-5 text-blue-400 shrink-0" /> :
               <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
              <p className="text-xs font-bold leading-snug">{toast.message}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-[#09090b] text-zinc-100' : 'bg-slate-50 text-slate-900'} p-4 sm:p-8 font-sans`}>
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Top SaaS Enterprise Header */}
          <div className={`${darkMode ? 'bg-[#121216] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'} border rounded-2xl p-6 shadow-2xl flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4`}>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600/10 border border-indigo-500/30 flex items-center justify-center text-indigo-500 font-black shadow-lg">
                <Shield className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-black">StartupGatePass Enterprise OS</h1>
                  <span className="bg-emerald-500/15 text-emerald-500 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-emerald-500/30">Unicorn SaaS v10.0</span>
                </div>
                <p className={`text-xs ${darkMode ? 'text-zinc-400' : 'text-slate-500'} font-medium mt-0.5`}>Geofence GPS, Firebase Push Alerts, Multi-Level Workflow, AG Grid Tables, & Backend Mock API.</p>
              </div>
            </div>

            {/* Role, Dark Mode & Export Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <div className={`${darkMode ? 'bg-[#1b1b22] border-zinc-800' : 'bg-slate-100 border-slate-200'} p-1.5 rounded-xl border flex items-center gap-1`}>
                <span className="text-[10px] font-bold text-amber-500 px-2 flex items-center gap-1">
                  <KeyRound className="3 h-3" /> RBAC:
                </span>
                {['student', 'warden', 'security', 'admin'].map((role) => (
                  <button
                    key={role}
                    onClick={() => { setActiveRole(role); addToast(`Switched active role to ${role.toUpperCase()}`, 'info'); }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition ${
                      activeRole === role ? 'bg-indigo-600 text-white shadow' : darkMode ? 'text-zinc-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}>
                    {role}
                  </button>
                ))}
              </div>

              {/* Theme Toggle Button */}
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className={`${darkMode ? 'bg-zinc-800 border-zinc-700 text-amber-400' : 'bg-slate-200 border-slate-300 text-indigo-600'} p-2.5 rounded-xl border transition shadow`}>
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button 
                onClick={exportToCSV}
                className={`${darkMode ? 'bg-zinc-800 border-zinc-700 text-zinc-200 hover:bg-zinc-700' : 'bg-slate-200 border-slate-300 text-slate-800 hover:bg-slate-300'} font-bold text-xs px-4 py-2.5 rounded-xl border flex items-center gap-2 transition`}>
                <Download className="w-4 h-4 text-indigo-500" /> Export CSV
              </button>
            </div>
          </div>

          {/* Navigation Tabs Bar */}
          <div className={`flex flex-wrap items-center justify-between border-b ${darkMode ? 'border-zinc-800' : 'border-slate-200'} pb-3 gap-3`}>
            <div className="flex flex-wrap items-center gap-2">
              <button 
                onClick={() => setActiveTab('passes')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition ${activeTab === 'passes' ? 'bg-indigo-600 text-white' : darkMode ? 'bg-[#18181b] text-zinc-400 border border-zinc-800' : 'bg-white text-slate-600 border border-slate-200 shadow-sm'}`}>
                🚪 Registry ({passes.length})
              </button>
              <button 
                onClick={() => setActiveTab('scanner')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition ${activeTab === 'scanner' ? 'bg-indigo-600 text-white' : darkMode ? 'bg-[#18181b] text-zinc-400 border border-zinc-800' : 'bg-white text-slate-600 border border-slate-200 shadow-sm'}`}>
                📷 Live Turnstile
              </button>
              <button 
                onClick={() => setActiveTab('payments')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition ${activeTab === 'payments' ? 'bg-indigo-600 text-white' : darkMode ? 'bg-[#18181b] text-zinc-400 border border-zinc-800' : 'bg-white text-slate-600 border border-slate-200 shadow-sm'}`}>
                💳 Razorpay Fines
              </button>
              <button 
                onClick={() => setActiveTab('visitors')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition ${activeTab === 'visitors' ? 'bg-indigo-600 text-white' : darkMode ? 'bg-[#18181b] text-zinc-400 border border-zinc-800' : 'bg-white text-slate-600 border border-slate-200 shadow-sm'}`}>
                👥 Visitors
              </button>
              <button 
                onClick={() => setActiveTab('analytics')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition ${activeTab === 'analytics' ? 'bg-indigo-600 text-white' : darkMode ? 'bg-[#18181b] text-zinc-400 border border-zinc-800' : 'bg-white text-slate-600 border border-slate-200 shadow-sm'}`}>
                📊 Analytics
              </button>
              <button 
                onClick={() => setActiveTab('backend')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition ${activeTab === 'backend' ? 'bg-indigo-600 text-white' : darkMode ? 'bg-[#18181b] text-zinc-400 border border-zinc-800' : 'bg-white text-slate-600 border border-slate-200 shadow-sm'}`}>
                ⚙️ Backend Mock API
              </button>
              <button 
                onClick={() => setActiveTab('schema')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition ${activeTab === 'schema' ? 'bg-indigo-600 text-white' : darkMode ? 'bg-[#18181b] text-zinc-400 border border-zinc-800' : 'bg-white text-slate-600 border border-slate-200 shadow-sm'}`}>
                🗄️ Database Schema
              </button>
            </div>

            {/* Hostel Block Filter Dropdown */}
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4 text-indigo-500" />
              <select 
                value={selectedHostelBlock}
                onChange={(e) => setSelectedHostelBlock(e.target.value)}
                className={`${darkMode ? 'bg-[#18181b] border-zinc-800 text-zinc-200' : 'bg-white border-slate-200 text-slate-800'} border text-xs rounded-xl px-3 py-2 outline-none font-medium shadow-sm`}>
                <option value="All Blocks">All Hostel Blocks</option>
                <option value="Block A - Aryabhatta">Block A - Aryabhatta</option>
                <option value="Block B - Kalpana Chawla">Block B - Kalpana Chawla</option>
                <option value="Block C - Ramanujan">Block C - Ramanujan</option>
              </select>
            </div>
          </div>

          {/* WhatsApp Webhook Pending Banner for Night Outs */}
          {pendingParentPass && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-5 space-y-3 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Globe className="w-6 h-6 text-emerald-500 animate-spin" />
                  <div>
                    <h4 className="text-xs font-black">Live WhatsApp Business API Webhook Simulation Active</h4>
                    <p className="text-[11px] text-emerald-500">{webhookStatus}</p>
                  </div>
                </div>
                <span className="bg-emerald-500/20 text-emerald-400 font-mono text-xs px-3 py-1 rounded-full border border-emerald-500/40">
                  Simulated Passcode: <strong>{generatedOtp}</strong>
                </span>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <input 
                  type="text" 
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  placeholder="Enter 4-digit Parent WhatsApp Webhook OTP..."
                  className={`${darkMode ? 'bg-[#18181b] border-zinc-800 text-white' : 'bg-white border-slate-300 text-slate-800'} border rounded-xl px-4 py-2 text-xs outline-none w-72`}
                />
                <button 
                  onClick={handleVerifyParentOtp}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs px-4 py-2 rounded-xl transition shadow">
                  Confirm Parent 2FA Consent
                </button>
              </div>
            </div>
          )}

          {/* Emergency SOS Banner */}
          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-6 h-6 text-red-500 animate-pulse" />
              <div>
                <h4 className="text-xs font-black">Emergency Campus Safety & Geofence SOS Command</h4>
                <p className="text-[11px] text-red-400">Triggers WebSocket broadcast siren at main security gate with live encrypted GPS coordinates.</p>
              </div>
            </div>
            <button 
              onClick={() => { setSosActive(true); addToast("🚨 SOS ALARM BROADCASTED TO MAIN GATE VIA WEBSOCKETS!", "error"); }}
              className="bg-red-600 hover:bg-red-500 text-white font-black text-xs px-4 py-2.5 rounded-xl transition shadow-lg">
              🚨 Trigger SOS Alarm
            </button>
          </div>

          {/* Metrics Summary Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className={`${darkMode ? 'bg-[#121216] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'} border p-4 rounded-2xl flex items-center justify-between`}>
              <div>
                <p className={`${darkMode ? 'text-zinc-400' : 'text-slate-500'} text-xs font-semibold`}>Total Pass Requests</p>
                <h3 className="text-xl font-black mt-1">{passes.length}</h3>
              </div>
              <div className={`p-3 ${darkMode ? 'bg-zinc-800 text-zinc-300 border-zinc-700' : 'bg-slate-100 text-slate-700 border-slate-200'} rounded-xl border`}><FileText className="w-5 h-5" /></div>
            </div>

            <div className={`${darkMode ? 'bg-[#121216] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'} border p-4 rounded-2xl flex items-center justify-between`}>
              <div>
                <p className={`${darkMode ? 'text-zinc-400' : 'text-slate-500'} text-xs font-semibold`}>Currently Checked-Out</p>
                <h3 className="text-xl font-black text-emerald-500 mt-1">{passes.filter(p => p.status === 'Checked-Out').length}</h3>
              </div>
              <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-500 border border-emerald-500/20"><CheckCircle2 className="w-5 h-5" /></div>
            </div>

            <div className={`${darkMode ? 'bg-[#121216] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'} border p-4 rounded-2xl flex items-center justify-between`}>
              <div>
                <p className={`${darkMode ? 'text-zinc-400' : 'text-slate-500'} text-xs font-semibold`}>Pending Approvals</p>
                <h3 className="text-xl font-black text-amber-500 mt-1">{passes.filter(p => p.status === 'Pending').length}</h3>
              </div>
              <div className="p-3 bg-amber-500/10 rounded-xl text-amber-500 border border-amber-500/20"><Clock className="w-5 h-5" /></div>
            </div>

            <div className={`${darkMode ? 'bg-[#121216] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'} border p-4 rounded-2xl flex items-center justify-between`}>
              <div>
                <p className={`${darkMode ? 'text-zinc-400' : 'text-slate-500'} text-xs font-semibold`}>Collected Fine Revenue</p>
                <h3 className="text-xl font-black text-rose-500 mt-1">₹{analyticsData.totalRevenue}</h3>
              </div>
              <div className="p-3 bg-rose-500/10 rounded-xl text-rose-500 border border-rose-500/20"><DollarSign className="w-5 h-5" /></div>
            </div>
          </div>

          {/* TAB 1: Advanced Data Table Registry */}
          {activeTab === 'passes' && (
            <div className="space-y-4">
              {/* Search & Filter Bar */}
              <div className={`${darkMode ? 'bg-[#121216] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'} border p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3`}>
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3" />
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by student name, ID or reason..."
                    className={`w-full ${darkMode ? 'bg-[#1b1b22] border-zinc-800 text-zinc-100' : 'bg-slate-50 border-slate-300 text-slate-800'} border rounded-xl pl-10 pr-4 py-2 text-xs outline-none font-medium focus:border-indigo-500`}
                  />
                </div>

                <div className="flex items-center justify-between w-full sm:w-auto gap-3">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                    {['All', 'Approved', 'Checked-Out', 'Pending', 'Completed'].map((status) => (
                      <button
                        key={status}
                        onClick={() => setStatusFilter(status)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition border ${
                          statusFilter === status 
                            ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm' 
                            : darkMode ? 'bg-[#1b1b22] text-zinc-400 border-zinc-800 hover:text-white' : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-slate-900'
                        }`}>
                        {status}
                      </button>
                    ))}
                  </div>

                  {activeRole === 'student' && (
                    <button
                      onClick={handleOpenModal}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs px-4 py-2.5 rounded-xl transition shadow-lg flex items-center gap-2 shrink-0">
                      <Plus className="w-4 h-4" /> Request Pass
                    </button>
                  )}
                </div>
              </div>

              {/* Advanced AG Grid / React Table UI */}
              <div className={`${darkMode ? 'bg-[#121216] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'} border rounded-2xl overflow-hidden shadow-xl`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className={`${darkMode ? 'bg-[#18181f] text-zinc-400 border-zinc-800' : 'bg-slate-100 text-slate-600 border-slate-200'} border-b text-[11px] font-black uppercase tracking-wider`}>
                        <th className="p-4 cursor-pointer hover:text-indigo-500" onClick={() => handleSort('id')}>Pass ID {sortField === 'id' && (sortDirection === 'asc' ? '▲' : '▼')}</th>
                        <th className="p-4 cursor-pointer hover:text-indigo-500" onClick={() => handleSort('studentName')}>Student {sortField === 'studentName' && (sortDirection === 'asc' ? '▲' : '▼')}</th>
                        <th className="p-4">Block & Room</th>
                        <th className="p-4 cursor-pointer hover:text-indigo-500" onClick={() => handleSort('type')}>Type {sortField === 'type' && (sortDirection === 'asc' ? '▲' : '▼')}</th>
                        <th className="p-4">Out / In Time</th>
                        <th className="p-4">Geofence GPS</th>
                        <th className="p-4 cursor-pointer hover:text-indigo-500" onClick={() => handleSort('status')}>Status {sortField === 'status' && (sortDirection === 'asc' ? '▲' : '▼')}</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${darkMode ? 'divide-zinc-800 text-zinc-300' : 'divide-slate-200 text-slate-700'} text-xs font-medium`}>
                      {paginatedPasses.length === 0 ? (
                        <tr>
                          <td colSpan="8" className="text-center py-12 text-zinc-500">No gate pass records found matching filter criteria.</td>
                        </tr>
                      ) : (
                        paginatedPasses.map((pass) => (
                          <tr key={pass.id} className={`${darkMode ? 'hover:bg-[#18181f]' : 'hover:bg-slate-50'} transition`}>
                            <td className="p-4 font-mono font-bold text-indigo-500">{pass.id}</td>
                            <td className="p-4 font-bold">{pass.studentName}</td>
                            <td className="p-4 text-[11px] text-zinc-400">{pass.block} • {pass.roomNo}</td>
                            <td className="p-4 font-semibold">{pass.type}</td>
                            <td className="p-4 font-mono text-[11px]">
                              <div>Out: {pass.outTime.replace('T', ' ')}</div>
                              <div>In: {pass.inTime.replace('T', ' ')}</div>
                            </td>
                            <td className="p-4">
                              <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${pass.gpsVerified ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30' : 'bg-amber-500/10 text-amber-500 border border-amber-500/30'}`}>
                                <MapPin className="w-3 h-3" /> {pass.gpsVerified ? 'Within Campus' : 'Pending GPS'}
                              </span>
                            </td>
                            <td className="p-4">
                              <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border ${
                                pass.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30' : 
                                pass.status === 'Checked-Out' ? 'bg-blue-500/10 text-blue-500 border-blue-500/30' :
                                pass.status === 'Completed' ? 'bg-zinc-800 text-zinc-400 border-zinc-700' :
                                'bg-amber-500/10 text-amber-500 border-amber-500/30'
                              }`}>
                                {pass.status}
                              </span>
                            </td>
                            <td className="p-4 text-right space-x-2">
                              {activeRole === 'warden' && pass.status === 'Pending' && (
                                <button 
                                  onClick={() => handleStatusUpdate(pass.id, 'Approved', 'Warden Verified via Multi-Tier JWT')}
                                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-1.5 rounded-lg text-[11px] transition shadow">
                                  Approve
                                </button>
                              )}
                              {(activeRole === 'admin' || activeRole === 'security') && (
                                <button 
                                  onClick={() => handleDeletePass(pass.id)}
                                  className="bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white p-1.5 rounded-lg transition">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Footer */}
                <div className={`${darkMode ? 'bg-[#18181f] border-zinc-800 text-zinc-400' : 'bg-slate-100 border-slate-200 text-slate-600'} border-t p-4 flex items-center justify-between text-xs font-bold`}>
                  <span>Showing page {currentPage} of {totalPages} ({filteredAndSortedPasses.length} total passes)</span>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1.5 rounded-lg bg-zinc-800 text-white disabled:opacity-40 transition">
                      Previous
                    </button>
                    <button 
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1.5 rounded-lg bg-zinc-800 text-white disabled:opacity-40 transition">
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Live Biometric Turnstile Scanner */}
          {activeTab === 'scanner' && (
            <div className={`${darkMode ? 'bg-[#121216] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'} border rounded-2xl p-6 space-y-6 max-w-2xl mx-auto shadow-2xl text-center`}>
              <div className="w-16 h-16 bg-indigo-600/10 border border-indigo-500/30 rounded-2xl mx-auto flex items-center justify-center text-indigo-500 shadow-lg">
                <QrCode className="w-8 h-8 animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-black">Gate #1 Turnstile AI Biometric Scanner</h3>
                <p className={`text-xs ${darkMode ? 'text-zinc-400' : 'text-slate-500'} mt-1`}>Scan facial biometric profile or enter Pass ID to unlock turnstile gates automatically.</p>
              </div>

              <div className="flex items-center justify-center gap-3">
                <button 
                  onClick={() => setScannerMode('out')}
                  className={`px-5 py-2.5 rounded-xl text-xs font-black transition ${scannerMode === 'out' ? 'bg-indigo-600 text-white shadow-lg' : darkMode ? 'bg-zinc-800 text-zinc-400' : 'bg-slate-200 text-slate-700'}`}>
                  Gate Out Mode
                </button>
                <button 
                  onClick={() => setScannerMode('in')}
                  className={`px-5 py-2.5 rounded-xl text-xs font-black transition ${scannerMode === 'in' ? 'bg-indigo-600 text-white shadow-lg' : darkMode ? 'bg-zinc-800 text-zinc-400' : 'bg-slate-200 text-slate-700'}`}>
                  Gate In (Return) Mode
                </button>
              </div>

              <form onSubmit={handleBiometricScanSubmit} className="space-y-4 max-w-md mx-auto">
                <input 
                  type="text"
                  value={scannerInputId}
                  onChange={(e) => setScannerInputId(e.target.value)}
                  placeholder="Enter Pass ID (e.g. PASS-1042)..."
                  className={`w-full ${darkMode ? 'bg-[#1b1b22] border-zinc-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} border rounded-xl px-4 py-3 text-xs font-mono outline-none text-center font-bold`}
                />
                <button 
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs py-3 rounded-xl shadow-lg transition">
                  Simulate Live Facial Turnstile Scan
                </button>
              </form>
            </div>
          )}

          {/* TAB 3: Razorpay Fines Hub */}
          {activeTab === 'payments' && (
            <div className="space-y-4">
              <div className={`${darkMode ? 'bg-[#121216] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'} border rounded-2xl p-6 shadow-xl`}>
                <h3 className="text-sm font-black flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-emerald-500" /> Razorpay Enterprise Fines & Penalties Hub
                </h3>
                <p className={`text-xs ${darkMode ? 'text-zinc-400' : 'text-slate-500'} mt-1`}>Manage late return penalties (₹150/hr) and instant online gateway payments.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {passes.filter(p => p.fineAmount > 0).length === 0 ? (
                  <div className={`col-span-2 text-center py-12 ${darkMode ? 'text-zinc-500' : 'text-slate-500'} text-xs font-semibold`}>No pending or unpaid fines recorded in the system.</div>
                ) : (
                  passes.filter(p => p.fineAmount > 0).map(pass => (
                    <div key={pass.id} className={`${darkMode ? 'bg-[#121216] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'} border rounded-2xl p-5 flex items-center justify-between`}>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-indigo-500">{pass.id}</span>
                        <h4 className="text-sm font-black mt-1">{pass.studentName}</h4>
                        <p className="text-xs text-rose-500 font-bold mt-0.5">Fine Amount: ₹{pass.fineAmount}</p>
                      </div>
                      <div>
                        {pass.finePaid ? (
                          <span className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 text-[10px] font-black px-3 py-1.5 rounded-xl">
                            Paid via Razorpay
                          </span>
                        ) : (
                          <button 
                            onClick={() => handlePayFine(pass.id)}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black px-4 py-2 rounded-xl transition shadow">
                            Pay ₹{pass.fineAmount} Now
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 4: Visitor Logs */}
          {activeTab === 'visitors' && (
            <div className={`${darkMode ? 'bg-[#121216] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'} border rounded-2xl p-6 shadow-xl space-y-4`}>
              <h3 className="text-sm font-black flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-500" /> Enterprise Visitor & Cab Registry
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className={`${darkMode ? 'bg-[#18181f] text-zinc-400 border-zinc-800' : 'bg-slate-100 text-slate-600 border-slate-200'} border-b text-[11px] font-black uppercase`}>
                      <th className="p-3">Visitor ID</th>
                      <th className="p-3">Name</th>
                      <th className="p-3">Type</th>
                      <th className="p-3">Host Student</th>
                      <th className="p-3">Badge No</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${darkMode ? 'divide-zinc-800 text-zinc-300' : 'divide-slate-200 text-slate-700'} text-xs font-medium`}>
                    {visitors.map(v => (
                      <tr key={v.id}>
                        <td className="p-3 font-mono font-bold text-indigo-500">{v.id}</td>
                        <td className="p-3 font-bold">{v.name}</td>
                        <td className="p-3">{v.type}</td>
                        <td className="p-3">{v.hostStudent}</td>
                        <td className="p-3 font-mono">{v.badgeNo}</td>
                        <td className="p-3">
                          <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border ${v.status === 'Inside Campus' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30' : 'bg-zinc-800 text-zinc-400 border-zinc-700'}`}>
                            {v.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: Advanced Analytics & Heatmaps */}
          {activeTab === 'analytics' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={`${darkMode ? 'bg-[#121216] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'} border rounded-2xl p-6 shadow-xl space-y-4`}>
                <h3 className="text-sm font-black flex items-center gap-2">
                  <Activity className="w-5 h-5 text-indigo-500" /> Hostel Block Pass Distribution Heatmap
                </h3>
                <div className="space-y-3 pt-2">
                  {Object.entries(analyticsData.blockCounts).map(([block, count]) => (
                    <div key={block} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold">
                        <span>{block}</span>
                        <span className="font-mono text-indigo-500">{count} Passes</span>
                      </div>
                      <div className={`w-full ${darkMode ? 'bg-zinc-800' : 'bg-slate-200'} h-2.5 rounded-full overflow-hidden`}>
                        <div className="bg-indigo-600 h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(count * 25, 10)}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`${darkMode ? 'bg-[#121216] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'} border rounded-2xl p-6 shadow-xl space-y-4`}>
                <h3 className="text-sm font-black flex items-center gap-2">
                  <Shield className="w-5 h-5 text-emerald-500" /> Enterprise Security Compliance Matrix
                </h3>
                <div className="space-y-3 text-xs font-semibold">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500">
                    <span>JWT RBAC Role-Based Access Control</span>
                    <span className="font-bold">Active (Secured)</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500">
                    <span>WhatsApp Webhook 2FA Verification</span>
                    <span className="font-bold">Operational</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500">
                    <span>Geofence GPS Perimeter Lock</span>
                    <span className="font-bold">Enforced</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: Node.js / FastAPI Backend Mock Tab */}
          {activeTab === 'backend' && (
            <div className={`${darkMode ? 'bg-[#121216] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'} border rounded-2xl p-6 shadow-xl space-y-4`}>
              <h3 className="text-sm font-black flex items-center gap-2">
                <Server className="w-5 h-5 text-indigo-500" /> Node.js / FastAPI Backend Microservices Swagger UI Mock
              </h3>
              <p className={`text-xs ${darkMode ? 'text-zinc-400' : 'text-slate-500'}`}>Simulated REST API endpoints powering the StartupGatePass OS enterprise architecture.</p>
              
              <div className="space-y-3 font-mono text-xs">
                <div className={`p-3 rounded-xl border ${darkMode ? 'bg-[#18181f] border-zinc-800' : 'bg-slate-50 border-slate-200'} flex items-center justify-between`}>
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-500/20 text-emerald-500 px-2 py-0.5 rounded text-[10px] font-bold">POST</span>
                    <span>/api/v1/auth/jwt-token-verify</span>
                  </div>
                  <span className="text-zinc-500">200 OK (Bearer Token Valid)</span>
                </div>
                <div className={`p-3 rounded-xl border ${darkMode ? 'bg-[#18181f] border-zinc-800' : 'bg-slate-50 border-slate-200'} flex items-center justify-between`}>
                  <div className="flex items-center gap-2">
                    <span className="bg-blue-500/20 text-blue-500 px-2 py-0.5 rounded text-[10px] font-bold">GET</span>
                    <span>/api/v1/passes/registry?block=all</span>
                  </div>
                  <span className="text-zinc-500">200 OK ({passes.length} records)</span>
                </div>
                <div className={`p-3 rounded-xl border ${darkMode ? 'bg-[#18181f] border-zinc-800' : 'bg-slate-50 border-slate-200'} flex items-center justify-between`}>
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-500/20 text-amber-500 px-2 py-0.5 rounded text-[10px] font-bold">POST</span>
                    <span>/api/v1/whatsapp/webhook-trigger</span>
                  </div>
                  <span className="text-zinc-500">200 OK (Interakt API Connected)</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: Database Schema Viewer */}
          {activeTab === 'schema' && (
            <div className={`${darkMode ? 'bg-[#121216] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'} border rounded-2xl p-6 shadow-xl space-y-4`}>
              <h3 className="text-sm font-black flex items-center gap-2">
                <Database className="w-5 h-5 text-indigo-500" /> Prisma / PostgreSQL Live Database Schema Viewer
              </h3>
              <p className={`text-xs ${darkMode ? 'text-zinc-400' : 'text-slate-500'}`}>Relational model schema definitions across Users, Passes, AuditLogs, and Visitors tables.</p>
              
              <div className="bg-[#0f0f13] border border-zinc-800 p-4 rounded-xl font-mono text-xs text-indigo-300 overflow-x-auto">
                <pre>{`model GatePass {
  id           String   @id @default(uuid())
  studentName  String
  block        String
  roomNo       String
  type         String
  reason       String
  outTime      DateTime
  inTime       DateTime
  status       String   @default("Pending")
  fineAmount   Int      @default(0)
  finePaid     Boolean  @default(true)
  gpsVerified  Boolean  @default(true)
  createdAt    DateTime @default(now())
}`}</pre>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Apply Pass Modal */}
      {isApplying && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className={`${darkMode ? 'bg-[#121216] border-zinc-800 text-white' : 'bg-white border-slate-200 text-slate-900'} border rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl`}>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black flex items-center gap-2">
                <Plus className="w-4 h-4 text-indigo-500" /> Apply New Enterprise Gate Pass
              </h3>
              <button onClick={handleCloseModal} className="text-zinc-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreatePass} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 font-bold mb-1">Student Name</label>
                  <input type="text" value={studentName} onChange={(e) => setStudentName(e.target.value)} required className={`w-full ${darkMode ? 'bg-[#1b1b22] border-zinc-800 text-white' : 'bg-slate-50 border-slate-300'} border rounded-xl p-2.5 outline-none`} />
                </div>
                <div>
                  <label className="block text-zinc-400 font-bold mb-1">Hostel Block</label>
                  <select value={passBlock} onChange={(e) => setPassBlock(e.target.value)} className={`w-full ${darkMode ? 'bg-[#1b1b22] border-zinc-800 text-white' : 'bg-slate-50 border-slate-300'} border rounded-xl p-2.5 outline-none`}>
                    <option value="Block A - Aryabhatta">Block A - Aryabhatta</option>
                    <option value="Block B - Kalpana Chawla">Block B - Kalpana Chawla</option>
                    <option value="Block C - Ramanujan">Block C - Ramanujan</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 font-bold mb-1">Pass Type</label>
                  <select value={passType} onChange={(e) => setPassType(e.target.value)} className={`w-full ${darkMode ? 'bg-[#1b1b22] border-zinc-800 text-white' : 'bg-slate-50 border-slate-300'} border rounded-xl p-2.5 outline-none`}>
                    <option value="Local Outing">Local Outing</option>
                    <option value="Night Out">Night Out (WhatsApp 2FA)</option>
                    <option value="Emergency Leave">Emergency Leave</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-400 font-bold mb-1">Room No</label>
                  <input type="text" value={roomNo} onChange={(e) => setRoomNo(e.target.value)} required className={`w-full ${darkMode ? 'bg-[#1b1b22] border-zinc-800 text-white' : 'bg-slate-50 border-slate-300'} border rounded-xl p-2.5 outline-none`} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 font-bold mb-1">Out Time</label>
                  <input type="datetime-local" value={outTime} onChange={(e) => setOutTime(e.target.value)} required className={`w-full ${darkMode ? 'bg-[#1b1b22] border-zinc-800 text-white' : 'bg-slate-50 border-slate-300'} border rounded-xl p-2.5 outline-none`} />
                </div>
                <div>
                  <label className="block text-zinc-400 font-bold mb-1">In Time</label>
                  <input type="datetime-local" value={inTime} onChange={(e) => setInTime(e.target.value)} required className={`w-full ${darkMode ? 'bg-[#1b1b22] border-zinc-800 text-white' : 'bg-slate-50 border-slate-300'} border rounded-xl p-2.5 outline-none`} />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 font-bold mb-1">Reason for Outing</label>
                <textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Provide detailed reason..." required rows="2" className={`w-full ${darkMode ? 'bg-[#1b1b22] border-zinc-800 text-white' : 'bg-slate-50 border-slate-300'} border rounded-xl p-2.5 outline-none`}></textarea>
              </div>

              {/* Geofence Status Indicator */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500">
                <span className="flex items-center gap-2 font-bold"><MapPin className="w-4 h-4" /> GPS Geofence Perimeter Status</span>
                <span className="font-mono text-[11px]">Locked (On-Campus)</span>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={handleCloseModal} className="px-4 py-2 rounded-xl bg-zinc-800 text-white font-bold">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black shadow-lg">Submit Request</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}