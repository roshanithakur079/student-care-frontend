import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, Truck, ShieldCheck, Star, ShoppingCart, CheckCircle, 
  X, MapPin, Search, Plus, Minus, Trash2, Clock, Tag, RefreshCcw, 
  AlertCircle, Heart, Eye, ArrowUpDown, CreditCard, Check, Sparkles,
  Share2, BookOpen, Brain, Users, UploadCloud, Calendar, Globe, Leaf, Cpu, Award
} from 'lucide-react';

export default function CampusStore() {
  // 1. State Persistence via localStorage
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('campus_store_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const savedWishlist = localStorage.getItem('campus_store_wishlist');
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch (e) {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const savedOrders = localStorage.getItem('campus_store_orders');
      return savedOrders ? JSON.parse(savedOrders) : [];
    } catch (e) {
      return [];
    }
  });

  // BrainCoins & Gamification State
  const [brainCoins, setBrainCoins] = useState(() => {
    try {
      const savedCoins = localStorage.getItem('campus_store_coins');
      return savedCoins ? parseInt(savedCoins, 10) : 150; // Starter bonus
    } catch (e) {
      return 150;
    }
  });

  const [quizModal, setQuizModal] = useState(false);
  const [currentQuizQuestion, setCurrentQuizQuestion] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // Feature 1: P2P Rental & Borrow State
  const [rentalModal, setRentalModal] = useState(false);
  const [rentals, setRentals] = useState(() => {
    try {
      const savedRentals = localStorage.getItem('campus_store_rentals');
      return savedRentals ? JSON.parse(savedRentals) : [
        { id: 101, title: "Casio FX-991EX Scientific Calculator", owner: "Rahul Sharma (Final Year)", pricePerWeek: 45, duration: "2 Weeks", category: "Lab Essentials", status: "Available" },
        { id: 102, title: "Engineering Drawing Drafting Board & T-Square", owner: "Aman Verma (3rd Year)", pricePerWeek: 80, duration: "1 Month", category: "Lab Gear", status: "Available" },
        { id: 103, title: "Chemistry Lab Coat (Size L) + Safety Goggles", owner: "Priya Singh (2nd Year)", pricePerWeek: 30, duration: "Semester", category: "Lab Gear", status: "Available" }
      ];
    } catch (e) {
      return [];
    }
  });

  // Feature 2: AI Syllabus Auto-Buy State
  const [syllabusModal, setSyllabusModal] = useState(false);
  const [uploadedSyllabusName, setUploadedSyllabusName] = useState("");
  const [isAnalyzingSyllabus, setIsAnalyzingSyllabus] = useState(false);
  const [syllabusBundle, setSyllabusBundle] = useState(null);

  // Feature 3: Autonomous Campus Drone & Rover Delivery Drop-Zones State
  const [deliveryMode, setDeliveryMode] = useState("rover"); // rover, drone, express, lecture_end, library_desk
  const [lectureEndTime, setLectureEndTime] = useState("16:30");
  const [libraryDeskNumber, setLibraryDeskNumber] = useState("");
  const [roverPin, setRoverPin] = useState("Quadrangle-Bench-4");

  // NEW FEATURE 1: Global Cross-Border Barter & Ledger State
  const [crossBorderModal, setCrossBorderModal] = useState(false);
  const [barterItems, setBarterItems] = useState([
    { id: 'b1', title: "MIT Official CS Textbooks Bundle + US Adapter Kit", origin: "Boston, US", priceUSD: 120, currency: "USD/USDC", status: "Available for Barter/Resale" },
    { id: 'b2', title: "Oxford Economics Hardbacks + European Power Hub", origin: "London, UK", priceEUR: 95, currency: "EUR/Crypto", status: "Available" }
  ]);
  const [selectedCurrency, setSelectedCurrency] = useState("INR");

  // NEW FEATURE 3: AI Study Group & Split-Payment Commerce Syndication State
  const [studyGroupModal, setStudyGroupModal] = useState(false);
  const [groupProjectName, setGroupProjectName] = useState("Global Quantum Hackathon Kit");
  const [groupMembersCount, setGroupMembersCount] = useState(4);
  const [splitCartGenerated, setSplitCartGenerated] = useState(false);

  // NEW FEATURE 4: Peer-to-Peer Micro-Gig Escrow (Skill-for-Gear) State
  const [skillGearModal, setSkillGearModal] = useState(false);
  const [skillEscrows, setSkillEscrows] = useState([
    { id: 'sg1', gear: "iPad Pro 11-inch (M1) + Apple Pencil", owner: "Vikram (Senior)", task: "Complete 3 React & Tailwind UI Dashboards", status: "Escrow Active (Locked)" }
  ]);
  const [proposedTask, setProposedTask] = useState("");

  // NEW FEATURE 5: Carbon-Credit & Sustainability ESG Tracker State
  const [esgModal, setEsgModal] = useState(false);
  const [savedCarbonKg, setSavedCarbonKg] = useState(24.5);
  const [greenScore, setGreenScore] = useState(92);

  // Feature 5: Hostel Group-Buy / Bulk Pool State
  const [groupPoolModal, setGroupPoolModal] = useState(false);
  const [groupPools, setGroupPools] = useState([
    { id: 201, name: "Block A Winter Hoodie Bulk Drop", targetCount: 5, currentCount: 3, price: 699, originalPrice: 899, item: "StudentCare Official Heavyweight Hoodie" },
    { id: 202, name: "Hostel Room LED Desk Lamp 5-Pack Deal", targetCount: 4, currentCount: 2, price: 599, originalPrice: 799, item: "Dorm Room LED Desk Lamp" }
  ]);

  // UI Modals & Filters
  const [checkoutModal, setCheckoutModal] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [trackingModal, setTrackingModal] = useState(false);
  const [ordersModal, setOrdersModal] = useState(false);
  const [wishlistModal, setWishlistModal] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  
  // Checkout Form State
  const [hostelAddress, setHostelAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [appliedCouponName, setAppliedCouponName] = useState("");

  // Toast Notification State
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: "", type: "success" });
    }, 3000);
  };

  useEffect(() => {
    try { localStorage.setItem('campus_store_cart', JSON.stringify(cart)); } catch (e) {}
  }, [cart]);

  useEffect(() => {
    try { localStorage.setItem('campus_store_wishlist', JSON.stringify(wishlist)); } catch (e) {}
  }, [wishlist]);

  useEffect(() => {
    try { localStorage.setItem('campus_store_orders', JSON.stringify(orders)); } catch (e) {}
  }, [orders]);

  useEffect(() => {
    try { localStorage.setItem('campus_store_coins', brainCoins.toString()); } catch (e) {}
  }, [brainCoins]);

  useEffect(() => {
    try { localStorage.setItem('campus_store_rentals', JSON.stringify(rentals)); } catch (e) {}
  }, [rentals]);

  const quizQuestions = [
    { question: "If X is a random variable with mean 10 and variance 4, what is E(X²)?", options: ["100", "104", "108", "96"], correct: 1 },
    { question: "Which calculator model is universally approved for university mid-sems and engineering boards?", options: ["Casio FX-991ES Plus", "Casio Basic 82", "Texas Instruments Graphic", "Scientific Pro X"], correct: 0 },
    { question: "What is the standard GSM fabric rating for a winter heavyweight campus hoodie?", options: ["120 GSM", "180 GSM", "320 GSM", "500 GSM"], correct: 2 }
  ];

  const handleQuizAnswer = (index) => {
    setQuizAnswered(true);
    if (index === quizQuestions[currentQuizQuestion].correct) {
      setQuizScore(prev => prev + 1);
      showToast("Correct Answer! +50 BrainCoins earned 🧠", "success");
      setBrainCoins(prev => prev + 50);
    } else {
      showToast("Incorrect answer! Better luck next time.", "error");
    }

    setTimeout(() => {
      if (currentQuizQuestion < quizQuestions.length - 1) {
        setCurrentQuizQuestion(prev => prev + 1);
        setQuizAnswered(false);
      } else {
        setQuizModal(false);
        setCurrentQuizQuestion(0);
        setQuizAnswered(false);
        setQuizScore(0);
      }
    }, 1500);
  };

  const handleSyllabusUploadSim = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadedSyllabusName(file.name);
    setIsAnalyzingSyllabus(true);

    setTimeout(() => {
      setIsAnalyzingSyllabus(false);
      setSyllabusBundle({
        title: "Detected: B.Tech 3rd Sem Electronics & CS Core Pack",
        items: [
          { name: "Digital Logic Design Textbook", price: 549 },
          { name: "Breadboard & Electronic Components Kit", price: 399 },
          { name: "University Branded Spiral Notebooks (Pack of 4)", price: 299 }
        ],
        totalPrice: 1247
      });
      // ESG Sustainability Bonus reward calculation
      setSavedCarbonKg(prev => prev + 4.2);
      showToast("AI successfully generated your semester bundle & saved +4.2kg Carbon! 🌱");
    }, 2000);
  };

  const addSyllabusBundleToCart = () => {
    if (!syllabusBundle) return;
    syllabusBundle.items.forEach(item => {
      addToCart({
        id: Math.floor(Math.random() * 10000),
        name: item.name,
        price: item.price,
        formattedPrice: `₹${item.price}`,
        rating: 4.8,
        category: "Stationery",
        image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=400&q=80",
        badge: "AI Syllabus Pack",
        stock: 20,
        description: "Auto-detected essential material directly mapped from your uploaded syllabus PDF."
      });
    });
    setSyllabusModal(false);
    showToast("Full Semester Pack added to cart!");
  };

  const products = [
    {
      id: 1,
      name: "StudentCare Official Heavyweight Hoodie",
      price: 899,
      formattedPrice: "₹899",
      rating: 4.9,
      category: "Merch",
      image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80",
      badge: "Best Seller",
      stock: 12,
      description: "320 GSM Biowashed fleece cotton hoodie custom-built for chilly lecture halls and late-night library sessions."
    },
    {
      id: 2,
      name: "Scientific Calculator (Casio FX-991ES Plus)",
      price: 1249,
      formattedPrice: "₹1,249",
      rating: 4.8,
      category: "Lab Essentials",
      image: "https://images.unsplash.com/photo-1594980598771-4a0342b03d6d?auto=format&fit=crop&w=400&q=80",
      badge: "Exam Essential",
      stock: 8,
      description: "Approved for all mid-sems and end-term examinations. Non-programmable 417 functions calculator."
    },
    {
      id: 3,
      name: "Complete Engineering Lab Coat & Safety Kit",
      price: 499,
      formattedPrice: "₹499",
      rating: 4.7,
      category: "Lab Gear",
      image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=400&q=80",
      badge: "100% Cotton",
      stock: 15,
      description: "Durable chemical-resistant cotton lab coat with safety glasses and ID loop designed as per university specs."
    },
    {
      id: 4,
      name: "Ergonomic Laptop Stand & Desk Organizer",
      price: 699,
      formattedPrice: "₹699",
      rating: 4.9,
      category: "Hostel Utility",
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=400&q=80",
      badge: "Zero Delivery Fee",
      stock: 10,
      description: "Foldable aluminum alloy adjustable height laptop stand for correct posture during overnight coding sprints."
    },
    {
      id: 5,
      name: "University Branded Spiral Notebooks (Pack of 4)",
      price: 299,
      formattedPrice: "₹299",
      rating: 4.6,
      category: "Stationery",
      image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=400&q=80",
      badge: "Eco-Friendly",
      stock: 25,
      description: "200 pages each, 80 GSM bleed-resistant natural shade paper with robust hard bound covers."
    },
    {
      id: 6,
      name: "Dorm Room LED Desk Lamp with USB Charging",
      price: 799,
      formattedPrice: "₹799",
      rating: 4.8,
      category: "Hostel Utility",
      image: "https://images.unsplash.com/photo-1534349762230-e8cadf42cf5d?auto=format&fit=crop&w=400&q=80",
      badge: "Popular",
      stock: 6,
      description: "Touch control 3-level brightness eye-protection desk lamp with built-in mobile charging port."
    }
  ];

  const categories = ["All", "Merch", "Lab Essentials", "Lab Gear", "Hostel Utility", "Stationery"];

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    const currentQty = existing ? existing.quantity : 0;
    
    if (currentQty + 1 > product.stock) {
      showToast(`Only ${product.stock} units available in stock!`, "error");
      return;
    }

    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    // Increment sustainability metrics
    setSavedCarbonKg(prev => +(prev + 1.5).toFixed(1));
    showToast(`Added ${product.name} to cart! (+1.5kg CO2 offset recorded)`);
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.some(item => item.id === product.id);
    if (exists) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
      showToast("Removed from wishlist", "error");
    } else {
      setWishlist([...wishlist, product]);
      showToast("Saved to your Wishlist!");
    }
  };

  const updateQuantity = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        const originalProduct = products.find(p => p.id === id);
        
        if (delta > 0 && originalProduct && newQty > originalProduct.stock) {
          showToast(`Stock limit reached (${originalProduct.stock} max)`, "error");
          return item;
        }
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
    showToast("Item removed from cart", "error");
  };

  const clearCart = () => {
    setCart([]);
    setDiscount(0);
    setAppliedCouponName("");
    showToast("Cart cleared successfully", "error");
  };

  const applyCoupon = (e) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === "CAMPUS10") {
      setDiscount(0.10);
      setAppliedCouponName("CAMPUS10 (10% OFF)");
      showToast("Coupon applied successfully!");
    } else if (code === "FREESHIP") {
      setDiscount(0.05);
      setAppliedCouponName("FREESHIP (5% OFF)");
      showToast("Coupon applied successfully!");
    } else if (code === "BRAINCOINS" && brainCoins >= 100) {
      setBrainCoins(prev => prev - 100);
      setDiscount(0.20);
      setAppliedCouponName("BRAINCOINS (20% OFF)");
      showToast("Redeemed 100 BrainCoins for 20% discount!");
    } else {
      showToast("Invalid coupon code! Try CAMPUS10 or BRAINCOINS", "error");
    }
  };

  const getSubtotal = () => cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const getTotalAmount = () => Math.round(getSubtotal() - (getSubtotal() * discount));

  // Filtering & Sorting
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === "low-high") return a.price - b.price;
    if (sortBy === "high-low") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    
    setOrderPlaced(true);
    setTimeout(() => {
      const newOrder = {
        id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
        items: [...cart],
        totalAmount: getTotalAmount(),
        address: hostelAddress,
        deliveryMode: deliveryMode,
        roverPin: deliveryMode === 'rover' ? roverPin : null,
        lectureEndTime: deliveryMode === 'lecture_end' ? lectureEndTime : null,
        libraryDesk: deliveryMode === 'library_desk' ? libraryDeskNumber : null,
        paymentMethod: paymentMethod,
        status: "Autonomous Rover Dispatched 🤖"
      };

      setOrders([newOrder, ...orders]);
      setOrderPlaced(false);
      setCheckoutModal(false);
      setCart([]);
      setHostelAddress("");
      setDiscount(0);
      setAppliedCouponName("");
      setTrackingModal(true);
      showToast("Order placed & Autonomous Rover route mapped successfully!");
    }, 1500);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#18181b] text-zinc-100 p-4 md:p-10 space-y-8 font-sans selection:bg-amber-500 selection:text-black">
      
      {/* Toast Notification Floating Banner */}
      {toast.show && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl border text-xs font-bold transition-all animate-bounce ${
          toast.type === 'error' 
            ? 'bg-rose-950/90 border-rose-500/50 text-rose-200' 
            : 'bg-zinc-900/95 border-amber-500/50 text-amber-300 backdrop-blur-md'
        }`}>
          {toast.type === 'error' ? <AlertCircle className="w-4 h-4 text-rose-400" /> : <CheckCircle className="w-4 h-4 text-amber-400" />}
          {toast.message}
        </div>
      )}

      {/* Startup Header Banner */}
      <header className="bg-gradient-to-br from-[#27272a] to-[#1f1f23] border border-zinc-800 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-3 z-10">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full text-amber-400 text-xs font-bold">
              <Sparkles className="w-4 h-4 animate-spin" /> Global Decentralized Student Utility & Super-App
            </div>
            {/* Gamification Coins Badge */}
            <button 
              onClick={() => setQuizModal(true)}
              className="inline-flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/30 px-3.5 py-1.5 rounded-full text-indigo-300 text-xs font-bold hover:bg-indigo-500/20 transition cursor-pointer">
              <Brain className="w-4 h-4 text-indigo-400" />
              <span>{brainCoins} BrainCoins</span>
              <span className="text-[10px] bg-indigo-500/30 px-1.5 py-0.5 rounded text-white ml-1">Earn 🧠</span>
            </button>
          </div>

          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            Cross-Border Barter, AI Study Kits & <span className="text-amber-400 underline decoration-amber-500/40">Autonomous Rovers</span>
          </h1>
          <p className="text-zinc-400 text-xs md:text-sm max-w-2xl font-medium leading-relaxed">
            The world's first EdTech, FinTech & Commerce super-app featuring autonomous geo-fenced delivery, P2P micro-gig escrows, and global circular ESG tracking.
          </p>

          {/* Revolutionary Feature Action Buttons Toolbar */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button 
              onClick={() => setCrossBorderModal(true)}
              className="bg-zinc-800/90 hover:bg-zinc-700 text-blue-300 border border-blue-500/30 px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-blue-400" /> Global Barter Ledger
            </button>
            <button 
              onClick={() => setRentalModal(true)}
              className="bg-zinc-800/90 hover:bg-zinc-700 text-amber-300 border border-amber-500/30 px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5">
              <Share2 className="w-3.5 h-3.5 text-amber-400" /> Senior Rental & Borrow
            </button>
            <button 
              onClick={() => setSyllabusModal(true)}
              className="bg-zinc-800/90 hover:bg-zinc-700 text-emerald-300 border border-emerald-500/30 px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5">
              <UploadCloud className="w-3.5 h-3.5 text-emerald-400" /> AI Syllabus Auto-Buy
            </button>
            <button 
              onClick={() => setStudyGroupModal(true)}
              className="bg-zinc-800/90 hover:bg-zinc-700 text-violet-300 border border-violet-500/30 px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-violet-400" /> Study-Buddy Split Cart
            </button>
            <button 
              onClick={() => setSkillGearModal(true)}
              className="bg-zinc-800/90 hover:bg-zinc-700 text-pink-300 border border-pink-500/30 px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-pink-400" /> Skill-for-Gear Escrow
            </button>
            <button 
              onClick={() => setEsgModal(true)}
              className="bg-zinc-800/90 hover:bg-zinc-700 text-emerald-400 border border-emerald-500/30 px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5">
              <Leaf className="w-3.5 h-3.5 text-emerald-400" /> ESG Carbon Tracker
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto z-10 shrink-0">
          <button 
            onClick={() => setWishlistModal(true)}
            className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold p-4 rounded-2xl text-xs transition shadow-xl flex items-center justify-center gap-2 border border-zinc-700/80 relative"
            title="Wishlist">
            <Heart className="w-4 h-4 text-rose-400" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#18181b]">
                {wishlist.length}
              </span>
            )}
          </button>

          <button 
            onClick={() => setOrdersModal(true)}
            className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold px-4 py-4 rounded-2xl text-xs transition shadow-xl flex items-center gap-2 border border-zinc-700/80 shrink-0">
            <Clock className="w-4 h-4 text-amber-400" />
            <span>Orders ({orders.length})</span>
          </button>

          <button 
            onClick={() => setCheckoutModal(true)}
            className="bg-amber-600 hover:bg-amber-500 text-white font-black px-6 py-4 rounded-2xl text-xs transition shadow-xl shadow-amber-600/20 flex items-center gap-3 border border-amber-500/50 shrink-0 flex-1 md:flex-none justify-center">
            <ShoppingCart className="w-5 h-5" />
            <div className="text-left">
              <p className="text-[10px] uppercase tracking-wider text-amber-200">Hostel Cart</p>
              <p className="text-sm font-black">{totalCartCount} Items</p>
            </div>
          </button>
        </div>
      </header>

      {/* Filters, Search & Sorting Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition border ${
                selectedCategory === cat 
                  ? 'bg-amber-500 border-amber-400 text-black shadow-lg shadow-amber-500/10' 
                  : 'bg-[#27272a] border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text"
              placeholder="Search store inventory..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#27272a] border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-500 font-medium"
            />
          </div>

          <div className="relative shrink-0">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#27272a] border border-zinc-800 text-zinc-300 font-bold px-3.5 py-2.5 rounded-xl text-xs outline-none focus:border-amber-500 cursor-pointer appearance-none pr-8"
            >
              <option value="default">Sort By</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
            <ArrowUpDown className="w-3.5 h-3.5 text-zinc-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black text-white tracking-wide flex items-center gap-2">
            {selectedCategory === "All" ? "Featured Campus & Global Essentials" : selectedCategory}
          </h2>
          <span className="text-xs text-zinc-400 font-bold">{filteredProducts.length} items available</span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-[#27272a] border border-zinc-800 rounded-3xl p-12 text-center space-y-4">
            <ShoppingBag className="w-10 h-10 text-zinc-500 mx-auto" />
            <div className="space-y-1">
              <h3 className="text-white font-black text-base">No items found</h3>
              <p className="text-xs text-zinc-400">Try adjusting your search terms or filter selection.</p>
            </div>
            <button 
              onClick={() => { setSelectedCategory("All"); setSearchQuery(""); setSortBy("default"); }}
              className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-md">
              <RefreshCcw className="w-4 h-4" /> Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {filteredProducts.map((item) => {
              const inCart = cart.find(c => c.id === item.id);
              const isWishlisted = wishlist.some(w => w.id === item.id);

              return (
                <div key={item.id} className="bg-[#27272a] border border-zinc-800/80 rounded-3xl p-5 shadow-xl flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition group">
                  
                  {/* Product Image Area */}
                  <div className="relative overflow-hidden rounded-2xl h-48 bg-[#18181b] border border-zinc-800">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition duration-300" />
                    
                    <span className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-amber-400 text-[10px] font-extrabold px-2.5 py-1 rounded-full border border-zinc-800">
                      {item.badge}
                    </span>

                    {/* Quick Action Overlay Buttons */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2">
                      <button 
                        onClick={() => toggleWishlist(item)}
                        className={`p-2 rounded-xl backdrop-blur-md transition shadow-md border ${
                          isWishlisted 
                            ? 'bg-rose-500/20 border-rose-500/50 text-rose-400' 
                            : 'bg-black/60 border-zinc-800 text-zinc-300 hover:text-white'
                        }`}>
                        <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-rose-400' : ''}`} />
                      </button>
                      <button 
                        onClick={() => setQuickViewProduct(item)}
                        className="p-2 rounded-xl bg-black/60 backdrop-blur-md border border-zinc-800 text-zinc-300 hover:text-white transition shadow-md">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="absolute bottom-3 right-3 bg-zinc-900/80 backdrop-blur-md text-zinc-300 text-[10px] font-bold px-2 py-0.5 rounded-md">
                      Stock: {item.stock}
                    </span>
                  </div>

                  {/* Product Info */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-amber-400 font-bold">{item.category}</span>
                      <span className="flex items-center gap-1 text-zinc-300 font-bold"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {item.rating}</span>
                    </div>
                    <h3 className="font-black text-white text-sm leading-snug line-clamp-1">{item.name}</h3>
                    <p className="text-base font-black text-emerald-400">{item.formattedPrice}</p>
                  </div>

                  {/* Add to Cart Button */}
                  <button 
                    onClick={() => addToCart(item)}
                    className={`w-full font-bold py-2.5 rounded-xl text-xs transition shadow-md flex items-center justify-center gap-2 ${
                      inCart 
                        ? 'bg-zinc-800 text-amber-400 border border-amber-500/20 hover:bg-zinc-700' 
                        : 'bg-amber-600 hover:bg-amber-500 text-white'
                    }`}>
                    {inCart ? <><CheckCircle className="w-4 h-4" /> Added ({inCart.quantity})</> : <><ShoppingCart className="w-4 h-4" /> Add to Cart</>}
                  </button>

                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* --- NEW FEATURE MODALS --- */}

      {/* 1. Cross-Border Barter & Ledger Modal */}
      {crossBorderModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#27272a] border border-zinc-800 rounded-3xl w-full max-w-2xl p-6 space-y-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <button onClick={() => setCrossBorderModal(false)} className="absolute top-6 right-6 text-zinc-400 hover:text-white p-2">
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full text-blue-400 text-xs font-bold">
                <Globe className="w-4 h-4" /> Feature 1: Global Academic Barter & Ledger
              </div>
              <h2 className="text-xl font-black text-white">Cross-Border Study Abroad Resale</h2>
              <p className="text-xs text-zinc-400">Exchange or sell books and electronics in crypto, stablecoins, or global currencies when moving across international campuses.</p>
            </div>
            
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {barterItems.map(b => (
                <div key={b.id} className="bg-[#18181b] border border-zinc-800 p-4 rounded-2xl flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-white">{b.title}</p>
                    <p className="text-xs text-zinc-400 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-blue-400" /> Origin: {b.origin}</p>
                  </div>
                  <div className="text-right space-y-2">
                    <p className="text-xs font-bold text-emerald-400">{b.priceUSD ? `$${b.priceUSD} USD / USDC` : `€${b.priceEUR} EUR`}</p>
                    <button onClick={() => showToast("Barter proposal & AI Customs route map generated!")} className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-3 py-1.5 rounded-xl text-xs transition">
                      Initiate Barter / Buy
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-blue-500/5 border border-blue-500/20 p-4 rounded-2xl text-xs text-blue-300 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0" />
              <span>AI automatically calculates global shipping customs, university logistics routes, and escrow smart contracts.</span>
            </div>
          </div>
        </div>
      )}

      {/* 3. AI Study Group & Split-Payment Commerce Syndication Modal */}
      {studyGroupModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#27272a] border border-zinc-800 rounded-3xl w-full max-w-xl p-6 space-y-6 shadow-2xl relative">
            <button onClick={() => setStudyGroupModal(false)} className="absolute top-6 right-6 text-zinc-400 hover:text-white p-2">
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 px-3 py-1 rounded-full text-violet-400 text-xs font-bold">
                <Users className="w-4 h-4" /> Feature 3: Study-Buddy Split Commerce
              </div>
              <h2 className="text-xl font-black text-white">Collaborative Project Kit Purchasing</h2>
              <p className="text-xs text-zinc-400">Global hackathon & research groups split project requirements into synchronized multi-country deliveries.</p>
            </div>

            <div className="bg-[#18181b] border border-zinc-800 p-4 rounded-2xl space-y-3">
              <p className="text-xs font-bold text-zinc-300">Active Group Project: <span className="text-violet-400">{groupProjectName}</span> ({groupMembersCount} Members across 4 countries)</p>
              {splitCartGenerated ? (
                <div className="space-y-2 border-t border-zinc-800 pt-3">
                  <p className="text-xs font-bold text-emerald-400"><CheckCircle className="w-4 h-4 inline mr-1" /> Split-Payment Global Cart Generated!</p>
                  <ul className="text-xs text-zinc-400 space-y-1 list-disc list-inside">
                    <li>Member 1 (US): Sensor Board ($45)</li>
                    <li>Member 2 (India): Soldering & Wire Kit (₹899)</li>
                    <li>Member 3 (Germany): Microcontroller Hub (€35)</li>
                  </ul>
                  <button onClick={() => { setSplitCartGenerated(false); showToast("Synchronized Global Delivery dispatched!"); setStudyGroupModal(false); }} className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-2.5 rounded-xl text-xs transition mt-2">
                    Pay My Share & Confirm Global Sync
                  </button>
                </div>
              ) : (
                <button onClick={() => setSplitCartGenerated(true)} className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-2.5 rounded-xl text-xs transition">
                  AI Generate Split-Payment Cart
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4. Peer-to-Peer Micro-Gig Escrow (Skill-for-Gear) Modal */}
      {skillGearModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#27272a] border border-zinc-800 rounded-3xl w-full max-w-xl p-6 space-y-6 shadow-2xl relative">
            <button onClick={() => setSkillGearModal(false)} className="absolute top-6 right-6 text-zinc-400 hover:text-white p-2">
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-pink-500/10 border border-pink-500/20 px-3 py-1 rounded-full text-pink-400 text-xs font-bold">
                <Cpu className="w-4 h-4" /> Feature 4: Skill-for-Gear Escrow Marketplace
              </div>
              <h2 className="text-xl font-black text-white">Barter Your Skills for Expensive Tech Gear</h2>
              <p className="text-xs text-zinc-400">Complete coding assignments or graphic design projects for seniors in exchange for premium hardware use via smart contract escrow.</p>
            </div>

            <div className="space-y-3">
              {skillEscrows.map(s => (
                <div key={s.id} className="bg-[#18181b] border border-zinc-800 p-4 rounded-2xl space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-bold text-white">{s.gear}</p>
                      <p className="text-xs text-zinc-400">Owner: {s.owner}</p>
                    </div>
                    <span className="bg-pink-500/20 text-pink-300 text-[10px] font-bold px-2.5 py-1 rounded-full border border-pink-500/30">{s.status}</span>
                  </div>
                  <p className="text-xs text-zinc-300 bg-zinc-900 p-2.5 rounded-xl border border-zinc-800">Task Required: {s.task}</p>
                </div>
              ))}

              <div className="space-y-2 pt-2">
                <input 
                  type="text" 
                  placeholder="Propose a skill task (e.g. Build UI for senior's startup)..." 
                  value={proposedTask} 
                  onChange={(e) => setProposedTask(e.target.value)}
                  className="w-full bg-[#18181b] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-pink-500" 
                />
                <button onClick={() => { if(!proposedTask) return; showToast("Micro-gig smart contract escrow initiated!"); setProposedTask(""); }} className="w-full bg-pink-600 hover:bg-pink-500 text-white font-bold py-2.5 rounded-xl text-xs transition">
                  Lock Smart Contract Escrow
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Carbon-Credit & Sustainability Ledger Modal */}
      {esgModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#27272a] border border-zinc-800 rounded-3xl w-full max-w-md p-6 space-y-6 shadow-2xl relative text-center">
            <button onClick={() => setEsgModal(false)} className="absolute top-6 right-6 text-zinc-400 hover:text-white p-2">
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full text-emerald-400 text-xs font-bold mx-auto">
                <Leaf className="w-4 h-4" /> Feature 5: Campus Circular Economy ESG Tracker
              </div>
              <h2 className="text-xl font-black text-white">Your Net-Zero Green Impact Resume</h2>
              <p className="text-xs text-zinc-400">Universities use these verified ESG metrics for your global green transcript & brand sponsorships.</p>
            </div>

            <div className="grid grid-cols-2 gap-4 py-2">
              <div className="bg-[#18181b] border border-zinc-800 p-4 rounded-2xl space-y-1">
                <p className="text-2xl font-black text-emerald-400">{savedCarbonKg} kg</p>
                <p className="text-xs text-zinc-400 font-bold">CO2 Footprint Saved</p>
              </div>
              <div className="bg-[#18181b] border border-zinc-800 p-4 rounded-2xl space-y-1">
                <p className="text-2xl font-black text-amber-400">{greenScore}/100</p>
                <p className="text-xs text-zinc-400 font-bold">Global Green Score</p>
              </div>
            </div>

            <button onClick={() => showToast("ESG transcript metrics synced with University Registrar!")} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-xs transition flex items-center justify-center gap-2">
              <Award className="w-4 h-4" /> Export Verified Green Resume Badge
            </button>
          </div>
        </div>
      )}

      {/* --- EXISTING FEATURE MODALS --- */}

      {/* Quiz Modal */}
      {quizModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#27272a] border border-zinc-800 rounded-3xl w-full max-w-md p-6 space-y-6 shadow-2xl relative">
            <button onClick={() => setQuizModal(false)} className="absolute top-6 right-6 text-zinc-400 hover:text-white p-2">
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-400 text-xs font-bold">
                <Brain className="w-4 h-4" /> Daily BrainCoin Trivia ({currentQuizQuestion + 1}/3)
              </div>
              <h2 className="text-base font-black text-white">{quizQuestions[currentQuizQuestion].question}</h2>
            </div>
            <div className="space-y-2.5">
              {quizQuestions[currentQuizQuestion].options.map((opt, idx) => (
                <button
                  key={idx}
                  disabled={quizAnswered}
                  onClick={() => handleQuizAnswer(idx)}
                  className="w-full bg-[#18181b] hover:bg-zinc-800 border border-zinc-800 hover:border-indigo-500/50 p-3.5 rounded-2xl text-xs font-bold text-left text-zinc-200 transition"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Senior Rental Modal */}
      {rentalModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#27272a] border border-zinc-800 rounded-3xl w-full max-w-xl p-6 space-y-6 shadow-2xl relative">
            <button onClick={() => setRentalModal(false)} className="absolute top-6 right-6 text-zinc-400 hover:text-white p-2">
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full text-amber-400 text-xs font-bold">
                <Share2 className="w-4 h-4" /> Senior P2P Rental & Borrow Ledger
              </div>
              <h2 className="text-xl font-black text-white">Borrow Lab Gear & Calculators from Seniors</h2>
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {rentals.map(r => (
                <div key={r.id} className="bg-[#18181b] border border-zinc-800 p-4 rounded-2xl flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-white">{r.title}</p>
                    <p className="text-xs text-zinc-400">Owner: {r.owner} • {r.duration}</p>
                  </div>
                  <div className="text-right space-y-2">
                    <p className="text-xs font-bold text-amber-400">₹{r.pricePerWeek}/week</p>
                    <button onClick={() => { showToast(`Successfully rented ${r.title}!`); setRentalModal(false); }} className="bg-amber-600 hover:bg-amber-500 text-white font-bold px-3 py-1.5 rounded-xl text-xs transition">
                      Rent Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* AI Syllabus Upload Modal */}
      {syllabusModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#27272a] border border-zinc-800 rounded-3xl w-full max-w-lg p-6 space-y-6 shadow-2xl relative">
            <button onClick={() => setSyllabusModal(false)} className="absolute top-6 right-6 text-zinc-400 hover:text-white p-2">
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full text-emerald-400 text-xs font-bold">
                <UploadCloud className="w-4 h-4" /> AI Syllabus Auto-Buy
              </div>
              <h2 className="text-xl font-black text-white">Upload Syllabus PDF to Auto-Cart Bundle</h2>
            </div>

            {!syllabusBundle ? (
              <div className="border-2 border-dashed border-zinc-700 hover:border-emerald-500/50 rounded-3xl p-8 text-center space-y-4 transition">
                <UploadCloud className="w-10 h-10 text-emerald-400 mx-auto animate-pulse" />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-white">Drop your university syllabus PDF here</p>
                  <p className="text-xs text-zinc-400">AI will instantly scan and map all required textbooks & lab kits</p>
                </div>
                <label className="inline-block bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer transition shadow-md">
                  Browse PDF File
                  <input type="file" accept=".pdf" onChange={handleSyllabusUploadSim} className="hidden" />
                </label>
                {isAnalyzingSyllabus && <p className="text-xs text-emerald-400 font-bold animate-bounce pt-2">AI Analyzing curriculum requirements...</p>}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-[#18181b] border border-zinc-800 p-4 rounded-2xl space-y-3">
                  <p className="text-xs font-bold text-emerald-400">{syllabusBundle.title}</p>
                  <div className="space-y-2">
                    {syllabusBundle.items.map((i, idx) => (
                      <div key={idx} className="flex justify-between text-xs text-zinc-300 border-b border-zinc-800 pb-1.5">
                        <span>{i.name}</span>
                        <span className="font-bold text-white">₹{i.price}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between font-black text-sm text-white pt-1">
                    <span>Total Bundle Price:</span>
                    <span className="text-emerald-400">₹{syllabusBundle.totalPrice}</span>
                  </div>
                </div>
                <button onClick={addSyllabusBundleToCart} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-xs transition shadow-lg">
                  Add Full Semester Bundle to Cart
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Hostel Group Pools Modal */}
      {groupPoolModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#27272a] border border-zinc-800 rounded-3xl w-full max-w-xl p-6 space-y-6 shadow-2xl relative">
            <button onClick={() => setGroupPoolModal(false)} className="absolute top-6 right-6 text-zinc-400 hover:text-white p-2">
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full text-cyan-400 text-xs font-bold">
                <Users className="w-4 h-4" /> Hostel Group-Buy Pools
              </div>
              <h2 className="text-xl font-black text-white">Unlock Bulk Discounts with Blockmates</h2>
            </div>
            <div className="space-y-3">
              {groupPools.map(p => (
                <div key={p.id} className="bg-[#18181b] border border-zinc-800 p-4 rounded-2xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-bold text-white">{p.name}</p>
                      <p className="text-xs text-zinc-400">{p.item}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-black text-cyan-400">₹{p.price} <span className="line-through text-zinc-500 font-normal">₹{p.originalPrice}</span></p>
                      <p className="text-[10px] text-zinc-400">{p.currentCount}/{p.targetCount} Joined</p>
                    </div>
                  </div>
                  <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-cyan-500 h-full transition-all" style={{ width: `${(p.currentCount / p.targetCount) * 100}%` }} />
                  </div>
                  <button onClick={() => { showToast(`Joined group pool for ${p.name}!`); setGroupPoolModal(false); }} className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 rounded-xl text-xs transition">
                    Join Pool & Save ₹{p.originalPrice - p.price}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal with Autonomous Rover / Drop-Zone Options */}
      {checkoutModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#27272a] border border-zinc-800 rounded-3xl w-full max-w-lg p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setCheckoutModal(false)} className="absolute top-6 right-6 text-zinc-400 hover:text-white p-2">
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-1">
              <h2 className="text-xl font-black text-white">Hostel Express Checkout</h2>
              <p className="text-xs text-zinc-400">Autonomous rover delivery directly to your hostel quadrangle or study bench.</p>
            </div>

            <form onSubmit={handleCheckout} className="space-y-4">
              {/* Delivery Mode Selection including Autonomous Rovers */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-amber-400" /> Choose Delivery Drop-Zone
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMode("rover")}
                    className={`p-3 rounded-2xl text-xs font-bold text-left transition border ${
                      deliveryMode === 'rover' ? 'bg-amber-500/20 border-amber-500 text-amber-300' : 'bg-[#18181b] border-zinc-800 text-zinc-400'
                    }`}
                  >
                    <p className="font-black text-white">Autonomous Rover 🤖</p>
                    <p className="text-[10px] text-zinc-400">Direct to hostel quadrangle bench</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMode("lecture_end")}
                    className={`p-3 rounded-2xl text-xs font-bold text-left transition border ${
                      deliveryMode === 'lecture_end' ? 'bg-amber-500/20 border-amber-500 text-amber-300' : 'bg-[#18181b] border-zinc-800 text-zinc-400'
                    }`}
                  >
                    <p className="font-black text-white">Lecture-End Drop</p>
                    <p className="text-[10px] text-zinc-400">Timed to your class ending</p>
                  </button>
                </div>
              </div>

              {deliveryMode === 'rover' && (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-300">Rover Geo-Fenced Coordinate / Bench</label>
                  <select 
                    value={roverPin} 
                    onChange={(e) => setRoverPin(e.target.value)} 
                    className="w-full bg-[#18181b] border border-zinc-800 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500 font-medium"
                  >
                    <option value="Quadrangle-Bench-4">Hostel Block A Quadrangle Bench 4</option>
                    <option value="Sports-Ground-Gate">University Sports Ground Main Gate</option>
                    <option value="Library-Outdoor-Patio">Central Library Outdoor Patio</option>
                  </select>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-300">Hostel Room / Block Address</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Room 402, Ramanujan Hostel" 
                  value={hostelAddress}
                  onChange={(e) => setHostelAddress(e.target.value)}
                  className="w-full bg-[#18181b] border border-zinc-800 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-500 font-medium"
                />
              </div>

              {/* Coupon Form */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-300">Apply Coupon / BrainCoins</label>
                <div className="flex gap-2">
                  <input 
                    type="text"
                    placeholder="Try CAMPUS10 or BRAINCOINS"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 bg-[#18181b] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-500 font-medium uppercase"
                  />
                  <button 
                    type="button"
                    onClick={applyCoupon}
                    className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold px-4 py-2.5 rounded-xl text-xs transition border border-zinc-700"
                  >
                    Apply
                  </button>
                </div>
                {appliedCouponName && (
                  <p className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> Applied: {appliedCouponName}
                  </p>
                )}
              </div>

              <div className="bg-[#18181b] border border-zinc-800 p-4 rounded-2xl space-y-2">
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>Subtotal</span>
                  <span>₹{getSubtotal()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-xs text-emerald-400">
                    <span>Discount</span>
                    <span>-₹{Math.round(getSubtotal() * discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>Autonomous Delivery Fee</span>
                  <span className="text-emerald-400 font-bold">FREE (Campus Sponsored)</span>
                </div>
                <div className="border-t border-zinc-800 pt-2 flex justify-between font-black text-sm text-white">
                  <span>Total Amount</span>
                  <span className="text-amber-400">₹{getTotalAmount()}</span>
                </div>
              </div>

              <button 
                type="submit"
                disabled={orderPlaced}
                className="w-full bg-amber-600 hover:bg-amber-500 text-white font-black py-3.5 rounded-xl text-xs transition shadow-lg shadow-amber-600/20 flex items-center justify-center gap-2"
              >
                {orderPlaced ? "Dispatching Autonomous Rover..." : "Confirm & Dispatch Rover 🚀"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Orders Modal */}
      {ordersModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#27272a] border border-zinc-800 rounded-3xl w-full max-w-lg p-6 space-y-6 shadow-2xl relative max-h-[85vh] overflow-y-auto">
            <button onClick={() => setOrdersModal(false)} className="absolute top-6 right-6 text-zinc-400 hover:text-white p-2">
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-1">
              <h2 className="text-xl font-black text-white">Your Orders & Deliveries</h2>
              <p className="text-xs text-zinc-400">Real-time status tracking for all active hostel drop-zones.</p>
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-12 space-y-2">
                <Clock className="w-8 h-8 text-zinc-500 mx-auto" />
                <p className="text-sm font-black text-white">No active or past orders</p>
                <p className="text-xs text-zinc-400">Your placed orders will appear right here.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map(ord => (
                  <div key={ord.id} className="bg-[#18181b] border border-zinc-800 p-4 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-amber-400 font-bold">{ord.id}</span>
                      <span className="text-zinc-400">{ord.date}</span>
                    </div>
                    <div className="space-y-1">
                      {ord.items.map((it, idx) => (
                        <p key={idx} className="text-xs text-zinc-300 font-medium">
                          {it.quantity}x {it.name}
                        </p>
                      ))}
                    </div>
                    <div className="border-t border-zinc-800 pt-2 flex items-center justify-between text-xs">
                      <span className="text-emerald-400 font-bold">{ord.status}</span>
                      <span className="text-white font-black">₹{ord.totalAmount}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Wishlist Modal */}
      {wishlistModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#27272a] border border-zinc-800 rounded-3xl w-full max-w-lg p-6 space-y-6 shadow-2xl relative max-h-[85vh] overflow-y-auto">
            <button onClick={() => setWishlistModal(false)} className="absolute top-6 right-6 text-zinc-400 hover:text-white p-2">
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-1">
              <h2 className="text-xl font-black text-white">Your Saved Wishlist</h2>
              <p className="text-xs text-zinc-400">Items you've bookmarked for your hostel stay.</p>
            </div>

            {wishlist.length === 0 ? (
              <div className="text-center py-12 space-y-2">
                <Heart className="w-8 h-8 text-zinc-500 mx-auto" />
                <p className="text-sm font-black text-white">Your wishlist is empty</p>
                <p className="text-xs text-zinc-400">Click the heart icon on any product to save it here.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {wishlist.map(item => (
                  <div key={item.id} className="bg-[#18181b] border border-zinc-800 p-3 rounded-2xl flex items-center justify-between gap-4">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                    <div className="flex-1 space-y-0.5">
                      <p className="text-xs font-bold text-white line-clamp-1">{item.name}</p>
                      <p className="text-xs text-emerald-400 font-black">{item.formattedPrice}</p>
                    </div>
                    <button onClick={() => addToCart(item)} className="bg-amber-600 hover:bg-amber-500 text-white font-bold px-3 py-2 rounded-xl text-xs transition">
                      Add
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Quick View Product Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#27272a] border border-zinc-800 rounded-3xl w-full max-w-md p-6 space-y-6 shadow-2xl relative">
            <button onClick={() => setQuickViewProduct(null)} className="absolute top-6 right-6 text-zinc-400 hover:text-white p-2">
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-4">
              <img src={quickViewProduct.image} alt={quickViewProduct.name} className="w-full h-56 object-cover rounded-2xl border border-zinc-800" />
              <div className="space-y-2">
                <span className="text-amber-400 text-xs font-bold">{quickViewProduct.category}</span>
                <h2 className="text-lg font-black text-white">{quickViewProduct.name}</h2>
                <p className="text-xs text-zinc-300 leading-relaxed">{quickViewProduct.description}</p>
                <p className="text-xl font-black text-emerald-400 pt-2">{quickViewProduct.formattedPrice}</p>
              </div>
              <button 
                onClick={() => { addToCart(quickViewProduct); setQuickViewProduct(null); }}
                className="w-full bg-amber-600 hover:bg-amber-500 text-white font-bold py-3 rounded-xl text-xs transition shadow-md"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}