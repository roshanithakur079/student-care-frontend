import React from 'react';
import { Sun, Moon, CheckCircle2 } from 'lucide-react';

export default function NavigationBar({ darkMode, setDarkMode, headerDark, setHeaderDark }) {
  return (
    <nav className={`p-4 border-b transition-colors ${headerDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3">
          {/* Direct Inline Badge Logo */}
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          
          <h1 className={`font-black text-lg tracking-wide ${headerDark ? 'text-white' : 'text-zinc-900'}`}>
            StudentCare <span className="text-emerald-500">Pro</span>
          </h1>
        </div>
        
        {/* Theme Control Buttons */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setDarkMode(!darkMode)} 
            className="p-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-zinc-700 dark:text-zinc-300 hover:scale-105 transition">
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-700" />}
          </button>

          <button 
            onClick={() => setHeaderDark(!headerDark)} 
            className="px-3 py-2 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl text-xs font-bold shadow-md transition">
            Header: {headerDark ? 'Dark' : 'White'}
          </button>
        </div>

      </div>
    </nav>
  );
}