import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User, ArrowRight, ExternalLink, RefreshCw, Copy, Check, Cpu, Volume2, VolumeX, Mic, MicOff, Globe, WifiOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AIChatDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [speechLang, setSpeechLang] = useState('hi-IN');
  const [isSpeakingActive, setIsSpeakingActive] = useState(false);
  
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [speechSupported, setSpeechSupported] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const STORAGE_KEY = 'studentcare_copilot_history_v8';

  const [messages, setMessages] = useState(() => {
    try {
      const savedChat = localStorage.getItem(STORAGE_KEY);
      if (savedChat) {
        return JSON.parse(savedChat);
      }
    } catch (e) {
      console.error("Failed to load chat history", e);
    }
    return [
      {
        sender: 'ai',
        text: "Namaste! Main hoon aapka **StudentCare Enterprise Copilot v8.0**.\n\n🛡️ **Smart AI Active:** Aap mujhse college, placements, medical, attendance, GPA, ya kisi bhi cheez ke baare mein kuch bhi pooch sakti hain!",
        links: [],
        quickChips: [
          { label: "🩺 Doctor Appointment", query: "doctor appointment" },
          { label: "💼 Placement Drives", query: "placement" },
          { label: "🔑 Hostel Gate Pass", query: "gate pass" },
          { label: "📊 GPA & Attendance", query: "gpa attendance" }
        ],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (e) {
      console.error("Failed to save chat history", e);
    }
  }, [messages, isTyping]);

  const startListening = () => {
    if (!isOnline) {
      alert("You are currently offline.");
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = speechLang;
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      const speechToText = event.results[0][0].transcript;
      setInput(speechToText);
      setIsListening(false);
      handleSendMessage(speechToText);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const speakText = (text) => {
    if (!('speechSynthesis' in window) || !isOnline) return;
    window.speechSynthesis.cancel();
    
    const cleanText = text.replace(/[*_#`-]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.lang = speechLang;
    utterance.onstart = () => setIsSpeakingActive(true);
    utterance.onend = () => setIsSpeakingActive(false);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeakingActive(false);
    }
  };

  const generateChatGPTResponse = (query) => {
    const q = query.toLowerCase().trim();

    if (/^(hi|hello|hey|namaste|good morning|kaise ho|what's up|helo|hii|hlo)/i.test(q)) {
      return {
        text: "Namaste! Main ekdam badhiya hoon. Aap bataiye, aaj main aapki kya sahayata kar sakti hoon?",
        links: [],
        suggestion: "Aap attendance, placements, ya medical OPD ke baare mein pooch sakti hain."
      };
    }

    if (q.includes('attendance') || q.includes('shortage') || q.includes('75') || q.includes('class')) {
      return {
        text: "Smart Attendance Tracker aapko har subject ki live percentage aur 75% criteria maintain karne mein help karta hai.",
        links: [{ label: "Open Smart Attendance Tracker", path: "/attendance" }],
        suggestion: "Apna current attendance status check karein."
      };
    }

    if (q.includes('gpa') || q.includes('cgpa') || q.includes('sgpa') || q.includes('grades')) {
      return {
        text: "SGPA / CGPA Calculator ki madad se aap apne credits aur grades daalkar apna estimated GPA calculate kar sakti hain.",
        links: [{ label: "Open GPA Calculator", path: "/gpa" }],
        suggestion: "Apne next semester ka target GPA calculate karein."
      };
    }

    if (q.includes('doctor') || q.includes('medical') || q.includes('opd') || q.includes('sick') || q.includes('appointment')) {
      return {
        text: "Tabiyat theek nahi hai? Turant Medical OPD Wing visit karein. Consultation bilkul free hai.",
        links: [{ label: "Book Doctor Appointment", path: "/medical" }],
        suggestion: "Emergency ke liye dashboard par SOS button available hai."
      };
    }

    if (q.includes('placement') || q.includes('job') || q.includes('google') || q.includes('microsoft') || q.includes('amazon')) {
      return {
        text: "Top-tier tech recruitment drives active hain:\n- Google India (SDE-1): ₹28 LPA\n- Microsoft: ₹24 LPA",
        links: [{ label: "Explore All Placement Drives", path: "/placements" }],
        suggestion: "Ensure your resume meets ATS criteria."
      };
    }

    return {
      text: "Mujhe aapki baat thodi aur detail mein samajhni hai. Kya aap isko thoda aur explain kar sakti hain?",
      links: [],
      suggestion: "Aap Placements, Attendance, ya Medical OPD ke baare mein pooch sakti hain."
    };
  };

  const handleSendMessage = (textToSend) => {
    if (!textToSend.trim()) return;

    const userText = textToSend.trim();
    const userMsgTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setMessages(prev => [...prev, { sender: 'user', text: userText, timestamp: userMsgTime }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const responseData = generateChatGPTResponse(userText);
      const aiMsgTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      setMessages(prev => [...prev, { 
        sender: 'ai', 
        text: responseData.text, 
        links: responseData.links,
        suggestion: responseData.suggestion,
        timestamp: aiMsgTime
      }]);
      setIsTyping(false);
      speakText(responseData.text);
    }, 600);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleClearHistory = () => {
    localStorage.removeItem(STORAGE_KEY);
    setMessages([
      {
        sender: 'ai',
        text: "Namaste! Conversation history reset ho chuki hai. Bataiye, aaj main aapki kya sahayata karoon?",
        links: [],
        quickChips: [
          { label: "🩺 Doctor Appointment", query: "doctor appointment" },
          { label: "💼 Placement Drives", query: "placement" },
          { label: "🔑 Hostel Gate Pass", query: "gate pass" },
          { label: "📊 GPA & Attendance", query: "gpa attendance" }
        ],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-emerald-500 hover:bg-emerald-400 text-black font-black p-4 rounded-2xl shadow-2xl flex items-center gap-3 transition-all duration-300 transform hover:scale-105 border border-emerald-400/50 backdrop-blur-md group">
        <div className="relative">
          <Cpu className="w-5 h-5 text-black animate-spin" style={{ animationDuration: '6s' }} />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-black rounded-full animate-ping"></span>
        </div>
        <span className="font-extrabold text-xs tracking-wider hidden sm:inline text-black">
          ChatGPT Copilot
        </span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-xl bg-[#212121] text-zinc-100 h-full shadow-2xl flex flex-col justify-between border-l border-zinc-700 animate-in slide-in-from-right duration-300">
            
            <div className="p-4 bg-[#2f2f2f]/95 border-b border-zinc-700 flex items-center justify-between backdrop-blur-xl sticky top-0 z-20 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shadow-sm text-emerald-400 font-black">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-sm flex items-center gap-2 text-white">
                    ChatGPT 8.0 Omni <span className="bg-emerald-500/15 text-emerald-400 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-500/30">v8.0 Pro</span>
                  </h3>
                  <p className="text-[11px] text-zinc-400 font-medium">Smart Intent Analysis & Voice Active</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSpeechLang(prev => prev === 'hi-IN' ? 'en-US' : 'hi-IN')}
                  title="Switch Voice Language"
                  className="px-2.5 py-1.5 text-[11px] font-bold rounded-xl bg-zinc-800 hover:bg-zinc-700 text-emerald-400 border border-zinc-700 transition flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" />
                  {speechLang === 'hi-IN' ? 'HI' : 'EN'}
                </button>

                {isSpeakingActive && (
                  <button
                    onClick={stopSpeech}
                    title="Stop AI Voice Output"
                    className="p-2 text-red-400 hover:text-white bg-red-500/10 hover:bg-red-500/20 rounded-xl transition border border-red-500/30 animate-pulse">
                    <VolumeX className="w-4 h-4" />
                  </button>
                )}

                <button 
                  onClick={handleClearHistory}
                  title="Reset History"
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-xl transition border border-zinc-700">
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-xl transition border border-zinc-700">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {!isOnline && (
              <div className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-2 flex items-center gap-2 text-amber-400 text-xs font-bold">
                <WifiOff className="w-4 h-4 shrink-0" />
                <span>You are offline.</span>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-[#212121]">
              {messages.map((msg, index) => (
                <div key={index} className={`flex items-start gap-3.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 font-bold text-xs shadow-sm border ${
                    msg.sender === 'user' 
                      ? 'bg-zinc-800 border-zinc-600 text-white' 
                      : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                  }`}>
                    {msg.sender === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-emerald-400" />}
                  </div>

                  <div className={`max-w-[85%] text-xs leading-relaxed space-y-3 font-medium transition-all ${
                    msg.sender === 'user' 
                      ? 'bg-emerald-500 text-black font-semibold p-3.5 rounded-2xl rounded-tr-none shadow-md' 
                      : 'bg-[#2f2f2f] border border-zinc-700 p-4 rounded-2xl text-zinc-200 shadow-md rounded-tl-none'
                  }`}>
                    <div className="whitespace-pre-line font-sans tracking-wide">{msg.text}</div>

                    {msg.quickChips && msg.quickChips.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-700/60">
                        {msg.quickChips.map((chip, i) => (
                          <button
                            key={i}
                            onClick={() => handleSendMessage(chip.query)}
                            className="bg-[#212121] hover:bg-emerald-500/20 text-emerald-400 font-bold px-3 py-1.5 rounded-xl text-[11px] transition border border-zinc-700 shadow-xs">
                            {chip.label}
                          </button>
                        ))}
                      </div>
                    )}

                    {msg.links && msg.links.length > 0 && (
                      <div className="space-y-1.5 pt-2 border-t border-zinc-700/60">
                        {msg.links.map((lnk, i) => (
                          <button
                            key={i}
                            onClick={() => { navigate(lnk.path); setIsOpen(false); }}
                            className="w-full bg-[#212121] hover:bg-emerald-500/15 text-emerald-400 font-bold px-3.5 py-2.5 rounded-xl text-xs flex items-center justify-between transition border border-zinc-700 group">
                            <span className="flex items-center gap-2">
                              <ExternalLink className="w-3.5 h-3.5 text-emerald-400" /> {lnk.label}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
                          </button>
                        ))}
                      </div>
                    )}

                    {msg.sender === 'ai' && (
                      <div className="flex items-center justify-between pt-2 border-t border-zinc-700/60 text-[10px] text-zinc-400">
                        {msg.suggestion ? (
                          <span className="italic text-zinc-400">💡 {msg.suggestion}</span>
                        ) : <span>{msg.timestamp}</span>}

                        <div className="flex items-center gap-1.5">
                          <button 
                            onClick={() => speakText(msg.text)}
                            title="Read aloud"
                            className="flex items-center gap-1 hover:text-emerald-400 transition p-1.5 rounded-lg bg-[#212121] border border-zinc-700 text-zinc-300">
                            <Volume2 className="w-3 h-3 text-emerald-400" />
                          </button>
                          <button 
                            onClick={() => copyToClipboard(msg.text, index)}
                            className="flex items-center gap-1 hover:text-white transition px-2 py-1 rounded-lg bg-[#212121] border border-zinc-700 text-zinc-300">
                            {copiedIndex === index ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            {copiedIndex === index ? 'Copied' : 'Copy'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-3.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 animate-pulse text-emerald-400" />
                  </div>
                  <div className="bg-[#2f2f2f] border border-zinc-700 p-4 rounded-2xl shadow-sm flex items-center gap-2">
                    <span className="text-xs text-zinc-300 font-medium">ChatGPT is thinking</span>
                    <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-[#2f2f2f] border-t border-zinc-700 shadow-xl space-y-2">
              {isListening && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 px-3 py-2 rounded-xl flex items-center justify-between text-xs text-emerald-400 font-bold animate-pulse">
                  <span className="flex items-center gap-2">
                    <Mic className="w-4 h-4 text-emerald-400" /> Listening... Speak now
                  </span>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="flex items-center gap-2 bg-[#212121] border border-zinc-700 rounded-2xl px-4 py-2 focus-within:border-emerald-500 transition shadow-inner">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={`Ask anything...`} 
                  className="flex-1 bg-transparent text-xs outline-none text-zinc-100 placeholder-zinc-500 font-medium py-2.5"
                />

                <button
                  type="button"
                  onClick={startListening}
                  className={`p-2.5 rounded-xl transition shadow-md flex items-center justify-center shrink-0 border ${
                    isListening 
                      ? 'bg-red-500 text-white border-red-400 animate-pulse' 
                      : 'bg-zinc-800 hover:bg-zinc-700 text-emerald-400 border-zinc-600'
                  }`}>
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>

                <button 
                  type="submit"
                  disabled={!input.trim()}
                  className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-black font-black p-2.5 rounded-xl transition shadow-md flex items-center justify-center shrink-0">
                  <Send className="w-4 h-4 text-black" />
                </button>
              </form>
            </div>

          </div>
        </div>
      )}
    </>
  );
}