import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Phone, ShieldCheck, Bot, User } from 'lucide-react';

export default function MessagesPage() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bot', text: 'Hello! Welcome to StudentCare Support. How can we help you with your order or campus service today?', time: '10:00 AM' },
    { id: 2, sender: 'user', text: 'My medical delivery is on the way, right?', time: '10:02 AM' },
    { id: 3, sender: 'bot', text: 'Yes! Your order #DU-8942 is out for delivery and will reach Hostel 3 in approx 10 minutes.', time: '10:03 AM' }
  ]);
  const [inputText, setInputText] = useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newUserMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newUserMessage]);
    const currentInput = inputText;
    setInputText('');

    // Simulate automated intelligent reply after 1 second
    setTimeout(() => {
      let botReplyText = "Thanks for reaching out! Our campus team is looking into your request.";
      if (currentInput.toLowerCase().includes('delivery') || currentInput.toLowerCase().includes('order')) {
        botReplyText = "Your delivery partner is currently near the campus gate and will arrive shortly.";
      } else if (currentInput.toLowerCase().includes('emergency') || currentInput.toLowerCase().includes('help')) {
        botReplyText = "For urgent assistance, please check our Emergency section in your Profile or call 112.";
      }

      const newBotMessage = {
        id: messages.length + 2,
        sender: 'bot',
        text: botReplyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, newBotMessage]);
    }, 1000);
  };

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-32 font-sans flex flex-col justify-between">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white shadow-md sticky top-0 z-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('/')} 
              className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xs font-bold leading-tight">StudentCare Support</h3>
                <span className="text-[10px] text-emerald-200 flex items-center gap-1 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span> Online 24x7
                </span>
              </div>
            </div>
          </div>
          <a href="tel:+911127667000" className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition">
            <Phone className="w-4 h-4 text-white" />
          </a>
        </div>
      </div>

      {/* Messages Chat Area */}
      <div className="p-4 space-y-3 flex-1 overflow-y-auto mb-16">
        <div className="text-center my-2">
          <span className="bg-gray-200 text-gray-600 text-[10px] px-3 py-1 rounded-full font-semibold">
            Today
          </span>
        </div>

        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'bot' && (
              <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 mb-1">
                <Bot className="w-3.5 h-3.5" />
              </div>
            )}
            <div className={`max-w-[75%] p-3 rounded-2xl shadow-sm text-xs ${
              msg.sender === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none' 
                : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'
            }`}>
              <p className="leading-relaxed">{msg.text}</p>
              <span className={`text-[9px] block text-right mt-1 ${msg.sender === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                {msg.time}
              </span>
            </div>
            {msg.sender === 'user' && (
              <div className="w-7 h-7 rounded-full bg-gray-300 text-gray-700 flex items-center justify-center shrink-0 mb-1">
                <User className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input Form Fixed Above Bottom Nav */}
      <div className="fixed bottom-16 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 p-3 z-10">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <input 
            type="text"
            placeholder="Type your query here..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-gray-100 text-xs px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button 
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl shadow transition cursor-pointer flex items-center justify-center shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

    </div>
  );
}