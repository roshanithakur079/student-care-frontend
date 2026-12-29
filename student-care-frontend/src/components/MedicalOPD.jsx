import React, { useState, useEffect } from 'react';
import { Stethoscope, Video, Calendar, ShieldCheck, FileText, AlertTriangle, CheckCircle, Mic, VideoOff, MicOff, PhoneOff, ArrowRight, Activity, MapPin, Clock, History, ShoppingBag, PhoneCall, Globe, Download, CreditCard, TestTube, Pill, Lock, HeartPulse, UserCheck } from 'lucide-react';

export default function MedicalOPD() {
  const [activeTab, setActiveTab] = useState('telehealth');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [inCall, setInCall] = useState(false);
  const [symptomInput, setSymptomInput] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [showPrescription, setShowPrescription] = useState(false);

  // Language Toggle ('en' | 'hi')
  const [lang, setLang] = useState('en');

  // AI Symptom Checker State
  const [aiSymptoms, setAiSymptoms] = useState('');
  const [aiDiagnosis, setAiDiagnosis] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  // OPD Token Queue State (Socket.io simulation)
  const [tokenGenerated, setTokenGenerated] = useState(false);
  const [tokenNo, setTokenNo] = useState(null);
  const [liveServingToken, setLiveServingToken] = useState(12);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveServingToken((prev) => (prev < 35 ? prev + 1 : 12));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // Emergency SOS State
  const [sosActive, setSosActive] = useState(false);

  // Medical Leave (ML) State
  const [mlForm, setMlForm] = useState({ startDate: '', endDate: '', reason: '', docFile: null });
  const [mlSubmitted, setMlSubmitted] = useState(false);
  const [mlList, setMlList] = useState([
    { id: 1, from: '2026-03-01', to: '2026-03-03', reason: 'Viral Fever', status: 'Approved' }
  ]);

  // Pharmacy & Wallet Cart State
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Paracetamol 650mg', qty: 10, price: 25 },
    { id: 2, name: 'Cetirizine 10mg', qty: 5, price: 15 },
    { id: 3, name: 'Saline Gargle Solution', qty: 1, price: 60 }
  ]);
  const [walletBalance, setWalletBalance] = useState(450);
  const [medicineOrdered, setMedicineOrdered] = useState(false);
  const [showAddMoneyModal, setShowAddMoneyModal] = useState(false);
  const [addAmountInput, setAddAmountInput] = useState('');

  // New Feature States: Doctor Slot Booking & Lab Test Booking
  const [selectedSlot, setSelectedSlot] = useState('');
  const [labBookings, setLabBookings] = useState([
    { id: 1, test: 'Complete Blood Count (CBC)', date: '2026-03-02', status: 'Sample Collected at Hostel' }
  ]);
  const [selectedLabTest, setSelectedLabTest] = useState('');

  // New Advanced Feature States (Added for comprehensive healthcare portal)
  const [healthLockerRecords, setHealthLockerRecords] = useState([
    { id: 1, title: 'CBC Blood Report - Feb 2026', type: 'Lab Report', date: '2026-02-15' },
    { id: 2, title: 'Dr. Rajesh Prescription - General Flu', type: 'Prescription', date: '2026-02-10' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [mentalHealthChat, setMentalHealthChat] = useState([
    { sender: 'bot', text: lang === 'hi' ? 'नमस्ते! मैं आपका एआई वेलनेस काउंसलर हूँ। आज आप कैसा महसूस कर रहे हैं?' : 'Hello! I am your AI wellness counselor. How are you feeling today?' }
  ]);
  const [autoRefillActive, setAutoRefillActive] = useState(true);
  const [voicePrescriptionActive, setVoicePrescriptionActive] = useState(false);
  const [dictatedText, setDictatedText] = useState('');

  // Medical History Log
  const [prescriptionHistory, setPrescriptionHistory] = useState([
    { id: 1, date: '2026-03-01', doctor: 'Dr. Rajesh Sharma, MBBS', diagnosis: 'Viral Upper Respiratory Infection', status: 'Dispensed' }
  ]);

  // Active Video Call Timer State
  const [callSeconds, setCallSeconds] = useState(0);
  useEffect(() => {
    let timer;
    if (inCall) {
      setCallSeconds(0);
      timer = setInterval(() => {
        setCallSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [inCall]);

  const formatCallTime = (totalSecs) => {
    const mins = Math.floor(totalSecs / 60).toString().padStart(2, '0');
    const secs = (totalSecs % 60).toString().padStart(2, '0');
    return `${mins}:${secs} / 15:00`;
  };

  // Real MBBS Doctors Pool
  const doctors = [
    {
      id: 1,
      name: "Dr. Rajesh Sharma",
      specialization: lang === 'hi' ? "एम.बी.बी.एस, एम.डी - जनरल फिजीशियन" : "MBBS, MD - General Physician",
      experience: lang === 'hi' ? "12 वर्ष का अनुभव" : "12 Years Experience",
      availability: lang === 'hi' ? "अभी ऑनलाइन हैं (वास्तविक MBBS)" : "Online Now (Verified MBBS)",
      slots: ["10:00 AM - 10:30 AM", "11:30 AM - 12:00 PM", "04:00 PM - 04:30 PM"],
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: 2,
      name: "Dr. Ananya Sen",
      specialization: lang === 'hi' ? "एम.बी.बी.एस, एम.डी - मनोचिकित्सा" : "MBBS, MD - Psychiatry & Mental Wellness",
      experience: lang === 'hi' ? "9 वर्ष का अनुभव" : "9 Years Experience",
      availability: lang === 'hi' ? "अभी ऑनलाइन हैं (वास्तविक MBBS)" : "Online Now (Verified MBBS)",
      slots: ["02:00 PM - 02:30 PM", "03:00 PM - 03:30 PM", "05:00 PM - 05:30 PM"],
      image: "https://images.unsplash.com/photo-1594824813575-b829be60f385?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: 3,
      name: "Dr. Vikram Malhotra",
      specialization: lang === 'hi' ? "एम.बी.बी.एस, एम.एस - ऑर्थोपेडिक्स" : "MBBS, MS - Orthopedics & Sports Injury",
      experience: lang === 'hi' ? "15 वर्ष का अनुभव" : "15 Years Experience",
      availability: lang === 'hi' ? "सर्जरी में (वास्तविक MBBS)" : "In Surgery (Verified MBBS)",
      slots: ["06:00 PM - 06:30 PM", "07:00 PM - 07:30 PM"],
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: 4,
      name: "Dr. Priya Deshmukh",
      specialization: lang === 'hi' ? "एम.बी.बी.एस, एम.एस - ईएनटी विशेषज्ञ" : "MBBS, MS - ENT Specialist",
      experience: lang === 'hi' ? "10 वर्ष का अनुभव" : "10 Years Experience",
      availability: lang === 'hi' ? "अभी ऑनलाइन हैं (वास्तविक MBBS)" : "Online Now (Verified MBBS)",
      slots: ["11:00 AM - 11:30 AM", "01:00 PM - 01:30 PM", "04:30 PM - 05:00 PM"],
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: 5,
      name: "Dr. Alok Verma",
      specialization: lang === 'hi' ? "एम.बी.बी.एस, एम.डी - त्वचा रोग विशेषज्ञ" : "MBBS, MD - Dermatology",
      experience: lang === 'hi' ? "8 वर्ष का अनुभव" : "8 Years Experience",
      availability: lang === 'hi' ? "अभी ऑनलाइन हैं (वास्तविक MBBS)" : "Online Now (Verified MBBS)",
      slots: ["09:30 AM - 10:00 AM", "02:30 PM - 03:00 PM", "06:30 PM - 07:00 PM"],
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: 6,
      name: "Dr. Neha Kapoor",
      specialization: lang === 'hi' ? "एम.बी.बी.एस, एम.एस - स्त्री रोग विशेषज्ञ" : "MBBS, MS - Obstetrics & Gynecology",
      experience: lang === 'hi' ? "14 वर्ष का अनुभव" : "14 Years Experience",
      availability: lang === 'hi' ? "अभी ऑनलाइन हैं (वास्तविक MBBS)" : "Online Now (Verified MBBS)",
      slots: ["10:30 AM - 11:00 AM", "03:30 PM - 04:00 PM", "05:30 PM - 06:00 PM"],
      image: "https://images.unsplash.com/photo-1594824813575-b829be60f385?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: 7,
      name: "Dr. Manish Rathi",
      specialization: lang === 'hi' ? "एम.बी.बी.एस, डी.एन.बी - पल्मोनोलॉजिस्ट" : "MBBS, DNB - Pulmonologist & Chest",
      experience: lang === 'hi' ? "11 वर्ष का अनुभव" : "11 Years Experience",
      availability: lang === 'hi' ? "अभी ऑनलाइन हैं (वास्तविक MBBS)" : "Online Now (Verified MBBS)",
      slots: ["12:00 PM - 12:30 PM", "04:00 PM - 04:30 PM", "07:30 PM - 08:00 PM"],
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: 8,
      name: "Dr. Pooja Iyer",
      specialization: lang === 'hi' ? "एम.बी.बी.एस, एम.डी - पीडियाट्रिशियन" : "MBBS, MD - Pediatrics",
      experience: lang === 'hi' ? "10 वर्ष का अनुभव" : "10 Years Experience",
      availability: lang === 'hi' ? "अभी ऑनलाइन हैं (वास्तविक MBBS)" : "Online Now (Verified MBBS)",
      slots: ["09:00 AM - 09:30 AM", "01:30 PM - 02:00 PM", "05:00 PM - 05:30 PM"],
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: 9,
      name: "Dr. Sandeep Kulkarni",
      specialization: lang === 'hi' ? "एम.बी.बी.एस, एम.एस - जनरल सर्जन" : "MBBS, MS - General Surgeon",
      experience: lang === 'hi' ? "16 वर्ष का अनुभव" : "16 Years Experience",
      availability: lang === 'hi' ? "अभी ऑनलाइन हैं (वास्तविक MBBS)" : "Online Now (Verified MBBS)",
      slots: ["11:00 AM - 11:30 AM", "03:00 PM - 03:30 PM", "06:00 PM - 06:30 PM"],
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&q=80"
    }
  ];

  const labTestsList = [
    { id: 1, name: 'Complete Blood Count (CBC)', price: 350 },
    { id: 2, name: 'Liver Function Test (LFT)', price: 700 },
    { id: 3, name: 'Blood Sugar Fasting & PP', price: 200 },
    { id: 4, name: 'Dengue & Malaria Panel', price: 600 }
  ];

  const handleBookConsultation = (e) => {
    e.preventDefault();
    if (!selectedSlot) {
      alert(lang === 'hi' ? "कृपया परामर्श के लिए एक समय स्लॉट चुनें।" : "Please select a time slot for consultation.");
      return;
    }
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedDoctor(null);
      setSelectedSlot('');
      setInCall(true);
      setSymptomInput('');
    }, 1500);
  };

  const handleBookLabTest = (e) => {
    e.preventDefault();
    if (!selectedLabTest) return;
    const testObj = labTestsList.find(t => t.id.toString() === selectedLabTest);
    if (walletBalance < testObj.price) {
      setShowAddMoneyModal(true);
      return;
    }
    setWalletBalance(prev => prev - testObj.price);
    const newLab = {
      id: labBookings.length + 1,
      test: testObj.name,
      date: new Date().toISOString().split('T')[0],
      status: 'Hostel Pickup Scheduled'
    };
    setLabBookings([newLab, ...labBookings]);
    setSelectedLabTest('');
    alert(lang === 'hi' ? "लैब टेस्ट बुक हो गया! कैंपस नर्स आपके हॉस्टल रूम से सैंपल लेने आएगी।" : "Lab test booked successfully! Campus nurse will visit your hostel room for sample collection.");
  };

  const handleMlSubmit = (e) => {
    e.preventDefault();
    if (!mlForm.startDate || !mlForm.endDate || !mlForm.reason) {
      alert(lang === 'hi' ? "कृपया सभी आवश्यक फ़ील्ड भरें।" : "Please fill in all required fields for Medical Leave.");
      return;
    }
    if (mlForm.startDate > mlForm.endDate) {
      alert(lang === 'hi' ? "समाप्ति तिथि प्रारंभ तिथि से पहले नहीं हो सकती।" : "End date cannot be earlier than start date.");
      return;
    }
    const newEntry = {
      id: mlList.length + 1,
      from: mlForm.startDate,
      to: mlForm.endDate,
      reason: mlForm.reason,
      status: 'Pending Approval'
    };
    setMlList([newEntry, ...mlList]);
    setMlSubmitted(true);
    setMlForm({ startDate: '', endDate: '', reason: '', docFile: null });
    setTimeout(() => setMlSubmitted(false), 4000);
  };

  const handleAiCheck = (e) => {
    e.preventDefault();
    if (!aiSymptoms.trim()) return;
    setAiLoading(true);
    setAiDiagnosis(null);
    setTimeout(() => {
      setAiDiagnosis({
        condition: lang === 'hi' ? "हल्का वायरल संक्रमण / थकान" : "Mild Viral Upper Respiratory Infection / Fatigue",
        urgency: lang === 'hi' ? "मध्यम - वास्तविक MBBS डॉक्टर से परामर्श अनुशंसित" : "Moderate - Real MBBS Physician Consultation Recommended",
        matchedSpecialist: "Dr. Rajesh Sharma, MBBS (General Physician)",
        precautions: lang === 'hi' ? "पर्याप्त आराम करें, हाइड्रेटेड रहें, हर 6 घंटे में तापमान जांचें।" : "Take adequate rest, stay hydrated, monitor temperature every 6 hours."
      });
      setAiLoading(false);
    }, 1200);
  };

  const handleGenerateToken = () => {
    const randomToken = Math.floor(20 + Math.random() * 15);
    setTokenNo(randomToken);
    setTokenGenerated(true);
  };

  const totalCartAmount = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

  const handleOrderMedicines = () => {
    if (walletBalance < totalCartAmount) {
      setShowAddMoneyModal(true);
      return;
    }
    setWalletBalance(prev => prev - totalCartAmount);
    setMedicineOrdered(true);
    setCartItems([]);
    setTimeout(() => setMedicineOrdered(false), 4000);
  };

  const handleAddWalletMoney = (e) => {
    e.preventDefault();
    const amt = parseFloat(addAmountInput);
    if (!amt || amt <= 0) return;
    setWalletBalance(prev => prev + amt);
    setAddAmountInput('');
    setShowAddMoneyModal(false);
  };

  const handleDownloadCertificate = () => {
    alert(lang === 'hi' ? "आधिकारिक मेडिकल लीव PDF डाउनलोड शुरू हो गई है और डीन को भेज दी गई है।" : "Official Medical Leave PDF Certificate downloaded & forwarded to Dean successfully!");
  };

  // Mental Health Chat Handler
  const handleSendMentalHealthChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setMentalHealthChat(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');
    setTimeout(() => {
      const botReply = lang === 'hi' 
        ? "मैंने आपकी बात समझी। चिंता या तनाव महसूस होना आम है। गहरी सांस लें, और यदि आवश्यक हो, तो हमारे प्रमाणित मनोचिकित्सक (Dr. Ananya Sen) के साथ सत्र बुक करें।" 
        : "I hear you. It's completely valid to feel overwhelmed sometimes. Try taking deep slow breaths, and remember you can book an instant confidential session with Dr. Ananya Sen if needed.";
      setMentalHealthChat(prev => [...prev, { sender: 'bot', text: botReply }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#212121] text-zinc-100 p-6 md:p-10 space-y-8 font-sans">
      
      {/* Header & Emergency SOS Banner */}
      <div className="bg-[#2f2f2f] border border-zinc-700/80 rounded-3xl p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-emerald-400 text-xs font-bold">
              <Stethoscope className="w-4 h-4" /> {lang === 'hi' ? '100% वास्तविक MBBS डॉक्टर नेटवर्क' : '100% Real Verified MBBS Doctors Network'}
            </div>
            {/* Language Toggle Button */}
            <button 
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="bg-zinc-800 hover:bg-zinc-700 text-emerald-400 border border-zinc-700 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition">
              <Globe className="w-3.5 h-3.5" /> {lang === 'en' ? 'हिन्दी (Hindi)' : 'English'}
            </button>
          </div>

          <h1 className="text-2xl md:text-3xl font-black text-white">
            {lang === 'hi' ? 'स्टार्टअप हेल्थकेयर और' : 'Startup Healthcare &'} <span className="text-emerald-400">{lang === 'hi' ? 'असीमित MBBS डॉक्टर पोर्टल' : 'Advanced OPD & Wellness Portal'}</span>
          </h1>
          <p className="text-zinc-400 text-xs md:text-sm max-w-2xl font-medium">
            {lang === 'hi' 
              ? 'आपके स्टार्टअप के लिए प्रमाणित और वास्तविक MBBS डॉक्टरों का विशाल नेटवर्क, लाइव ओपीडी कतार, वॉलेट पेमेंट, हेल्थ लॉकर और एआई वेलनेस।' 
              : 'Empowering your startup with a robust network of qualified MBBS physicians, Health Lockers, AI Risk Predictors, and Mental Wellness.'}
          </p>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2 pt-2">
            <button 
              onClick={() => setActiveTab('telehealth')} 
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'telehealth' ? 'bg-emerald-500 text-black shadow-md' : 'bg-[#212121] text-zinc-400 hover:text-white border border-zinc-700'}`}>
              {lang === 'hi' ? 'MBBS वीडियो' : 'MBBS Tele-Consult'}
            </button>
            <button 
              onClick={() => setActiveTab('ai-triage')} 
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'ai-triage' ? 'bg-emerald-500 text-black shadow-md' : 'bg-[#212121] text-zinc-400 hover:text-white border border-zinc-700'}`}>
              🤖 AI Triage & Risk
            </button>
            <button 
              onClick={() => setActiveTab('health-locker')} 
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'health-locker' ? 'bg-emerald-500 text-black shadow-md' : 'bg-[#212121] text-zinc-400 hover:text-white border border-zinc-700'}`}>
              📂 {lang === 'hi' ? 'हेल्थ लॉकर' : 'Health Locker'}
            </button>
            <button 
              onClick={() => setActiveTab('mental-wellness')} 
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'mental-wellness' ? 'bg-emerald-500 text-black shadow-md' : 'bg-[#212121] text-zinc-400 hover:text-white border border-zinc-700'}`}>
              🧠 {lang === 'hi' ? 'मानसिक स्वास्थ्य' : 'Mental Wellness'}
            </button>
            <button 
              onClick={() => setActiveTab('opd-queue')} 
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'opd-queue' ? 'bg-emerald-500 text-black shadow-md' : 'bg-[#212121] text-zinc-400 hover:text-white border border-zinc-700'}`}>
              🎟️ {lang === 'hi' ? 'ओपीडी कतार' : 'OPD Queue'}
            </button>
            <button 
              onClick={() => setActiveTab('lab-tests')} 
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'lab-tests' ? 'bg-emerald-500 text-black shadow-md' : 'bg-[#212121] text-zinc-400 hover:text-white border border-zinc-700'}`}>
              🧪 {lang === 'hi' ? 'लैब टेस्ट' : 'Lab Tests'}
            </button>
            <button 
              onClick={() => setActiveTab('pharmacy')} 
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'pharmacy' ? 'bg-emerald-500 text-black shadow-md' : 'bg-[#212121] text-zinc-400 hover:text-white border border-zinc-700'}`}>
              💊 {lang === 'hi' ? 'फार्मेसी' : 'Pharmacy'}
            </button>
            <button 
              onClick={() => setActiveTab('ml')} 
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'ml' ? 'bg-emerald-500 text-black shadow-md' : 'bg-[#212121] text-zinc-400 hover:text-white border border-zinc-700'}`}>
              {lang === 'hi' ? 'मेडिकल लीव' : 'Medical Leave'}
            </button>
          </div>
        </div>

        {/* Emergency SOS Button */}
        <button 
          onClick={() => setSosActive(true)}
          className="bg-rose-600 hover:bg-rose-500 text-white font-black px-6 py-4 rounded-2xl text-xs transition shadow-xl flex items-center gap-3 border border-rose-500/50 animate-pulse shrink-0">
          <AlertTriangle className="w-5 h-5" />
          <div className="text-left">
            <p className="text-[10px] uppercase tracking-wider text-rose-200">{lang === 'hi' ? 'आपातकालीन सहायता' : 'Urgent Medical Help'}</p>
            <p className="text-sm font-black">EMERGENCY SOS</p>
          </div>
        </button>
      </div>

      {/* Active Video Call Screen Simulation */}
      {inCall && (
        <div className="bg-[#2f2f2f] border border-emerald-500/50 rounded-3xl p-6 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-ping" />
              <h3 className="text-sm font-black text-white">{lang === 'hi' ? 'वास्तविक MBBS डॉक्टर के साथ लाइव वीडियो परामर्श' : 'Live Secure Video Consultation with Real MBBS Doctor'}</h3>
            </div>
            <div className="bg-[#212121] px-4 py-1.5 rounded-xl border border-zinc-700 text-xs font-mono font-bold text-emerald-400">
              {formatCallTime(callSeconds)}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-80">
            <div className="bg-black/60 rounded-2xl relative flex items-center justify-center border border-zinc-800 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80" alt="Doctor" className="absolute inset-0 w-full h-full object-cover opacity-80" />
              <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-xl text-[10px] font-bold text-white">
                Dr. Rajesh Sharma, MBBS, MD (General Physician)
              </div>
            </div>
            <div className="bg-zinc-900 rounded-2xl relative flex items-center justify-center border border-zinc-800">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20 font-black text-lg">
                  You
                </div>
                <p className="text-xs text-zinc-400 font-bold">{lang === 'hi' ? 'कैमरा चालू है' : 'Camera Feed Active'}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <button className="bg-zinc-800 hover:bg-zinc-700 p-3.5 rounded-2xl text-white transition border border-zinc-700"><Mic className="w-5 h-5" /></button>
            <button className="bg-zinc-800 hover:bg-zinc-700 p-3.5 rounded-2xl text-white transition border border-zinc-700"><Video className="w-5 h-5" /></button>
            <button onClick={() => setInCall(false)} className="bg-rose-600 hover:bg-rose-500 px-6 py-3.5 rounded-2xl text-white font-bold text-xs transition flex items-center gap-2 shadow-lg">
              <PhoneOff className="w-4 h-4" /> {lang === 'hi' ? 'कॉल समाप्त करें' : 'End Consultation'}
            </button>
          </div>
        </div>
      )}

      {/* Doctor Slot Booking Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
          <div className="bg-[#2f2f2f] border border-zinc-700 w-full max-w-lg rounded-3xl p-6 shadow-2xl space-y-6">
            <div className="flex justify-between items-center border-b border-zinc-700 pb-3">
              <h3 className="text-base font-black text-white">{lang === 'hi' ? 'MBBS डॉक्टर के साथ समय स्लॉट बुक करें' : 'Select Consultation Time Slot'}</h3>
              <button onClick={() => setSelectedDoctor(null)} className="text-zinc-400 hover:text-white font-bold text-xs">✕</button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img src={selectedDoctor.image} alt={selectedDoctor.name} className="w-12 h-12 rounded-xl object-cover border border-zinc-700" />
                <div>
                  <h4 className="font-bold text-white text-sm">{selectedDoctor.name}</h4>
                  <p className="text-xs text-zinc-400">{selectedDoctor.specialization}</p>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-300">{lang === 'hi' ? 'उपलब्ध स्लॉट चुनें:' : 'Available Slots Today:'}</label>
                <div className="grid grid-cols-1 gap-2">
                  {selectedDoctor.slots.map((slot, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setSelectedSlot(slot)}
                      className={`p-3 rounded-xl text-xs font-bold border transition text-left flex justify-between items-center ${selectedSlot === slot ? 'bg-emerald-500 text-black border-emerald-500 shadow-md' : 'bg-[#212121] text-zinc-300 border-zinc-700 hover:border-zinc-500'}`}>
                      <span>{slot}</span>
                      {selectedSlot === slot && <CheckCircle className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              </div>
              <button 
                onClick={handleBookConsultation}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3 rounded-xl text-xs transition shadow-lg">
                {lang === 'hi' ? 'स्लॉट कन्फर्म करें और कॉल शुरू करें' : 'Confirm Slot & Start Consultation'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Emergency SOS Active Modal */}
      {sosActive && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
          <div className="bg-[#2f2f2f] border border-rose-500/50 w-full max-w-lg rounded-3xl p-8 shadow-2xl space-y-6 text-center">
            <div className="w-16 h-16 bg-rose-500/10 border border-rose-500/30 text-rose-500 rounded-2xl flex items-center justify-center mx-auto animate-bounce">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-black text-white">🚨 {lang === 'hi' ? 'आपातकालीन एम्बुलेंस और डॉक्टर रवाना!' : 'EMERGENCY AMBULANCE & MBBS DOCTOR DISPATCHED'}</h2>
              <p className="text-xs text-zinc-300">
                {lang === 'hi' 
                  ? 'आपातकालीन रिस्पांस वैन ने आपका अलर्ट स्वीकार कर लिया है और डॉक्टर आपके लोकेशन पर पहुँच रहे हैं।' 
                  : 'Emergency Response Van has accepted your alert and an emergency MBBS doctor is en route.'}
              </p>
            </div>
            <div className="bg-[#212121] p-4 rounded-2xl border border-zinc-800 text-left space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-400">{lang === 'hi' ? 'डॉक्टर ऑन ड्यूटी:' : 'Doctor on Duty:'}</span>
                <strong className="text-white">Dr. Rajesh Sharma, MBBS (+91 98765 43210)</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">{lang === 'hi' ? 'अनुमानित समय:' : 'Estimated Arrival:'}</span>
                <strong className="text-emerald-400">3 Minutes</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">{lang === 'hi' ? 'स्थिति:' : 'Status:'}</span>
                <strong className="text-amber-400">GPS Live Tracking Active</strong>
              </div>
            </div>
            <button 
              onClick={() => setSosActive(false)}
              className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-3.5 rounded-2xl text-xs transition border border-zinc-700">
              {lang === 'hi' ? 'अलर्ट बंद करें' : 'Close Emergency Alert Panel'}
            </button>
          </div>
        </div>
      )}

      {/* Wallet Recharge Modal */}
      {showAddMoneyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
          <div className="bg-[#2f2f2f] border border-zinc-700 w-full max-w-md rounded-3xl p-6 shadow-2xl space-y-6">
            <div className="flex justify-between items-center border-b border-zinc-700 pb-3">
              <h3 className="text-base font-black text-white">{lang === 'hi' ? 'वॉलेट में पैसे जोड़ें (Razorpay / UPI)' : 'Recharge Student Wallet (UPI / Razorpay)'}</h3>
              <button onClick={() => setShowAddMoneyModal(false)} className="text-zinc-400 hover:text-white font-bold text-xs">✕</button>
            </div>
            <form onSubmit={handleAddWalletMoney} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-300">{lang === 'hi' ? 'राशि (₹)' : 'Amount (₹)'}</label>
                <input 
                  type="number" 
                  min="1"
                  required
                  value={addAmountInput}
                  onChange={(e) => setAddAmountInput(e.target.value)}
                  placeholder="e.g. 500"
                  className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-xs text-white outline-none focus:border-emerald-500 font-bold"
                />
              </div>
              <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3 rounded-xl text-xs transition shadow-lg">
                {lang === 'hi' ? 'UPI से तुरंत रीचार्ज करें' : 'Proceed via UPI / Razorpay'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Tab 1: Telehealth & Directory */}
      {activeTab === 'telehealth' && (
        <div className="space-y-8">
          <div className="bg-gradient-to-r from-zinc-900 to-[#2f2f2f] border border-zinc-700 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                <PhoneCall className="w-4 h-4" /> {lang === 'hi' ? '24/7 वास्तविक MBBS डॉक्टर हेल्पलाइन' : '24/7 Real MBBS Doctor Helpline Directory'}
              </div>
              <h3 className="text-base font-black text-white">{lang === 'hi' ? 'असीमित डॉक्टर एक्सेस और हेल्पलाइन' : 'Unlimited Doctor Access & Direct Helpline'}</h3>
              <p className="text-xs text-zinc-400">{lang === 'hi' ? 'तुरंत परामर्श के लिए ये एक्सटेंशन सुरक्षित रखें।' : 'Keep these extension numbers saved for immediate offline support.'}</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <div className="bg-[#212121] px-4 py-2.5 rounded-2xl border border-zinc-700 text-center">
                <p className="text-[10px] text-zinc-400 font-bold uppercase">{lang === 'hi' ? 'मुख्य डिस्पेंसर' : 'Main Dispensary'}</p>
                <p className="text-xs font-mono font-black text-emerald-400">Ext: 4401</p>
              </div>
              <div className="bg-[#212121] px-4 py-2.5 rounded-2xl border border-zinc-700 text-center">
                <p className="text-[10px] text-zinc-400 font-bold uppercase">{lang === 'hi' ? 'इमरजेंसी डॉक्टर डेस्क' : 'Emergency Doctor Desk'}</p>
                <p className="text-xs font-mono font-black text-emerald-400">Ext: 4402</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-black text-white tracking-wide">{lang === 'hi' ? 'सत्यापित वास्तविक MBBS डॉक्टर (स्लॉट बुक करें)' : 'Verified Real MBBS Doctors (Book Slot)'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {doctors.map((doc) => (
                <div key={doc.id} className="bg-[#2f2f2f] border border-zinc-700/80 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-5 hover:border-emerald-500/50 transition">
                  <div className="flex items-center gap-4">
                    <img src={doc.image} alt={doc.name} className="w-16 h-16 rounded-2xl object-cover border border-zinc-700 shadow-inner" />
                    <div className="space-y-1">
                      <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-extrabold px-2.5 py-0.5 rounded-full">
                        {doc.availability}
                      </span>
                      <h3 className="font-black text-white text-base pt-1">{doc.name}</h3>
                      <p className="text-xs text-zinc-400 font-medium">{doc.specialization}</p>
                    </div>
                  </div>
                  <div className="bg-[#212121] p-3 rounded-2xl border border-zinc-800 text-xs flex items-center justify-between">
                    <span className="text-zinc-400 font-medium">{doc.experience}</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> {lang === 'hi' ? 'MBBS सत्यापित' : 'MBBS Verified'}
                    </span>
                  </div>
                  <button 
                    onClick={() => setSelectedDoctor(doc)}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-2xl text-xs transition shadow-md flex items-center justify-center gap-2">
                    <Calendar className="w-4 h-4" /> {lang === 'hi' ? 'समय स्लॉट चुनें और परामर्श करें' : 'Select Slot & Consult'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: AI Triage & Risk Predictor */}
      {activeTab === 'ai-triage' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Symptom Checker & Router */}
          <div className="bg-[#2f2f2f] border border-zinc-700 p-8 rounded-3xl space-y-6 shadow-2xl">
            <div className="space-y-1">
              <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider">{lang === 'hi' ? 'स्मार्ट लक्षण ट्राइएज' : 'Smart Triage & Doctor Routing'}</span>
              <h2 className="text-xl font-black text-white">{lang === 'hi' ? 'सही MBBS स्पेशलिस्ट चुनें' : 'Match with Right MBBS Specialist'}</h2>
              <p className="text-xs text-zinc-400">{lang === 'hi' ? 'अपने लक्षण दर्ज करें ताकि सिस्टम आपको सबसे योग्य वास्तविक MBBS डॉक्टर से जोड़ सके।' : 'Describe your symptoms to instantly route your case to the most appropriate real MBBS specialist.'}</p>
            </div>

            <form onSubmit={handleAiCheck} className="space-y-4">
              <textarea 
                rows="4"
                value={aiSymptoms}
                onChange={(e) => setAiSymptoms(e.target.value)}
                placeholder={lang === 'hi' ? "जैसे, पिछले 2 दिनों से हल्का बुखार और गले में खराश..." : "e.g., Mild fever, persistent cough and throat pain for 2 days..."}
                className="w-full bg-[#212121] border border-zinc-700 rounded-2xl p-4 text-xs text-white outline-none focus:border-emerald-500 font-medium"
                required
              />
              <button 
                type="submit"
                disabled={aiLoading}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3.5 rounded-2xl text-xs transition shadow-lg flex items-center justify-center gap-2">
                {aiLoading ? (lang === 'hi' ? 'विश्लेषण हो रहा है...' : 'Analyzing Symptoms...') : (lang === 'hi' ? 'AI विश्लेषण और डॉक्टर मैच' : 'Run AI Triage & Match Specialist')}
              </button>
            </form>

            {aiDiagnosis && (
              <div className="bg-[#212121] border border-emerald-500/30 p-5 rounded-2xl space-y-3 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400">{lang === 'hi' ? 'संभावित निष्कर्ष:' : 'AI Triage Result:'}</span>
                  <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-0.5 rounded-full font-bold">{aiDiagnosis.urgency}</span>
                </div>
                <h4 className="text-sm font-black text-white">{aiDiagnosis.condition}</h4>
                <p className="text-xs text-zinc-300"><strong>{lang === 'hi' ? 'सुझाए गए डॉक्टर:' : 'Matched Specialist:'}</strong> {aiDiagnosis.matchedSpecialist}</p>
                <p className="text-xs text-zinc-400"><strong>{lang === 'hi' ? 'सावधानियां:' : 'Precautions:'}</strong> {aiDiagnosis.precautions}</p>
              </div>
            )}
          </div>

          {/* New Advanced Feature: AI Health Risk Predictor */}
          <div className="bg-[#2f2f2f] border border-zinc-700 p-8 rounded-3xl space-y-6 shadow-2xl flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                <HeartPulse className="w-4 h-4" /> {lang === 'hi' ? 'AI हेल्थ रिस्क प्रेडिक्टर' : 'AI Health Risk Predictor'}
              </div>
              <h2 className="text-xl font-black text-white">{lang === 'hi' ? 'लाइफस्टाइल रिस्क एनालिसिस' : 'Lifestyle Risk Assessment Model'}</h2>
              <p className="text-xs text-zinc-400">
                {lang === 'hi' 
                  ? 'आपके हालिया वाइटल्स (ब्लड प्रेशर, शुगर, और नींद) के आधार पर पुरानी बीमारियों (जैसे डायबिटीज या हाइपरटेंशन) के शुरुआती संकेतों का अनुमान।' 
                  : 'Analyzes your past vitals and biometric logs to catch early warning signs of chronic conditions like pre-diabetes or hypertension before symptoms escalate.'}
              </p>

              <div className="bg-[#212121] border border-zinc-800 p-5 rounded-2xl space-y-3">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-zinc-400">{lang === 'hi' ? 'मेटाबॉलिक रिस्क स्कोर:' : 'Metabolic Risk Score:'}</span>
                  <span className="text-emerald-400">Low (8.2 / 100)</span>
                </div>
                <div className="w-full bg-zinc-800 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[15%]" />
                </div>
                <p className="text-[11px] text-zinc-400 pt-1">
                  {lang === 'hi' 
                    ? 'आपके वाइटल्स पूरी तरह स्वस्थ हैं। नियमित पानी पिएं और नींद पूरी रखें।' 
                    : 'Your cardiovascular and glycemic metrics are within optimal range. Maintain regular sleep hygiene.'}
                </p>
              </div>
            </div>

            <button 
              onClick={() => alert(lang === 'hi' ? 'पूर्ण हेल्थ रिस्क रिपोर्ट आपके ईमेल पर भेज दी गई है।' : 'Full predictive health risk report exported to your registered email!')}
              className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-3.5 rounded-2xl text-xs transition border border-zinc-700">
              {lang === 'hi' ? 'विस्तृत प्रेडिक्टिव रिपोर्ट डाउनलोड करें' : 'Export Full Predictive Report'}
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: Health Locker & EHR */}
      {activeTab === 'health-locker' && (
        <div className="bg-[#2f2f2f] border border-zinc-700 p-8 rounded-3xl space-y-6 shadow-2xl max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-zinc-700 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                <Lock className="w-4 h-4" /> {lang === 'hi' ? 'एन्क्रिप्टेड हेल्थ लॉकर और EHR' : 'Encrypted Health Locker & EHR'}
              </div>
              <h2 className="text-xl font-black text-white">{lang === 'hi' ? 'आपके सभी मेडिकल रिकॉर्ड्स एक जगह' : 'All Your Medical Records in One Secure Vault'}</h2>
              <p className="text-xs text-zinc-400">{lang === 'hi' ? 'पुराने प्रिस्क्रिप्शन, लैब रिपोर्ट्स और स्कैन सुरक्षित रूप से क्लाउड पर स्टोर करें।' : 'Safely store past prescriptions, lab blood reports, and vaccination certificates on encrypted cloud storage.'}</p>
            </div>
            <button 
              onClick={() => {
                const title = prompt(lang === 'hi' ? 'डॉक्टर या रिपोर्ट का नाम दर्ज करें:' : 'Enter Record Title (e.g., Blood Test Report):');
                if (title) {
                  setHealthLockerRecords([{ id: Date.now(), title, type: 'Uploaded Record', date: new Date().toISOString().split('T')[0] }, ...healthLockerRecords]);
                }
              }}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-5 py-3 rounded-2xl text-xs transition shadow-md">
              + {lang === 'hi' ? 'नया रिकॉर्ड अपलोड करें' : 'Upload New Record'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {healthLockerRecords.map(rec => (
              <div key={rec.id} className="bg-[#212121] border border-zinc-800 p-5 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center font-bold">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs">{rec.title}</h4>
                    <p className="text-[10px] text-zinc-400">{rec.type} • {rec.date}</p>
                  </div>
                </div>
                <button onClick={() => alert(lang === 'hi' ? 'रिकॉर्ड डाउनलोड हो रहा है...' : 'Downloading secure file...')} className="text-zinc-400 hover:text-emerald-400 text-xs font-bold">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Mental Health Wellness & Counseling */}
      {activeTab === 'mental-wellness' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* AI Wellness Chatbot */}
          <div className="lg:col-span-2 bg-[#2f2f2f] border border-zinc-700 p-6 rounded-3xl flex flex-col justify-between h-[500px] shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-700 pb-3">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                🧠 {lang === 'hi' ? 'मेंटल हेल्थ वेलनेस एआई चैटबॉट' : 'Mental Health Wellness AI Chatbot'}
              </div>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded-full font-bold">Confidential & 24/7</span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 py-4 pr-2">
              {mentalHealthChat.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3.5 rounded-2xl text-xs font-medium ${msg.sender === 'user' ? 'bg-emerald-600 text-white rounded-br-none' : 'bg-[#212121] text-zinc-200 border border-zinc-700 rounded-bl-none'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMentalHealthChat} className="flex gap-2 pt-3 border-t border-zinc-700">
              <input 
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={lang === 'hi' ? 'अपनी बात साझा करें...' : 'Type your feelings or concerns here...'}
                className="flex-1 bg-[#212121] border border-zinc-700 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-emerald-500"
              />
              <button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 rounded-xl text-xs font-black transition">
                {lang === 'hi' ? 'भेजें' : 'Send'}
              </button>
            </form>
          </div>

          {/* Certified Psychiatrist Booking Card */}
          <div className="bg-[#2f2f2f] border border-zinc-700 p-6 rounded-3xl flex flex-col justify-between shadow-2xl">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1594824813575-b829be60f385?auto=format&fit=crop&w=300&q=80" alt="Dr. Ananya" className="w-14 h-14 rounded-2xl object-cover border border-zinc-700" />
                <div>
                  <h4 className="font-black text-white text-sm">Dr. Ananya Sen</h4>
                  <p className="text-[11px] text-zinc-400">MBBS, MD - Psychiatry</p>
                </div>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {lang === 'hi' 
                  ? 'तनाव, चिंता या एकेडमिक प्रेशर से राहत के लिए प्रमाणित मनोचिकित्सक के साथ गोपनीय वीडियो सत्र बुक करें।' 
                  : 'Book a completely confidential 1-on-1 tele-therapy session for stress, anxiety, or burnout management.'}
              </p>
            </div>
            <button 
              onClick={() => {
                setSelectedDoctor({
                  id: 2,
                  name: "Dr. Ananya Sen",
                  specialization: "MBBS, MD - Psychiatry & Mental Wellness",
                  experience: "9 Years Experience",
                  availability: "Online Now",
                  slots: ["02:00 PM - 02:30 PM", "05:00 PM - 05:30 PM"],
                  image: "https://images.unsplash.com/photo-1594824813575-b829be60f385?auto=format&fit=crop&w=300&q=80"
                });
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3.5 rounded-xl text-xs transition shadow-md">
              {lang === 'hi' ? 'गुप्त काउंसलिंग सत्र बुक करें' : 'Book Counseling Session'}
            </button>
          </div>
        </div>
      )}

      {/* Tab 5: Live OPD Queue */}
      {activeTab === 'opd-queue' && (
        <div className="bg-[#2f2f2f] border border-zinc-700 p-8 rounded-3xl space-y-6 shadow-2xl max-w-xl mx-auto text-center">
          <div className="space-y-2">
            <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider">Campus OPD Token System</span>
            <h2 className="text-xl font-black text-white">{lang === 'hi' ? 'लाइव ओपीडी टोकन और कतार' : 'Live Digital OPD Token Queue'}</h2>
            <p className="text-xs text-zinc-400">{lang === 'hi' ? 'लंबी लाइनों से बचें। डिजिटल टोकन लें और अपनी बारी आने पर डिस्पेंसरी पहुंचें।' : 'Avoid physical waiting rooms. Generate a digital queue token and track live serving status in real-time.'}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="bg-[#212121] border border-zinc-800 p-6 rounded-2xl">
              <p className="text-xs text-zinc-400 font-bold uppercase">{lang === 'hi' ? 'वर्तमान में नंबर' : 'Currently Serving'}</p>
              <p className="text-4xl font-black text-emerald-400 pt-2 font-mono">{liveServingToken}</p>
            </div>
            <div className="bg-[#212121] border border-zinc-800 p-6 rounded-2xl">
              <p className="text-xs text-zinc-400 font-bold uppercase">{lang === 'hi' ? 'आपका टोकन नंबर' : 'Your Token'}</p>
              <p className="text-4xl font-black text-white pt-2 font-mono">{tokenGenerated ? tokenNo : '--'}</p>
            </div>
          </div>

          {!tokenGenerated ? (
            <button 
              onClick={handleGenerateToken}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 rounded-2xl text-xs transition shadow-lg">
              {lang === 'hi' ? 'डिजिटल ओपीडी टोकन जनरेट करें' : 'Generate Digital OPD Token Now'}
            </button>
          ) : (
            <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-2xl text-emerald-400 text-xs font-bold">
              {lang === 'hi' ? `सफलतापूर्वक टोकन #${tokenNo} मिल गया! जब नंबर ${tokenNo - 2} पर पहुँचे, डिस्पेंसरी के लिए निकलें।` : `Token #${tokenNo} generated successfully! Please proceed to campus dispensary when live counter hits ${tokenNo - 2}.`}
            </div>
          )}
        </div>
      )}

      {/* Tab 6: Lab Test Booking */}
      {activeTab === 'lab-tests' && (
        <div className="bg-[#2f2f2f] border border-zinc-700 p-8 rounded-3xl space-y-6 shadow-2xl max-w-3xl mx-auto">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
              <TestTube className="w-4 h-4" /> {lang === 'hi' ? 'लैब टेस्ट और हॉस्टल सैंपल कलेक्शन' : 'Lab Test Booking & Hostel Sample Collection'}
            </div>
            <h2 className="text-xl font-black text-white">{lang === 'hi' ? 'डायग्नोस्टिक टेस्ट बुक करें' : 'Book Diagnostic Tests'}</h2>
            <p className="text-xs text-zinc-400">{lang === 'hi' ? 'कैंपस नर्स आपके हॉस्टल रूम से ब्लड सैंपल कलेक्ट करेगी।' : 'Certified phlebotomist/nurse will collect blood samples directly from your hostel room.'}</p>
          </div>

          <form onSubmit={handleBookLabTest} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-300">{lang === 'hi' ? 'लैब टेस्ट चुनें:' : 'Select Diagnostic Test:'}</label>
              <select 
                value={selectedLabTest}
                onChange={(e) => setSelectedLabTest(e.target.value)}
                className="w-full bg-[#212121] border border-zinc-700 rounded-2xl p-3.5 text-xs text-white outline-none focus:border-emerald-500 font-bold"
                required>
                <option value="">{lang === 'hi' ? '-- टेस्ट चुनें --' : '-- Choose a Test --'}</option>
                {labTestsList.map(t => (
                  <option key={t.id} value={t.id}>{t.name} — ₹{t.price}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3.5 rounded-2xl text-xs transition shadow-lg">
              {lang === 'hi' ? 'वॉलेट से भुगतान करें और टेस्ट बुक करें' : 'Pay via Wallet & Schedule Sample Pickup'}
            </button>
          </form>

          <div className="space-y-3 pt-4 border-t border-zinc-700">
            <h3 className="text-sm font-black text-white">{lang === 'hi' ? 'आपके बुक किए गए टेस्ट्स' : 'Your Scheduled Lab Bookings'}</h3>
            {labBookings.map(b => (
              <div key={b.id} className="bg-[#212121] border border-zinc-800 p-4 rounded-2xl flex justify-between items-center text-xs">
                <div>
                  <strong className="text-white">{b.test}</strong>
                  <p className="text-zinc-400 text-[10px]">Date: {b.date}</p>
                </div>
                <span className="text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full">{b.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 7: Pharmacy & Wallet */}
      {activeTab === 'pharmacy' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart & Orders */}
          <div className="lg:col-span-2 bg-[#2f2f2f] border border-zinc-700 p-8 rounded-3xl space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-zinc-700 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                  <Pill className="w-4 h-4" /> {lang === 'hi' ? 'फार्मेसी ऑटो-रिफिल और कार्ट' : 'Pharmacy Cart & Auto-Refill'}
                </div>
                <h2 className="text-xl font-black text-white">{lang === 'hi' ? 'दवाइयां और प्रिस्क्रिप्शन ऑर्डर' : 'Prescription Cart & Deliveries'}</h2>
              </div>
              <div className="flex items-center gap-2 bg-[#212121] px-3.5 py-1.5 rounded-xl border border-zinc-700 text-xs font-bold">
                <span className="text-zinc-400">Auto-Refill:</span>
                <span className="text-emerald-400">{autoRefillActive ? 'ON' : 'OFF'}</span>
              </div>
            </div>

            {cartItems.length > 0 ? (
              <div className="space-y-3">
                {cartItems.map(item => (
                  <div key={item.id} className="bg-[#212121] border border-zinc-800 p-4 rounded-2xl flex justify-between items-center text-xs">
                    <div>
                      <h4 className="font-bold text-white">{item.name}</h4>
                      <p className="text-zinc-400 text-[10px]">Qty: {item.qty} units</p>
                    </div>
                    <span className="font-mono font-bold text-emerald-400">₹{item.price * item.qty}</span>
                  </div>
                ))}
                <div className="flex justify-between items-center pt-4 border-t border-zinc-700 text-sm font-black">
                  <span className="text-white">Total Amount:</span>
                  <span className="text-emerald-400 font-mono">₹{totalCartAmount}</span>
                </div>
                <button 
                  onClick={handleOrderMedicines}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3.5 rounded-2xl text-xs transition shadow-lg">
                  {lang === 'hi' ? 'वॉलेट से दवाइयां ऑर्डर करें' : 'Order Medicines via Student Wallet'}
                </button>
              </div>
            ) : (
              <div className="text-center py-8 text-zinc-400 text-xs font-medium">
                {medicineOrdered ? (lang === 'hi' ? '💊 दवाइयां सफलतापूर्वक ऑर्डर हो गईं और हॉस्टल डिलीवर हो रही हैं!' : '💊 Medicines ordered successfully and out for hostel delivery!') : (lang === 'hi' ? 'आपकी कार्ट खाली है।' : 'Your pharmacy cart is currently empty.')}
              </div>
            )}
          </div>

          {/* Wallet Balance Card */}
          <div className="bg-[#2f2f2f] border border-zinc-700 p-8 rounded-3xl space-y-6 shadow-2xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                <CreditCard className="w-4 h-4" /> {lang === 'hi' ? 'स्टार्टअप हेल्थ वॉलेट' : 'Startup Health Wallet'}
              </div>
              <h3 className="text-lg font-black text-white">{lang === 'hi' ? 'उपलब्ध बैलेंस' : 'Available Balance'}</h3>
              <div className="bg-[#212121] border border-zinc-800 p-6 rounded-2xl text-center">
                <p className="text-4xl font-black text-emerald-400 font-mono">₹{walletBalance}</p>
                <p className="text-[11px] text-zinc-400 pt-1">Instant OPD & Pharmacy Payments</p>
              </div>
            </div>

            <button 
              onClick={() => setShowAddMoneyModal(true)}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3.5 rounded-2xl text-xs transition shadow-lg">
              {lang === 'hi' ? '+ वॉलेट में पैसे जोड़ें (UPI)' : '+ Recharge Wallet via UPI'}
            </button>
          </div>
        </div>
      )}

      {/* Tab 8: Medical Leave (ML) Certificate */}
      {activeTab === 'ml' && (
        <div className="bg-[#2f2f2f] border border-zinc-700 p-8 rounded-3xl space-y-8 shadow-2xl max-w-3xl mx-auto">
          <div className="space-y-1">
            <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider">{lang === 'hi' ? 'आधिकारिक मेडिकल लीव' : 'Official Medical Leave Certificate'}</span>
            <h2 className="text-xl font-black text-white">{lang === 'hi' ? 'मेडिकल लीव आवेदन और अप्रूवल' : 'Apply & Forward Medical Leave to Dean'}</h2>
            <p className="text-xs text-zinc-400">{lang === 'hi' ? 'वास्तविक MBBS डॉक्टर के प्रिस्क्रिप्शन के आधार पर स्वतः वेरीफाइड मेडिकल लीव जनरेट करें।' : 'Generate official verified medical leave certificates approved by the campus physician and forwarded to administration.'}</p>
          </div>

          <form onSubmit={handleMlSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-300">{lang === 'hi' ? 'प्रारंभ तिथि:' : 'Start Date:'}</label>
                <input 
                  type="date"
                  value={mlForm.startDate}
                  onChange={(e) => setMlForm({ ...mlForm, startDate: e.target.value })}
                  className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-xs text-white outline-none focus:border-emerald-500 font-bold"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-300">{lang === 'hi' ? 'समाप्ति तिथि:' : 'End Date:'}</label>
                <input 
                  type="date"
                  value={mlForm.endDate}
                  onChange={(e) => setMlForm({ ...mlForm, endDate: e.target.value })}
                  className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-xs text-white outline-none focus:border-emerald-500 font-bold"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-zinc-300">{lang === 'hi' ? 'बीमारी का कारण / निदान:' : 'Reason / Medical Diagnosis:'}</label>
              <input 
                type="text"
                value={mlForm.reason}
                onChange={(e) => setMlForm({ ...mlForm, reason: e.target.value })}
                placeholder="e.g. Acute Viral Gastroenteritis"
                className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-xs text-white outline-none focus:border-emerald-500 font-bold"
                required
              />
            </div>

            <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3.5 rounded-2xl text-xs transition shadow-lg">
              {lang === 'hi' ? 'मेडिकल लीव सबमिट करें और फॉरवर्ड करें' : 'Submit & Forward to Dean/HR'}
            </button>
          </form>

          {mlSubmitted && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-2xl text-emerald-400 text-xs font-bold flex items-center justify-between">
              <span>{lang === 'hi' ? '✅ मेडिकल लीव सफलतापूर्वक सबमिट हो गई!' : '✅ Medical leave certificate successfully generated and forwarded!'}</span>
              <button onClick={handleDownloadCertificate} className="bg-emerald-500 text-black px-3 py-1.5 rounded-xl text-[10px] font-black flex items-center gap-1">
                <Download className="w-3 h-3" /> Download PDF
              </button>
            </div>
          )}

          <div className="space-y-3 pt-4 border-t border-zinc-700">
            <h3 className="text-sm font-black text-white">{lang === 'hi' ? 'पिछले मेडिकल लीव आवेदन' : 'Previous Leave Applications'}</h3>
            {mlList.map(item => (
              <div key={item.id} className="bg-[#212121] border border-zinc-800 p-4 rounded-2xl flex justify-between items-center text-xs">
                <div>
                  <strong className="text-white">{item.reason}</strong>
                  <p className="text-zinc-400 text-[10px]">{item.from} to {item.to}</p>
                </div>
                <span className="text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full">{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}