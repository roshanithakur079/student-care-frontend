import React, { useState } from 'react';
import { BookOpen, Download, Search, FileText, CheckCircle2, Bookmark, Star } from 'lucide-react';

export default function StudyMaterialPage() {
  const [search, setSearch] = useState('');
  const [semester, setSemester] = useState('All Semesters');
  const [downloadedId, setDownloadedId] = useState(null);

  const materials = [
    {
      id: 1,
      title: 'Data Structures & Algorithms Complete Notes (CSE-201)',
      category: 'Lecture Notes',
      semester: 'Sem 3',
      downloads: '1.4k',
      size: '14.2 MB',
      format: 'PDF'
    },
    {
      id: 2,
      title: 'Operating Systems Previous Year End-Sem Question Papers (2023-25)',
      category: 'PYQs',
      semester: 'Sem 4',
      downloads: '2.1k',
      size: '8.5 MB',
      format: 'PDF'
    },
    {
      id: 3,
      title: 'Artificial Intelligence & Machine Learning Lab Manual',
      category: 'Lab Manual',
      semester: 'Sem 6',
      downloads: '950',
      size: '22.1 MB',
      format: 'PDF'
    },
    {
      id: 4,
      title: 'Database Management Systems Quick Revision Cheat Sheet',
      category: 'Cheat Sheet',
      semester: 'Sem 4',
      downloads: '3.2k',
      size: '3.4 MB',
      format: 'PDF'
    }
  ];

  const handleDownload = (id) => {
    setDownloadedId(id);
    setTimeout(() => setDownloadedId(null), 3000);
  };

  const filteredMaterials = materials.filter(item => 
    item.title.toLowerCase().includes(search.toLowerCase()) &&
    (semester === 'All Semesters' || item.semester === semester)
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            📚 Academic Vault
          </span>
          <h2 className="text-3xl font-black tracking-tight">Study Material, Notes & PYQs</h2>
          <p className="text-purple-100 text-sm max-w-xl">Access verified faculty lecture notes, previous year question papers, and lab manuals compiled by university toppers.</p>
        </div>
      </div>

      {downloadedId && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          Study material downloaded successfully to your device!
        </div>
      )}

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search notes, algorithms, operating systems, question papers..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-purple-200 font-medium"
          />
        </div>

        <select 
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          className="px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none font-bold text-slate-700 w-full md:w-auto">
          <option value="All Semesters">All Semesters</option>
          <option value="Sem 3">Sem 3</option>
          <option value="Sem 4">Sem 4</option>
          <option value="Sem 6">Sem 6</option>
        </select>
      </div>

      {/* Materials List */}
      <div className="space-y-4">
        {filteredMaterials.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:shadow-md transition">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-purple-50 text-purple-700 rounded-2xl flex items-center justify-center shrink-0 font-black">
                <FileText className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 bg-purple-50 text-purple-700 rounded-lg">
                    {item.category}
                  </span>
                  <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                    {item.semester}
                  </span>
                </div>
                <h3 className="font-black text-slate-900 text-base">{item.title}</h3>
                <p className="text-xs text-slate-400 font-medium">Downloads: {item.downloads} &bull; File Size: {item.size} &bull; Format: {item.format}</p>
              </div>
            </div>

            <button 
              onClick={() => handleDownload(item.id)}
              className={`px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 shrink-0 ${downloadedId === item.id ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-100'}`}>
              {downloadedId === item.id ? <><CheckCircle2 className="w-4 h-4" /> Downloaded</> : <><Download className="w-4 h-4" /> Download PDF</>}
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}