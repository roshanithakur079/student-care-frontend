import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, Heart, MessageSquare, User } from 'lucide-react';

export default function GlobalLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Home', icon: Home, path: '/' },
    { label: 'Orders', icon: ShoppingBag, path: '/store' },
    { label: 'Wishlist', icon: Heart, path: '/rewards' },
    { label: 'Messages', icon: MessageSquare, path: '/messages' },
    { label: 'Profile', icon: User, path: '/profile' },
  ];

  return (
    <div className="min-h-screen bg-gray-950 flex justify-center items-center">
      <div className="w-full max-w-md min-h-screen bg-gray-50 relative shadow-2xl overflow-hidden font-sans flex flex-col justify-between">
        
        {/* Main Page Content */}
        <div className="flex-1 overflow-y-auto pb-20">
          {children}
        </div>

        {/* Bottom Navigation Bar */}
        <div className="absolute bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-md border-t border-gray-200 py-2.5 px-6 flex items-center justify-between z-30 shadow-lg">
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={idx}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center gap-1 transition cursor-pointer ${
                  isActive ? 'text-purple-600' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.75]'}`} />
                <span className={`text-[10px] ${isActive ? 'font-extrabold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}