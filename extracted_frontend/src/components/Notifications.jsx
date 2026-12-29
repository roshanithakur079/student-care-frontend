import React, { useState, useEffect } from 'react';
import { Bell, CheckCircle2, Clock, AlertCircle, X, Trash2 } from 'lucide-react';

export default function Notifications({ notifications, onClear, onClose }) {
  return (
    <div className="absolute right-0 mt-3 w-80 md:w-96 bg-[#282828] border border-zinc-700 rounded-3xl p-5 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
      <div className="flex items-center justify-between pb-3 border-b border-zinc-700/80">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-indigo-400" />
          <h3 className="font-black text-white text-xs uppercase tracking-wider">Placement Notifications</h3>
        </div>
        <div className="flex items-center gap-2">
          {notifications.length > 0 && (
            <button 
              onClick={onClear} 
              className="text-[10px] text-zinc-400 hover:text-rose-400 font-bold flex items-center gap-1 transition">
              <Trash2 className="w-3 h-3" /> Clear All
            </button>
          )}
          <button onClick={onClose} className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white">
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="py-3 space-y-3 max-h-72 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="text-center py-8 space-y-2">
            <Bell className="w-8 h-8 text-zinc-600 mx-auto opacity-50" />
            <p className="text-xs text-zinc-400">No new notifications right now.</p>
          </div>
        ) : (
          notifications.map((notif, idx) => (
            <div key={idx} className="bg-[#1e1e1e] border border-zinc-800 p-3 rounded-2xl space-y-1 shadow-inner">
              <div className="flex items-center justify-between">
                <span className="font-black text-white text-xs flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {notif.title}
                </span>
                <span className="text-[9px] text-zinc-500">{notif.time}</span>
              </div>
              <p className="text-[11px] text-zinc-300 leading-relaxed">{notif.message}</p>
            </div>
          ))
        )}
      </div>

      <div className="pt-2 border-t border-zinc-700/80 text-center">
        <span className="text-[10px] text-zinc-500 font-medium">Synced with TPO Server & Live Drives</span>
      </div>
    </div>
  );
}