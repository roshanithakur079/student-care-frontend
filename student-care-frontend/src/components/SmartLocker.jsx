import React, { useState, useEffect } from 'react';
import { Package, QrCode, X, Plus, Search, Copy, Check, Trash2, Bell, Cpu, Glasses, Zap, Leaf, ShieldCheck, Wifi, Camera, BarChart3, Radio, Mic, MicOff, UserCheck, Lock, Unlock } from 'lucide-react';

const SmartLocker = () => {
  // LocalStorage se data load karna
  const [parcels, setParcels] = useState(() => {
    const savedParcels = localStorage.getItem('campus_parcels');
    if (savedParcels) {
      try {
        return JSON.parse(savedParcels);
      } catch (e) {
        console.error("Failed to parse saved parcels", e);
      }
    }
    return [
      { 
        id: 1, 
        trackingId: 'TRK-98421', 
        courier: 'Amazon Prime', 
        item: 'Textbook & Lab Manual', 
        arrivalDate: '2026-08-21', 
        status: 'Ready for Pickup', 
        lockerNo: 'Locker #14', 
        pin: '4821',
        bioSyncSize: 'Size M (Synced: 68.4 kg)',
        neuroMood: 'Calm / Focused Focus',
        hologramReady: true,
        droneHandshake: 'Landed on Rooftop Hub B',
        carbonOffset: 1.4
      },
      { 
        id: 2, 
        trackingId: 'TRK-55102', 
        courier: 'Blue Dart', 
        item: 'Wireless Noise-Cancelling Headphones', 
        arrivalDate: '2026-08-20', 
        status: 'Picked Up', 
        lockerNo: 'Locker #03', 
        pin: '1904',
        bioSyncSize: 'Universal Fit',
        neuroMood: 'Stress Relief Recommended',
        hologramReady: true,
        droneHandshake: 'Autonomous Drop Completed',
        carbonOffset: 0.8
      },
      { 
        id: 3, 
        trackingId: 'TRK-77349', 
        courier: 'Delhivery', 
        item: 'Hostel Smart Ergonomic Chair', 
        arrivalDate: '2026-08-22', 
        status: 'Out for Delivery', 
        lockerNo: 'Pending Assignment', 
        pin: '----',
        bioSyncSize: 'Ergonomic Tier-2 Fit',
        neuroMood: 'Posture Optimization',
        hologramReady: true,
        droneHandshake: 'En Route via Air-Grid Alpha',
        carbonOffset: 4.2
      }
    ];
  });

  // LocalStorage sync
  useEffect(() => {
    localStorage.setItem('campus_parcels', JSON.stringify(parcels));
  }, [parcels]);

  const [activeTab, setActiveTab] = useState('all');
  const [selectedParcel, setSelectedParcel] = useState(null);
  const [showQRModal, setShowQRModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedPin, setCopiedPin] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // New Advanced System States
  const [userRole, setUserRole] = useState('student'); // 'student', 'drone_pilot', 'admin'
  const [isListeningVoice, setIsListeningVoice] = useState(false); // Voice Commands State
  const [iotMode, setIotMode] = useState(true); 
  const [isScanningFace, setIsScanningFace] = useState(false); 
  const [faceVerified, setFaceVerified] = useState(false);
  const [websocketConnected, setWebsocketConnected] = useState(true);

  // New Parcel Form States
  const [newCourier, setNewCourier] = useState('');
  const [newItem, setNewItem] = useState('');
  const [newTracking, setNewTracking] = useState('');
  const [newBioSize, setNewBioSize] = useState('');
  const [newNeuroMood, setNewNeuroMood] = useState('');

  const showNotification = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // WebSocket Simulation
  useEffect(() => {
    const interval = setInterval(() => {
      if (websocketConnected && Math.random() > 0.7) {
        showNotification("📡 WebSocket: Cloud sync active & telemetry updated.");
      }
    }, 15000);
    return () => clearInterval(interval);
  }, [websocketConnected]);

  // Voice Recognition Integration (Web Speech API)
  const toggleVoiceAssistant = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      showNotification("❌ Speech Recognition is not supported in this browser.");
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setIsListeningVoice(true);
    showNotification("🎤 Listening for voice command (e.g., 'Open locker', 'Search')...");

    recognition.onresult = (event) => {
      const speechText = event.results[0][0].transcript.toLowerCase();
      setIsListeningVoice(false);
      showNotification(`🗣️ Voice Command Recognized: "${speechText}"`);

      if (speechText.includes('open') || speechText.includes('locker')) {
        const activeParcel = parcels.find(p => p.status === 'Ready for Pickup');
        if (activeParcel) {
          handleOpenLocker(activeParcel);
        } else {
          showNotification("No active parcels ready for pickup!");
        }
      } else if (speechText.includes('search')) {
        setSearchQuery(speechText.replace('search', '').trim());
      }
    };

    recognition.onerror = () => {
      setIsListeningVoice(false);
      showNotification("⚠️ Voice recognition failed or timed out.");
    };

    recognition.onend = () => {
      setIsListeningVoice(false);
    };

    recognition.start();
  };

  const handleOpenLocker = (parcel) => {
    setSelectedParcel(parcel);
    setShowQRModal(true);
    setCopiedPin(false);
    setFaceVerified(false);
  };

  const markAsPicked = (id) => {
    setParcels(parcels.map(p => p.id === id ? { ...p, status: 'Picked Up' } : p));
    setShowQRModal(false);
    
    if (iotMode) {
      showNotification("⚡ ESP32 Hardware: MQTT Signal Dispatched! Locker Servo Unlocked.");
    } else {
      showNotification("Parcel marked as Picked Up!");
    }
  };

  const handleFaceScan = () => {
    setIsScanningFace(true);
    setTimeout(() => {
      setIsScanningFace(false);
      setFaceVerified(true);
      showNotification("📸 AI Computer Vision: Facial Biometrics Verified!");
    }, 2000);
  };

  const handleDeleteParcel = (id, e) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this parcel?")) {
      setParcels(parcels.filter(p => p.id !== id));
      showNotification("Parcel record deleted from ledger.");
    }
  };

  const handleAddParcel = (e) => {
    e.preventDefault();
    if (!newCourier || !newItem || !newTracking) return;

    const randomLocker = `Locker #${Math.floor(Math.random() * 30) + 1}`;
    const randomPin = Math.floor(1000 + Math.random() * 9000).toString();
    const randomCarbon = parseFloat((Math.random() * 3 + 0.5).toFixed(1));

    const newParcelObj = {
      id: Date.now(),
      trackingId: newTracking,
      courier: newCourier,
      item: newItem,
      arrivalDate: new Date().toISOString().split('T')[0],
      status: 'Ready for Pickup',
      lockerNo: randomLocker,
      pin: randomPin,
      bioSyncSize: newBioSize || 'Auto-Synced via SmartWatch v4',
      neuroMood: newNeuroMood || 'Balanced State',
      hologramReady: true,
      droneHandshake: 'Autonomous Drone Docked securely',
      carbonOffset: randomCarbon
    };

    setParcels([newParcelObj, ...parcels]);
    setNewCourier('');
    setNewItem('');
    setNewTracking('');
    setNewBioSize('');
    setNewNeuroMood('');
    setShowAddModal(false);
    showNotification("New parcel registered by operator/drone pilot!");
  };

  const copyToClipboard = (pin) => {
    navigator.clipboard.writeText(pin);
    setCopiedPin(true);
    setTimeout(() => setCopiedPin(false), 2000);
  };

  const filteredParcels = parcels.filter(p => {
    const matchesTab = 
      activeTab === 'active' ? p.status !== 'Picked Up' :
      activeTab === 'history' ? p.status === 'Picked Up' : true;
    
    const matchesSearch = 
      p.courier.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.item.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.trackingId.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const totalCarbonSaved = parcels.reduce((acc, curr) => acc + (curr.carbonOffset || 0), 0).toFixed(1);
  const totalTreesEquivalent = Math.round(totalCarbonSaved * 0.5);

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6 relative font-sans">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-4 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <Bell className="w-4 h-4 text-orange-500" />
          {toastMessage}
        </div>
      )}

      {/* Header Banner & Role Switcher */}
      <div className="bg-gradient-to-r from-orange-500/15 via-purple-500/15 to-emerald-500/15 p-6 rounded-3xl border border-orange-500/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
            <Package className="w-6 h-6 text-orange-500" /> Neuro-Commerce & Bio-Locker Terminal
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Multi-Role RBAC, Voice AI Assistant, ESP32 IoT & Carbon Leaderboards.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Role Switcher */}
          <div className="bg-white/80 dark:bg-zinc-900/80 p-1.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-1 text-xs">
            <span className="text-[10px] font-bold text-zinc-400 px-2 uppercase">Role:</span>
            <button 
              onClick={() => { setUserRole('student'); showNotification("Switched to Student Portal"); }}
              className={`px-3 py-1.5 rounded-xl font-bold transition ${userRole === 'student' ? 'bg-orange-500 text-white' : 'text-zinc-600 dark:text-zinc-400'}`}>
              Student
            </button>
            <button 
              onClick={() => { setUserRole('drone_pilot'); showNotification("Switched to Drone Pilot Portal"); }}
              className={`px-3 py-1.5 rounded-xl font-bold transition ${userRole === 'drone_pilot' ? 'bg-orange-500 text-white' : 'text-zinc-600 dark:text-zinc-400'}`}>
              Drone Pilot
            </button>
            <button 
              onClick={() => { setUserRole('admin'); showNotification("Switched to Campus Admin Portal"); }}
              className={`px-3 py-1.5 rounded-xl font-bold transition ${userRole === 'admin' ? 'bg-orange-500 text-white' : 'text-zinc-600 dark:text-zinc-400'}`}>
              Admin
            </button>
          </div>

          <button 
            onClick={() => setShowAnalyticsModal(true)}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-black shadow-lg shadow-emerald-500/20 transition flex items-center gap-2">
            <BarChart3 className="w-4 h-4" /> Leaderboard
          </button>

          {(userRole === 'drone_pilot' || userRole === 'admin') && (
            <button 
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2.5 bg-orange-500 hover:bg-orange-400 text-white rounded-xl text-xs font-black shadow-lg shadow-orange-500/20 transition flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Parcel
            </button>
          )}
        </div>
      </div>

      {/* IoT & Voice Assistant Status Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-white dark:bg-[#1a1a1a] p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-xs">
        <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
          <span className="flex items-center gap-2 font-bold text-zinc-700 dark:text-zinc-300">
            <Mic className={`w-4 h-4 ${isListeningVoice ? 'text-red-500 animate-pulse' : 'text-zinc-400'}`} />
            Voice Assistant AI
          </span>
          <button 
            onClick={toggleVoiceAssistant}
            className={`px-3 py-1 rounded-lg text-[10px] font-black transition ${isListeningVoice ? 'bg-red-500 text-white' : 'bg-orange-500 text-white'}`}>
            {isListeningVoice ? 'Listening...' : 'Speak Command'}
          </button>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
          <span className="flex items-center gap-2 font-bold text-zinc-700 dark:text-zinc-300">
            <Wifi className={`w-4 h-4 ${iotMode ? 'text-emerald-500 animate-pulse' : 'text-zinc-400'}`} />
            ESP32 Hardware IoT
          </span>
          <button 
            onClick={() => { setIotMode(!iotMode); showNotification(iotMode ? "ESP32 Offline" : "ESP32 Wi-Fi Connected!"); }}
            className={`px-3 py-1 rounded-lg text-[10px] font-black transition ${iotMode ? 'bg-emerald-500 text-white' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600'}`}>
            {iotMode ? 'ACTIVE' : 'OFF'}
          </button>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
          <span className="flex items-center gap-2 font-bold text-zinc-700 dark:text-zinc-300">
            <ShieldCheck className="w-4 h-4 text-purple-500" />
            Active Role RBAC
          </span>
          <span className="text-[10px] font-bold text-purple-500 bg-purple-500/10 px-2.5 py-1 rounded-lg uppercase">{userRole}</span>
        </div>
      </div>

      {/* Search and Tabs Control Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white dark:bg-[#1a1a1a] p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
          <input 
            type="text" 
            placeholder="Search courier, item, tracking..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-orange-500"
          />
        </div>

        <div className="flex gap-2 w-full md:w-auto overflow-x-auto">
          <button 
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'all' ? 'bg-orange-500 text-white shadow-lg' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'}`}>
            All ({parcels.length})
          </button>
          <button 
            onClick={() => setActiveTab('active')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'active' ? 'bg-orange-500 text-white shadow-lg' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'}`}>
            Active ({parcels.filter(p => p.status !== 'Picked Up').length})
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'history' ? 'bg-orange-500 text-white shadow-lg' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'}`}>
            History ({parcels.filter(p => p.status === 'Picked Up').length})
          </button>
        </div>
      </div>

      {/* Parcels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredParcels.length > 0 ? (
          filteredParcels.map((parcel) => (
            <div key={parcel.id} className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-5 rounded-3xl shadow-xl flex flex-col justify-between space-y-4 relative group">
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-black uppercase bg-orange-500/10 text-orange-600 dark:text-orange-400 px-2.5 py-1 rounded-xl">
                    {parcel.courier}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-xl ${
                      parcel.status === 'Ready for Pickup' ? 'bg-emerald-500/10 text-emerald-500' :
                      parcel.status === 'Picked Up' ? 'bg-zinc-500/10 text-zinc-500' : 'bg-amber-500/10 text-amber-500'
                    }`}>
                      {parcel.status}
                    </span>
                    {(userRole === 'admin' || userRole === 'drone_pilot') && (
                      <button 
                        onClick={(e) => handleDeleteParcel(parcel.id, e)}
                        title="Delete Parcel"
                        className="p-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-400 hover:text-red-500 hover:bg-red-500/10 transition">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-sm text-zinc-900 dark:text-white">{parcel.item}</h3>
                  <p className="text-[11px] text-zinc-400 font-mono mt-0.5">Tracking: {parcel.trackingId}</p>
                </div>

                <div className="space-y-1.5 pt-1 border-t border-zinc-100 dark:border-zinc-800 text-[10px]">
                  <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-300">
                    <span className="flex items-center gap-1 font-semibold"><Cpu className="w-3 h-3 text-purple-500" /> Bio-Sync:</span>
                    <span className="font-mono text-purple-500 font-bold">{parcel.bioSyncSize}</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-300">
                    <span className="flex items-center gap-1 font-semibold"><Zap className="w-3 h-3 text-amber-500" /> Neuro-Mood:</span>
                    <span className="font-mono text-amber-500 font-bold">{parcel.neuroMood}</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-300">
                    <span className="flex items-center gap-1 font-semibold"><Glasses className="w-3 h-3 text-blue-500" /> Hologram:</span>
                    <span className="font-mono text-blue-500 font-bold">Ready (AR 1:1)</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-600 dark:text-zinc-300">
                    <span className="flex items-center gap-1 font-semibold"><Leaf className="w-3 h-3 text-emerald-500" /> Carbon:</span>
                    <span className="font-mono text-emerald-500 font-bold">{parcel.carbonOffset} kg CO2e</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 flex justify-between items-center text-xs">
                  <span className="text-zinc-500 font-semibold">Assigned Slot:</span>
                  <span className="font-black text-zinc-800 dark:text-zinc-200">{parcel.lockerNo}</span>
                </div>
              </div>

              {parcel.status === 'Ready for Pickup' ? (
                <button 
                  onClick={() => handleOpenLocker(parcel)}
                  className="w-full py-2.5 bg-orange-500 hover:bg-orange-400 text-white rounded-xl text-xs font-black shadow-lg shadow-orange-500/20 transition flex items-center justify-center gap-2">
                  <QrCode className="w-4 h-4" /> Open Locker & Face Scan
                </button>
              ) : parcel.status === 'Picked Up' ? (
                <div className="text-center py-2 text-xs text-zinc-400 font-semibold">
                  Delivered via Drone Handshake ✓
                </div>
              ) : (
                <div className="text-center py-2 text-xs text-amber-500 font-semibold animate-pulse">
                  Autonomous Drone In-Flight...
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="col-span-3 text-center py-12 text-zinc-400 text-xs font-semibold">
            No parcels found matching your criteria.
          </div>
        )}
      </div>

      {/* Carbon Offset & Analytics Leaderboard Modal */}
      {showAnalyticsModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 max-w-md w-full p-6 rounded-3xl shadow-2xl space-y-4 relative">
            <button 
              onClick={() => setShowAnalyticsModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
              <X className="w-4 h-4" />
            </button>
            <div className="space-y-1">
              <h3 className="text-base font-black text-zinc-900 dark:text-white flex items-center gap-2">
                <Leaf className="w-5 h-5 text-emerald-500" /> Sustainability Leaderboard
              </h3>
              <p className="text-xs text-zinc-500">Campus-wide Zero-Carbon Impact & Neuro-Commerce Offset.</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl text-center space-y-1">
                <span className="text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400">Total CO2 Saved</span>
                <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">{totalCarbonSaved} kg</div>
              </div>
              <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-2xl text-center space-y-1">
                <span className="text-[10px] font-bold uppercase text-blue-600 dark:text-blue-400">Trees Equivalent</span>
                <div className="text-2xl font-black text-blue-600 dark:text-blue-400 font-mono">{totalTreesEquivalent} Trees</div>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs">
              <div className="flex justify-between items-center text-zinc-600 dark:text-zinc-300 font-semibold">
                <span>Campus Eco-Rank:</span>
                <span className="text-emerald-500 font-bold font-mono">#4 (Gold Tier)</span>
              </div>
              <div className="flex justify-between items-center text-zinc-600 dark:text-zinc-300 font-semibold">
                <span>Autonomous Drone Efficiency:</span>
                <span className="text-purple-500 font-bold font-mono">98.4% Clean Energy</span>
              </div>
            </div>

            <button 
              onClick={() => setShowAnalyticsModal(false)}
              className="w-full py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl text-xs font-black transition">
              Close Leaderboard
            </button>
          </div>
        </div>
      )}

      {/* QR Code / PIN & AI Camera Face Scanner Modal */}
      {showQRModal && selectedParcel && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 max-w-sm w-full p-6 rounded-3xl shadow-2xl space-y-4 text-center relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowQRModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
              <X className="w-4 h-4" />
            </button>
            <div className="space-y-1">
              <h3 className="text-base font-black text-zinc-900 dark:text-white">AI Door Scanner & Hologram</h3>
              <p className="text-xs text-zinc-500">{selectedParcel.lockerNo} - {selectedParcel.item}</p>
            </div>
            
            <div className="bg-gradient-to-b from-blue-500/10 to-indigo-500/10 p-4 rounded-2xl border border-blue-500/20 space-y-3">
              <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-blue-500">
                <Camera className="w-4 h-4" /> AI Computer Vision Handshake
              </div>
              
              <div className="w-full h-20 bg-zinc-900/60 rounded-xl border border-blue-500/30 flex items-center justify-center text-xs font-mono text-blue-400 relative overflow-hidden">
                {isScanningFace ? (
                  <span className="animate-pulse text-amber-400">Scanning Biometrics... 🔍</span>
                ) : faceVerified ? (
                  <span className="text-emerald-400 font-bold">✓ Face Verified Successfully</span>
                ) : (
                  <span>[ Camera Feed Standby ]</span>
                )}
              </div>

              {!faceVerified && (
                <button 
                  onClick={handleFaceScan}
                  disabled={isScanningFace}
                  className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition">
                  {isScanningFace ? 'Verifying...' : 'Scan Face for Instant Unlock'}
                </button>
              )}
            </div>

            <div className="bg-zinc-50 dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center space-y-2">
              <div className="w-20 h-20 bg-white p-2 rounded-xl shadow flex items-center justify-center border border-zinc-200">
                <QrCode className="w-14 h-14 text-zinc-900" />
              </div>
              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">IoT QR / Terminal Handshake</span>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-zinc-500 font-bold">Manual Secure PIN</span>
              <div className="flex items-center justify-center gap-2">
                <div className="text-2xl font-black font-mono tracking-widest text-orange-500 bg-orange-500/10 px-4 py-2 rounded-xl border border-orange-500/20">
                  {selectedParcel.pin}
                </div>
                <button 
                  onClick={() => copyToClipboard(selectedParcel.pin)}
                  className="p-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-orange-500 hover:text-white text-zinc-600 dark:text-zinc-300 rounded-xl transition">
                  {copiedPin ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
              {copiedPin && <span className="text-[10px] text-emerald-500 font-bold">PIN Copied!</span>}
            </div>

            <button 
              onClick={() => markAsPicked(selectedParcel.id)}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl text-xs font-black shadow-lg shadow-emerald-500/20 transition">
              {iotMode ? 'Trigger ESP32 Servo & Pick Up ✓' : 'Confirm Parcel Picked Up ✓'}
            </button>
          </div>
        </div>
      )}

      {/* Add New Parcel Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 max-w-sm w-full p-6 rounded-3xl shadow-2xl space-y-4 relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
              <X className="w-4 h-4" />
            </button>
            <div>
              <h3 className="text-base font-black text-zinc-900 dark:text-white">Register Futuristic Courier</h3>
              <p className="text-xs text-zinc-500 mt-0.5">IoT Servo link, bio-sizing & carbon offset calculation.</p>
            </div>

            <form onSubmit={handleAddParcel} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400">Courier Partner</label>
                <input 
                  type="text" 
                  placeholder="e.g. Amazon Air, Quantum Prime"
                  value={newCourier}
                  onChange={(e) => setNewCourier(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-orange-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400">Item Description</label>
                <input 
                  type="text" 
                  placeholder="e.g. Bio-Sensor Apparel, Smart Gadget"
                  value={newItem}
                  onChange={(e) => setNewItem(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-orange-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400">Tracking ID</label>
                <input 
                  type="text" 
                  placeholder="e.g. TRK-99012"
                  value={newTracking}
                  onChange={(e) => setNewTracking(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-orange-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400">Bio-Adaptive Sizing Data</label>
                <input 
                  type="text" 
                  placeholder="e.g. Size L (Synced via Apple Watch)"
                  value={newBioSize}
                  onChange={(e) => setNewBioSize(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-orange-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400">Neuro-Commerce Mood Target</label>
                <input 
                  type="text" 
                  placeholder="e.g. Stress Relief / Comfort Focus"
                  value={newNeuroMood}
                  onChange={(e) => setNewNeuroMood(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-orange-500"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-orange-500 hover:bg-orange-400 text-white rounded-xl text-xs font-black shadow-lg shadow-orange-500/20 transition">
                Deploy Drone & Sync IoT 🚀
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartLocker;