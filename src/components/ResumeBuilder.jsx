import React, { useState } from 'react';
import { FileText, Download, User, Briefcase, GraduationCap, Code, CheckCircle2 } from 'lucide-react';

export default function ResumeBuilder() {
  const [resumeData, setResumeData] = useState({
    name: "Manoj Kumar",
    email: "manoj.kumar@university.edu.in",
    phone: "+91 98765 43210",
    degree: "B.Tech in Computer Science & Engineering",
    cgpa: "8.5 CGPA",
    graduationYear: "2027",
    skills: "JavaScript, React, Node.js, Python, Data Structures & Algorithms, MongoDB, SQL",
    experience: "Software Engineering Intern at TechCorp (Summer 2025) - Developed REST APIs and improved query performance by 25%.",
    projects: "Placement & TPO Portal - Built a full-stack automated recruitment and student verification system."
  });

  const [toast, setToast] = useState('');

  const handleChange = (e) => {
    setResumeData({ ...resumeData, [e.target.name]: e.target.value });
  };

  const handleDownloadPDF = () => {
    // Trigger browser print dialog formatted nicely as a Resume PDF
    window.print();
    setToast("Resume print/download triggered successfully!");
    setTimeout(() => setToast(''), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in max-w-4xl mx-auto">
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-500 text-black px-5 py-3 rounded-2xl font-black text-xs shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {toast}
        </div>
      )}

      <div className="bg-[#2f2f2f] border border-zinc-700/80 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-[10px] bg-indigo-500/10 text-indigo-400 font-extrabold px-3 py-1 rounded-full border border-indigo-500/20">
            Step 3 Integration
          </span>
          <h2 className="text-xl font-black text-white pt-2">Automated Resume Builder</h2>
          <p className="text-xs text-zinc-400">Fill your details below and download an ATS-optimized professional resume.</p>
        </div>

        <button 
          onClick={handleDownloadPDF}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs px-6 py-3 rounded-2xl transition shadow-lg flex items-center gap-2 shrink-0">
          <Download className="w-4 h-4" /> Download Resume (PDF)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Editor Form */}
        <div className="bg-[#2f2f2f] border border-zinc-700 rounded-3xl p-6 space-y-4 text-xs">
          <h3 className="font-black text-white text-sm mb-2">Edit Resume Details</h3>
          
          <div className="space-y-1">
            <label className="font-bold text-zinc-400">Full Name</label>
            <input type="text" name="name" value={resumeData.name} onChange={handleChange} className="w-full bg-[#212121] border border-zinc-700 p-3 rounded-xl text-white outline-none" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-bold text-zinc-400">Email</label>
              <input type="text" name="email" value={resumeData.email} onChange={handleChange} className="w-full bg-[#212121] border border-zinc-700 p-3 rounded-xl text-white outline-none" />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-zinc-400">Phone</label>
              <input type="text" name="phone" value={resumeData.phone} onChange={handleChange} className="w-full bg-[#212121] border border-zinc-700 p-3 rounded-xl text-white outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-bold text-zinc-400">Degree & Branch</label>
              <input type="text" name="degree" value={resumeData.degree} onChange={handleChange} className="w-full bg-[#212121] border border-zinc-700 p-3 rounded-xl text-white outline-none" />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-zinc-400">CGPA & Year</label>
              <input type="text" name="cgpa" value={resumeData.cgpa} onChange={handleChange} className="w-full bg-[#212121] border border-zinc-700 p-3 rounded-xl text-white outline-none" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-zinc-400">Skills (Comma separated)</label>
            <input type="text" name="skills" value={resumeData.skills} onChange={handleChange} className="w-full bg-[#212121] border border-zinc-700 p-3 rounded-xl text-white outline-none" />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-zinc-400">Work Experience / Internship</label>
            <textarea rows="2" name="experience" value={resumeData.experience} onChange={handleChange} className="w-full bg-[#212121] border border-zinc-700 p-3 rounded-xl text-white outline-none" />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-zinc-400">Key Projects</label>
            <textarea rows="2" name="projects" value={resumeData.projects} onChange={handleChange} className="w-full bg-[#212121] border border-zinc-700 p-3 rounded-xl text-white outline-none" />
          </div>
        </div>

        {/* Live Resume Preview Card */}
        <div className="bg-white text-zinc-900 border border-zinc-300 rounded-3xl p-8 shadow-2xl space-y-6 font-sans flex flex-col justify-between">
          <div className="space-y-4">
            <div className="border-b border-zinc-300 pb-4">
              <h2 className="text-xl font-black uppercase tracking-wider text-zinc-900">{resumeData.name}</h2>
              <p className="text-xs text-zinc-600 font-medium">{resumeData.email} | {resumeData.phone}</p>
            </div>

            <div className="space-y-1">
              <h4 className="text-xs font-black uppercase tracking-wider text-indigo-700">Education</h4>
              <p className="text-xs font-bold text-zinc-800">{resumeData.degree}</p>
              <p className="text-[11px] text-zinc-600">{resumeData.cgpa} | Graduation Year: {resumeData.graduationYear}</p>
            </div>

            <div className="space-y-1">
              <h4 className="text-xs font-black uppercase tracking-wider text-indigo-700">Technical Skills</h4>
              <p className="text-xs text-zinc-700 leading-relaxed">{resumeData.skills}</p>
            </div>

            <div className="space-y-1">
              <h4 className="text-xs font-black uppercase tracking-wider text-indigo-700">Experience</h4>
              <p className="text-xs text-zinc-700 leading-relaxed">{resumeData.experience}</p>
            </div>

            <div className="space-y-1">
              <h4 className="text-xs font-black uppercase tracking-wider text-indigo-700">Projects</h4>
              <p className="text-xs text-zinc-700 leading-relaxed">{resumeData.projects}</p>
            </div>
          </div>

          <div className="text-center pt-4 border-t border-zinc-200 text-[10px] text-zinc-400">
            ATS-Optimized Format • Generated via University TPO Portal
          </div>
        </div>
      </div>
    </div>
  );
}