import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Plus, Trash2 } from 'lucide-react';

export default function AddressPage() {
  const navigate = useNavigate();
  
  const [addresses, setAddresses] = useState([
    { id: 1, title: 'Campus Hostel', address: 'Room 304, Block B, Ganga Hostel, Delhi University', isDefault: true },
    { id: 2, title: 'Home / Permanent', address: 'Civil Lines, Near Central Library, New Delhi', isDefault: false },
  ]);

  const [newAddressText, setNewAddressText] = useState('');
  const [newTitleText, setNewTitleText] = useState('');
  const [showAddBox, setShowAddBox] = useState(false);

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddressText.trim() || !newTitleText.trim()) return;

    const newObj = {
      id: Date.now(),
      title: newTitleText,
      address: newAddressText,
      isDefault: addresses.length === 0
    };

    setAddresses([...addresses, newObj]);
    setNewAddressText('');
    setNewTitleText('');
    setShowAddBox(false);
  };

  const handleDelete = (id) => {
    setAddresses(addresses.filter((item) => item.id !== id));
  };

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-28 font-sans border-x border-gray-200">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white rounded-b-3xl shadow-md">
        <div className="flex items-center justify-between mb-2">
          <button 
            onClick={() => navigate('/profile')} 
            className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h2 className="text-sm font-bold tracking-wide">Saved Addresses</h2>
          <div className="w-9"></div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        
        {/* Add Address Toggle Button */}
        <button 
          onClick={() => setShowAddBox(!showAddBox)}
          className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold py-3 px-4 rounded-2xl flex items-center justify-center gap-2 text-xs transition border border-emerald-200 shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" /> {showAddBox ? 'Cancel' : 'Add New Delivery Address'}
        </button>

        {/* Add Address Form Box */}
        {showAddBox && (
          <form onSubmit={handleAddAddress} className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-3">
            <h4 className="text-xs font-bold text-gray-800">Enter Address Details</h4>
            <input 
              type="text" 
              placeholder="Address Title (e.g., Library, Friend's Room)" 
              value={newTitleText}
              onChange={(e) => setNewTitleText(e.target.value)}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-600"
            />
            <textarea 
              placeholder="Full Street Address with Block/Room No." 
              value={newAddressText}
              onChange={(e) => setNewAddressText(e.target.value)}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-600 h-20 resize-none"
            ></textarea>
            <button 
              type="submit" 
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs transition shadow cursor-pointer"
            >
              Save Address
            </button>
          </form>
        )}

        {/* Addresses List */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Your Delivery Locations</h3>

          {addresses.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mt-0.5 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-gray-800">{item.title}</h4>
                    {item.isDefault && (
                      <span className="bg-teal-50 text-teal-700 text-[9px] font-bold px-1.5 py-0.5 rounded">Default</span>
                    )}
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">{item.address}</p>
                </div>
              </div>

              <button 
                onClick={() => handleDelete(item.id)} 
                className="text-gray-400 hover:text-red-500 p-1 transition cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}