import React, { useState } from 'react';
import { GraduationCap, Users, MessageSquare, CheckCircle2, Award, Briefcase } from 'lucide-react';

export default function AlumniPage() {
  const [mentors, setMentors] = useState([
    { id: 1, name: 'Aniket Sharma', role: 'Senior SDE at Google', batch: 'Batch of 2022', expertise: 'System Design, DSA, FAANG', requested: false },
    { id: 2, name: 'Priya Sen', role: 'Product Manager at Microsoft', batch: 'Batch of 2021', expertise: 'Product Strategy, UX, MBA', requested: false },
    { id: 3, name: 'Rohan Verma', role: 'AI Researcher at OpenAI', batch: 'Batch of 2023', expertise: 'Machine Learning, PyTorch', requested: true }
  ]);

  const [successMsg, setSuccessMsg] = useState(false);
  const [mentorName, setMentorName] = useState('');

  const handleConnect = (id, name) => {
    setMentors(mentors.map(m => m.id === id ? { ...m, requested: true } : m));
    setMentorName(name);
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 4000);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            🎓 Global Alumni Network
          </span>
          <h2 className="text-3xl font-black tracking-tight">Alumni & Career Mentorship</h2>
          <p className="text-purple-100 text-sm">Connect with successful university alumni across global tech giants for career mentoring and referrals.</p>
        </div>
      </div>

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <p className="text-xs font-bold">Mentorship request successfully sent to {mentorName}! They will connect with you via email shortly.</p>
        </div>
      )}

      {/* Mentors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mentors.map((mentor) => (
          <div key={mentor.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-purple-200 transition p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-black text-lg">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-extrabold bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                  {mentor.batch}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="font-extrabold text-slate-900 text-lg">{mentor.name}</h3>
                <h4 className="font-bold text-xs text-purple-600 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5" /> {mentor.role}
                </h4>
              </div>

              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-xs text-slate-600">
                <span className="font-bold text-slate-900 block mb-1">Expertise:</span>
                {mentor.expertise}
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-slate-50">
              <button 
                onClick={() => handleConnect(mentor.id, mentor.name)}
                disabled={mentor.requested}
                className={`w-full py-3 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-2 shadow-md ${
                  mentor.requested 
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default shadow-none' 
                    : 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-100'
                }`}
              >
                {mentor.requested ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Request Sent
                  </>
                ) : (
                  <>
                    <MessageSquare className="w-4 h-4" /> Request Mentorship
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}