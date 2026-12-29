import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, CreditCard, CheckCircle, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, clearCart } = useAppStore();

  const [selectedAddress, setSelectedAddress] = useState('Hostel 3, Room 204, Delhi University Campus');
  const [paymentMode, setPaymentMode] = useState('Wallet');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);
  const deliveryFee = 15;
  const totalAmount = subtotal > 0 ? subtotal + deliveryFee : 0;

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    setOrderPlaced(true);
    setTimeout(() => {
      clearCart();
      navigate('/orders');
    }, 2500);
  };

  if (orderPlaced) {
    return (
      <div className="max-w-md mx-auto bg-white min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-4 font-sans border-x border-gray-200">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center animate-bounce">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h2 className="text-xl font-extrabold text-gray-800">Order Placed Successfully!</h2>
        <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
          Your order has been confirmed and is being prepared for fast campus delivery to your hostel.
        </p>
        <div className="bg-emerald-50 text-emerald-700 text-xs font-bold px-4 py-2 rounded-xl border border-emerald-200">
          Redirecting to Active Orders...
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-28 font-sans border-x border-gray-200">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white rounded-b-3xl shadow-md">
        <div className="flex items-center justify-between mb-2">
          <button 
            onClick={() => navigate(-1)} 
            className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h2 className="text-sm font-bold tracking-wide">Secure Checkout</h2>
          <div className="w-9"></div>
        </div>
      </div>

      <div className="p-4 space-y-4">

        {/* Delivery Address Section */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-600" /> Delivery Address
            </span>
            <button 
              onClick={() => navigate('/addresses')}
              className="text-xs font-bold text-emerald-600 hover:underline cursor-pointer"
            >
              Change
            </button>
          </div>
          <p className="text-xs font-bold text-gray-800 pt-1">{selectedAddress}</p>
          <p className="text-[10px] text-gray-400">Estimated delivery within 15-20 mins</p>
        </div>

        {/* Order Summary Items */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-3">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
            <ShoppingBag className="w-4 h-4 text-indigo-600" /> Order Summary ({cart.length} items)
          </span>

          {cart.length === 0 ? (
            <p className="text-xs text-gray-400 text-center py-4">Your cart is empty.</p>
          ) : (
            <div className="space-y-2 divide-y divide-gray-50">
              {cart.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between pt-2 first:pt-0">
                  <div>
                    <p className="text-xs font-bold text-gray-800">{item.name}</p>
                    <p className="text-[10px] text-gray-400">Qty: {item.quantity || 1}</p>
                  </div>
                  <span className="text-xs font-bold text-gray-700">₹{item.price * (item.quantity || 1)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Payment Method Section */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-blue-600" /> Payment Method
            </span>
            <button 
              onClick={() => navigate('/payment-methods')}
              className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
            >
              Manage
            </button>
          </div>

          <div className="space-y-2">
            {['Wallet (₹340.50)', 'UPI (rahul.student@okaxis)', 'Cash on Delivery'].map((mode, idx) => (
              <label key={idx} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100 cursor-pointer hover:bg-gray-100/50 transition">
                <span className="text-xs font-bold text-gray-800">{mode}</span>
                <input 
                  type="radio" 
                  name="payment" 
                  defaultChecked={idx === 0} 
                  className="w-4 h-4 accent-emerald-600 cursor-pointer" 
                />
              </label>
            ))}
          </div>
        </div>

        {/* Bill Breakdown */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2 text-xs">
          <div className="flex justify-between text-gray-500">
            <span>Item Total</span>
            <span>₹{subtotal}</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>Campus Delivery Fee</span>
            <span>₹{deliveryFee}</span>
          </div>
          <div className="flex justify-between font-bold text-gray-800 text-sm pt-2 border-t border-gray-100">
            <span>Total Payable</span>
            <span>₹{totalAmount}</span>
          </div>
        </div>

        {/* Place Order Button */}
        <button 
          onClick={handlePlaceOrder}
          disabled={cart.length === 0}
          className={`w-full font-bold py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2 text-xs transition shadow-lg ${
            cart.length === 0 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
          }`}
        >
          Proceed to Pay ₹{totalAmount}
        </button>

        {/* Security badge */}
        <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400 pt-1">
          <ShieldCheck className="w-4 h-4 text-emerald-600" /> Secure 256-Bit Encrypted Campus Checkout
        </div>

      </div>

    </div>
  );
}