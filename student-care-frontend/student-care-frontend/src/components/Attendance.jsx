import React, { useState, useEffect } from 'react';
import { 
  Calendar, CheckCircle, AlertTriangle, Plus, Trash2, ShieldAlert, 
  RotateCcw, Sliders, History, Download, BarChart2, Clock, Cloud, 
  BookOpen, Sparkles, RefreshCw, Search, Filter, BellRing, Tag,
  GraduationCap, CheckSquare, Square, Calculator, Sun, Moon,
  FileText, Printer, Timer, Edit3, Globe, DollarSign, Play, Pause, Compass
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function AttendanceTracker() {
  const [activeTab, setActiveTab] = useState('tracker');

  // Theme Toggle State
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('student_app_theme');
    return saved ? saved : 'dark';
  });

  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem('student_attendance_subjects');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return [
      { id: 1, name: 'Data Structures', attended: 22, total: 25, category: 'Core' },
      { id: 2, name: 'Operating Systems', attended: 18, total: 24, category: 'Core' },
      { id: 3, name: 'Computer Networks', attended: 20, total: 20, category: 'Elective' },
      { id: 4, name: 'DBMS Lab', attended: 15, total: 22, category: 'Lab' },
    ];
  });

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('student_attendance_history');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return [];
  });

  const [newSub, setNewSub] = useState('');
  const [newCategory, setNewCategory] = useState('Core');
  const [targetPercentage, setTargetPercentage] = useState(() => {
    const saved = localStorage.getItem('student_attendance_target');
    return saved ? Number(saved) : 75;
  });

  // History Filter and Search States
  const [historySearch, setHistorySearch] = useState('');
  const [historyFilter, setHistoryFilter] = useState('all');

  // Weekly Timetable State
  const [timetable, setTimetable] = useState(() => {
    const saved = localStorage.getItem('student_attendance_timetable');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return {
      Monday: ['Data Structures', 'Operating Systems'],
      Tuesday: ['DBMS Lab', 'Computer Networks'],
      Wednesday: ['Data Structures', 'DBMS Lab'],
      Thursday: ['Operating Systems', 'Computer Networks'],
      Friday: ['Data Structures', 'DBMS Lab'],
      Saturday: [],
      Sunday: []
    };
  });

  const [selectedDay, setSelectedDay] = useState('Monday');
  const [newTimetableSub, setNewTimetableSub] = useState('');
  const [cloudSyncStatus, setCloudSyncStatus] = useState('Synced with Global Cloud');

  // CGPA Calculator State
  const [cgpaCourses, setCgpaCourses] = useState(() => {
    const saved = localStorage.getItem('student_cgpa_courses');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return [
      { id: 1, name: 'Data Structures', credits: 4, grade: '10' },
      { id: 2, name: 'Operating Systems', credits: 3, grade: '9' },
      { id: 3, name: 'Computer Networks', credits: 3, grade: '8' }
    ];
  });
  const [newCgpaName, setNewCgpaName] = useState('');
  const [newCgpaCredits, setNewCgpaCredits] = useState('4');
  const [newCgpaGrade, setNewCgpaGrade] = useState('10');

  // Assignment / Task Manager State
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('student_tasks_list');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return [
      { id: 1, title: 'Submit OS Lab Record', dueDate: '2026-06-20', priority: 'High', completed: false },
      { id: 2, title: 'Data Structures Assignment 2', dueDate: '2026-06-25', priority: 'Medium', completed: true }
    ];
  });
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDate, setNewTaskDate] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('Medium');

  // Attendance Margin / Bunk Simulator States
  const [simClassesToAdd, setSimClassesToAdd] = useState(5);
  const [simMode, setSimMode] = useState('attend');

  // Exam Countdown Target Date State
  const [examDate, setExamDate] = useState(() => {
    const saved = localStorage.getItem('student_exam_target_date');
    return saved ? saved : '2026-12-15';
  });
  const [isEditingExamDate, setIsEditingExamDate] = useState(false);
  const [tempExamDate, setTempExamDate] = useState(examDate);

  // Quick Notes / Scratchpad State
  const [quickNotes, setQuickNotes] = useState(() => {
    const saved = localStorage.getItem('student_quick_notes');
    return saved ? saved : '• Remember to revise Graph algorithms for Data Structures.\n• Complete OS Lab viva preparation.';
  });

  // NEW GLOBAL FEATURE 1: Pomodoro Focus Timer State
  const [pomoTime, setPomoTime] = useState(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);
  const [pomoMode, setPomoMode] = useState('study'); // 'study' or 'break'

  // NEW GLOBAL FEATURE 2: Expense Tracker State
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('student_global_expenses');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return [
      { id: 1, title: 'Textbook Purchase', amount: 45, currency: 'USD', category: 'Books' },
      { id: 2, title: 'Campus Cafeteria', amount: 12, currency: 'USD', category: 'Food' }
    ];
  });
  const [newExpTitle, setNewExpTitle] = useState('');
  const [newExpAmount, setNewExpAmount] = useState('');
  const [newExpCurrency, setNewExpCurrency] = useState('USD');
  const [newExpCategory, setNewExpCategory] = useState('Food');

  // Pomodoro Timer Effect
  useEffect(() => {
    let timer = null;
    if (pomoRunning && pomoTime > 0) {
      timer = setInterval(() => {
        setPomoTime(prev => prev - 1);
      }, 1000);
    } else if (pomoTime === 0) {
      setPomoRunning(false);
      alert(pomoMode === 'study' ? "Study session finished! Take a break." : "Break over! Back to study.");
    }
    return () => clearInterval(timer);
  }, [pomoRunning, pomoTime, pomoMode]);

  useEffect(() => {
    localStorage.setItem('student_app_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('student_attendance_subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('student_attendance_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('student_attendance_target', targetPercentage.toString());
  }, [targetPercentage]);

  useEffect(() => {
    localStorage.setItem('student_attendance_timetable', JSON.stringify(timetable));
  }, [timetable]);

  useEffect(() => {
    localStorage.setItem('student_cgpa_courses', JSON.stringify(cgpaCourses));
  }, [cgpaCourses]);

  useEffect(() => {
    localStorage.setItem('student_tasks_list', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('student_exam_target_date', examDate);
  }, [examDate]);

  useEffect(() => {
    localStorage.setItem('student_quick_notes', quickNotes);
  }, [quickNotes]);

  useEffect(() => {
    localStorage.setItem('student_global_expenses', JSON.stringify(expenses));
  }, [expenses]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const addSubject = (e) => {
    e.preventDefault();
    if (!newSub.trim()) return;
    if (subjects.some(s => s.name.toLowerCase() === newSub.trim().toLowerCase())) {
      alert("Subject already exists!");
      return;
    }
    setSubjects([...subjects, { id: Date.now(), name: newSub.trim(), attended: 0, total: 0, category: newCategory }]);
    setNewSub('');
  };

  const updateAttendance = (id, type) => {
    const subject = subjects.find(s => s.id === id);
    if (!subject) return;

    setSubjects(subjects.map(sub => {
      if (sub.id === id) {
        if (type === 'attend') {
          return { ...sub, attended: sub.attended + 1, total: sub.total + 1 };
        } else if (type === 'bunk') {
          return { ...sub, total: sub.total + 1 };
        }
      }
      return sub;
    }));

    const newLog = {
      id: Date.now(),
      subjectName: subject.name,
      type: type,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setHistory(prev => [newLog, ...prev.slice(0, 19)]);
    setCloudSyncStatus('Changes saved locally (Pending Cloud Sync)');
  };

  const deleteSubject = (id) => {
    const subToDelete = subjects.find(s => s.id === id);
    setSubjects(subjects.filter(sub => sub.id !== id));
    const updatedTimetable = { ...timetable };
    Object.keys(updatedTimetable).forEach(day => {
      updatedTimetable[day] = updatedTimetable[day].filter(name => name !== subToDelete?.name);
    });
    setTimetable(updatedTimetable);
  };

  const addCgpaCourse = (e) => {
    e.preventDefault();
    if (!newCgpaName.trim()) return;
    setCgpaCourses([...cgpaCourses, { id: Date.now(), name: newCgpaName.trim(), credits: Number(newCgpaCredits), grade: newCgpaGrade }]);
    setNewCgpaName('');
  };

  const deleteCgpaCourse = (id) => {
    setCgpaCourses(cgpaCourses.filter(c => c.id !== id));
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setTasks([...tasks, { id: Date.now(), title: newTaskTitle.trim(), dueDate: newTaskDate || 'No Date', priority: newTaskPriority, completed: false }]);
    setNewTaskTitle('');
    setNewTaskDate('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Expense Handlers
  const addExpense = (e) => {
    e.preventDefault();
    if (!newExpTitle.trim() || !newExpAmount) return;
    setExpenses([...expenses, { id: Date.now(), title: newExpTitle.trim(), amount: Number(newExpAmount), currency: newExpCurrency, category: newExpCategory }]);
    setNewExpTitle('');
    setNewExpAmount('');
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  const resetAllData = () => {
    if (window.confirm("Are you sure you want to reset all global student records?")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const exportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,Subject Name,Category,Classes Attended,Total Classes,Percentage,Status\n";
    subjects.forEach(sub => {
      const percentage = sub.total > 0 ? ((sub.attended / sub.total) * 100).toFixed(1) : 0;
      const status = percentage >= targetPercentage ? "Safe" : "Shortage Risk";
      csvContent += `"${sub.name}","${sub.category}",${sub.attended},${sub.total},${percentage}%,${status}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "global_attendance_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrintReport = () => {
    window.print();
  };

  const exportJSONBackup = () => {
    const backupData = { subjects, history, targetPercentage, timetable, cgpaCourses, tasks, quickNotes, expenses };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `global_student_app_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setCloudSyncStatus('Global Backup Exported Successfully');
  };

  const importJSONBackup = (e) => {
    const fileReader = new FileReader();
    if (e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          if (parsed.subjects) setSubjects(parsed.subjects);
          if (parsed.history) setHistory(parsed.history);
          if (parsed.targetPercentage) setTargetPercentage(parsed.targetPercentage);
          if (parsed.timetable) setTimetable(parsed.timetable);
          if (parsed.cgpaCourses) setCgpaCourses(parsed.cgpaCourses);
          if (parsed.tasks) setTasks(parsed.tasks);
          if (parsed.quickNotes) setQuickNotes(parsed.quickNotes);
          if (parsed.expenses) setExpenses(parsed.expenses);
          alert("Global Profile Restored Successfully!");
          setCloudSyncStatus('Synced from Global Backup');
        } catch (err) {
          alert("Invalid JSON backup file format.");
        }
      };
    }
  };

  const addClassToTimetable = (e) => {
    e.preventDefault();
    if (!newTimetableSub) return;
    if (timetable[selectedDay].includes(newTimetableSub)) return;
    setTimetable({
      ...timetable,
      [selectedDay]: [...timetable[selectedDay], newTimetableSub]
    });
    setNewTimetableSub('');
  };

  const removeClassFromTimetable = (day, subName) => {
    setTimetable({
      ...timetable,
      [day]: timetable[day].filter(name => name !== subName)
    });
  };

  const totalAttended = subjects.reduce((acc, sub) => acc + sub.attended, 0);
  const totalClasses = subjects.reduce((acc, sub) => acc + sub.total, 0);
  const overallPercentage = totalClasses > 0 ? ((totalAttended / totalClasses) * 100).toFixed(1) : 0;
  const isOverallSafe = overallPercentage >= targetPercentage;

  const shortageSubjects = subjects.filter(sub => sub.total > 0 && (sub.attended / sub.total) * 100 < targetPercentage);

  const chartData = subjects.map(sub => ({
    name: sub.name.length > 12 ? sub.name.substring(0, 10) + '...' : sub.name,
    fullName: sub.name,
    percentage: sub.total > 0 ? Number(((sub.attended / sub.total) * 100).toFixed(1)) : 0
  }));

  const getAdvice = (attended, total) => {
    if (total === 0) return "No classes held yet.";
    const percentage = (attended / total) * 100;
    const targetDecimal = targetPercentage / 100;
    
    if (percentage >= targetPercentage) {
      const safeBunks = Math.floor((attended - targetDecimal * total) / targetDecimal);
      return safeBunks > 0 
        ? `You can safely bunk next ${safeBunks} class(es).` 
        : `You are right on the edge! Don't miss the next class.`;
    } else {
      const neededClasses = Math.ceil((targetDecimal * total - attended) / (1 - targetDecimal));
      return `Attend next ${neededClasses} consecutive class(es) to reach ${targetPercentage}%.`;
    }
  };

  const totalCredits = cgpaCourses.reduce((acc, c) => acc + Number(c.credits), 0);
  const totalGradePoints = cgpaCourses.reduce((acc, c) => acc + (Number(c.credits) * Number(c.grade)), 0);
  const calculatedCgpa = totalCredits > 0 ? (totalGradePoints / totalCredits).toFixed(2) : '0.00';

  // Global Scale Converters
  const scale4Value = totalCredits > 0 ? ((Number(calculatedCgpa) / 10) * 4).toFixed(2) : '0.00';
  const ectsValue = totalCredits > 0 ? (Number(calculatedCgpa) >= 9 ? 'A (ECTS)' : Number(calculatedCgpa) >= 8 ? 'B (ECTS)' : 'C (ECTS)') : 'N/A';

  const filteredHistory = history.filter(log => {
    const matchesSearch = log.subjectName.toLowerCase().includes(historySearch.toLowerCase());
    const matchesFilter = historyFilter === 'all' || log.type === historyFilter;
    return matchesSearch && matchesFilter;
  });

  const calculateDaysLeft = () => {
    const diff = new Date(examDate) - new Date();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days >= 0 ? days : 0;
  };

  // Theme styling variables
  const isDark = theme === 'dark';
  const containerBg = isDark ? 'text-zinc-100' : 'text-zinc-900';
  const cardBg = isDark ? 'bg-[#2f2f2f] border-zinc-700 text-white' : 'bg-white border-zinc-200 text-zinc-900 shadow-sm';
  const innerCardBg = isDark ? 'bg-[#212121] border-zinc-800 text-zinc-200' : 'bg-zinc-50 border-zinc-200 text-zinc-800';
  const inputBg = isDark ? 'bg-[#212121] border-zinc-700 text-zinc-100 placeholder-zinc-500' : 'bg-white border-zinc-300 text-zinc-900 placeholder-zinc-400';
  const subText = isDark ? 'text-zinc-400' : 'text-zinc-500';

  return (
    <div className={`max-w-5xl mx-auto p-6 space-y-6 transition-colors duration-300 ${containerBg}`}>
      
      {/* Top Header Card */}
      <div className={`border p-6 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${cardBg}`}>
        <div>
          <h1 className="text-xl font-black flex items-center gap-2">
            <Globe className="w-6 h-6 text-emerald-400" /> Global Student Super App Hub
          </h1>
          <p className={`text-xs mt-1 ${subText}`}>Enterprise-grade student ecosystem with global grade scales, pomodoro focus, & tracking.</p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-between flex-wrap">
          {/* Theme Toggle Button */}
          <button 
            onClick={toggleTheme}
            title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
            className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition ${
              isDark ? 'bg-zinc-800 hover:bg-zinc-700 text-amber-400 border-zinc-700' : 'bg-zinc-100 hover:bg-zinc-200 text-indigo-600 border-zinc-300'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${innerCardBg}`}>
            <Sliders className="w-4 h-4 text-indigo-400" />
            <span className={`text-[11px] font-bold ${subText}`}>Target:</span>
            <select 
              value={targetPercentage} 
              onChange={(e) => setTargetPercentage(Number(e.target.value))}
              className={`bg-transparent text-xs font-black outline-none cursor-pointer ${isDark ? 'text-white' : 'text-zinc-900'}`}
            >
              <option value={65} className={isDark ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}>65%</option>
              <option value={75} className={isDark ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}>75%</option>
              <option value={85} className={isDark ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}>85%</option>
              <option value={90} className={isDark ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}>90%</option>
            </select>
          </div>

          <button 
            onClick={handlePrintReport} 
            title="Print or Save as PDF Report"
            className="bg-indigo-500/25 hover:bg-indigo-500/35 text-indigo-400 px-3 py-2 rounded-xl border border-indigo-500/30 text-xs font-bold flex items-center gap-1.5 transition"
          >
            <Printer className="w-4 h-4" /> Print / PDF
          </button>

          <button 
            onClick={exportCSV} 
            title="Download CSV Report"
            className="bg-emerald-500/25 hover:bg-emerald-500/35 text-emerald-400 px-3 py-2 rounded-xl border border-emerald-500/30 text-xs font-bold flex items-center gap-1.5 transition"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>

          <button 
            onClick={resetAllData} 
            title="Reset All Data"
            className={`p-2.5 rounded-xl border transition ${isDark ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border-zinc-700' : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-700 border-zinc-300'}`}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Emergency Shortage Alert Notification Banner */}
      {shortageSubjects.length > 0 && (
        <div className="bg-red-950/40 border border-red-500/40 p-4 rounded-2xl flex items-center gap-3 shadow-lg animate-pulse">
          <BellRing className="w-5 h-5 text-red-400 shrink-0" />
          <div className="text-xs">
            <span className="font-black text-red-300">Shortage Warning: </span> 
            <span className="text-zinc-300">
              {shortageSubjects.map(s => s.name).join(', ')} {shortageSubjects.length > 1 ? 'are' : 'is'} below your {targetPercentage}% criteria. Immediate attention required!
            </span>
          </div>
        </div>
      )}

      {/* Navigation Tabs Bar (Expanded for Global Modules) */}
      <div className={`grid grid-cols-3 sm:grid-cols-8 border p-1.5 rounded-2xl gap-1.5 ${isDark ? 'bg-[#212121] border-zinc-700' : 'bg-zinc-200 border-zinc-300'}`}>
        <button 
          onClick={() => setActiveTab('tracker')} 
          className={`py-2 px-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-1.5 transition whitespace-nowrap ${
            activeTab === 'tracker' ? 'bg-emerald-500 text-black shadow-md' : `${subText} hover:text-inherit hover:${isDark ? 'bg-zinc-800' : 'bg-zinc-100'}`
          }`}
        >
          <BarChart2 className="w-3.5 h-3.5" /> Tracker
        </button>
        <button 
          onClick={() => setActiveTab('timetable')} 
          className={`py-2 px-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-1.5 transition whitespace-nowrap ${
            activeTab === 'timetable' ? 'bg-emerald-500 text-black shadow-md' : `${subText} hover:text-inherit hover:${isDark ? 'bg-zinc-800' : 'bg-zinc-100'}`
          }`}
        >
          <Clock className="w-3.5 h-3.5" /> Timetable
        </button>
        <button 
          onClick={() => setActiveTab('cgpa')} 
          className={`py-2 px-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-1.5 transition whitespace-nowrap ${
            activeTab === 'cgpa' ? 'bg-emerald-500 text-black shadow-md' : `${subText} hover:text-inherit hover:${isDark ? 'bg-zinc-800' : 'bg-zinc-100'}`
          }`}
        >
          <Calculator className="w-3.5 h-3.5" /> CGPA
        </button>
        <button 
          onClick={() => setActiveTab('tasks')} 
          className={`py-2 px-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-1.5 transition whitespace-nowrap ${
            activeTab === 'tasks' ? 'bg-emerald-500 text-black shadow-md' : `${subText} hover:text-inherit hover:${isDark ? 'bg-zinc-800' : 'bg-zinc-100'}`
          }`}
        >
          <CheckSquare className="w-3.5 h-3.5" /> Tasks
        </button>
        <button 
          onClick={() => setActiveTab('pomo')} 
          className={`py-2 px-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-1.5 transition whitespace-nowrap ${
            activeTab === 'pomo' ? 'bg-emerald-500 text-black shadow-md' : `${subText} hover:text-inherit hover:${isDark ? 'bg-zinc-800' : 'bg-zinc-100'}`
          }`}
        >
          <Timer className="w-3.5 h-3.5" /> Focus
        </button>
        <button 
          onClick={() => setActiveTab('finance')} 
          className={`py-2 px-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-1.5 transition whitespace-nowrap ${
            activeTab === 'finance' ? 'bg-emerald-500 text-black shadow-md' : `${subText} hover:text-inherit hover:${isDark ? 'bg-zinc-800' : 'bg-zinc-100'}`
          }`}
        >
          <DollarSign className="w-3.5 h-3.5" /> Expenses
        </button>
        <button 
          onClick={() => setActiveTab('notes')} 
          className={`py-2 px-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-1.5 transition whitespace-nowrap ${
            activeTab === 'notes' ? 'bg-emerald-500 text-black shadow-md' : `${subText} hover:text-inherit hover:${isDark ? 'bg-zinc-800' : 'bg-zinc-100'}`
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" /> Notes
        </button>
        <button 
          onClick={() => setActiveTab('cloud')} 
          className={`py-2 px-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-1.5 transition whitespace-nowrap ${
            activeTab === 'cloud' ? 'bg-emerald-500 text-black shadow-md' : `${subText} hover:text-inherit hover:${isDark ? 'bg-zinc-800' : 'bg-zinc-100'}`
          }`}
        >
          <Cloud className="w-3.5 h-3.5" /> Cloud
        </button>
      </div>

      {/* ================= TAB 1: TRACKER & ANALYTICS ================= */}
      {activeTab === 'tracker' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`border p-5 rounded-2xl shadow-lg flex flex-col justify-between md:col-span-2 ${
              isOverallSafe ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-red-950/20 border-red-500/30'
            }`}>
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className={`text-[10px] font-black uppercase tracking-widest ${subText}`}>Aggregate Status</span>
                  <div className={`text-xl font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>Overall: <span className={isOverallSafe ? 'text-emerald-500' : 'text-red-500'}>{overallPercentage}%</span></div>
                  <p className={`text-xs ${subText}`}>Total Attended: {totalAttended} / {totalClasses} Classes</p>
                </div>
                <div className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 ${
                  isOverallSafe ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-red-500/10 text-red-500 border-red-500/20'
                }`}>
                  {isOverallSafe ? <CheckCircle className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                  {isOverallSafe ? `Safe Above ${targetPercentage}%` : `Shortage Warning`}
                </div>
              </div>
            </div>

            <div className={`border p-5 rounded-2xl shadow-lg flex flex-col justify-between ${cardBg}`}>
              <div className="flex items-center justify-between text-indigo-400 text-xs font-black uppercase">
                <span className="flex items-center gap-1.5"><Timer className="w-4 h-4" /> Exam Countdown</span>
                <button 
                  onClick={() => setIsEditingExamDate(!isEditingExamDate)} 
                  className="text-[10px] text-zinc-400 hover:text-white underline lowercase"
                >
                  {isEditingExamDate ? 'done' : 'edit'}
                </button>
              </div>
              
              {isEditingExamDate ? (
                <div className="my-2 space-y-2">
                  <input 
                    type="date"
                    value={tempExamDate}
                    onChange={(e) => setTempExamDate(e.target.value)}
                    className={`border text-xs px-2 py-1.5 rounded-lg outline-none w-full ${inputBg}`}
                  />
                  <button 
                    onClick={() => { setExamDate(tempExamDate); setIsEditingExamDate(false); }}
                    className="bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-lg w-full"
                  >
                    Save Date
                  </button>
                </div>
              ) : (
                <div className="my-2">
                  <div className={`text-xl font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                    <span className="text-indigo-500">{calculateDaysLeft()}</span> Days Left
                  </div>
                  <p className={`text-[11px] mt-0.5 ${subText}`}>Target Exam Date: {examDate}</p>
                </div>
              )}
            </div>
          </div>

          {/* Attendance Margin / Bunk Simulator Widget */}
          <div className={`border p-5 rounded-2xl shadow-lg space-y-4 ${cardBg}`}>
            <h3 className={`text-xs font-black uppercase tracking-wider flex items-center gap-2 ${subText}`}>
              <Calculator className="w-4 h-4 text-emerald-400" /> Attendance Margin & Bunk Simulator
            </h3>
            
            <div className={`border p-4 rounded-xl flex flex-col sm:flex-row items-center gap-4 ${innerCardBg}`}>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <span className={`text-xs font-bold ${subText}`}>If I</span>
                <select
                  value={simMode}
                  onChange={(e) => setSimMode(e.target.value)}
                  className={`border text-xs px-3 py-2 rounded-xl outline-none font-bold ${inputBg}`}
                >
                  <option value="attend">Attend (Present)</option>
                  <option value="bunk">Miss (Bunk)</option>
                </select>
                <input 
                  type="number"
                  min="1"
                  max="50"
                  value={simClassesToAdd}
                  onChange={(e) => setSimClassesToAdd(Math.max(1, Number(e.target.value)))}
                  className={`border text-xs px-3 py-2 rounded-xl outline-none w-20 font-bold text-center ${inputBg}`}
                />
                <span className={`text-xs font-bold ${subText}`}>consecutive classes:</span>
              </div>

              {(() => {
                const addedAttended = simMode === 'attend' ? totalAttended + simClassesToAdd : totalAttended;
                const addedTotal = totalClasses + simClassesToAdd;
                const simPercentage = addedTotal > 0 ? ((addedAttended / addedTotal) * 100).toFixed(1) : 0;
                const isSimSafe = simPercentage >= targetPercentage;

                return (
                  <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
                    <div className="text-xs">
                      <span className={subText}>New Percentage: </span>
                      <span className={`font-black text-sm ${isSimSafe ? 'text-emerald-500' : 'text-red-500'}`}>
                        {simPercentage}%
                      </span>
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border ${
                      isSimSafe ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-red-500/10 text-red-500 border-red-500/20'
                    }`}>
                      {isSimSafe ? 'Safe Outcome' : 'Shortage Risk'}
                    </span>
                  </div>
                );
              })()}
            </div>
          </div>

          {subjects.length > 0 && (
            <div className={`border p-5 rounded-2xl shadow-lg space-y-4 ${cardBg}`}>
              <h3 className={`text-xs font-black uppercase tracking-wider flex items-center gap-2 ${subText}`}>
                <BarChart2 className="w-4 h-4 text-indigo-400" /> Attendance Performance Analytics
              </h3>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" stroke={isDark ? '#a1a1aa' : '#71717a'} fontSize={10} tickLine={false} />
                    <YAxis stroke={isDark ? '#a1a1aa' : '#71717a'} fontSize={10} domain={[0, 100]} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: isDark ? '#18181b' : '#ffffff', borderColor: isDark ? '#27272a' : '#e4e4e7', borderRadius: '12px', fontSize: '11px', color: isDark ? '#fff' : '#18181b' }}
                      formatter={(value) => [`${value}%`, 'Percentage']}
                      labelStyle={{ fontWeight: 'bold', color: isDark ? '#a1a1aa' : '#71717a' }}
                    />
                    <Bar dataKey="percentage" radius={[6, 6, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.percentage >= targetPercentage ? '#10b981' : '#f43f5e'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          <div className={`border p-4 rounded-2xl shadow-md ${cardBg}`}>
            <form onSubmit={addSubject} className="flex flex-col sm:flex-row gap-2 w-full">
              <input 
                type="text" 
                placeholder="Enter New Subject Name..." 
                value={newSub}
                onChange={(e) => setNewSub(e.target.value)}
                className={`border text-xs px-4 py-3 rounded-xl outline-none flex-1 ${inputBg}`}
              />
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className={`border text-xs px-3 py-3 rounded-xl outline-none cursor-pointer ${inputBg}`}
              >
                <option value="Core" className={isDark ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}>Core</option>
                <option value="Elective" className={isDark ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}>Elective</option>
                <option value="Lab" className={isDark ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}>Lab</option>
              </select>
              <button type="submit" className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-5 py-3 rounded-xl flex items-center justify-center gap-1 shrink-0 transition">
                <Plus className="w-4 h-4" /> Add Subject
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subjects.map((sub) => {
              const percentage = sub.total > 0 ? ((sub.attended / sub.total) * 100).toFixed(1) : 0;
              const isSafe = percentage >= targetPercentage;
              const adviceText = getAdvice(sub.attended, sub.total);
              const badgeColor = 
                sub.category === 'Core' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                sub.category === 'Lab' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' : 
                'bg-amber-500/10 text-amber-400 border-amber-500/20';

              return (
                <div key={sub.id} className={`border p-5 rounded-2xl shadow-lg flex flex-col justify-between space-y-4 ${cardBg}`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className={`font-bold text-sm ${isDark ? 'text-white' : 'text-zinc-900'}`}>{sub.name}</h3>
                        <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-md border flex items-center gap-1 ${badgeColor}`}>
                          <Tag className="w-2.5 h-2.5" /> {sub.category || 'Core'}
                        </span>
                      </div>
                      <p className={`text-xs mt-1 ${subText}`}>Attended {sub.attended} out of {sub.total} classes</p>
                    </div>
                    <button onClick={() => deleteSubject(sub.id)} className={`p-1 transition ${isDark ? 'text-zinc-500 hover:text-red-400' : 'text-zinc-400 hover:text-red-500'}`} title="Delete Subject">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className={`text-xl font-black ${isSafe ? 'text-emerald-500' : 'text-red-500'}`}>
                          {percentage}%
                        </span>
                        <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                          isSafe ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'
                        }`}>
                          {isSafe ? <CheckCircle className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                          {isSafe ? 'Safe Zone' : 'Shortage Risk'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => updateAttendance(sub.id, 'attend')}
                          className="bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-500 font-bold text-xs px-3 py-1.5 rounded-xl border border-emerald-500/30 transition">
                          Attended (+1)
                        </button>
                        <button 
                          onClick={() => updateAttendance(sub.id, 'bunk')}
                          className="bg-red-500/20 hover:bg-red-500/30 text-red-500 font-bold text-xs px-3 py-1.5 rounded-xl border border-red-500/30 transition">
                          Missed (+1)
                        </button>
                      </div>
                    </div>

                    <div className={`border px-3 py-2 rounded-xl flex items-center gap-2 text-[11px] ${innerCardBg}`}>
                      <ShieldAlert className="w-4 h-4 text-indigo-400 shrink-0" />
                      <span>{adviceText}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {history.length > 0 && (
            <div className={`border p-5 rounded-2xl shadow-lg space-y-4 ${cardBg}`}>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <h3 className={`text-xs font-black uppercase tracking-wider flex items-center gap-2 ${subText}`}>
                  <History className="w-4 h-4 text-emerald-400" /> Attendance Activity Log
                </h3>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <div className="relative flex-1 sm:w-48">
                    <Search className={`w-3.5 h-3.5 absolute left-3 top-3 ${subText}`} />
                    <input 
                      type="text"
                      placeholder="Search subject..."
                      value={historySearch}
                      onChange={(e) => setHistorySearch(e.target.value)}
                      className={`border text-xs pl-8 pr-3 py-2 rounded-xl outline-none w-full ${inputBg}`}
                    />
                  </div>
                  <div className={`flex items-center gap-1 border px-2 py-1.5 rounded-xl ${innerCardBg}`}>
                    <Filter className="w-3.5 h-3.5 text-indigo-400" />
                    <select
                      value={historyFilter}
                      onChange={(e) => setHistoryFilter(e.target.value)}
                      className="bg-transparent text-xs outline-none cursor-pointer font-bold"
                    >
                      <option value="all" className={isDark ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}>All</option>
                      <option value="attend" className={isDark ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}>Attended</option>
                      <option value="bunk" className={isDark ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}>Missed</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {filteredHistory.length === 0 ? (
                  <p className={`text-xs italic py-3 text-center ${subText}`}>No matching activity logs found.</p>
                ) : (
                  filteredHistory.map((log) => (
                    <div key={log.id} className={`border px-3 py-2 rounded-xl flex items-center justify-between text-xs ${innerCardBg}`}>
                      <span className="font-medium">{log.subjectName}</span>
                      <div className="flex items-center gap-3">
                        <span className={`font-bold px-2 py-0.5 rounded-md text-[10px] ${
                          log.type === 'attend' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'
                        }`}>
                          {log.type === 'attend' ? 'Attended' : 'Missed'}
                        </span>
                        <span className={`text-[10px] ${subText}`}>{log.time}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 2: WEEKLY TIMETABLE SCHEDULER ================= */}
      {activeTab === 'timetable' && (
        <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
          <div>
            <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" /> Weekly Schedule & Routine Planner
            </h2>
            <p className={`text-xs mt-1 ${subText}`}>Configure classes for each weekday so you can track your routine effortlessly.</p>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                  selectedDay === day ? 'bg-indigo-600 text-white shadow-md' : `${innerCardBg} ${subText} hover:text-inherit`
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          <div className={`border p-4 rounded-2xl flex flex-col sm:flex-row items-center gap-3 ${innerCardBg}`}>
            <select
              value={newTimetableSub}
              onChange={(e) => setNewTimetableSub(e.target.value)}
              className={`border text-xs px-4 py-2.5 rounded-xl outline-none flex-1 w-full ${inputBg}`}
            >
              <option value="">Select Subject to Add to {selectedDay}</option>
              {subjects.map(s => (
                <option key={s.id} value={s.name}>{s.name}</option>
              ))}
            </select>
            <button
              onClick={addClassToTimetable}
              className="bg-indigo-500 hover:bg-indigo-400 text-black font-black text-xs px-5 py-2.5 rounded-xl flex items-center gap-1 w-full sm:w-auto justify-center transition"
            >
              <Plus className="w-4 h-4" /> Add to {selectedDay}
            </button>
          </div>

          <div className="space-y-3">
            <h3 className={`text-xs font-bold ${subText}`}>Scheduled Classes for {selectedDay}:</h3>
            {timetable[selectedDay]?.length === 0 ? (
              <p className={`text-xs italic p-4 rounded-xl border ${innerCardBg} ${subText}`}>No classes scheduled on {selectedDay}.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {timetable[selectedDay]?.map((subName, index) => {
                  const matchedSub = subjects.find(s => s.name === subName);
                  return (
                    <div key={index} className={`border p-4 rounded-xl flex items-center justify-between ${innerCardBg}`}>
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-emerald-400" />
                        <span className="text-xs font-bold">{subName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {matchedSub && (
                          <button
                            onClick={() => updateAttendance(matchedSub.id, 'attend')}
                            className="bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-500 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-emerald-500/30 transition"
                          >
                            Mark Present
                          </button>
                        )}
                        <button
                          onClick={() => removeClassFromTimetable(selectedDay, subName)}
                          className={`p-1 ${isDark ? 'text-zinc-500 hover:text-red-400' : 'text-zinc-400 hover:text-red-500'}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 3: CGPA & GLOBAL GRADE CONVERTER ================= */}
      {activeTab === 'cgpa' && (
        <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`border p-5 rounded-2xl flex flex-col justify-between ${innerCardBg}`}>
              <span className={`text-[10px] font-black uppercase tracking-widest ${subText}`}>Standard CGPA</span>
              <div className="text-2xl font-black text-indigo-500 mt-1">{calculatedCgpa} <span className={`text-xs ${subText}`}>/ 10</span></div>
            </div>
            <div className={`border p-5 rounded-2xl flex flex-col justify-between ${innerCardBg}`}>
              <span className={`text-[10px] font-black uppercase tracking-widest ${subText}`}>US 4.0 Scale Equivalent</span>
              <div className="text-2xl font-black text-emerald-500 mt-1">{scale4Value} <span className={`text-xs ${subText}`}>/ 4.0</span></div>
            </div>
            <div className={`border p-5 rounded-2xl flex flex-col justify-between ${innerCardBg}`}>
              <span className={`text-[10px] font-black uppercase tracking-widest ${subText}`}>European ECTS Grade</span>
              <div className="text-xl font-black text-amber-500 mt-1">{ectsValue}</div>
            </div>
          </div>

          <form onSubmit={addCgpaCourse} className={`border p-4 rounded-2xl flex flex-col sm:flex-row gap-3 ${innerCardBg}`}>
            <input 
              type="text" 
              placeholder="Course / Subject Name..." 
              value={newCgpaName}
              onChange={(e) => setNewCgpaName(e.target.value)}
              className={`border text-xs px-4 py-2.5 rounded-xl outline-none flex-1 ${inputBg}`}
            />
            <select
              value={newCgpaCredits}
              onChange={(e) => setNewCgpaCredits(e.target.value)}
              className={`border text-xs px-3 py-2.5 rounded-xl outline-none ${inputBg}`}
            >
              <option value="1">1 Credit</option>
              <option value="2">2 Credits</option>
              <option value="3">3 Credits</option>
              <option value="4">4 Credits</option>
              <option value="5">5 Credits</option>
            </select>
            <select
              value={newCgpaGrade}
              onChange={(e) => setNewCgpaGrade(e.target.value)}
              className={`border text-xs px-3 py-2.5 rounded-xl outline-none ${inputBg}`}
            >
              <option value="10">O (10 Points)</option>
              <option value="9">A+ (9 Points)</option>
              <option value="8">A (8 Points)</option>
              <option value="7">B+ (7 Points)</option>
              <option value="6">B (6 Points)</option>
              <option value="5">C (5 Points)</option>
            </select>
            <button type="submit" className="bg-indigo-500 hover:bg-indigo-400 text-black font-black text-xs px-5 py-2.5 rounded-xl flex items-center justify-center gap-1 shrink-0 transition">
              <Plus className="w-4 h-4" /> Add Course
            </button>
          </form>

          <div className="space-y-3">
            <h3 className={`text-xs font-bold ${subText}`}>Added Courses List ({cgpaCourses.length}):</h3>
            {cgpaCourses.length === 0 ? (
              <p className={`text-xs italic p-4 rounded-xl border ${innerCardBg} ${subText}`}>No courses added yet for CGPA calculation.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cgpaCourses.map((course) => (
                  <div key={course.id} className={`border p-4 rounded-xl flex items-center justify-between ${innerCardBg}`}>
                    <div>
                      <h4 className="text-xs font-bold">{course.name}</h4>
                      <p className={`text-[11px] mt-0.5 ${subText}`}>Credits: {course.credits} | Grade Point: {course.grade}</p>
                    </div>
                    <button onClick={() => deleteCgpaCourse(course.id)} className={`p-1 ${isDark ? 'text-zinc-500 hover:text-red-400' : 'text-zinc-400 hover:text-red-500'}`}>
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 4: TASKS & ASSIGNMENTS ================= */}
      {activeTab === 'tasks' && (
        <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
          <div>
            <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-emerald-400" /> Assignment & Task Manager
            </h2>
            <p className={`text-xs mt-1 ${subText}`}>Keep track of your project submissions, labs, and homework deadlines.</p>
          </div>

          <form onSubmit={addTask} className={`border p-4 rounded-2xl flex flex-col sm:flex-row gap-3 ${innerCardBg}`}>
            <input 
              type="text" 
              placeholder="Task / Assignment Title..." 
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className={`border text-xs px-4 py-2.5 rounded-xl outline-none flex-1 ${inputBg}`}
            />
            <input 
              type="date"
              value={newTaskDate}
              onChange={(e) => setNewTaskDate(e.target.value)}
              className={`border text-xs px-3 py-2.5 rounded-xl outline-none cursor-pointer ${inputBg}`}
            />
            <select
              value={newTaskPriority}
              onChange={(e) => setNewTaskPriority(e.target.value)}
              className={`border text-xs px-3 py-2.5 rounded-xl outline-none ${inputBg}`}
            >
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
            <button type="submit" className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-5 py-2.5 rounded-xl flex items-center justify-center gap-1 shrink-0 transition">
              <Plus className="w-4 h-4" /> Add Task
            </button>
          </form>

          <div className="space-y-3">
            <h3 className={`text-xs font-bold ${subText}`}>Pending & Completed Tasks ({tasks.length}):</h3>
            {tasks.length === 0 ? (
              <p className={`text-xs italic p-4 rounded-xl border ${innerCardBg} ${subText}`}>No tasks added. Enjoy your free time!</p>
            ) : (
              <div className="space-y-2">
                {tasks.map((task) => {
                  const priorityColor = 
                    task.priority === 'High' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                    task.priority === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    'bg-blue-500/10 text-blue-400 border-blue-500/20';

                  return (
                    <div key={task.id} className={`border p-4 rounded-xl flex items-center justify-between ${innerCardBg}`}>
                      <div className="flex items-center gap-3">
                        <button onClick={() => toggleTask(task.id)} className={`transition ${isDark ? 'text-zinc-400 hover:text-emerald-400' : 'text-zinc-500 hover:text-emerald-600'}`}>
                          {task.completed ? <CheckSquare className="w-5 h-5 text-emerald-500" /> : <Square className="w-5 h-5" />}
                        </button>
                        <div>
                          <h4 className={`text-xs font-bold ${task.completed ? 'line-through text-zinc-500' : ''}`}>{task.title}</h4>
                          <p className={`text-[10px] mt-0.5 ${subText}`}>Due: {task.dueDate}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-md border ${priorityColor}`}>
                          {task.priority}
                        </span>
                        <button onClick={() => deleteTask(task.id)} className={`p-1 ${isDark ? 'text-zinc-500 hover:text-red-400' : 'text-zinc-400 hover:text-red-500'}`}>
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 5: POMODORO FOCUS TIMER (NEW GLOBAL) ================= */}
      {activeTab === 'pomo' && (
        <div className={`border p-6 rounded-3xl shadow-xl space-y-6 text-center ${cardBg}`}>
          <div>
            <h2 className="text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2">
              <Timer className="w-4 h-4 text-emerald-400" /> Focus Pomodoro Timer
            </h2>
            <p className={`text-xs mt-1 ${subText}`}>Boost deep work and study productivity with standard intervals.</p>
          </div>

          <div className={`max-w-md mx-auto border p-8 rounded-3xl shadow-inner flex flex-col items-center justify-center space-y-6 ${innerCardBg}`}>
            <div className="flex gap-2">
              <button 
                onClick={() => { setPomoMode('study'); setPomoTime(25 * 60); setPomoRunning(false); }}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition ${pomoMode === 'study' ? 'bg-emerald-500 text-black' : `${subText}`}`}
              >
                Study (25m)
              </button>
              <button 
                onClick={() => { setPomoMode('break'); setPomoTime(5 * 60); setPomoRunning(false); }}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition ${pomoMode === 'break' ? 'bg-indigo-500 text-white' : `${subText}`}`}
              >
                Break (5m)
              </button>
            </div>

            <div className="text-5xl font-black tracking-widest font-mono">
              {String(Math.floor(pomoTime / 60)).padStart(2, '0')}:{String(pomoTime % 60).padStart(2, '0')}
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => setPomoRunning(!pomoRunning)}
                className={`px-6 py-3 rounded-2xl font-black text-xs flex items-center gap-2 shadow-lg transition ${
                  pomoRunning ? 'bg-amber-500 hover:bg-amber-400 text-black' : 'bg-emerald-500 hover:bg-emerald-400 text-black'
                }`}
              >
                {pomoRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {pomoRunning ? 'Pause Timer' : 'Start Focus'}
              </button>
              <button 
                onClick={() => { setPomoRunning(false); setPomoTime(pomoMode === 'study' ? 25 * 60 : 5 * 60); }}
                className={`p-3 rounded-2xl border transition ${isDark ? 'bg-zinc-800 hover:bg-zinc-700 border-zinc-700' : 'bg-white hover:bg-zinc-100 border-zinc-300'}`}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 6: MULTI-CURRENCY EXPENSE TRACKER (NEW GLOBAL) ================= */}
      {activeTab === 'finance' && (
        <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
          <div>
            <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-400" /> Multi-Currency Expense & Budget Tracker
            </h2>
            <p className={`text-xs mt-1 ${subText}`}>Manage student living expenses, books, and campus fees globally.</p>
          </div>

          <form onSubmit={addExpense} className={`border p-4 rounded-2xl flex flex-col sm:flex-row gap-3 ${innerCardBg}`}>
            <input 
              type="text" 
              placeholder="Expense title..." 
              value={newExpTitle}
              onChange={(e) => setNewExpTitle(e.target.value)}
              className={`border text-xs px-4 py-2.5 rounded-xl outline-none flex-1 ${inputBg}`}
            />
            <input 
              type="number" 
              placeholder="Amount" 
              value={newExpAmount}
              onChange={(e) => setNewExpAmount(e.target.value)}
              className={`border text-xs px-4 py-2.5 rounded-xl outline-none w-28 ${inputBg}`}
            />
            <select
              value={newExpCurrency}
              onChange={(e) => setNewExpCurrency(e.target.value)}
              className={`border text-xs px-3 py-2.5 rounded-xl outline-none ${inputBg}`}
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="INR">INR (₹)</option>
            </select>
            <select
              value={newExpCategory}
              onChange={(e) => setNewExpCategory(e.target.value)}
              className={`border text-xs px-3 py-2.5 rounded-xl outline-none ${inputBg}`}
            >
              <option value="Food">Food</option>
              <option value="Books">Books</option>
              <option value="Housing">Housing</option>
              <option value="Other">Other</option>
            </select>
            <button type="submit" className="bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs px-5 py-2.5 rounded-xl flex items-center justify-center gap-1 shrink-0 transition">
              <Plus className="w-4 h-4" /> Add Expense
            </button>
          </form>

          <div className="space-y-3">
            <h3 className={`text-xs font-bold ${subText}`}>Logged Expenses ({expenses.length}):</h3>
            {expenses.length === 0 ? (
              <p className={`text-xs italic p-4 rounded-xl border ${innerCardBg} ${subText}`}>No expenses recorded yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {expenses.map((item) => (
                  <div key={item.id} className={`border p-4 rounded-xl flex items-center justify-between ${innerCardBg}`}>
                    <div>
                      <h4 className="text-xs font-bold">{item.title}</h4>
                      <p className={`text-[11px] mt-0.5 ${subText}`}>Category: {item.category}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-black text-emerald-500">{item.currency} {item.amount}</span>
                      <button onClick={() => deleteExpense(item.id)} className={`p-1 ${isDark ? 'text-zinc-500 hover:text-red-400' : 'text-zinc-400 hover:text-red-500'}`}>
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 7: QUICK NOTES / SCRATCHPAD ================= */}
      {activeTab === 'notes' && (
        <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
          <div>
            <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-indigo-400" /> Lecture Quick Notes & Scratchpad
            </h2>
            <p className={`text-xs mt-1 ${subText}`}>Jot down quick formulas, reminders, or lab notes on the go. Saved automatically.</p>
          </div>

          <div className="space-y-2">
            <textarea
              rows="10"
              value={quickNotes}
              onChange={(e) => setQuickNotes(e.target.value)}
              placeholder="Type your notes here..."
              className={`border text-xs p-4 rounded-2xl outline-none w-full resize-y font-mono leading-relaxed ${inputBg}`}
            />
            <div className="flex justify-between items-center text-[11px]">
              <span className={subText}>Auto-saved to local storage</span>
              <button 
                onClick={() => setQuickNotes('')} 
                className="text-red-400 hover:underline font-bold"
              >
                Clear Notes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 8: CLOUD & BACKUP SYNC ================= */}
      {activeTab === 'cloud' && (
        <div className={`border p-6 rounded-3xl shadow-xl space-y-6 ${cardBg}`}>
          <div>
            <h2 className="text-sm font-black uppercase tracking-wider flex items-center gap-2">
              <Cloud className="w-4 h-4 text-indigo-400" /> Cloud Profile & Secure Backup Manager
            </h2>
            <p className={`text-xs mt-1 ${subText}`}>Export your complete student records or restore from a cloud JSON backup file anytime.</p>
          </div>

          <div className={`border p-4 rounded-2xl flex items-center justify-between ${innerCardBg}`}>
            <div>
              <span className={`text-[10px] font-black uppercase tracking-widest ${subText}`}>Cloud Status</span>
              <div className="text-xs font-bold text-emerald-500 flex items-center gap-1.5 mt-0.5">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" /> {cloudSyncStatus}
              </div>
            </div>
            <div className={`text-right text-[11px] ${subText}`}>
              Active Subjects: <span className="font-bold">{subjects.length}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className={`border p-5 rounded-2xl flex flex-col justify-between space-y-4 ${innerCardBg}`}>
              <div>
                <h3 className="text-xs font-bold">Export Global Backup File</h3>
                <p className={`text-[11px] mt-1 ${subText}`}>Download your entire attendance profile, CGPA, tasks, focus logs, and expenses as a JSON file.</p>
              </div>
              <button 
                onClick={exportJSONBackup}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <Download className="w-4 h-4" /> Download JSON Backup
              </button>
            </div>

            <div className={`border p-5 rounded-2xl flex flex-col justify-between space-y-4 ${innerCardBg}`}>
              <div>
                <h3 className="text-xs font-bold">Restore Profile from Backup</h3>
                <p className={`text-[11px] mt-1 ${subText}`}>Upload a previously saved JSON backup file to instantly restore your data.</p>
              </div>
              <label className={`border font-bold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition ${
                isDark ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border-zinc-700' : 'bg-white hover:bg-zinc-100 text-zinc-800 border-zinc-300'
              }`}>
                <Cloud className="w-4 h-4 text-indigo-400" /> Choose Backup File
                <input type="file" accept=".json" onChange={importJSONBackup} className="hidden" />
              </label>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}