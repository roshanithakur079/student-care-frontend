import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { CheckCircle2 } from 'lucide-react';

export default function Toast() {
  const toast = useAppStore((state) => state.toast);

  if (!toast) return null;

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 max-w-sm w-full px-4 pointer-events-none">
      <div className="bg-gray-900/95 backdrop-blur text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-gray-800 animate-bounce">
        <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-4 h-4" />
        </div>
        <p className="text-xs font-bold tracking-wide">{toast}</p>
      </div>
    </div>
  );
}