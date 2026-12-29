import React, { useState } from 'react';
import { TrendingUp, Plus, DollarSign, Users, CheckCircle2, Trash2 } from 'lucide-react';

export default function ExpenseTrackerPage() {
  const [expenses, setExpenses] = useState([
    { id: 1, title: 'Canteen Group Lunch', amount: 650, splitBetween: '4 People', date: 'Today' },
    { id: 2, title: 'Hostel Wi-Fi Bill Share', amount: 300, splitBetween: '3 People', date: 'Yesterday' },
    { id: 3, title: 'Project Stationery & Prints', amount: 450, splitBetween: '2 People', date: '04 Aug 2026' },
  ]);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [success, setSuccess] = useState(false);

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount) return;

    const newExp = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
      splitBetween: 'Roommates',
      date: 'Just now'
    };

    setExpenses([newExp, ...expenses]);
    setTitle('');
    setAmount('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2500);
  };

  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            💰 Finance & Splitter
          </span>
          <h2 className="text-3xl font-black tracking-tight">Hostel Expense Splitter</h2>
          <p className="text-purple-100 text-sm">Easily track group canteen bills, mess extras, and project expenses with roommates.</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20 text-center">
          <span className="text-[10px] uppercase font-bold text-purple-200 block">Total Group Expenses</span>
          <h3 className="text-3xl font-black text-white">₹{totalSpent}</h3>
        </div>
      </div>

      {success && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          Expense added and split successfully among room members!
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 lg:col-span-1 h-fit">
          <h3 className="font-black text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
            <Plus className="w-5 h-5 text-purple-600" /> Add New Expense
          </h3>

          <form onSubmit={handleAddExpense} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase text-slate-500">Expense Title</label>
              <input 
                type="text" 
                placeholder="e.g. Domino's Pizza Night" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-purple-200 font-medium"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase text-slate-500">Amount (₹)</label>
              <input 
                type="number" 
                placeholder="e.g. 800" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:ring-2 focus:ring-purple-200 font-medium"
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 rounded-xl text-xs transition shadow-lg shadow-purple-100 flex items-center justify-center gap-2">
              Split & Save Expense
            </button>
          </form>
        </div>

        <div className="space-y-4 lg:col-span-2">
          <h3 className="font-black text-slate-900 text-lg">Expense Ledger History</h3>
          <div className="space-y-3">
            {expenses.map((exp) => (
              <div key={exp.id} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                <div>
                  <h4 className="font-black text-slate-900 text-sm">{exp.title}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Split: {exp.splitBetween} &bull; {exp.date}</p>
                </div>
                <span className="text-sm font-black text-purple-700 bg-purple-50 px-4 py-2 rounded-xl">
                  ₹{exp.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}