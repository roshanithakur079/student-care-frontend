import React, { useState } from 'react';
import { CreditCard, DollarSign, FileText, CheckCircle2, AlertCircle, Download } from 'lucide-react';

export default function FeeLedgerPage() {
  const [fees, setFees] = useState([
    { id: 1, title: 'Semester V Tuition Fee', amount: '₹48,000', dueDate: '25 Aug 2026', status: 'Pending', type: 'Tuition' },
    { id: 2, title: 'Hostel Accommodation Fee (Sem V)', amount: '₹18,000', dueDate: '30 Aug 2026', status: 'Pending', type: 'Hostel' },
    { id: 3, title: 'Library Security Deposit', amount: '₹2,500', dueDate: '15 Jul 2026', status: 'Paid', type: 'Library' },
    { id: 4, title: 'Semester IV Tuition Fee', amount: '₹48,000', dueDate: '10 Jan 2026', status: 'Paid', type: 'Tuition' }
  ]);

  const [successMsg, setSuccessMsg] = useState(false);
  const [paidItem, setPaidItem] = useState('');

  const handlePayFee = (id, title) => {
    setFees(fees.map(f => f.id === id ? { ...f, status: 'Paid' } : f));
    setPaidItem(title);
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 4000);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            💳 Financials & Ledger
          </span>
          <h2 className="text-3xl font-black tracking-tight">Campus Fee & Dues Ledger</h2>
          <p className="text-purple-100 text-sm">Track semester dues, hostel fees, payment histories, and download verified digital receipts instantly.</p>
        </div>
      </div>

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <p className="text-xs font-bold">Payment successfully processed for {paidItem}! Digital fee receipt generated.</p>
        </div>
      )}

      {/* Fee Items Table / Cards */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
        <h3 className="font-extrabold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-purple-600" /> Current Dues & Payment History
        </h3>

        <div className="space-y-3">
          {fees.map((fee) => (
            <div key={fee.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  fee.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-extrabold bg-purple-100 text-purple-700 px-2.5 py-0.5 rounded-full">
                      {fee.type}
                    </span>
                    <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                      fee.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {fee.status}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-slate-900 text-sm">{fee.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Due Date: {fee.dueDate} • Amount: <strong className="text-slate-900">{fee.amount}</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                {fee.status === 'Pending' ? (
                  <button 
                    onClick={() => handlePayFee(fee.id, fee.title)}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition shadow-sm w-full sm:w-auto flex items-center justify-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5" /> Pay Now ({fee.amount})
                  </button>
                ) : (
                  <button 
                    onClick={() => alert(`Downloading receipt for ${fee.title}...`)}
                    className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-sm w-full sm:w-auto flex items-center justify-center gap-1.5">
                    <Download className="w-3.5 h-3.5" /> Download Receipt
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}