import React, { useState } from 'react';
import { GraduationCap, Calculator, Plus, Trash2, CheckCircle2 } from 'lucide-react';

export default function GradeCalculatorPage() {
  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Advanced Algorithms', credits: 4, gradePoint: 10 },
    { id: 2, name: 'Artificial Intelligence & ML', credits: 4, gradePoint: 9 },
    { id: 3, name: 'Cloud Computing Architecture', credits: 3, gradePoint: 10 },
    { id: 4, name: 'Cyber Security & Ethics', credits: 3, gradePoint: 8 },
  ]);

  const [subName, setSubName] = useState('');
  const [subCredits, setSubCredits] = useState('4');
  const [subGrade, setSubGrade] = useState('10');

  const addSubject = (e) => {
    e.preventDefault();
    if (!subName.trim()) return;

    const newSub = {
      id: Date.now(),
      name: subName,
      credits: parseInt(subCredits),
      gradePoint: parseInt(subGrade),
    };

    setSubjects([...subjects, newSub]);
    setSubName('');
  };

  const removeSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  // SGPA Calculation Formula
  const totalCredits = subjects.reduce((acc, curr) => acc + curr.credits, 0);
  const totalGradePoints = subjects.reduce((acc, curr) => acc + (curr.credits * curr.gradePoint), 0);
  const calculatedSGPA = totalCredits > 0 ? (totalGradePoints / totalCredits).toFixed(2) : '0.00';

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            🎓 Academic Performance
          </span>
          <h2 className="text-3xl font-black tracking-tight">Interactive SGPA & CGPA Calculator</h2>
          <p className="text-purple-100 text-sm max-w-xl">Calculate your semester grade point average in real-time with our automated credit-weighted engine.</p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20 text-center shrink-0">
          <span className="text-[10px] uppercase font-bold text-purple-200 block">Calculated SGPA</span>
          <h3 className="text-3xl font-black text-white">{calculatedSGPA} / 10</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Add Subject Form */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 lg:col-span-1 h-fit">
          <h3 className="font-black text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
            <Plus className="w-5 h-5 text-purple-600" /> Add Course / Subject
          </h3>

          <form onSubmit={addSubject} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase text-slate-500">Course Name</label>
              <input 
                type="text" 
                placeholder="e.g. Database Management"
                value={subName}
                onChange={(e) => setSubName(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-purple-200 font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase text-slate-500">Credits</label>
              <select 
                value={subCredits}
                onChange={(e) => setSubCredits(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none font-bold text-slate-700">
                <option value="1">1 Credit</option>
                <option value="2">2 Credits</option>
                <option value="3">3 Credits</option>
                <option value="4">4 Credits</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase text-slate-500">Secured Grade Point</label>
              <select 
                value={subGrade}
                onChange={(e) => setSubGrade(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none font-bold text-slate-700">
                <option value="10">O (10 Points - 90% & above)</option>
                <option value="9">A+ (9 Points - 80-89%)</option>
                <option value="8">A (8 Points - 70-79%)</option>
                <option value="7">B+ (7 Points - 60-69%)</option>
                <option value="6">B (6 Points - 50-59%)</option>
              </select>
            </div>

            <button 
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 rounded-xl text-xs transition shadow-lg shadow-purple-100 flex items-center justify-center gap-2 mt-2">
              Add to Calculation
            </button>
          </form>
        </div>

        {/* Subjects Table / List */}
        <div className="space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-slate-900 text-lg">Enrolled Courses Breakdown</h3>
            <span className="text-xs font-bold text-slate-500 bg-white px-3 py-1.5 rounded-xl border border-slate-100 shadow-sm">
              Total Credits: {totalCredits}
            </span>
          </div>

          <div className="space-y-3">
            {subjects.map((sub) => (
              <div key={sub.id} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between gap-4">
                <div>
                  <h4 className="font-black text-slate-900 text-sm">{sub.name}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Credits: {sub.credits} &bull; Grade Point: {sub.gradePoint}/10</p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-xs font-black text-purple-700 bg-purple-50 px-3 py-1.5 rounded-xl">
                    {sub.credits * sub.gradePoint} Points
                  </span>
                  <button 
                    onClick={() => removeSubject(sub.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}