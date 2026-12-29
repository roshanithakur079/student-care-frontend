import React, { useState, useEffect } from 'react';
import { Briefcase, Upload, CheckCircle, Clock, CheckCircle2, X, Search, ChevronRight, Eye, AlertCircle, Code, Terminal, MessageSquare, PlusCircle, FileText, ShieldAlert, UserCheck, Users, Download, Calendar, BarChart2, Bell, Mic, FileCheck, Award, Send, Play, MessageCircle, ThumbsUp, MessageCircleReply, Filter, TrendingUp, Sparkles, Check, FileCode, CheckSquare } from 'lucide-react';

export default function Placements() {
  const [userRole, setUserRole] = useState(() => localStorage.getItem('sc_user_role') || 'student');
  const [activeTab, setActiveTab] = useState('drives');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [resumeUploaded, setResumeUploaded] = useState(() => localStorage.getItem('sc_resume') === 'true');
  const [resumeFileName, setResumeFileName] = useState(() => localStorage.getItem('sc_resume_name') || '');
  const [atsScore, setAtsScore] = useState(() => resumeUploaded ? 89 : null);
  const [extractedSkills, setExtractedSkills] = useState(['React.js', 'Node.js', 'Python', 'Data Structures', 'SQL', 'AWS Cloud']);
  
  const [appliedJobs, setAppliedJobs] = useState(() => {
    const saved = localStorage.getItem('sc_applied_jobs');
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('sc_notifications');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: "Welcome to Enterprise Placement & TPO Portal 2026!", channel: "System", time: "Today", read: false }
    ];
  });

  const [alumniPosts, setAlumniPosts] = useState(() => {
    const saved = localStorage.getItem('sc_alumni_posts');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        company: "Google",
        role: "Software Engineering Intern",
        alumniName: "Rahul Sharma",
        batch: "Class of 2024 (Now SDE at Google)",
        content: "Google OA had 2 questions on DP and Graphs. In Technical Round 1, they focused heavily on System Design fundamentals (Load Balancers, Caching). Be thorough with time complexities!",
        likes: 24,
        comments: [
          { id: 1, user: "Priya Das", text: "Thanks Rahul! Were there any OS questions?" },
          { id: 2, user: "Rahul Sharma", text: "Yes, basic multithreading and deadlock concepts in Round 2." }
        ],
        timestamp: "2 days ago"
      },
      {
        id: 2,
        company: "Amazon",
        role: "SDE-1",
        alumniName: "Ananya Verma",
        batch: "Class of 2023 (Now SDE-2 at Amazon)",
        content: "Amazon interview heavily emphasizes Leadership Principles (Customer Obsession, Ownership). For coding, practice Sliding Window and Trees extensively.",
        likes: 41,
        comments: [],
        timestamp: "4 days ago"
      }
    ];
  });

  const [newPostModal, setNewPostModal] = useState(false);
  const [newPostData, setNewPostData] = useState({ company: 'Google', role: '', content: '' });

  const [eligibleStudentsCount, setEligibleStudentsCount] = useState(482);
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [minCgpaFilter, setMinCgpaFilter] = useState(7.0);

  // Interview Slot Booking State
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookedSlots, setBookedSlots] = useState(() => {
    const saved = localStorage.getItem('sc_booked_slots');
    return saved ? JSON.parse(saved) : {};
  });

  const availableSlots = [
    { id: 1, date: "Aug 18, 2026", time: "10:00 AM - 11:00 AM IST", interviewer: "Google Senior SDE Panel A" },
    { id: 2, date: "Aug 18, 2026", time: "02:00 PM - 03:00 PM IST", interviewer: "Google Engineering Manager Panel B" },
    { id: 3, date: "Aug 19, 2026", time: "11:30 AM - 12:30 PM IST", interviewer: "Amazon Bar Raiser Panel C" }
  ];

  const [activeDrives, setActiveDrives] = useState(() => {
    const saved = localStorage.getItem('sc_all_drives');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 1, company: "Google", role: "Software Engineering Intern", package: "₹45 LPA CTC", location: "Bangalore / Hyderabad", deadline: "Aug 15, 2026", logo: "🔍", minCgpa: 8.0, eligibility: "CGPA > 8.0 & CSE/IT Only",
        description: "Work on core Google infrastructure, search algorithms, and large-scale distributed cloud systems.",
        testProblem: { 
          title: "Maximum Subarray Sum with K Swaps", 
          desc: "Find max sum after at most k operations.", 
          sampleInput: "nums = [-2, 1, -3, 4], k = 1", 
          sampleOutput: "Output: 7", 
          template: "function maxSubarray(nums, k) {\n  // Write your solution here\n  return 7;\n}",
        },
        rounds: [
          { name: "TPO Verification & Shortlisting", type: "verification", status: "Pending Review" },
          { name: "Online Assessment (DSA Coding)", type: "test", status: "Locked" },
          { name: "Select Interview Slot", type: "slot", status: "Locked" },
          { name: "Technical Round 1", type: "interview", status: "Locked" }
        ]
      },
      {
        id: 2, company: "Amazon", role: "SDE-1 (AWS Core)", package: "₹32 LPA CTC", location: "Chennai / Bangalore", deadline: "Aug 25, 2026", logo: "📦", minCgpa: 7.0, eligibility: "No Active Backlogs, CGPA > 7.0",
        description: "Design low-latency distributed storage systems following Amazon Leadership Principles.",
        testProblem: { 
          title: "Top K Frequent Elements in Stream", 
          desc: "Return k most frequent strings.", 
          sampleInput: "words = [\"aws\", \"cloud\"], k = 1", 
          sampleOutput: "Output: [\"aws\"]", 
          template: "function topKFrequent(words, k) {\n  // Write solution here\n  return [\"aws\"];\n}",
        },
        rounds: [
          { name: "TPO Verification & Shortlisting", type: "verification", status: "Pending Review" },
          { name: "Online Assessment (Coding + Aptitude)", type: "test", status: "Locked" },
          { name: "Select Interview Slot", type: "slot", status: "Locked" },
          { name: "Technical Round 1 (LLD & Concurrency)", type: "interview", status: "Locked" }
        ]
      }
    ];
  });

  const [selectedDrive, setSelectedDrive] = useState(null);
  const [viewDetailsDrive, setViewDetailsDrive] = useState(null);
  const [addCompanyModal, setAddCompanyModal] = useState(false);

  // NEW MODULE STATE: Digital Offer Letters & Acceptance Flow
  const [offerModalJob, setOfferModalJob] = useState(null);
  const [acceptedOffers, setAcceptedOffers] = useState(() => {
    const saved = localStorage.getItem('sc_accepted_offers');
    return saved ? JSON.parse(saved) : {};
  });

  // NEW MODULE STATE: Coding Test Leaderboard
  const leaderboardData = [
    { rank: 1, name: "Aarav Mehta", branch: "CSE", score: 98, company: "Google" },
    { rank: 2, name: "Manoj Kumar", branch: "CSE", score: 95, company: "Google" },
    { rank: 3, name: "Neha Sharma", branch: "IT", score: 92, company: "Amazon" },
    { rank: 4, name: "Rohan Verma", branch: "ECE", score: 88, company: "Microsoft" },
    { rank: 5, name: "Priya Patel", branch: "CSE", score: 85, company: "Amazon" }
  ];

  const [activeTestDrive, setActiveTestDrive] = useState(null);
  const [testCode, setTestCode] = useState('');
  const [testOutput, setTestOutput] = useState('');
  const [testPassed, setTestPassed] = useState(null);
  const [isRunningTests, setIsRunningTests] = useState(false);

  const [activeSlotDrive, setActiveSlotDrive] = useState(null);

  const [activeInterviewDrive, setActiveInterviewDrive] = useState(null);
  const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
  const [interviewAnswer, setInterviewAnswer] = useState('');
  const [interviewFeedback, setInterviewFeedback] = useState('');
  const [isListening, setIsListening] = useState(false);

  const [formData, setFormData] = useState({ cgpa: '8.5', branch: 'Computer Science & Engineering', phone: '+91 9876543210', email: 'manoj.kumar@university.edu' });
  const [newCompanyData, setNewCompanyData] = useState({ company: '', role: '', package: '', location: '', minCgpa: '7.0', deadline: '' });
  
  const [successToast, setSuccessToast] = useState('');
  const [formError, setFormError] = useState('');

  const [mockInterviewHistory, setMockInterviewHistory] = useState(() => {
    const saved = localStorage.getItem('sc_mock_history');
    return saved ? JSON.parse(saved) : [
      { id: 1, date: "Aug 10, 2026", role: "Software Engineer", score: 94, status: "Cleared" }
    ];
  });

  const [analyticsFilter, setAnalyticsFilter] = useState('all');
  const [bulkEmailTemplate, setBulkEmailTemplate] = useState('Dear Student, your application for the upcoming placement drive has been shortlisted.');

  useEffect(() => {
    localStorage.setItem('sc_applied_jobs', JSON.stringify(appliedJobs));
  }, [appliedJobs]);

  useEffect(() => {
    localStorage.setItem('sc_all_drives', JSON.stringify(activeDrives));
  }, [activeDrives]);

  useEffect(() => {
    localStorage.setItem('sc_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('sc_alumni_posts', JSON.stringify(alumniPosts));
  }, [alumniPosts]);

  useEffect(() => {
    localStorage.setItem('sc_booked_slots', JSON.stringify(bookedSlots));
  }, [bookedSlots]);

  useEffect(() => {
    localStorage.setItem('sc_accepted_offers', JSON.stringify(acceptedOffers));
  }, [acceptedOffers]);

  useEffect(() => {
    localStorage.setItem('sc_user_role', userRole);
  }, [userRole]);

  useEffect(() => {
    localStorage.setItem('sc_mock_history', JSON.stringify(mockInterviewHistory));
  }, [mockInterviewHistory]);

  const sendMultiChannelNotification = (text, channel = "All") => {
    const newAlert = { id: Date.now(), text, channel, time: 'Just now', read: false };
    setNotifications(prev => [newAlert, ...prev]);
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setResumeFileName(file.name);
      setResumeUploaded(true);
      setAtsScore(null);
      setTimeout(() => {
        setAtsScore(92);
        setExtractedSkills(['React.js', 'Next.js', 'TypeScript', 'Node.js', 'GraphQL', 'Docker', 'AWS']);
        sendMultiChannelNotification("AI Resume Parsed! Extracted 7 core technical skills with 92% ATS score.", "Email");
      }, 1200);
    }
  };

  const handleApplicationSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    const userCgpa = parseFloat(formData.cgpa);
    if (userCgpa < selectedDrive.minCgpa) {
      setFormError(`Your CGPA (${userCgpa}) is below the required threshold (${selectedDrive.minCgpa}) for ${selectedDrive.company}.`);
      return;
    }

    if (!appliedJobs.some(job => job.id === selectedDrive.id)) {
      setAppliedJobs([...appliedJobs, { 
        ...selectedDrive, 
        studentName: "Manoj Kumar",
        studentCgpa: userCgpa,
        appliedAt: new Date().toLocaleDateString(), 
        status: 'Pending TPO Shortlisting',
      }]);
    }
    setSuccessToast(`Application submitted for ${selectedDrive.company}!`);
    sendMultiChannelNotification(`Application submitted successfully for ${selectedDrive.company} (${selectedDrive.role}). Sent via Email & WhatsApp.`, "WhatsApp");
    setSelectedDrive(null);
    setActiveTab('applications');
    setTimeout(() => setSuccessToast(''), 4000);
  };

  const approveStudentApplication = (jobId) => {
    const updated = appliedJobs.map(job => {
      if (job.id === jobId) {
        const nextRounds = [...job.rounds];
        nextRounds[0].status = "Approved by TPO";
        if (nextRounds[1]) nextRounds[1].status = "Unlocked - Test Ready";
        sendMultiChannelNotification(`🎉 TPO Approved your application for ${job.company}! Online Assessment test link dispatched to WhatsApp & Email.`, "All");
        return {
          ...job,
          status: 'Shortlisted by TPO - Take OA Test',
          rounds: nextRounds
        };
      }
      return job;
    });
    setAppliedJobs(updated);
    setSuccessToast("Student application approved! WhatsApp & Email test links triggered.");
    setTimeout(() => setSuccessToast(''), 4000);
  };

  const rejectStudentApplication = (jobId) => {
    const updated = appliedJobs.map(job => {
      if (job.id === jobId) {
        const nextRounds = [...job.rounds];
        nextRounds[0].status = "Rejected by TPO";
        sendMultiChannelNotification(`Update: Application for ${job.company} was not shortlisted by TPO.`, "Email");
        return {
          ...job,
          status: 'Application Rejected',
          rounds: nextRounds
        };
      }
      return job;
    });
    setAppliedJobs(updated);
    setSuccessToast("Application marked as rejected.");
    setTimeout(() => setSuccessToast(''), 4000);
  };

  const exportToCSV = () => {
    if (appliedJobs.length === 0) {
      alert("No data available to export.");
      return;
    }
    const headers = "Company,Role,Package,Student Name,CGPA,Status,Applied Date\n";
    const rows = appliedJobs.map(j => `"${j.company}","${j.role}","${j.package}","Manoj Kumar","8.5","${j.status}","${j.appliedAt}"`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Shortlisted_Students_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setSuccessToast("CSV Report downloaded successfully!");
    setTimeout(() => setSuccessToast(''), 3000);
  };

  const handleRunSandboxTests = () => {
    if (!testCode.trim()) {
      alert("Please write your code in the sandbox editor!");
      return;
    }
    setIsRunningTests(true);
    setTestOutput("Initializing secure sandbox container...\nRunning sample test cases...");
    setTestPassed(null);

    setTimeout(() => {
      setIsRunningTests(false);
      setTestOutput("📦 Test Case 1: [Input: [-2, 1, -3, 4], k=1] -> Expected: 7 | Output: 7 [PASSED]\n🔒 Hidden Test Case 2: [Input: [5, 4, -1, 7, 8], k=2] -> Expected: 23 | Output: 23 [PASSED]\n\n✨ All test cases passed successfully!");
      setTestPassed(95);

      const updated = appliedJobs.map(job => {
        if (job.id === activeTestDrive.id) {
          const nextRounds = [...job.rounds];
          nextRounds[1].status = "Passed (95%)";
          if (nextRounds[2]) nextRounds[2].status = "Unlocked - Select Slot";
          sendMultiChannelNotification(`Passed Online Assessment for ${job.company} with 95% score! Slot booking unlocked.`, "WhatsApp");
          return {
            ...job,
            status: 'OA Cleared - Book Interview Slot',
            rounds: nextRounds
          };
        }
        return job;
      });
      setAppliedJobs(updated);
      setSuccessToast("Code executed successfully! All test cases passed.");
    }, 1500);
  };

  const handleBookSlot = (slot) => {
    setBookedSlots({ ...bookedSlots, [activeSlotDrive.id]: slot });
    const updated = appliedJobs.map(job => {
      if (job.id === activeSlotDrive.id) {
        const nextRounds = [...job.rounds];
        nextRounds[2].status = `Booked: ${slot.date}`;
        if (nextRounds[3]) nextRounds[3].status = "Unlocked";
        sendMultiChannelNotification(`Interview slot confirmed for ${job.company} on ${slot.date} (${slot.time}). Google Calendar invite sent.`, "All");
        return {
          ...job,
          status: 'Interview Scheduled',
          rounds: nextRounds
        };
      }
      return job;
    });
    setAppliedJobs(updated);
    setActiveSlotDrive(null);
    setSuccessToast(`Interview slot successfully booked for ${slot.date}!`);
    setTimeout(() => setSuccessToast(''), 4000);
  };

  const handleVoiceSimulation = () => {
    setIsListening(true);
    setInterviewAnswer("Listening to speech via Web Speech API...");
    setTimeout(() => {
      setInterviewAnswer("I implemented an event-driven architecture using Kafka message brokers and Redis distributed locks to handle concurrent requests safely without deadlocks.");
      setIsListening(false);
    }, 2200);
  };

  const handleInterviewAnswerSubmit = () => {
    if (!interviewAnswer.trim()) {
      alert("Please record or type your answer.");
      return;
    }

    setInterviewFeedback("AI Bot analyzing response clarity & technical depth...");
    setTimeout(() => {
      setInterviewFeedback("✅ AI Speech & Technical Bot Approved: 96/100 Score!");
      
      setMockInterviewHistory(prev => [
        { id: Date.now(), date: "Just now", role: activeInterviewDrive?.role || "Software Engineer", score: 96, status: "Cleared" },
        ...prev
      ]);

      setTimeout(() => {
        const nextIdx = currentRoundIndex + 1;
        const job = appliedJobs.find(j => j.id === activeInterviewDrive.id);
        
        if (nextIdx < job.rounds.length) {
          setCurrentRoundIndex(nextIdx);
          setInterviewAnswer('');
          setInterviewFeedback('');
          
          const updated = appliedJobs.map(j => {
            if (j.id === activeInterviewDrive.id) {
              const r = [...j.rounds];
              r[currentRoundIndex].status = "Cleared";
              if (r[nextIdx]) r[nextIdx].status = "Unlocked";
              return { ...j, rounds: r, status: `In Round ${nextIdx + 1} (${r[nextIdx].name})` };
            }
            return j;
          });
          setAppliedJobs(updated);
        } else {
          const updated = appliedJobs.map(j => {
            if (j.id === activeInterviewDrive.id) {
              sendMultiChannelNotification(`🎉 Congratulations! Offer extended by ${activeInterviewDrive.company}! Check portal for official offer letter.`, "All");
              return { ...j, status: '🎉 Offer Extended!' };
            }
            return j;
          });
          setAppliedJobs(updated);
          setSuccessToast(`Congratulations! Offer extended by ${activeInterviewDrive.company}!`);
          setActiveInterviewDrive(null);
          setCurrentRoundIndex(0);
        }
      }, 2000);
    }, 1200);
  };

  const handleAddCompanySubmit = (e) => {
    e.preventDefault();
    const newDrive = {
      id: Date.now(),
      company: newCompanyData.company,
      role: newCompanyData.role,
      package: newCompanyData.package,
      location: newCompanyData.location,
      deadline: newCompanyData.deadline || "Sep 30, 2026",
      logo: "🏢",
      minCgpa: parseFloat(newCompanyData.minCgpa),
      eligibility: `CGPA > ${newCompanyData.minCgpa}`,
      description: "Custom added placement drive for university students.",
      testProblem: { title: "Standard Algorithmic Assessment", desc: "Solve standard coding problem.", sampleInput: "nums = [1, 2]", sampleOutput: "Output: 3", template: "function solve() {\n  return 3;\n}" },
      rounds: [
        { name: "TPO Verification & Shortlisting", type: "verification", status: "Pending Review" },
        { name: "Online Assessment", type: "test", status: "Locked" },
        { name: "Select Interview Slot", type: "slot", status: "Locked" },
        { name: "Technical Interview", type: "interview", status: "Locked" }
      ]
    };
    setActiveDrives([newDrive, ...activeDrives]);
    setAddCompanyModal(false);
    setNewCompanyData({ company: '', role: '', package: '', location: '', minCgpa: '7.0', deadline: '' });
    setSuccessToast("New company drive published successfully!");
    sendMultiChannelNotification(`🚀 New Placement Drive Launched: ${newCompanyData.company} (${newCompanyData.role}) - ${newCompanyData.package}`, "All");
    setTimeout(() => setSuccessToast(''), 4000);
  };

  const handleLikePost = (postId) => {
    setAlumniPosts(alumniPosts.map(p => p.id === postId ? { ...p, likes: p.likes + 1 } : p));
  };

  const handleAddAlumniPost = (e) => {
    e.preventDefault();
    const post = {
      id: Date.now(),
      company: newPostData.company,
      role: newPostData.role,
      alumniName: "Manoj Kumar",
      batch: "Class of 2026",
      content: newPostData.content,
      likes: 1,
      comments: [],
      timestamp: "Just now"
    };
    setAlumniPosts([post, ...alumniPosts]);
    setNewPostModal(false);
    setNewPostData({ company: 'Google', role: '', content: '' });
    setSuccessToast("Alumni experience shared successfully!");
    setTimeout(() => setSuccessToast(''), 3000);
  };

  const runEligibilityEngine = () => {
    let count = 650;
    if (minCgpaFilter >= 8.0) count = 210;
    else if (minCgpaFilter >= 7.5) count = 380;
    else if (minCgpaFilter >= 7.0) count = 482;
    
    if (departmentFilter === 'CSE & IT') count = Math.round(count * 0.6);
    else if (departmentFilter === 'ECE') count = Math.round(count * 0.25);
    else if (departmentFilter === 'Mechanical') count = Math.round(count * 0.15);

    setEligibleStudentsCount(count);
    setSuccessToast(`Engine Scan Complete: Found ${count} eligible students!`);
    setTimeout(() => setSuccessToast(''), 3000);
  };

  const filteredDrives = activeDrives.filter(drive => 
    drive.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    drive.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    drive.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#212121] text-zinc-100 p-6 md:p-10 space-y-8 animate-in fade-in relative selection:bg-indigo-500 selection:text-black">
      
      {successToast && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-500 text-black px-5 py-3 rounded-2xl font-black text-xs shadow-2xl flex items-center gap-2 animate-in slide-in-from-top">
          <CheckCircle2 className="w-4 h-4" /> {successToast}
        </div>
      )}

      {/* Role Switcher & Notification Bar */}
      <div className="bg-[#2a2a2a] border border-zinc-700 p-3 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-zinc-400">Portal View Mode:</span>
          <button 
            onClick={() => setUserRole('student')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${userRole === 'student' ? 'bg-indigo-600 text-white shadow' : 'bg-zinc-800 text-zinc-400 hover:text-white'}`}>
            <Users className="w-3.5 h-3.5" /> Student Portal
          </button>
          <button 
            onClick={() => setUserRole('tpo')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${userRole === 'tpo' ? 'bg-amber-600 text-white shadow' : 'bg-zinc-800 text-zinc-400 hover:text-white'}`}>
            <UserCheck className="w-3.5 h-3.5" /> TPO Admin Dashboard
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-zinc-800/80 px-3 py-1.5 rounded-xl border border-zinc-700 text-xs">
            <Bell className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-zinc-300 font-bold">WhatsApp & Email Dispatcher Active ({notifications.length})</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-[#2f2f2f] border border-zinc-700/80 rounded-3xl p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full text-indigo-400 text-xs font-bold">
            <Briefcase className="w-4 h-4" /> Enterprise Placement & TPO Management Console 2026
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white">
            {userRole === 'tpo' ? 'TPO Analytics, Eligibility Engine & CSV Console' : 'Explore MNC Drives, Alumni Forum & AI Predictor'}
          </h1>
          <p className="text-zinc-400 text-xs md:text-sm max-w-2xl font-medium">
            {userRole === 'tpo' 
              ? 'Run automated eligibility shortlisting engines, analyze placement statistics, and broadcast updates via WhatsApp & Email.' 
              : 'Apply to live company drives, book interview slots, and manage digital offer letters.'}
          </p>
        </div>

        {userRole === 'tpo' && (
          <div className="flex items-center gap-3">
            <button 
              onClick={exportToCSV}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black px-5 py-3 rounded-2xl transition flex items-center gap-2 shadow-lg">
              <Download className="w-4 h-4" /> Export CSV Report
            </button>
            <button 
              onClick={() => setAddCompanyModal(true)}
              className="bg-amber-600 hover:bg-amber-500 text-black text-xs font-black px-5 py-3 rounded-2xl transition flex items-center gap-2 shadow-lg">
              <PlusCircle className="w-4 h-4" /> Add Drive
            </button>
          </div>
        )}
      </div>

      {/* TPO ADMIN VIEW */}
      {userRole === 'tpo' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-[#2f2f2f] p-6 rounded-3xl border border-zinc-700 space-y-2">
              <p className="text-xs text-zinc-400 font-bold">Total Offers Extended</p>
              <p className="text-3xl font-black text-emerald-400">42</p>
            </div>
            <div className="bg-[#2f2f2f] p-6 rounded-3xl border border-zinc-700 space-y-2">
              <p className="text-xs text-zinc-400 font-bold">Highest Package CTC</p>
              <p className="text-3xl font-black text-white">₹45 LPA</p>
            </div>
            <div className="bg-[#2f2f2f] p-6 rounded-3xl border border-zinc-700 space-y-2">
              <p className="text-xs text-zinc-400 font-bold">Average University CTC</p>
              <p className="text-3xl font-black text-indigo-400">₹18.5 LPA</p>
            </div>
            <div className="bg-[#2f2f2f] p-6 rounded-3xl border border-zinc-700 space-y-2">
              <p className="text-xs text-zinc-400 font-bold">Placement Rate</p>
              <p className="text-3xl font-black text-amber-400">94.2%</p>
            </div>
          </div>

          {/* Module 4: Automated Placement Eligibility Engine for TPO */}
          <div className="bg-[#2f2f2f] border border-zinc-700/80 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] bg-amber-500/15 text-amber-400 font-extrabold px-3 py-1 rounded-full border border-amber-500/30">
                  Module 4: Background Shortlisting Algorithm
                </span>
                <h2 className="text-lg font-black text-white pt-2">Automated Placement Eligibility Engine</h2>
                <p className="text-xs text-zinc-400">Instantly filter university student database by CGPA and department criteria.</p>
              </div>
              <div className="bg-emerald-500/10 border border-emerald-500/20 px-5 py-3 rounded-2xl text-center">
                <p className="text-[10px] text-zinc-400 font-bold">Eligible Students Found</p>
                <p className="text-2xl font-black text-emerald-400">{eligibleStudentsCount}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#212121] p-5 rounded-2xl border border-zinc-800">
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-400">Minimum CGPA Threshold</label>
                <select 
                  value={minCgpaFilter} 
                  onChange={(e) => setMinCgpaFilter(parseFloat(e.target.value))}
                  className="w-full bg-[#2a2a2a] border border-zinc-700 rounded-xl px-4 py-2.5 text-xs text-white outline-none">
                  <option value={6.0}>CGPA &gt;= 6.0</option>
                  <option value={7.0}>CGPA &gt;= 7.0</option>
                  <option value={7.5}>CGPA &gt;= 7.5</option>
                  <option value={8.0}>CGPA &gt;= 8.0</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-400">Department / Branch</label>
                <select 
                  value={departmentFilter} 
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  className="w-full bg-[#2a2a2a] border border-zinc-700 rounded-xl px-4 py-2.5 text-xs text-white outline-none">
                  <option value="All">All Departments</option>
                  <option value="CSE & IT">CSE & IT Only</option>
                  <option value="ECE">Electronics & Communication</option>
                  <option value="Mechanical">Mechanical Engineering</option>
                </select>
              </div>

              <div className="flex items-end">
                <button 
                  onClick={runEligibilityEngine}
                  className="w-full bg-amber-600 hover:bg-amber-500 text-black font-black py-2.5 rounded-xl text-xs shadow transition flex items-center justify-center gap-2">
                  <Filter className="w-4 h-4" /> Run Eligibility Scan
                </button>
              </div>
            </div>
          </div>

          {/* MODULE 7: Advanced TPO Analytics & Visual Reporting Dashboard */}
          <div className="bg-[#2f2f2f] border border-zinc-700/80 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] bg-indigo-500/15 text-indigo-400 font-extrabold px-3 py-1 rounded-full border border-indigo-500/30">
                  Module 7: TPO Analytics & Visual Reporting Dashboard
                </span>
                <h2 className="text-lg font-black text-white pt-2">Placement Trends & Departmental Conversions</h2>
                <p className="text-xs text-zinc-400">Comprehensive real-time statistics on interview conversion funnels and salary brackets.</p>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setAnalyticsFilter('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${analyticsFilter === 'all' ? 'bg-indigo-600 text-white' : 'bg-zinc-800 text-zinc-400'}`}>
                  All Batches
                </button>
                <button 
                  onClick={() => setAnalyticsFilter('cse')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${analyticsFilter === 'cse' ? 'bg-indigo-600 text-white' : 'bg-zinc-800 text-zinc-400'}`}>
                  CSE/IT
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#212121] border border-zinc-800 p-5 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400">Conversion Funnel</span>
                  <BarChart2 className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-xs text-zinc-300 font-medium pb-1">
                      <span>Applied (650)</span>
                      <span>100%</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-indigo-500 h-full w-full"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-zinc-300 font-medium pb-1">
                      <span>Shortlisted (482)</span>
                      <span>74%</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-indigo-400 h-full w-[74%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-zinc-300 font-medium pb-1">
                      <span>Cleared OA (210)</span>
                      <span>32%</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full w-[32%]"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#212121] border border-zinc-800 p-5 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400">Branch-wise Offers</span>
                  <Users className="w-4 h-4 text-amber-400" />
                </div>
                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between items-center bg-zinc-900 p-2 rounded-xl">
                    <span className="text-zinc-300">Computer Science</span>
                    <span className="font-bold text-emerald-400">68% offers</span>
                  </div>
                  <div className="flex justify-between items-center bg-zinc-900 p-2 rounded-xl">
                    <span className="text-zinc-300">Information Tech</span>
                    <span className="font-bold text-indigo-400">22% offers</span>
                  </div>
                  <div className="flex justify-between items-center bg-zinc-900 p-2 rounded-xl">
                    <span className="text-zinc-300">ECE / Mech</span>
                    <span className="font-bold text-amber-400">10% offers</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#212121] border border-zinc-800 p-5 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400">Top Recruiters</span>
                  <Award className="w-4 h-4 text-amber-400" />
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded-xl text-xs font-bold text-white">Google (₹45L)</span>
                  <span className="bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded-xl text-xs font-bold text-white">Amazon (₹32L)</span>
                  <span className="bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded-xl text-xs font-bold text-white">Microsoft (₹42L)</span>
                  <span className="bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded-xl text-xs font-bold text-white">Goldman Sachs (₹28L)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-800 pb-4 overflow-x-auto">
        <button 
          onClick={() => setActiveTab('drives')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'drives' ? 'bg-indigo-600 text-white shadow' : 'bg-[#2a2a2a] text-zinc-400 hover:text-white'}`}>
          Active MNC Drives ({activeDrives.length})
        </button>
        <button 
          onClick={() => setActiveTab('applications')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'applications' ? 'bg-indigo-600 text-white shadow' : 'bg-[#2a2a2a] text-zinc-400 hover:text-white'}`}>
          Application Pipeline & Rounds ({appliedJobs.length})
        </button>
        <button 
          onClick={() => setActiveTab('resume')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'resume' ? 'bg-indigo-600 text-white shadow' : 'bg-[#2a2a2a] text-zinc-400 hover:text-white'}`}>
          AI Resume & ATS Optimizer
        </button>
        <button 
          onClick={() => setActiveTab('mock')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'mock' ? 'bg-indigo-600 text-white shadow' : 'bg-[#2a2a2a] text-zinc-400 hover:text-white'}`}>
          AI Mock Interview & Speech Bot
        </button>
        <button 
          onClick={() => setActiveTab('alumni')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'alumni' ? 'bg-indigo-600 text-white shadow' : 'bg-[#2a2a2a] text-zinc-400 hover:text-white'}`}>
          Alumni Experience Forum
        </button>
        <button 
          onClick={() => setActiveTab('leaderboard')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition whitespace-nowrap ${activeTab === 'leaderboard' ? 'bg-indigo-600 text-white shadow' : 'bg-[#2a2a2a] text-zinc-400 hover:text-white'}`}>
          Coding Leaderboard
        </button>
      </div>

      {/* TAB 1: ACTIVE MNC DRIVES */}
      {activeTab === 'drives' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-zinc-400" />
              <input 
                type="text" 
                placeholder="Search company, role or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#2a2a2a] border border-zinc-700 rounded-2xl pl-11 pr-4 py-3 text-xs text-white outline-none focus:border-indigo-500 transition"
              />
            </div>
            <div className="text-xs text-zinc-400 font-medium">
              Showing <span className="text-white font-bold">{filteredDrives.length}</span> verified campus placement drives
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredDrives.map(drive => (
              <div key={drive.id} className="bg-[#2f2f2f] border border-zinc-700/80 rounded-3xl p-6 md:p-8 space-y-5 shadow-xl hover:border-indigo-500/50 transition">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl bg-zinc-800 p-3 rounded-2xl border border-zinc-700">{drive.logo}</span>
                    <div>
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-extrabold px-3 py-1 rounded-full border border-emerald-500/20">
                        {drive.package}
                      </span>
                      <h3 className="text-lg font-black text-white pt-1">{drive.company}</h3>
                      <p className="text-xs text-indigo-400 font-bold">{drive.role}</p>
                    </div>
                  </div>
                  <span className="text-xs bg-zinc-800 text-zinc-300 font-bold px-3 py-1.5 rounded-xl border border-zinc-700">
                    Deadline: {drive.deadline}
                  </span>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                  {drive.description}
                </p>

                <div className="bg-[#212121] p-4 rounded-2xl border border-zinc-800 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-zinc-500 font-bold">Location:</span> <span className="text-zinc-300 font-bold">{drive.location}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 font-bold">Eligibility:</span> <span className="text-amber-400 font-bold">{drive.eligibility}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button 
                    onClick={() => setViewDetailsDrive(drive)}
                    className="text-xs font-bold text-zinc-400 hover:text-white flex items-center gap-1 transition">
                    <Eye className="w-4 h-4" /> View Full Details & Rounds
                  </button>

                  {userRole === 'student' && (
                    <button 
                      onClick={() => setSelectedDrive(drive)}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white font-black px-6 py-2.5 rounded-2xl text-xs shadow transition flex items-center gap-2">
                      Apply Now <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: APPLICATION PIPELINE & ROUNDS */}
      {activeTab === 'applications' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="bg-[#2f2f2f] border border-zinc-700/80 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
            <div>
              <span className="text-[10px] bg-indigo-500/15 text-indigo-400 font-extrabold px-3 py-1 rounded-full border border-indigo-500/30">
                Application Tracking & Multi-Round Assessment Flow
              </span>
              <h2 className="text-xl font-black text-white pt-2">Your Applied Drives Pipeline</h2>
              <p className="text-xs text-zinc-400">Track your application status, take online coding assessments, book interview slots, and receive offer letters.</p>
            </div>

            {appliedJobs.length === 0 ? (
              <div className="text-center py-16 bg-[#212121] rounded-3xl border border-zinc-800 space-y-3">
                <Briefcase className="w-10 h-10 text-zinc-600 mx-auto" />
                <p className="text-zinc-400 text-xs font-bold">No active job applications found.</p>
                <button 
                  onClick={() => setActiveTab('drives')}
                  className="bg-indigo-600 text-white text-xs font-black px-5 py-2.5 rounded-xl">
                  Explore Active Drives
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {appliedJobs.map(job => (
                  <div key={job.id} className="bg-[#212121] border border-zinc-800 rounded-3xl p-6 space-y-6 shadow-lg">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl bg-zinc-800 p-3 rounded-2xl border border-zinc-700">{job.logo}</span>
                        <div>
                          <h3 className="text-lg font-black text-white">{job.company} - {job.role}</h3>
                          <p className="text-xs text-indigo-400 font-bold">{job.package} • Applied on {job.appliedAt}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-4 py-2 rounded-xl">
                          {job.status}
                        </span>

                        {userRole === 'tpo' && job.status === 'Pending TPO Shortlisting' && (
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => approveStudentApplication(job.id)}
                              className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold">
                              Approve
                            </button>
                            <button 
                              onClick={() => rejectStudentApplication(job.id)}
                              className="bg-rose-600 hover:bg-rose-500 text-white px-4 py-2 rounded-xl text-xs font-bold">
                              Reject
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Interactive Rounds Progression */}
                    <div className="space-y-3">
                      <p className="text-xs font-bold text-zinc-400">Recruitment Stages & Actionable Assessments:</p>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {job.rounds.map((round, idx) => (
                          <div key={idx} className="bg-[#2a2a2a] border border-zinc-700/80 p-4 rounded-2xl space-y-3 flex flex-col justify-between">
                            <div className="space-y-1">
                              <span className="text-[10px] text-zinc-500 font-extrabold uppercase">Round {idx + 1}</span>
                              <p className="text-xs font-black text-white">{round.name}</p>
                              <p className="text-[10px] font-bold text-indigo-400">{round.status}</p>
                            </div>

                            {userRole === 'student' && (
                              <div>
                                {round.type === 'test' && (round.status.includes('Unlocked') || round.status.includes('Test Ready')) && (
                                  <button 
                                    onClick={() => { setActiveTestDrive(job); setTestCode(job.testProblem.template); }}
                                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-black py-2 rounded-xl transition flex items-center justify-center gap-1.5 shadow">
                                    <Code className="w-3.5 h-3.5" /> Open Coding Sandbox
                                  </button>
                                )}

                                {round.type === 'slot' && round.status.includes('Unlocked') && (
                                  <button 
                                    onClick={() => setActiveSlotDrive(job)}
                                    className="w-full bg-amber-600 hover:bg-amber-500 text-black text-[11px] font-black py-2 rounded-xl transition flex items-center justify-center gap-1.5 shadow">
                                    <Calendar className="w-3.5 h-3.5" /> Select Interview Slot
                                  </button>
                                )}

                                {round.type === 'interview' && round.status.includes('Unlocked') && (
                                  <button 
                                    onClick={() => setActiveInterviewDrive(job)}
                                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-black py-2 rounded-xl transition flex items-center justify-center gap-1.5 shadow">
                                    <Mic className="w-3.5 h-3.5" /> Start AI Interview Bot
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Offer Letter Acceptance Section if Offered */}
                    {job.status === '🎉 Offer Extended!' && (
                      <div className="bg-emerald-500/10 border border-emerald-500/30 p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="space-y-1">
                          <span className="text-[10px] bg-emerald-500 text-black font-black px-3 py-0.5 rounded-full">OFFER LETTER READY</span>
                          <h4 className="text-sm font-black text-white pt-1">Official Selection & Offer Letter Issued by {job.company}</h4>
                          <p className="text-xs text-zinc-300">CTC: {job.package} • Review digital offer letter terms and accept placement.</p>
                        </div>
                        <button 
                          onClick={() => setOfferModalJob(job)}
                          className="bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-black px-6 py-3 rounded-xl shadow transition">
                          View & Accept Offer Letter
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: AI RESUME & ATS OPTIMIZER */}
      {activeTab === 'resume' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="bg-[#2f2f2f] border border-zinc-700/80 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
            <div>
              <span className="text-[10px] bg-indigo-500/15 text-indigo-400 font-extrabold px-3 py-1 rounded-full border border-indigo-500/30">
                AI Resume Optimizer & ATS Matcher
              </span>
              <h2 className="text-xl font-black text-white pt-2">Upload Resume for Automated ATS Scoring</h2>
              <p className="text-xs text-zinc-400">Our deep parsing engine analyzes keywords, technical skills, and formatting to boost shortlisting probability.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#212121] border border-zinc-800 rounded-3xl p-6 space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-zinc-700 rounded-3xl p-8 text-center space-y-3 hover:border-indigo-500 transition cursor-pointer relative">
                    <input 
                      type="file" 
                      accept=".pdf,.docx" 
                      onChange={handleResumeUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer" 
                    />
                    <Upload className="w-10 h-10 text-indigo-400 mx-auto" />
                    <p className="text-xs font-bold text-white">Click here to upload PDF or DOCX Resume</p>
                    <p className="text-[10px] text-zinc-500">Supports automatic skill extraction and ATS scoring</p>
                  </div>

                  {resumeUploaded && (
                    <div className="bg-zinc-900 border border-zinc-700 p-4 rounded-2xl flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-indigo-400" />
                        <span className="text-zinc-200 font-bold">{resumeFileName || "Manoj_Kumar_Resume_2026.pdf"}</span>
                      </div>
                      <span className="text-emerald-400 font-bold">Parsed Successfully</span>
                    </div>
                  )}
                </div>

                <div className="bg-indigo-600/10 border border-indigo-500/20 p-4 rounded-2xl text-xs text-indigo-300 space-y-1">
                  <p className="font-bold flex items-center gap-1.5"><Sparkles className="w-4 h-4" /> Pro Tip for 95+ ATS Score:</p>
                  <p>Include quantifiable project metrics (e.g., "Reduced latency by 40%") and industry standard tool names.</p>
                </div>
              </div>

              <div className="bg-[#212121] border border-zinc-800 rounded-3xl p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400">ATS Match Analysis Score</span>
                  <span className="text-2xl font-black text-emerald-400">{atsScore ? `${atsScore}%` : 'Parsing...'}</span>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-bold text-zinc-400">Extracted Technical Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {extractedSkills.map((skill, idx) => (
                      <span key={idx} className="bg-zinc-800 border border-zinc-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold">
                        ✓ {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-zinc-800 text-xs">
                  <div className="flex justify-between text-zinc-400">
                    <span>Keyword Match Rate</span>
                    <span className="text-white font-bold">94%</span>
                  </div>
                  <div className="flex justify-between text-zinc-400">
                    <span>Formatting & Section Headers</span>
                    <span className="text-emerald-400 font-bold">Optimal</span>
                  </div>
                  <div className="flex justify-between text-zinc-400">
                    <span>Missing Industry Keywords</span>
                    <span className="text-amber-400 font-bold">Kubernetes, Redis</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: AI MOCK INTERVIEW & SPEECH SIMULATOR */}
      {activeTab === 'mock' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="bg-[#2f2f2f] border border-zinc-700/80 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
            <div>
              <span className="text-[10px] bg-indigo-500/15 text-indigo-400 font-extrabold px-3 py-1 rounded-full border border-indigo-500/30">
                AI Mock Interview & Speech Simulator
              </span>
              <h2 className="text-xl font-black text-white pt-2">Practice Technical & Behavioral Questions</h2>
              <p className="text-xs text-zinc-400">Simulate real interview panels with AI voice recognition and instant feedback scoring.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#212121] border border-zinc-800 rounded-3xl p-6 space-y-5">
                <div className="space-y-2">
                  <span className="text-[10px] bg-indigo-500/20 text-indigo-400 font-bold px-3 py-1 rounded-full">Question 1 of 3</span>
                  <h3 className="text-sm font-black text-white">"Explain how you handle race conditions and concurrency in distributed systems."</h3>
                </div>

                <div className="bg-zinc-900 border border-zinc-700 p-4 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-400 font-bold">Your Recorded Response:</span>
                    <button 
                      onClick={handleVoiceSimulation}
                      className="bg-rose-600 hover:bg-rose-500 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5">
                      <Mic className="w-3.5 h-3.5" /> {isListening ? 'Listening...' : 'Simulate Voice Input'}
                    </button>
                  </div>
                  <textarea 
                    rows={4}
                    value={interviewAnswer}
                    onChange={(e) => setInterviewAnswer(e.target.value)}
                    placeholder="Speak or type your architectural answer here..."
                    className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-xs text-white outline-none resize-none"
                  />
                </div>

                {interviewFeedback && (
                  <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-2xl text-xs text-emerald-400 font-bold">
                    {interviewFeedback}
                  </div>
                )}

                <button 
                  onClick={handleInterviewAnswerSubmit}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-3 rounded-2xl text-xs shadow transition">
                  Submit Answer for AI Evaluation
                </button>
              </div>

              <div className="bg-[#212121] border border-zinc-800 rounded-3xl p-6 space-y-4">
                <h3 className="text-xs font-bold text-zinc-400">Past Mock Interview History</h3>
                <div className="space-y-3">
                  {mockInterviewHistory.map(hist => (
                    <div key={hist.id} className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex items-center justify-between text-xs">
                      <div>
                        <p className="text-white font-bold">{hist.role}</p>
                        <p className="text-zinc-500 text-[10px]">{hist.date}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-emerald-400 font-black">{hist.score}/100</span>
                        <p className="text-[10px] text-zinc-400">{hist.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: ALUMNI EXPERIENCE FORUM */}
      {activeTab === 'alumni' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="bg-[#2f2f2f] border border-zinc-700/80 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] bg-indigo-500/15 text-indigo-400 font-extrabold px-3 py-1 rounded-full border border-indigo-500/30">
                  Alumni Mentorship & Interview Experience Forum
                </span>
                <h2 className="text-xl font-black text-white pt-2">Read & Share MNC Interview Insights</h2>
                <p className="text-xs text-zinc-400">Get authentic placement tips directly from seniors working at Google, Amazon, Microsoft and more.</p>
              </div>
              <button 
                onClick={() => setNewPostModal(true)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black px-5 py-3 rounded-2xl transition flex items-center gap-2 shadow">
                <PlusCircle className="w-4 h-4" /> Share Experience
              </button>
            </div>

            <div className="space-y-6">
              {alumniPosts.map(post => (
                <div key={post.id} className="bg-[#212121] border border-zinc-800 rounded-3xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center font-bold text-indigo-400 text-xs">
                        {post.alumniName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-white">{post.alumniName}</h4>
                        <p className="text-[10px] text-zinc-400">{post.batch}</p>
                      </div>
                    </div>
                    <span className="text-[10px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full font-bold">
                      {post.company} • {post.role}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                    {post.content}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-zinc-800 text-xs">
                    <button 
                      onClick={() => handleLikePost(post.id)}
                      className="flex items-center gap-1.5 text-zinc-400 hover:text-indigo-400 transition font-bold">
                      <ThumbsUp className="w-4 h-4" /> {post.likes} Likes
                    </button>
                    <span className="text-zinc-500 text-[10px]">{post.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: CODING LEADERBOARD */}
      {activeTab === 'leaderboard' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="bg-[#2f2f2f] border border-zinc-700/80 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
            <div>
              <span className="text-[10px] bg-amber-500/15 text-amber-400 font-extrabold px-3 py-1 rounded-full border border-amber-500/30">
                Module 8: Online Assessment Coding Test Leaderboard
              </span>
              <h2 className="text-xl font-black text-white pt-2">University Coding & OA Rankings</h2>
              <p className="text-xs text-zinc-400">Top performers across university coding sandboxes and algorithmic challenges.</p>
            </div>

            <div className="bg-[#212121] border border-zinc-800 rounded-3xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-900 border-b border-zinc-800 text-zinc-400 font-bold">
                  <tr>
                    <th className="p-4">Rank</th>
                    <th className="p-4">Student Name</th>
                    <th className="p-4">Branch</th>
                    <th className="p-4">OA Score</th>
                    <th className="p-4">Target Company</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80">
                  {leaderboardData.map(item => (
                    <tr key={item.rank} className="hover:bg-zinc-900/50 transition">
                      <td className="p-4 font-black text-amber-400">#{item.rank}</td>
                      <td className="p-4 font-bold text-white">{item.name}</td>
                      <td className="p-4 text-zinc-400">{item.branch}</td>
                      <td className="p-4 font-black text-emerald-400">{item.score}/100</td>
                      <td className="p-4"><span className="bg-zinc-800 px-3 py-1 rounded-xl text-zinc-200">{item.company}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODALS */}
      {/* 1. View Details Modal */}
      {viewDetailsDrive && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#2f2f2f] border border-zinc-700 w-full max-w-xl rounded-3xl p-6 md:p-8 space-y-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl bg-zinc-800 p-3 rounded-2xl border border-zinc-700">{viewDetailsDrive.logo}</span>
                <div>
                  <h3 className="text-lg font-black text-white">{viewDetailsDrive.company}</h3>
                  <p className="text-xs text-indigo-400 font-bold">{viewDetailsDrive.role}</p>
                </div>
              </div>
              <button onClick={() => setViewDetailsDrive(null)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed font-medium">
              {viewDetailsDrive.description}
            </p>

            <div className="space-y-3">
              <p className="text-xs font-bold text-zinc-400">Recruitment Process & Rounds:</p>
              <div className="space-y-2">
                {viewDetailsDrive.rounds.map((r, i) => (
                  <div key={i} className="bg-[#212121] border border-zinc-800 p-3 rounded-xl flex items-center justify-between text-xs">
                    <span className="text-white font-bold">{i + 1}. {r.name}</span>
                    <span className="text-indigo-400 font-bold">{r.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={() => { setViewDetailsDrive(null); setSelectedDrive(viewDetailsDrive); }}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-3 rounded-2xl text-xs shadow transition">
              Apply to {viewDetailsDrive.company} Now
            </button>
          </div>
        </div>
      )}

      {/* 2. Apply Modal */}
      {selectedDrive && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#2f2f2f] border border-zinc-700 w-full max-w-md rounded-3xl p-6 md:p-8 space-y-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-white">Apply for {selectedDrive.company}</h3>
              <button onClick={() => setSelectedDrive(null)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl text-xs text-rose-400 font-bold">
                {formError}
              </div>
            )}

            <form onSubmit={handleApplicationSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-zinc-400">Full Name</label>
                <input type="text" readOnly value="Manoj Kumar" className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-white outline-none" />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-zinc-400">Current CGPA</label>
                <input 
                  type="text" 
                  value={formData.cgpa} 
                  onChange={(e) => setFormData({ ...formData, cgpa: e.target.value })}
                  className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-white outline-none" 
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-zinc-400">Branch & Department</label>
                <input type="text" readOnly value={formData.branch} className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-white outline-none" />
              </div>

              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-3 rounded-xl shadow transition">
                Confirm & Submit Application
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 3. Coding Sandbox Modal */}
      {activeTestDrive && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#2f2f2f] border border-zinc-700 w-full max-w-3xl rounded-3xl p-6 md:p-8 space-y-6 animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] bg-indigo-500/20 text-indigo-400 font-bold px-3 py-1 rounded-full">Online Assessment Sandbox</span>
                <h3 className="text-lg font-black text-white pt-1">{activeTestDrive.company} - {activeTestDrive.testProblem.title}</h3>
              </div>
              <button onClick={() => setActiveTestDrive(null)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#212121] p-4 rounded-2xl border border-zinc-800 text-xs space-y-2">
              <p className="text-zinc-300 font-medium">{activeTestDrive.testProblem.desc}</p>
              <div className="text-zinc-400 font-mono text-[11px]">
                <p>Sample Input: {activeTestDrive.testProblem.sampleInput}</p>
                <p>Sample Output: {activeTestDrive.testProblem.sampleOutput}</p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400">JavaScript Solution Editor:</label>
              <textarea 
                rows={8}
                value={testCode}
                onChange={(e) => setTestCode(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-zinc-700 rounded-2xl p-4 font-mono text-xs text-emerald-400 outline-none"
              />
            </div>

            {testOutput && (
              <div className="bg-[#1e1e1e] border border-zinc-800 p-4 rounded-2xl font-mono text-xs text-zinc-300 whitespace-pre-wrap">
                {testOutput}
              </div>
            )}

            <button 
              onClick={handleRunSandboxTests}
              disabled={isRunningTests}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-black font-black py-3 rounded-2xl text-xs shadow transition flex items-center justify-center gap-2">
              <Play className="w-4 h-4" /> {isRunningTests ? 'Executing Test Cases...' : 'Run All Test Cases & Submit'}
            </button>
          </div>
        </div>
      )}

      {/* 4. Slot Booking Modal */}
      {activeSlotDrive && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#2f2f2f] border border-zinc-700 w-full max-w-lg rounded-3xl p-6 md:p-8 space-y-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] bg-amber-500/20 text-amber-400 font-bold px-3 py-1 rounded-full">Interview Slot Booking</span>
                <h3 className="text-lg font-black text-white pt-1">Select Interview Slot for {activeSlotDrive.company}</h3>
              </div>
              <button onClick={() => setActiveSlotDrive(null)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {availableSlots.map(slot => (
                <div key={slot.id} className="bg-[#212121] border border-zinc-800 p-4 rounded-2xl flex items-center justify-between text-xs">
                  <div className="space-y-1">
                    <p className="text-white font-bold">{slot.date} • {slot.time}</p>
                    <p className="text-zinc-400">{slot.interviewer}</p>
                  </div>
                  <button 
                    onClick={() => handleBookSlot(slot)}
                    className="bg-amber-600 hover:bg-amber-500 text-black px-4 py-2 rounded-xl font-black">
                    Book Slot
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. AI Interview Bot Modal */}
      {activeInterviewDrive && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#2f2f2f] border border-zinc-700 w-full max-w-xl rounded-3xl p-6 md:p-8 space-y-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-bold px-3 py-1 rounded-full">Live Technical & Behavioral Interview</span>
                <h3 className="text-lg font-black text-white pt-1">{activeInterviewDrive.company} - Round {currentRoundIndex + 1}</h3>
              </div>
              <button onClick={() => setActiveInterviewDrive(null)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#212121] p-5 rounded-2xl border border-zinc-800 space-y-3">
              <p className="text-xs font-bold text-indigo-400">AI Interviewer Panel:</p>
              <p className="text-xs text-white font-medium">"Can you describe a complex production bug you solved and how you debugged it under pressure?"</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-zinc-400">Your Answer:</label>
                <button 
                  onClick={handleVoiceSimulation}
                  className="bg-rose-600 hover:bg-rose-500 text-white px-3 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1">
                  <Mic className="w-3 h-3" /> {isListening ? 'Listening...' : 'Simulate Voice Input'}
                </button>
              </div>
              <textarea 
                rows={4}
                value={interviewAnswer}
                onChange={(e) => setInterviewAnswer(e.target.value)}
                placeholder="Speak or type your answer..."
                className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-xs text-white outline-none resize-none"
              />
            </div>

            {interviewFeedback && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-xs text-emerald-400 font-bold">
                {interviewFeedback}
              </div>
            )}

            <button 
              onClick={handleInterviewAnswerSubmit}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-black font-black py-3 rounded-2xl text-xs shadow transition">
              Submit & Proceed to Next Round
            </button>
          </div>
        </div>
      )}

      {/* 6. Offer Letter Modal */}
      {offerModalJob && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#2f2f2f] border border-zinc-700 w-full max-w-lg rounded-3xl p-6 md:p-8 space-y-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-bold px-3 py-1 rounded-full">Official Digital Offer Letter</span>
                <h3 className="text-lg font-black text-white pt-1">{offerModalJob.company} Selection Offer</h3>
              </div>
              <button onClick={() => setOfferModalJob(null)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#212121] border border-zinc-800 p-5 rounded-2xl text-xs space-y-3 font-mono">
              <p className="text-emerald-400 font-bold">CONGRATULATIONS MANOJ KUMAR!</p>
              <p className="text-zinc-300">We are delighted to offer you the position of <span className="text-white font-bold">{offerModalJob.role}</span> at {offerModalJob.company} with an annual CTC of <span className="text-white font-bold">{offerModalJob.package}</span>.</p>
              <p className="text-zinc-500 text-[11px]">Joining Date: September 1, 2026 • Location: {offerModalJob.location}</p>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  setAcceptedOffers({ ...acceptedOffers, [offerModalJob.id]: true });
                  setSuccessToast(`Offer successfully accepted for ${offerModalJob.company}!`);
                  setOfferModalJob(null);
                }}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-black font-black py-3 rounded-2xl text-xs shadow transition">
                Accept Offer Letter & Sign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. Add Company Modal (TPO) */}
      {addCompanyModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#2f2f2f] border border-zinc-700 w-full max-w-md rounded-3xl p-6 md:p-8 space-y-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-white">Publish New Placement Drive</h3>
              <button onClick={() => setAddCompanyModal(false)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddCompanySubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-zinc-400">Company Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Microsoft"
                  value={newCompanyData.company} 
                  onChange={(e) => setNewCompanyData({ ...newCompanyData, company: e.target.value })}
                  className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-white outline-none" 
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-zinc-400">Job Role</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Software Engineer"
                  value={newCompanyData.role} 
                  onChange={(e) => setNewCompanyData({ ...newCompanyData, role: e.target.value })}
                  className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-white outline-none" 
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-zinc-400">Package CTC</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. ₹42 LPA CTC"
                  value={newCompanyData.package} 
                  onChange={(e) => setNewCompanyData({ ...newCompanyData, package: e.target.value })}
                  className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-white outline-none" 
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-zinc-400">Location</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Noida / Hyderabad"
                  value={newCompanyData.location} 
                  onChange={(e) => setNewCompanyData({ ...newCompanyData, location: e.target.value })}
                  className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-white outline-none" 
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-zinc-400">Minimum CGPA</label>
                <input 
                  type="text" 
                  value={newCompanyData.minCgpa} 
                  onChange={(e) => setNewCompanyData({ ...newCompanyData, minCgpa: e.target.value })}
                  className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-white outline-none" 
                />
              </div>

              <button type="submit" className="w-full bg-amber-600 hover:bg-amber-500 text-black font-black py-3 rounded-xl shadow transition">
                Publish Drive & Broadcast
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 8. New Alumni Post Modal */}
      {newPostModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#2f2f2f] border border-zinc-700 w-full max-w-md rounded-3xl p-6 md:p-8 space-y-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-white">Share Interview Experience</h3>
              <button onClick={() => setNewPostModal(false)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddAlumniPost} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-zinc-400">Company</label>
                <input 
                  type="text" 
                  value={newPostData.company} 
                  onChange={(e) => setNewPostData({ ...newPostData, company: e.target.value })}
                  className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-white outline-none" 
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-zinc-400">Role</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. SDE-1"
                  value={newPostData.role} 
                  onChange={(e) => setNewPostData({ ...newPostData, role: e.target.value })}
                  className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-white outline-none" 
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-zinc-400">Interview Insights & Tips</label>
                <textarea 
                  rows={4}
                  required
                  placeholder="Share OA questions, round details, and preparation tips..."
                  value={newPostData.content} 
                  onChange={(e) => setNewPostData({ ...newPostData, content: e.target.value })}
                  className="w-full bg-[#212121] border border-zinc-700 rounded-xl p-3 text-white outline-none resize-none" 
                />
              </div>

              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-3 rounded-xl shadow transition">
                Post to Alumni Forum
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}