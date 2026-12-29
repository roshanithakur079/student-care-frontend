import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, Clock, CheckCircle2, Truck, MapPin } from 'lucide-react';

export default function OrdersPage() {
  const navigate = useNavigate();

  // Dummy active & past orders data for student
  const orders = [
    {
      id: "DU-8942",
      date: "Today, 02:45 PM",
      items: "Paracetamol 650mg, ORS Pack, Hand Sanitizer",
      total: 185,
      status: "Out for Delivery",
      eta: "10 mins",
      type: "Medical"
    },
    {
      id: "DU-8810",
      date: "Yesterday, 07:20 PM",
      items: "Maggi Noodles (Pack of 4), Cold Coffee",
      total: 140,
      status: "Delivered",
      eta: "Completed",
      type: "Store"
    },
    {
      id: "DU-8701",
      date: "24 Mar 2026",
      items: "Engineering Mathematics Textbook (Rental)",
      total: 50,
      status: "Delivered",
      eta: "Returned",
      type: "Library"
    }
  ];

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-28 font-sans border-x border-gray-200">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-6 text-white rounded-b-3xl shadow-md">
        <div className="flex items-center justify-between mb-2">
          <button 
            onClick={() => navigate('/profile')} 
            className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h2 className="text-sm font-bold tracking-wide">My Campus Orders</h2>
          <div className="w-9"></div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {orders.map((order, idx) => (
          <div key={idx} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-3">
            
            {/* Top Info */}
            <div className="flex items-center justify-between border-b border-gray-50 pb-2.5">
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-md">
                  {order.type}
                </span>
                <h4 className="text-xs font-extrabold text-gray-800 mt-1">Order #{order.id}</h4>
              </div>
              <div className="text-right">
                <span className="text-xs font-extrabold text-gray-800">₹{order.total}</span>
                <p className="text-[10px] text-gray-400">{order.date}</p>
              </div>
            </div>

            {/* Items Description */}
            <p className="text-xs text-gray-600 font-medium">{order.items}</p>

            {/* Status Bar */}
            <div className={`p-3 rounded-xl flex items-center justify-between text-xs font-bold ${
              order.status === 'Out for Delivery' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            }`}>
              <div className="flex items-center gap-2">
                {order.status === 'Out for Delivery' ? (
                  <Truck className="w-4 h-4 animate-pulse text-amber-600" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                )}
                <span>Status: {order.status}</span>
              </div>
              <span className="text-[11px] font-semibold">
                {order.status === 'Out for Delivery' ? `ETA: ${order.eta}` : order.eta}
              </span>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}