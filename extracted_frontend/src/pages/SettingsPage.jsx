import React, { useState, useContext } from 'react';
import { Settings, Bell, Lock, User, Globe, Moon, Shield, CheckCircle2 } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export default function SettingsPage() {
  const { user, setUser } = useContext(AppContext);
  const [name, setName] = useState(user?.name || 'Roshni Singh');
  const [email, setEmail] = useState(user?.email || 'roshni.singh@studentcare.io');
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setUser(prev => ({ ...prev, name, email }));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            ⚙️ System Configuration
          </span>
          <h2 className="text-3xl font-black tracking-tight">Global Account & App Settings</h2>
          <p className="text-purple-100 text-sm">Manage your personal credentials, notification channels, and workspace preferences.</p>
        </div>
      </div>

      {saved && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          Settings updated and synced successfully across your StudentCare workspace!
        </div>
      )}

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
        <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-purple-600" /> Personal Information
        </h3>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase">Full Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-purple-200 font-medium"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase">Campus Email ID</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-purple-200 font-medium"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-4">
            <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
              <Bell className="w-4 h-4 text-purple-600" /> Notification Preferences
            </h4>
            
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div>
                <h5 className="font-bold text-slate-900 text-xs">Push Notifications & AI Alerts</h5>
                <p className="text-[11px] text-slate-500">Receive real-time updates for attendance warnings, bus arrivals, and fee due dates.</p>
              </div>
              <input 
                type="checkbox" 
                checked={notifications} 
                onChange={() => setNotifications(!notifications)}
                className="w-5 h-5 accent-purple-600 rounded cursor-pointer" 
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-4">
            <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
              <Shield className="w-4 h-4 text-purple-600" /> Security & Privacy
            </h4>
            
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div>
                <h5 className="font-bold text-slate-900 text-xs">Two-Factor Authentication (2FA)</h5>
                <p className="text-[11px] text-slate-500">Secure your student digital ID and examination portal logins.</p>
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200">
                Enabled
              </span>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button 
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-3.5 rounded-xl text-xs transition shadow-lg shadow-purple-100">
              Save Changes
            </button>
          </div>
        </form>
      </div>

    </div>
  );
}