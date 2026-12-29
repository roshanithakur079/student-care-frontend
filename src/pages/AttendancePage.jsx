import React, { useState } from 'react';
import { Calendar, CheckCircle2, AlertTriangle, Clock, BookOpen, Check, X } from 'lucide-react';

export default function AttendancePage() {
  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Advanced Algorithms', totalClasses: 28, attended: 25, code: 'CSE301' },
    { id: 2, name: 'Database Management', totalClasses: 30, attended: 22, code: 'CSE302' },
    { id: 3, name: 'Operating Systems', totalClasses: 26, attended: 24, code: 'CSE303' },
    { id: 4, name: 'Computer Networks', totalClasses: 25, attended: 17, code: 'CSE304' }, // Low attendance warning example
  ]);

  const markAttendance = (id, status) => {
    setSubjects(prev => prev.map(sub => {
      if (sub.id === id) {
        const newTotal = sub.totalClasses + 1;
        const newAttended = status === 'present' ? sub.attended + 1 : sub.attended;
        return { ...sub, totalClasses: newTotal, attended: newAttended };
      }
      return sub;
    }));
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            📊 Academic Tracker
          </span>
          <h2 className="text-3xl font-black tracking-tight">Attendance & Timetable Manager</h2>
          <p className="text-purple-100 text-sm">Monitor your subject-wise attendance percentage and maintain the mandatory 75% threshold.</p>
        </div>
      </div>

      {/* Attendance Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {subjects.map((sub) => {
          const percentage = ((sub.attended / sub.totalClasses) * 100).toFixed(1);
          const isLow = percentage < 75;

          return (
            <div key={sub.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 bg-purple-50 text-purple-700 rounded-lg">
                    {sub.code}
                  </span>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${isLow ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'}`}>
                    {isLow ? <AlertTriangle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                    {percentage}%
                  </span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-base">{sub.name}</h3>
                <p className="text-xs text-slate-500">Attended {sub.attended} out of {sub.totalClasses} classes</p>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${isLow ? 'bg-rose-500' : 'bg-purple-600'}`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                ></div>
              </div>

              {/* Quick Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">Log Today's Class:</span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => markAttendance(sub.id, 'present')}
                    className="flex items-center gap-1 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl text-xs font-bold transition">
                    <Check className="w-3.5 h-3.5" /> Present
                  </button>
                  <button 
                    onClick={() => markAttendance(sub.id, 'absent')}
                    className="flex items-center gap-1 px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl text-xs font-bold transition">
                    <X className="w-3.5 h-3.5" /> Absent
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}