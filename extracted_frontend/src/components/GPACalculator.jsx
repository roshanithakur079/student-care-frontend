import React, { useState } from 'react';
import { Calculator, Plus, Trash2, Award } from 'lucide-react';

export default function GPACalculator() {
  const [subjects, setSubjects] = useState([{ id: 1, name: '', credits: '', grade: '' }]);

  const addSubject = () => {
    setSubjects([...subjects, { id: Date.now(), name: '', credits: '', grade: '' }]);
  };

  const updateSubject = (id, field, value) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const deleteSubject = (id) => {
    if (subjects.length > 1) setSubjects(subjects.filter(s => s.id !== id));
  };

  const calculateGPA = () => {
    const gradePoints = { 'O': 10, 'A+': 9, 'A': 8, 'B+': 7, 'B': 6, 'C': 5, 'F': 0 };
    let totalPoints = 0;
    let totalCredits = 0;
    
    subjects.forEach(s => {
      const gpa = gradePoints[s.grade.toUpperCase()] || 0;
      totalPoints += gpa * parseFloat(s.credits || 0);
      totalCredits += parseFloat(s.credits || 0);
    });
    
    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div className="bg-[#2f2f2f] border border-zinc-700 p-6 rounded-3xl shadow-xl">
        <h1 className="text-xl font-black text-white flex items-center gap-2">
          <Calculator className="w-6 h-6 text-emerald-400" /> SGPA / CGPA Calculator
        </h1>
        <p className="text-xs text-zinc-400 mt-1">Enter your credits and grades to estimate your performance.</p>
      </div>

      <div className="bg-[#2f2f2f] border border-zinc-700 p-6 rounded-3xl shadow-lg space-y-4">
        {subjects.map((s) => (
          <div key={s.id} className="flex gap-3">
            <input placeholder="Subject" className="bg-[#212121] border border-zinc-700 p-2.5 rounded-xl w-full text-xs" onChange={(e) => updateSubject(s.id, 'name', e.target.value)} />
            <input type="number" placeholder="Cr" className="bg-[#212121] border border-zinc-700 p-2.5 rounded-xl w-16 text-xs" onChange={(e) => updateSubject(s.id, 'credits', e.target.value)} />
            <input placeholder="Grade (O/A+/A...)" className="bg-[#212121] border border-zinc-700 p-2.5 rounded-xl w-24 text-xs uppercase" onChange={(e) => updateSubject(s.id, 'grade', e.target.value)} />
            <button onClick={() => deleteSubject(s.id)} className="text-zinc-500 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
        
        <button onClick={addSubject} className="text-emerald-400 text-xs font-bold flex items-center gap-1 hover:underline">
          <Plus className="w-4 h-4" /> Add Subject
        </button>
      </div>

      <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-3xl flex justify-between items-center">
        <div className="text-emerald-400 font-black">Estimated GPA: {calculateGPA()}</div>
        <Award className="w-8 h-8 text-emerald-400" />
      </div>
    </div>
  );
}