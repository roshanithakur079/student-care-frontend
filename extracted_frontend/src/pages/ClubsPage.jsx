import React, { useState } from 'react';
import { Users, Sparkles, CheckCircle2, Shield, Calendar } from 'lucide-react';

export default function ClubsPage() {
  const [clubs, setClubs] = useState([
    { id: 1, name: 'Developer Student Club (DSC)', category: 'Technical', members: '450+ Members', joined: true },
    { id: 2, name: 'Robotics & AI Society', category: 'Innovation', members: '320+ Members', joined: false },
    { id: 3, name: 'Literary & Debating Club', category: 'Cultural', members: '280+ Members', joined: false },
    { id: 4, name: 'Campus Music & Band Society', category: 'Performing Arts', members: '400+ Members', joined: true }
  ]);

  const [joinedMsg, setJoinedMsg] = useState(false);
  const [clubName, setClubName] = useState('');

  const handleJoin = (id, name) => {
    setClubs(clubs.map(c => c.id === id ? { ...c, joined: true } : c));
    setClubName(name);
    setJoinedMsg(true);
    setTimeout(() => setJoinedMsg(false), 4000);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            🌟 Campus Life & Communities
          </span>
          <h2 className="text-3xl font-black tracking-tight">Clubs & Societies Portal</h2>
          <p className="text-purple-100 text-sm">Join official university clubs, participate in tech hackathons, cultural fests, and community events.</p>
        </div>
      </div>

      {joinedMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <p className="text-xs font-bold">Successfully joined {clubName}! Welcome aboard the community.</p>
        </div>
      )}

      {/* Clubs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {clubs.map((club) => (
          <div key={club.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                  {club.category}
                </span>
                <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> {club.members}
                </span>
              </div>
              <h3 className="font-extrabold text-slate-900 text-lg">{club.name}</h3>
              <p className="text-xs text-slate-500">Collaborate with peers, attend weekly workshops, and lead flagship university projects.</p>
            </div>

            <button 
              onClick={() => handleJoin(club.id, club.name)}
              disabled={club.joined}
              className={`w-full py-3 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                club.joined 
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default' 
                  : 'bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-100'
              }`}
            >
              {club.joined ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Member Active
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Join Society
                </>
              )}
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}