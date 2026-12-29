import React, { useState } from 'react';
import { Award, BookOpen, TrendingUp, CheckCircle2, FileText } from 'lucide-react';

export default function GradebookPage() {
  const [semesters, setSemesters] = useState([
    { sem: 'Semester IV', sgpa: '8.85', status: 'Passed', credits: '24 Credits' },
    { sem: 'Semester III', sgpa: '8.60', status: 'Passed', credits: '22 Credits' },
    { sem: 'Semester II', sgpa: '8.40', status: 'Passed', credits: '24 Credits' },
    { sem: 'Semester I', sgpa: '8.20', status: 'Passed', credits: '20 Credits' }
  ]);

  const currentCourses = [
    { code: 'CS301', name: 'Advanced Algorithms', credits: 4, grade: 'A+' },
    { code: 'CS302', name: 'Database Management Systems', credits: 4, grade: 'A' },
    { code: 'CS303', name: 'Operating Systems & Kernels', credits: 3, grade: 'A+' },
    { code: 'EC304', name: 'Computer Networks', credits: 3, grade: 'B+' }
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            📊 Academic Analytics
          </span>
          <h2 className="text-3xl font-black tracking-tight">Gradebook & CGPA Tracker</h2>
          <p className="text-purple-100 text-sm">Monitor semester SGPA, cumulative CGPA, course-wise grades, and academic transcripts.</p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
          <span className="text-xs font-bold text-slate-400">CUMULATIVE CGPA</span>
          <h3 className="text-3xl font-black text-slate-900">8.51 <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">Top 5%</span></h3>
          <p className="text-xs text-slate-500">Based on 4 completed semesters</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
          <span className="text-xs font-bold text-slate-400">TOTAL CREDITS EARNED</span>
          <h3 className="text-3xl font-black text-slate-900">90 / 160</h3>
          <p className="text-xs text-slate-500">Degree Progress: 56% Completed</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
          <span className="text-xs font-bold text-slate-400">ACADEMIC STANDING</span>
          <h3 className="text-3xl font-black text-purple-700">Honors</h3>
          <p className="text-xs text-slate-500">Maintained above 8.0 CGPA</p>
        </div>
      </div>

      {/* Current Semester Courses */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
        <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-purple-600" /> Current Semester (Sem V) Courses
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentCourses.map((c, i) => (
            <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full">{c.code}</span>
                <h4 className="font-extrabold text-slate-900 text-sm mt-1">{c.name}</h4>
                <p className="text-[11px] text-slate-500">Credits: {c.credits}</p>
              </div>
              <span className="text-sm font-black bg-white px-4 py-2 rounded-xl border border-slate-200 text-purple-700 shadow-sm">
                {c.grade}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}