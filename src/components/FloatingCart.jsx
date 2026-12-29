import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, ChevronRight, X, Trash2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function FloatingCart() {
  const navigate = useNavigate();
  const { cart, removeFromCart } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);

  if (!cart || cart.length === 0) return null;

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * (item.qty || item.quantity || 1)), 0);
  const totalItems = cart.reduce((sum, item) => sum + (item.qty || item.quantity || 1), 0);

  return (
    <>
      {/* Floating Bar */}
      <div className="fixed bottom-16 left-0 right-0 max-w-md mx-auto px-4 z-40">
        <div 
          onClick={() => setIsOpen(true)}
          className="bg-indigo-600 text-white p-3 rounded-2xl shadow-lg flex justify-between items-center cursor-pointer hover:bg-indigo-700 transition"
        >
          <div className="flex items-center gap-2">
            <div className="bg-white/20 p-2 rounded-xl">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold">{totalItems} items in Cart</p>
              <p className="text-[10px] text-indigo-200">₹{totalPrice} + Free Delivery</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs font-semibold bg-white text-indigo-600 px-3 py-1.5 rounded-xl shadow">
            View Cart <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Cart Drawer Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex flex-col justify-end max-w-md mx-auto">
          <div className="bg-white rounded-t-3xl p-5 max-h-[80vh] overflow-y-auto space-y-4">
            
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <h3 className="font-bold text-sm text-gray-900">Your Campus Cart</h3>
              <button onClick={() => setIsOpen(false)} className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="space-y-3">
              {cart.map((item) => {
                const itemQty = item.qty || item.quantity || 1;
                return (
                  <div key={item.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-2xl border border-gray-100">
                    <div>
                      <h4 className="text-xs font-bold text-gray-800">{item.name}</h4>
                      <p className="text-[10px] text-gray-500">₹{item.price} x {itemQty}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-indigo-600">₹{item.price * itemQty}</span>
                      <button onClick={() => removeFromCart(item.id)} className="text-red-500 p-1 hover:bg-red-50 rounded-lg cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bill Details */}
            <div className="bg-indigo-50/50 p-3.5 rounded-2xl space-y-1.5 border border-indigo-100 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{totalPrice}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Student Delivery</span>
                <span className="text-emerald-600 font-semibold">FREE</span>
              </div>
              <div className="flex justify-between font-bold text-gray-900 border-t border-indigo-100 pt-2">
                <span>Total Amount</span>
                <span className="text-indigo-600 text-sm">₹{totalPrice}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button 
              onClick={() => {
                setIsOpen(false);
                navigate('/checkout');
              }}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-2xl text-xs shadow-md transition cursor-pointer"
            >
              Proceed to Secure Checkout
            </button>

          </div>
        </div>
      )}
    </>
  );
}