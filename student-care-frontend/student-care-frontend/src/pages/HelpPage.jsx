import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, HelpCircle, MessageSquare, Send, ChevronDown } from 'lucide-react';

export default function HelpPage() {
  const navigate = useNavigate();

  const [faqs] = useState([
    { q: 'How do I redeem reward points?', a: 'Go to Profile > Rewards & Vouchers and click Redeem on any coupon if you have enough points.' },
    { q: 'How can I update my delivery address?', a: 'Go to Profile > Saved Addresses, where you can add new locations or delete old ones.' },
    { q: 'What should I do during an emergency?', a: 'Use the SOS button on the bottom nav or go to Profile > Emergency Contacts for immediate help numbers.' }
  ]);

  const [openIndex, setOpenIndex] = useState(null);
  const [queryText, setQueryText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitQuery = (e) => {
    e.preventDefault();
    if (!queryText.trim()) return;
    setSubmitted(true);
    setQueryText('');
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-28 font-sans border-x border-gray-200">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 p-6 text-white rounded-b-3xl shadow-md">
        <div className="flex items-center justify-between mb-2">
          <button 
            onClick={() => navigate('/profile')} 
            className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h2 className="text-sm font-bold tracking-wide">Help & Support</h2>
          <div className="w-9"></div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        
        {/* FAQ Section */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Frequently Asked Questions</h3>

          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-4 text-left flex items-center justify-between text-xs font-bold text-gray-800 cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${openIndex === idx ? 'rotate-180' : ''}`} />
              </button>
              {openIndex === idx && (
                <div className="px-4 pb-4 text-[11px] text-gray-500 border-t border-gray-50 pt-2 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Raise Query Box */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-teal-700">
            <MessageSquare className="w-4 h-4" />
            <h4 className="text-xs font-bold">Still need help? Send us a message</h4>
          </div>

          <form onSubmit={handleSubmitQuery} className="space-y-3">
            <textarea 
              rows="3"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Describe your issue or feedback here..."
              className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-teal-600 resize-none"
            ></textarea>
            <button 
              type="submit" 
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2.5 rounded-xl text-xs transition flex items-center justify-center gap-2 cursor-pointer shadow"
            >
              <Send className="w-3.5 h-3.5" /> Submit Support Request
            </button>
          </form>

          {submitted && (
            <div className="bg-teal-50 border border-teal-200 text-teal-700 text-xs p-3 rounded-xl text-center font-bold animate-pulse">
              ✅ Support ticket raised successfully! We will contact you soon.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}