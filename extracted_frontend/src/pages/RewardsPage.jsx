import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Gift, Award, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';

export default function RewardsPage() {
  const navigate = useNavigate();

  const rewards = [
    { id: 1, title: "₹50 OFF on Medical Orders", points: 250, desc: "Valid on orders above ₹200", claimed: false },
    { id: 2, title: "Free Delivery Pass (1 Month)", points: 500, desc: "Zero delivery fees on all campus deliveries", claimed: true },
    { id: 3, title: "Free Cold Coffee at General Store", points: 150, desc: "Redeem directly at campus tuck shop", claimed: false },
    { id: 4, title: "10% Cashback on Stationery", points: 300, desc: "Max cashback up to ₹100", claimed: false }
  ];

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-32 font-sans">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-6 text-white rounded-b-3xl shadow-md">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={() => navigate('/profile')} 
            className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-[11px] font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Student Club
          </div>
        </div>

        {/* Coins Balance Card */}
        <div className="bg-white/15 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex items-center justify-between">
          <div>
            <p className="text-xs text-amber-100 font-medium">Available Student Coins</p>
            <h2 className="text-2xl font-extrabold mt-0.5">380 Coins</h2>
            <p className="text-[10px] text-amber-100 mt-1">Earn 10 coins on every ₹100 spent</p>
          </div>
          <div className="w-12 h-12 bg-white text-amber-600 rounded-2xl flex items-center justify-center shadow-lg">
            <Award className="w-7 h-7" />
          </div>
        </div>
      </div>

      {/* Rewards List */}
      <div className="p-4 space-y-3">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider px-1">Unlockable Perks</h3>

        {rewards.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div className="pr-2">
              <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-50 text-amber-700 rounded-md">
                {item.points} Coins
              </span>
              <h4 className="text-xs font-extrabold text-gray-800 mt-1.5">{item.title}</h4>
              <p className="text-[10px] text-gray-400 mt-0.5">{item.desc}</p>
            </div>

            <button 
              disabled={item.claimed}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
                item.claimed 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed flex items-center gap-1' 
                  : 'bg-amber-500 hover:bg-amber-600 text-white shadow cursor-pointer'
              }`}
            >
              {item.claimed ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" /> Claimed
                </>
              ) : (
                'Redeem'
              )}
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}