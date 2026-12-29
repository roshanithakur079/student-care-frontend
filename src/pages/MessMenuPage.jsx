import React, { useState } from 'react';
import { Utensils, Calendar, Star, ThumbsUp, CheckCircle2 } from 'lucide-react';

export default function MessMenuPage() {
  const [votedId, setVotedId] = useState(null);

  const menu = [
    {
      id: 1,
      meal: 'Breakfast',
      time: '07:30 AM - 09:30 AM',
      items: 'Poha, Stuffed Aloo Paratha, Curd, Boiled Eggs, Bread Butter & Tea/Coffee',
      rating: 4.6,
      special: 'Fresh Farm Curd'
    },
    {
      id: 2,
      meal: 'Lunch',
      time: '12:30 PM - 02:30 PM',
      items: 'Shahi Paneer, Dal Tadka, Jeera Rice, Butter Roti, Mixed Veg Salad & Gulab Jamun',
      rating: 4.8,
      special: 'Shahi Paneer & Gulab Jamun'
    },
    {
      id: 3,
      meal: 'Evening Snacks',
      time: '05:00 PM - 06:00 PM',
      items: 'Veg Samosa with Mint Chutney, Masala Chai & Roasted Chana',
      rating: 4.5,
      special: 'Hot Crispy Samosa'
    },
    {
      id: 4,
      meal: 'Dinner',
      time: '08:00 PM - 10:00 PM',
      items: 'Special Veg Biryani, Raita, Dal Makhani, Tawa Roti, Ice Cream',
      rating: 4.9,
      special: 'Veg Biryani Special'
    }
  ];

  const handleVote = (id) => {
    setVotedId(id);
    setTimeout(() => setVotedId(null), 2000);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            🍲 Hostel Mess & Dining
          </span>
          <h2 className="text-3xl font-black tracking-tight">Today's Delicious Menu & Ratings</h2>
          <p className="text-purple-100 text-sm">Check daily nutritional meals, special items, and vote for your favorite dishes.</p>
        </div>
      </div>

      {votedId && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          Feedback recorded successfully! Thank you for rating today's mess menu.
        </div>
      )}

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {menu.map((item) => (
          <div key={item.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4 flex flex-col justify-between hover:shadow-md transition">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase px-3 py-1 bg-purple-50 text-purple-700 rounded-lg">
                  {item.meal}
                </span>
                <div className="flex items-center gap-1 text-xs font-bold text-slate-700">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{item.rating}</span>
                </div>
              </div>

              <div>
                <h3 className="font-black text-slate-900 text-base">{item.special}</h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{item.items}</p>
              </div>

              <div className="text-[11px] font-bold text-slate-400 flex items-center gap-1 pt-1">
                <Calendar className="w-3.5 h-3.5" /> Timing: {item.time}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-500">Hygiene Score: 98%</span>
              <button 
                onClick={() => handleVote(item.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${votedId === item.id ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-100'}`}>
                {votedId === item.id ? <><CheckCircle2 className="w-3.5 h-3.5" /> Voted</> : <><ThumbsUp className="w-3.5 h-3.5" /> Rate Meal</>}
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}