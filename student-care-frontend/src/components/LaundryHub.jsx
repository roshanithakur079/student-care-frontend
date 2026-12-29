import React, { useState, useEffect } from 'react';
import { 
  WashingMachine, 
  Shirt, 
  Wrench, 
  ShieldAlert, 
  CreditCard, 
  Clock, 
  CheckCircle2, 
  Plus, 
  Filter,
  Search,
  Trash2,
  Lock,
  Check,
  Cpu,
  Leaf,
  Globe,
  Sparkles,
  Activity,
  QrCode,
  User,
  Bell,
  BarChart3,
  Shield,
  Truck
} from 'lucide-react';

export default function LaundryHub() {
  const [activeTab, setActiveTab] = useState('laundry');
  const [selectedBlock, setSelectedBlock] = useState('All Blocks');
  const [searchQuery, setSearchQuery] = useState('');
  const [currency, setCurrency] = useState('INR');
  
  // New: Multi-Role Switcher (Student, Warden, Partner)
  const [currentUserRole, setCurrentUserRole] = useState('student'); // 'student', 'warden', 'partner'
  
  // New: Activity Notification Stream
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'AI Fabric Scan completed for Order #GL-9021', time: '10m ago' },
    { id: 2, text: 'IoT Machine M-02 cycle completed successfully', time: '1h ago' }
  ]);
  const [showNotifDrawer, setShowNotifDrawer] = useState(false);

  // New: QR Code Pass Modal State
  const [activeQrOrder, setActiveQrOrder] = useState(null);

  // Toast Notification State
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
    // Add to notification stream
    setNotifications(prev => [{ id: Date.now(), text: message, time: 'Just now' }, ...prev]);
  };

  // 1. Laundry Orders State
  const [laundryList, setLaundryList] = useState(() => {
    const saved = localStorage.getItem('global_laundry_orders_v4');
    return saved ? JSON.parse(saved) : [
      { id: 1, items: '5 Silk Shirts, 2 Woolen Sweaters', service: 'Eco Dry Clean', price: 280, status: 'AI Sanitizing & Steam Pressed', payment: 'Paid Online', dropDate: 'Aug 22, 2026', pickupCode: 'GL-9021', aiTip: '⚠️ Silk detected: Low heat cycle applied.', greenCoins: 45 },
      { id: 2, items: '4 Cotton T-Shirts, 3 Denim Jeans', service: 'Wash & Fold', price: 150, status: 'Ready for Robotic Locker #4', payment: 'Paid Online', dropDate: 'Aug 21, 2026', pickupCode: 'GL-4412', aiTip: '✨ Cold water wash saved 300L water.', greenCoins: 80 },
    ];
  });

  useEffect(() => {
    localStorage.setItem('global_laundry_orders_v4', JSON.stringify(laundryList));
  }, [laundryList]);

  const [newOrder, setNewOrder] = useState({ items: '', service: 'Wash & Iron', ecoMode: false });
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [pendingPaymentOrder, setPendingPaymentOrder] = useState(null);

  // 2. IoT Washing Machines State
  const [machines, setMachines] = useState(() => {
    const saved = localStorage.getItem('global_iot_machines_v4');
    return saved ? JSON.parse(saved) : [
      { id: 'M-01', block: 'Block A', floor: 'Floor 1', status: 'Available', timeSeconds: 0, bookedBy: null, vibration: 'Stable (99%)' },
      { id: 'M-02', block: 'Block A', floor: 'Floor 1', status: 'In Use', timeSeconds: 1080, bookedBy: 'Alex M. (Rm 402)', vibration: 'Normal Spin' },
      { id: 'M-03', block: 'Block B', floor: 'Ground', status: 'Available', timeSeconds: 0, bookedBy: null, vibration: 'Stable (100%)' },
      { id: 'M-04', block: 'Block B', floor: 'Floor 2', status: 'Smart Maintenance', timeSeconds: 0, bookedBy: null, vibration: 'Drum Bearing Check Needed' },
      { id: 'M-05', block: 'Block C', floor: 'Ground', status: 'In Use', timeSeconds: 540, bookedBy: 'Sophia K. (Rm 105)', vibration: 'High RPM Eco' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('global_iot_machines_v4', JSON.stringify(machines));
  }, [machines]);

  useEffect(() => {
    const timer = setInterval(() => {
      setMachines(prev =>
        prev.map(m => {
          if (m.status === 'In Use' && m.timeSeconds > 0) {
            const nextTime = m.timeSeconds - 1;
            return {
              ...m,
              timeSeconds: nextTime,
              status: nextTime === 0 ? 'Available' : 'In Use',
              bookedBy: nextTime === 0 ? null : m.bookedBy
            };
          }
          return m;
        })
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}m ${remainingSecs < 10 ? '0' : ''}${remainingSecs}s`;
  };

  // 3. Utility Complaints State
  const [complaints, setComplaints] = useState(() => {
    const saved = localStorage.getItem('global_complaints_v4');
    return saved ? JSON.parse(saved) : [
      { id: 1, category: 'Smart IoT Hub', desc: 'Wi-Fi gateway in corridor dropping packets', status: 'In Progress', date: 'Aug 22, 2026', room: 'Block A' },
      { id: 2, category: 'Plumbing', desc: 'Smart water heater pressure valve leak', status: 'Resolved', date: 'Aug 20, 2026', room: 'Rm 310' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('global_complaints_v4', JSON.stringify(complaints));
  }, [complaints]);

  const [newComplaint, setNewComplaint] = useState({ category: 'Electrical', desc: '', room: 'Rm 304' });
  const [showComplaintModal, setShowComplaintModal] = useState(false);

  // Currency Converter helper
  const convertPrice = (inr) => {
    if (currency === 'USD') return `$${(inr / 83).toFixed(2)}`;
    if (currency === 'EUR') return `€${(inr / 90).toFixed(2)}`;
    return `₹${inr}`;
  };

  // Action Handlers
  const handleCreateOrderSubmit = (e) => {
    e.preventDefault();
    if (!newOrder.items.trim()) return;

    let aiTip = '✨ AI Scan: Optimal mix detected. Standard eco-wash recommended.';
    let basePrice = 150;
    const lowerItems = newOrder.items.toLowerCase();

    if (lowerItems.includes('silk') || lowerItems.includes('wool')) {
      aiTip = '⚠️ Sensitive Fabric Alert: Low temperature steam clean auto-applied.';
      basePrice = 250;
    } else if (lowerItems.includes('bedsheet') || lowerItems.includes('heavy')) {
      aiTip = '🌀 Heavy Load Alert: High centrifugal cycle enabled.';
      basePrice = 180;
    }

    if (newOrder.ecoMode) basePrice -= 20;

    const tempOrder = {
      id: Date.now(),
      items: newOrder.items,
      service: newOrder.ecoMode ? 'Eco-Green Wash' : newOrder.service,
      price: Math.max(basePrice, 80),
      status: 'AI Verified (Pending Robotic Drop)',
      payment: 'Pending',
      dropDate: 'Today',
      pickupCode: `GL-${Math.floor(1000 + Math.random() * 9000)}`,
      aiTip: aiTip,
      greenCoins: newOrder.ecoMode ? 50 : 15
    };

    setPendingPaymentOrder(tempOrder);
    setShowOrderModal(false);
    setShowPaymentModal(true);
  };

  const confirmPayment = () => {
    const finalized = { ...pendingPaymentOrder, payment: 'Paid (Blockchain Secured)', status: 'Assigned to Smart Locker' };
    setLaundryList([finalized, ...laundryList]);
    setShowPaymentModal(false);
    setPendingPaymentOrder(null);
    setNewOrder({ items: '', service: 'Wash & Iron', ecoMode: false });
    showToast('🎉 Order confirmed! Earned Green Coins & Smart Locker booked.');
  };

  const cancelOrder = (id) => {
    setLaundryList(laundryList.filter(o => o.id !== id));
    showToast('Order successfully cancelled.', 'error');
  };

  const handleBookMachine = (id) => {
    setMachines(machines.map(m => m.id === id ? { ...m, status: 'In Use', timeSeconds: 1800, bookedBy: 'You (Room 304)', vibration: 'Synchronized & Stable' } : m));
    showToast('IoT Washing Machine booked with Smart Slot Priority!');
  };

  const handleCreateComplaint = (e) => {
    e.preventDefault();
    if (!newComplaint.desc.trim()) return;
    const comp = {
      id: Date.now(),
      category: newComplaint.category,
      desc: newComplaint.desc,
      status: 'Auto-Dispatched to Technician',
      date: 'Today',
      room: newComplaint.room
    };
    setComplaints([comp, ...complaints]);
    setNewComplaint({ category: 'Electrical', desc: '', room: 'Rm 304' });
    setShowComplaintModal(false);
    showToast('AI Maintenance Bot dispatched ticket to staff.');
  };

  const updateComplaintStatus = (id, newStatus) => {
    setComplaints(complaints.map(c => c.id === id ? { ...c, status: newStatus } : c));
    showToast(`Ticket status updated to: ${newStatus}`);
  };

  const filteredMachines = selectedBlock === 'All Blocks' 
    ? machines 
    : machines.filter(m => m.block === selectedBlock);

  const filteredOrders = laundryList.filter(ord => 
    ord.items.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ord.pickupCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ord.service.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6 relative font-sans text-zinc-800 dark:text-zinc-100">
      {/* Toast Notification Banner */}
      {toast && (
        <div className={`fixed top-5 right-5 z-50 px-5 py-3.5 rounded-2xl shadow-2xl text-xs font-black flex items-center gap-2 border backdrop-blur-md animate-bounce ${
          toast.type === 'error' ? 'bg-rose-500/90 text-white border-rose-600' : 'bg-emerald-500/90 text-white border-emerald-600'
        }`}>
          {toast.type === 'error' ? <ShieldAlert className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
          {toast.message}
        </div>
      )}

      {/* Top Utility Bar: Role Switcher & Notifications */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 bg-white dark:bg-[#1a1a1a] px-5 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-zinc-400 flex items-center gap-1"><User className="w-3.5 h-3.5 text-sky-500" /> Active Role:</span>
          <div className="flex bg-zinc-100 dark:bg-zinc-900 p-1 rounded-xl gap-1">
            <button onClick={() => { setCurrentUserRole('student'); setActiveTab('laundry'); }} className={`px-3 py-1.5 rounded-lg text-xs font-black transition ${currentUserRole === 'student' ? 'bg-sky-500 text-white shadow' : 'text-zinc-500'}`}>Student</button>
            <button onClick={() => { setCurrentUserRole('warden'); setActiveTab('admin'); }} className={`px-3 py-1.5 rounded-lg text-xs font-black transition ${currentUserRole === 'warden' ? 'bg-indigo-600 text-white shadow' : 'text-zinc-500'}`}>🛡️ Warden</button>
            <button onClick={() => { setCurrentUserRole('partner'); setActiveTab('machines'); }} className={`px-3 py-1.5 rounded-lg text-xs font-black transition ${currentUserRole === 'partner' ? 'bg-amber-500 text-white shadow' : 'text-zinc-500'}`}>🚚 Partner</button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Carbon Footprint Widget */}
          <div className="hidden lg:flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
            <BarChart3 className="w-3.5 h-3.5" /> 1,450L Water Saved • 12kg CO2 Offset
          </div>
          <button onClick={() => setShowNotifDrawer(!showNotifDrawer)} className="relative p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 transition">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-sky-500 rounded-full"></span>
          </button>
        </div>
      </div>

      {/* Notification Drawer Modal */}
      {showNotifDrawer && (
        <div className="absolute right-6 top-20 z-50 w-80 bg-white dark:bg-[#212121] border border-zinc-200 dark:border-zinc-700 rounded-3xl p-4 shadow-2xl space-y-3">
          <div className="flex justify-between items-center pb-2 border-b border-zinc-100 dark:border-zinc-800">
            <h4 className="font-black text-xs uppercase tracking-wider">Live Activity Stream</h4>
            <button onClick={() => setShowNotifDrawer(false)} className="text-xs text-zinc-400">✕</button>
          </div>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {notifications.map(n => (
              <div key={n.id} className="p-2.5 bg-zinc-50 dark:bg-zinc-900 rounded-xl space-y-0.5">
                <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{n.text}</p>
                <span className="text-[10px] text-zinc-400 block">{n.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-500/15 via-blue-500/15 to-indigo-500/15 p-6 rounded-3xl border border-sky-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black bg-sky-500 text-white px-2.5 py-0.5 rounded-full uppercase tracking-wider">Global Edition v4.0</span>
            <span className="text-[10px] font-black bg-emerald-500/10 text-emerald-500 px-2.5 py-0.5 rounded-full flex items-center gap-1"><Leaf className="w-3 h-3" /> Zero Carbon Campus</span>
          </div>
          <h1 className="text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2 mt-1">
            <WashingMachine className="w-6 h-6 text-sky-500 animate-spin" style={{ animationDuration: '8s' }} /> International Hostel Super-Hub
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">AI Fabric Diagnostics, IoT Acoustic Timers, & Robotic Smart-Locker Logistics.</p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 bg-white dark:bg-[#1a1a1a] px-3 py-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-700 dark:text-zinc-300">
            <Globe className="w-3.5 h-3.5 text-sky-500" />
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="bg-transparent outline-none cursor-pointer">
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </div>

          <div className="flex bg-white dark:bg-[#1a1a1a] p-1.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex-wrap gap-1">
            <button onClick={() => setActiveTab('laundry')} className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'laundry' ? 'bg-sky-500 text-white shadow-md' : 'text-zinc-600 dark:text-zinc-400'}`}>Laundry Orders</button>
            <button onClick={() => setActiveTab('machines')} className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'machines' ? 'bg-sky-500 text-white shadow-md' : 'text-zinc-600 dark:text-zinc-400'}`}>IoT Machines</button>
            <button onClick={() => setActiveTab('utilities')} className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'utilities' ? 'bg-sky-500 text-white shadow-md' : 'text-zinc-600 dark:text-zinc-400'}`}>AI Repair Bot</button>
            {currentUserRole === 'warden' && (
              <button onClick={() => setActiveTab('admin')} className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'admin' ? 'bg-indigo-600 text-white shadow-md' : 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10'}`}>🛡️ Warden Hub</button>
            )}
          </div>
        </div>
      </div>

      {/* RENDER ACTIVE TAB CONTENT */}
      {activeTab === 'laundry' && (
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
              <input 
                type="text" 
                placeholder="Search AI orders, locker codes..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 pl-9 pr-4 py-2.5 rounded-2xl text-xs font-semibold text-zinc-800 dark:text-zinc-200 outline-none shadow-sm"
              />
            </div>
            <button onClick={() => setShowOrderModal(true)} className="px-5 py-2.5 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-black text-xs rounded-2xl shadow-lg transition flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> + AI Smart Laundry Order
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredOrders.map((ord) => (
              <div key={ord.id} className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-5 rounded-3xl shadow-xl space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-sky-500/10 text-sky-500 text-[9px] font-black px-3 py-1 rounded-bl-2xl">
                  🪙 +{ord.greenCoins} Green Coins Earned
                </div>
                <div className="flex justify-between items-start pt-1">
                  <span className="text-[10px] font-black bg-sky-500/10 text-sky-500 px-2.5 py-1 rounded-xl">{ord.service}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-500">{convertPrice(ord.price)}</span>
                    <button onClick={() => setActiveQrOrder(ord)} title="View QR Pass" className="p-1 bg-sky-500/10 text-sky-500 rounded-lg hover:bg-sky-500/20">
                      <QrCode className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => cancelOrder(ord.id)} title="Cancel Order" className="text-rose-500 hover:text-rose-700 ml-1">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-sm text-zinc-900 dark:text-white">{ord.items}</h3>
                  <div className="bg-sky-500/5 dark:bg-sky-500/10 p-2.5 rounded-2xl mt-2 border border-sky-500/10">
                    <p className="text-[11px] font-semibold text-sky-600 dark:text-sky-300 flex items-center gap-1">
                      <Cpu className="w-3 h-3" /> {ord.aiTip}
                    </p>
                  </div>
                </div>
                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex justify-between items-center text-xs">
                  <span className="font-semibold text-zinc-500">Status:</span>
                  <span className={`font-black px-2.5 py-1 rounded-lg ${ord.status.includes('Ready') ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>{ord.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'machines' && (
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div>
              <h2 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">IoT Acoustic Washing Machines & Vibration Sensors</h2>
              <p className="text-xs text-zinc-500">Real-time drum telemetry and automated cycle distribution.</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-500 font-bold">Filter Block:</span>
              <select value={selectedBlock} onChange={(e) => setSelectedBlock(e.target.value)} className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-700 text-xs font-bold text-zinc-800 dark:text-zinc-200 px-3 py-2 rounded-xl outline-none">
                <option value="All Blocks">All Blocks</option>
                <option value="Block A">Block A</option>
                <option value="Block B">Block B</option>
                <option value="Block C">Block C</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMachines.map((m) => (
              <div key={m.id} className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-5 rounded-3xl shadow-xl flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-black text-sm text-zinc-900 dark:text-white">{m.id}</span>
                      <span className="text-[10px] text-zinc-400 block">{m.block} • {m.floor}</span>
                    </div>
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-xl ${m.status === 'Available' ? 'bg-emerald-500/10 text-emerald-500' : m.status === 'In Use' ? 'bg-amber-500/10 text-amber-500' : 'bg-rose-500/10 text-rose-500'}`}>{m.status}</span>
                  </div>

                  <div className="bg-zinc-50 dark:bg-zinc-900/50 p-2.5 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-[11px]">
                    <span className="text-zinc-500 flex items-center gap-1"><Activity className="w-3 h-3 text-sky-500" /> Vibration:</span>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200">{m.vibration}</span>
                  </div>

                  {m.status === 'In Use' && (
                    <div className="bg-amber-500/10 p-2.5 rounded-2xl border border-amber-500/20 space-y-1">
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-300">⏱️ Cycle completing in:</p>
                      <p className="text-sm font-mono font-black text-amber-600 dark:text-amber-400">{formatTime(m.timeSeconds)}</p>
                      <p className="text-[10px] text-zinc-400">User: {m.bookedBy}</p>
                    </div>
                  )}
                </div>
                <button onClick={() => handleBookMachine(m.id)} disabled={m.status !== 'Available'} className="w-full py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-black text-xs rounded-xl shadow-lg disabled:opacity-40 transition">
                  {m.status === 'Available' ? 'Book Priority Slot' : 'Currently Occupied'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'utilities' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">AI Maintenance & Repair Dispatch</h2>
              <p className="text-xs text-zinc-500">Automated routing to campus technicians.</p>
            </div>
            <button onClick={() => setShowComplaintModal(true)} className="px-4 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-black text-xs rounded-xl shadow-lg transition">+ Raise Ticket</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {complaints.map((comp) => (
              <div key={comp.id} className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-5 rounded-3xl shadow-xl space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-black bg-indigo-500/10 text-indigo-500 px-2.5 py-1 rounded-xl">{comp.category} ({comp.room})</span>
                  <span className="text-[11px] text-zinc-400">{comp.date}</span>
                </div>
                <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{comp.desc}</p>
                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex justify-between items-center text-xs">
                  <span className="text-zinc-500 font-semibold">Status:</span>
                  <span className="font-black px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-500">{comp.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'admin' && currentUserRole === 'warden' && (
        <div className="space-y-4">
          <div className="bg-indigo-500/10 p-6 rounded-3xl border border-indigo-500/20 flex justify-between items-center">
            <div>
              <h2 className="text-sm font-black text-indigo-700 dark:text-indigo-300 uppercase tracking-wider">🛡️ Global Warden & Campus Command Center</h2>
              <p className="text-xs text-zinc-500 mt-1">Manage AI dispatch tickets and campus-wide IoT machinery load.</p>
            </div>
            <span className="text-xs font-black bg-indigo-600 text-white px-3 py-1.5 rounded-xl">{complaints.length} Total Tickets</span>
          </div>
          <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 shadow-xl overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-100 dark:border-zinc-800 text-zinc-400 font-bold">
                  <th className="pb-3">Ticket ID</th>
                  <th className="pb-3">Location / Category</th>
                  <th className="pb-3">Description</th>
                  <th className="pb-3">Current Status</th>
                  <th className="pb-3 text-right">Action / Dispatch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
                {complaints.map((c) => (
                  <tr key={c.id}>
                    <td className="py-3.5 font-mono font-bold text-zinc-700 dark:text-zinc-300">#GL-{c.id.toString().slice(-4)}</td>
                    <td className="py-3.5 font-semibold text-zinc-900 dark:text-white">{c.room} ({c.category})</td>
                    <td className="py-3.5 text-zinc-600 dark:text-zinc-400 max-w-xs truncate">{c.desc}</td>
                    <td className="py-3.5">
                      <span className="px-2.5 py-1 rounded-lg font-black bg-amber-500/10 text-amber-500">{c.status}</span>
                    </td>
                    <td className="py-3.5 text-right space-x-2">
                      <button onClick={() => updateComplaintStatus(c.id, 'Technician En Route')} className="px-3 py-1 bg-blue-500/10 text-blue-500 font-bold rounded-lg hover:bg-blue-500/20">Dispatch</button>
                      <button onClick={() => updateComplaintStatus(c.id, 'Resolved')} className="px-3 py-1 bg-emerald-500 text-white font-bold rounded-lg hover:bg-emerald-400">Resolve</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODALS */}
      {activeQrOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#212121] border border-zinc-200 dark:border-zinc-700 w-full max-w-sm rounded-3xl p-6 shadow-2xl text-center space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-zinc-100 dark:border-zinc-800">
              <h3 className="font-black text-xs uppercase tracking-wider">Digital Smart Pass</h3>
              <button onClick={() => setActiveQrOrder(null)} className="text-xs text-zinc-400 font-bold">✕</button>
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center space-y-3">
              <div className="w-32 h-32 bg-white p-2 rounded-xl shadow flex items-center justify-center">
                <QrCode className="w-28 h-28 text-zinc-900" />
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 block uppercase font-bold">Pickup Token</span>
                <span className="text-lg font-mono font-black text-sky-500">{activeQrOrder.pickupCode}</span>
              </div>
            </div>
            <p className="text-[11px] text-zinc-500">Scan this QR pass at the automated robotic locker or hand it over to the delivery partner.</p>
            <button onClick={() => setActiveQrOrder(null)} className="w-full py-2.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-xs rounded-xl">Close Pass</button>
          </div>
        </div>
      )}

      {showOrderModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#212121] border border-zinc-200 dark:border-zinc-700 w-full max-w-md rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-zinc-100 dark:border-zinc-800">
              <h3 className="font-black text-sm text-zinc-900 dark:text-white flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-sky-500" /> AI Fabric Scan Order</h3>
              <button onClick={() => setShowOrderModal(false)} className="text-zinc-400 text-sm font-bold">✕</button>
            </div>
            <form onSubmit={handleCreateOrderSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Clothes Description (AI will auto-analyze fabric)</label>
                <textarea rows={3} value={newOrder.items} onChange={(e) => setNewOrder({...newOrder, items: e.target.value})} placeholder="e.g. 2 Silk Shirts, 3 Cotton Jeans..." className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 text-xs text-zinc-800 dark:text-zinc-200 outline-none resize-none" />
              </div>
              <div className="flex items-center justify-between bg-sky-500/5 dark:bg-sky-500/10 p-3 rounded-2xl border border-sky-500/20">
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block">Eco-Green Wash Mode</span>
                  <span className="text-[10px] text-zinc-500 block">Save water & earn Green Coins</span>
                </div>
                <input type="checkbox" checked={newOrder.ecoMode} onChange={(e) => setNewOrder({...newOrder, ecoMode: e.target.checked})} className="w-4 h-4 accent-sky-500 cursor-pointer" />
              </div>
              <button type="submit" className="w-full py-3 bg-sky-500 hover:bg-sky-400 text-white font-black text-xs rounded-xl shadow-lg transition">Proceed to Secure Payment</button>
            </form>
          </div>
        </div>
      )}

      {showPaymentModal && pendingPaymentOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#212121] border border-zinc-200 dark:border-zinc-700 w-full max-w-sm rounded-3xl p-6 shadow-2xl text-center space-y-4">
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-2xl mx-auto flex items-center justify-center font-black text-lg">🔒</div>
            <div className="space-y-1">
              <h3 className="font-black text-sm text-zinc-900 dark:text-white">Global Blockchain Secured Payment</h3>
              <p className="text-xs text-zinc-500">{pendingPaymentOrder.aiTip}</p>
              <h2 className="text-2xl font-black text-emerald-500 pt-1">{convertPrice(pendingPaymentOrder.price)}</h2>
            </div>
            <div className="space-y-2 pt-2">
              <button onClick={confirmPayment} className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs rounded-xl shadow-lg transition">Pay & Book Smart Locker</button>
              <button onClick={() => setShowPaymentModal(false)} className="w-full py-2.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-bold text-xs rounded-xl transition">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {showComplaintModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#212121] border border-zinc-200 dark:border-zinc-700 w-full max-w-md rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-zinc-100 dark:border-zinc-800">
              <h3 className="font-black text-sm text-zinc-900 dark:text-white">AI Repair & Maintenance Bot</h3>
              <button onClick={() => setShowComplaintModal(false)} className="text-zinc-400 text-sm font-bold">✕</button>
            </div>
            <form onSubmit={handleCreateComplaint} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Category</label>
                  <select value={newComplaint.category} onChange={(e) => setNewComplaint({...newComplaint, category: e.target.value})} className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 text-xs font-semibold text-zinc-800 dark:text-zinc-200 outline-none">
                    <option value="Smart IoT Hub">Smart IoT Hub</option>
                    <option value="Electrical">Electrical</option>
                    <option value="Plumbing">Plumbing</option>
                    <option value="Wi-Fi Mesh">Wi-Fi Mesh</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Location / Room</label>
                  <input type="text" value={newComplaint.room} onChange={(e) => setNewComplaint({...newComplaint, room: e.target.value})} className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 text-xs font-semibold text-zinc-800 dark:text-zinc-200 outline-none" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Issue Description</label>
                <textarea rows={3} value={newComplaint.desc} onChange={(e) => setNewComplaint({...newComplaint, desc: e.target.value})} placeholder="Describe issue for AI technician dispatch..." className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 text-xs text-zinc-800 dark:text-zinc-200 outline-none resize-none" />
              </div>
              <button type="submit" className="w-full py-3 bg-sky-500 hover:bg-sky-400 text-white font-black text-xs rounded-xl shadow-lg transition">Dispatch AI Ticket</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}