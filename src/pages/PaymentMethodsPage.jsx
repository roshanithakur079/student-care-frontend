import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Plus, ShieldCheck, Trash2, Smartphone, CheckCircle } from 'lucide-react';

export default function PaymentMethodsPage() {
  const navigate = useNavigate();

  const [upiList, setUpiList] = useState([
    { id: 1, upiId: 'rahul.student@okaxis', default: true },
    { id: 2, upiId: '9876543210@paytm', default: false }
  ]);

  const [cards, setCards] = useState([
    { id: 1, bank: 'State Bank of India', last4: '4092', type: 'Visa' }
  ]);

  const [showAddUpi, setShowAddUpi] = useState(false);
  const [newUpi, setNewUpi] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddUpi = (e) => {
    e.preventDefault();
    if (!newUpi.trim()) return;
    setUpiList([...upiList, { id: Date.now(), upiId: newUpi, default: false }]);
    setNewUpi('');
    setShowAddUpi(false);
    setSuccessMsg('UPI ID added successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDeleteUpi = (id) => {
    setUpiList(upiList.filter(item => item.id !== id));
  };

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-28 font-sans border-x border-gray-200">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white rounded-b-3xl shadow-md">
        <div className="flex items-center justify-between mb-2">
          <button 
            onClick={() => navigate('/profile')} 
            className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h2 className="text-sm font-bold tracking-wide">Payment Methods</h2>
          <div className="w-9"></div>
        </div>
      </div>

      <div className="p-4 space-y-4">

        {successMsg && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs p-3 rounded-xl flex items-center gap-2 font-bold">
            <CheckCircle className="w-4 h-4 shrink-0" /> {successMsg}
          </div>
        )}

        {/* Campus Wallet Balance Card */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-5 rounded-2xl shadow-md relative overflow-hidden">
          <div className="absolute right-[-10px] bottom-[-10px] opacity-10">
            <CreditCard className="w-32 h-32" />
          </div>
          <p className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">StudentCare Wallet</p>
          <h3 className="text-2xl font-extrabold mt-1">₹340.<span className="text-sm font-normal text-gray-400">50</span></h3>
          <div className="mt-4 flex items-center justify-between pt-3 border-t border-gray-700/60">
            <span className="text-[10px] text-gray-400">Instant checkout for canteen & store</span>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl transition cursor-pointer">
              + Top Up
            </button>
          </div>
        </div>

        {/* Saved UPI IDs */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-blue-600" /> UPI IDs
            </h3>
            <button 
              onClick={() => setShowAddUpi(!showAddUpi)}
              className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add New
            </button>
          </div>

          {showAddUpi && (
            <form onSubmit={handleAddUpi} className="space-y-2 pt-2 border-t border-gray-50">
              <input 
                type="text" 
                placeholder="Enter UPI ID (e.g., username@oksbi)"
                value={newUpi}
                onChange={(e) => setNewUpi(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-600"
              />
              <div className="flex gap-2">
                <button type="submit" className="flex-1 bg-blue-600 text-white text-xs font-bold py-2 rounded-xl transition cursor-pointer">
                  Save UPI
                </button>
                <button type="button" onClick={() => setShowAddUpi(false)} className="bg-gray-100 text-gray-600 text-xs font-bold px-3 py-2 rounded-xl transition cursor-pointer">
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="space-y-2 pt-1">
            {upiList.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100">
                <div>
                  <p className="text-xs font-bold text-gray-800">{item.upiId}</p>
                  {item.default && <span className="text-[9px] bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded-md">Default</span>}
                </div>
                {upiList.length > 1 && (
                  <button onClick={() => handleDeleteUpi(item.id)} className="text-gray-400 hover:text-red-600 transition cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Saved Debit/Credit Cards */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-indigo-600" /> Saved Cards
          </h3>

          <div className="space-y-2">
            {cards.map((c) => (
              <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-6 bg-indigo-100 text-indigo-700 text-[10px] font-bold rounded flex items-center justify-center">
                    {c.type}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-800">{c.bank}</p>
                    <p className="text-[10px] text-gray-400">•••• •••• •••• {c.last4}</p>
                  </div>
                </div>
                <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded-lg">Verified</span>
              </div>
            ))}
          </div>
        </div>

        {/* Security Banner */}
        <div className="bg-blue-50 border border-blue-200 p-3 rounded-2xl flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-blue-700 shrink-0" />
          <p className="text-[11px] text-blue-800 leading-relaxed">
            All your payment transactions are 256-bit encrypted and compliant with RBI guidelines.
          </p>
        </div>

      </div>

    </div>
  );
}