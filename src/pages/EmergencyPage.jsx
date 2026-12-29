import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, PhoneCall, ShieldAlert, Siren, HeartPulse } from 'lucide-react';

export default function EmergencyPage() {
  const navigate = useNavigate();

  const emergencyContacts = [
    { title: "Campus Security Control Room", number: "+91 11 2766 7000", icon: ShieldAlert, color: "bg-red-50 text-red-600 border-red-200" },
    { title: "University Health Centre (Medical)", number: "+91 11 2766 7908", icon: HeartPulse, color: "bg-emerald-50 text-emerald-600 border-emerald-200" },
    { title: "Women Helpline (24x7)", number: "1091 / +91 11 2766 5555", icon: Siren, color: "bg-purple-50 text-purple-600 border-purple-200" },
    { title: "National Emergency Number", number: "112", icon: PhoneCall, color: "bg-blue-50 text-blue-600 border-blue-200" }
  ];

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-28 font-sans border-x border-gray-200">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-rose-600 p-6 text-white rounded-b-3xl shadow-md">
        <div className="flex items-center justify-between mb-2">
          <button 
            onClick={() => navigate('/profile')} 
            className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h2 className="text-sm font-bold tracking-wide">Emergency Assistance</h2>
          <div className="w-9"></div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        
        {/* Urgent SOS Warning Card */}
        <div className="bg-red-50 border border-red-200 p-4 rounded-2xl flex items-start gap-3">
          <ShieldAlert className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-xs font-bold text-red-900">Instant Campus SOS</h3>
            <p className="text-[11px] text-red-700 leading-relaxed mt-0.5">
              In case of immediate danger or medical urgency, tap any contact below to make a direct emergency call.
            </p>
          </div>
        </div>

        {/* Contacts List */}
        <div className="space-y-3">
          {emergencyContacts.map((contact, idx) => {
            const IconComponent = contact.icon;
            return (
              <a 
                key={idx} 
                href={`tel:${contact.number}`}
                className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between hover:border-red-200 transition cursor-pointer block"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${contact.color}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-800">{contact.title}</h4>
                    <p className="text-[11px] font-extrabold text-red-600 mt-0.5">{contact.number}</p>
                  </div>
                </div>
                <div className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-xl text-xs font-bold flex items-center gap-1 shadow">
                  <PhoneCall className="w-3.5 h-3.5" /> Call
                </div>
              </a>
            );
          })}
        </div>

      </div>

    </div>
  );
}