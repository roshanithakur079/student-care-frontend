import React, { useContext, useState } from 'react';
import { ShoppingCart, Trash2, Plus, ArrowRight, CheckCircle2 } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export default function CartPage() {
  const { cart, removeFromCart, addToCart } = useContext(AppContext);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
  const deliveryFee = 0; // Free for students
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setOrderPlaced(true);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Cart Header */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            🛍️ Secure Checkout
          </span>
          <h2 className="text-3xl font-black tracking-tight">My Campus Cart</h2>
          <p className="text-purple-100 text-sm">Review your selected items and proceed with instant hostel delivery.</p>
        </div>
        <div className="hidden sm:flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-4 rounded-2xl border border-white/20">
          <ShoppingCart className="w-8 h-8 text-purple-300" />
          <div>
            <p className="text-xs text-purple-200">Total Items</p>
            <h4 className="font-black text-xl">{cart.reduce((t, i) => t + (i.qty || 1), 0)}</h4>
          </div>
        </div>
      </div>

      {orderPlaced ? (
        <div className="bg-white rounded-3xl p-12 border border-slate-100 shadow-sm text-center space-y-4">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-black text-slate-900">Order Placed Successfully!</h3>
          <p className="text-slate-500 text-sm max-w-md mx-auto">
            Your order is being packed at the campus store and will arrive at your hostel room within 30 minutes.
          </p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-purple-600 text-white font-bold px-6 py-3 rounded-2xl text-xs hover:bg-purple-700 transition">
            Back to Dashboard
          </button>
        </div>
      ) : cart.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-slate-100 shadow-sm text-center space-y-4">
          <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mx-auto">
            <ShoppingCart className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-black text-slate-900">Your cart is empty</h3>
          <p className="text-slate-500 text-xs">Explore the campus store to add stationery, medical kits, and snacks.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between gap-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover border border-slate-100 shrink-0" />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">{item.category}</span>
                  <h4 className="font-extrabold text-slate-900 text-sm truncate mt-1">{item.name}</h4>
                  <p className="font-black text-slate-900 text-sm mt-1">₹{item.price} x {item.qty || 1}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => addToCart(item)}
                    className="w-8 h-8 bg-slate-100 hover:bg-purple-100 hover:text-purple-700 text-slate-700 rounded-xl flex items-center justify-center transition font-bold text-xs">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-bold text-xs w-6 text-center">{item.qty || 1}</span>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="w-8 h-8 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl flex items-center justify-center transition">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-fit space-y-5">
            <h4 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3">Order Summary</h4>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Hostel Delivery Fee</span>
                <span className="font-bold text-emerald-600">FREE</span>
              </div>
              <div className="border-t border-slate-100 pt-3 flex justify-between text-sm font-black text-slate-900">
                <span>Total Amount</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 rounded-2xl text-xs transition shadow-lg shadow-purple-100 flex items-center justify-center gap-2">
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}