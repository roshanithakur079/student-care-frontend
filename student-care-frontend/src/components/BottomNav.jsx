import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, PlusCircle, MessageSquare, User } from 'lucide-react';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 flex justify-between px-6 py-2 z-50 shadow-lg">
      
      {/* Home Button */}
      <button 
        onClick={() => navigate('/')} 
        className={`flex flex-col items-center ${isActive('/') ? 'text-indigo-600' : 'text-gray-400'}`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px] font-medium mt-0.5">Home</span>
      </button>

      {/* Medical Button */}
      <button 
        onClick={() => navigate('/medical')} 
        className={`flex flex-col items-center ${isActive('/medical') ? 'text-indigo-600' : 'text-gray-400'}`}
      >
        <PlusCircle className="w-5 h-5" />
        <span className="text-[10px] font-medium mt-0.5">Medical</span>
      </button>

      {/* Store Button */}
      <button 
        onClick={() => navigate('/store')} 
        className={`flex flex-col items-center ${isActive('/store') ? 'text-indigo-600' : 'text-gray-400'}`}
      >
        <ShoppingBag className="w-5 h-5" />
        <span className="text-[10px] font-medium mt-0.5">Store</span>
      </button>

      {/* Messages Button (Ab active hai!) */}
      <button 
        onClick={() => navigate('/messages')} 
        className={`flex flex-col items-center relative ${isActive('/messages') ? 'text-indigo-600' : 'text-gray-400'}`}
      >
        <MessageSquare className="w-5 h-5" />
        <span className="text-[10px] font-medium mt-0.5">Messages</span>
        <span className="absolute top-0 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
      </button>

      {/* Profile Button (Ab active hai!) */}
      <button 
        onClick={() => navigate('/profile')} 
        className={`flex flex-col items-center ${isActive('/profile') ? 'text-indigo-600' : 'text-gray-400'}`}
      >
        <User className="w-5 h-5" />
        <span className="text-[10px] font-medium mt-0.5">Profile</span>
      </button>

    </div>
  );
}