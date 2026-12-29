import React, { useState } from 'react';
import { Briefcase, Building, MapPin, CheckCircle2, Search, Award, Clock } from 'lucide-react';

export default function PlacementsPage() {
  const [appliedIds, setAppliedIds] = useState([]);
  const [search, setSearch] = useState('');
  const [success, setSuccess] = useState(null);

  const jobs = [
    {
      id: 1,
      role: 'Software Development Engineer (SDE-1)',
      company: 'Google India',
      package: '₹28 LPA',
      location: 'Bangalore / Remote',
      type: 'Full-Time + Internship',
      deadline: '15 Aug 2026',
      badge:'Dream Offer'
    },
    {
      id: 2,
      role: 'Frontend React / Next.js Engineer',
      company: 'Microsoft',
      package: '₹24 LPA',
      location: 'Hyderabad',
      type: 'Full-Time',
      deadline: '20 Aug 2026',
      badge: 'Dream Offer'
    },
    {
      id: 3,
      role: 'Cloud & DevOps Associate',
      company: 'Amazon Web Services (AWS)',
      package: '₹22 LPA',
      location: 'Chennai',
      type: 'Full-Time',
      deadline: '25 Aug 2026',
      badge: 'Core Tech'
    },
    {
      id: 4,
      role: 'Data Science & AI Research Intern',
      company: 'Flipkart',
      package: '₹60,000 / month',
      location: 'Bangalore',
      type: '6 Months Internship',
      deadline: '10 Aug 2026',
      badge: 'Stipend'
    }
  ];

  const handleApply = (job) => {
    if (!appliedIds.includes(job.id)) {
      setAppliedIds([...appliedIds, job.id]);
      setSuccess(job.company);
      setTimeout(() => setSuccess(null), 3000);
    }
  };

  const filteredJobs = jobs.filter(j => 
    j.role.toLowerCase().includes(search.toLowerCase()) || 
    j.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            💼 Career & Placements Wing
          </span>
          <h2 className="text-3xl font-black tracking-tight">Campus Placement Drives & Internships</h2>
          <p className="text-purple-100 text-sm max-w-xl">Explore upcoming recruitment drives from top global tech giants, submit one-click resumes, and track interview schedules.</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center shrink-0">
          <span className="text-[10px] uppercase font-bold text-purple-200 block">Eligible CGPA Cutoff</span>
          <h4 className="text-xl font-black">7.5+ / 10 CGPA</h4>
        </div>
      </div>

      {success && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          Successfully applied to {success}! Your digital resume & transcript have been forwarded to the HR panel.
        </div>
      )}

      {/* Search Filter */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by company name (Google, Microsoft, Amazon) or role..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-purple-200 font-medium"
          />
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredJobs.map((job) => {
          const isApplied = appliedIds.includes(job.id);
          return (
            <div key={job.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4 flex flex-col justify-between hover:shadow-md transition">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase px-3 py-1 bg-purple-50 text-purple-700 rounded-lg">
                    {job.badge}
                  </span>
                  <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg">
                    {job.package}
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-slate-900 text-base">{job.role}</h3>
                  <p className="text-xs font-bold text-slate-500 flex items-center gap-1.5 mt-1">
                    <Building className="w-3.5 h-3.5 text-purple-600" /> {job.company}
                  </p>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-500">
                  <p className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> Location: <strong className="text-slate-700">{job.location}</strong>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> Application Deadline: <strong className="text-slate-700">{job.deadline}</strong>
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500">{job.type}</span>
                <button 
                  onClick={() => handleApply(job)}
                  disabled={isApplied}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${isApplied ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-100'}`}>
                  {isApplied ? <><CheckCircle2 className="w-4 h-4" /> Applied Successfully</> : <><Briefcase className="w-4 h-4" /> Apply Now</>}
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}