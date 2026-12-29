import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Zap, Car, Trash2, Droplet, Plus, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

const CarbonTracker = () => {
  // State for tracking resource inputs & calculations
  const [activeTab, setActiveTab] = useState('calculator');
  const [electricity, setElectricity] = useState('');
  const [transport, setTransport] = useState('');
  const [waste, setWaste] = useState('');
  const [water, setWater] = useState('');
  const [totalCarbon, setTotalCarbon] = useState(null);

  // State for Green Initiatives
  const [initiatives, setInitiatives] = useState([
    { id: 1, title: 'Campus Tree Plantation Drive', date: '2026-09-10', impact: '120 kg CO2 offset', status: 'Upcoming' },
    { id: 2, title: 'Solar Panel Phase-2 Installation', date: '2026-09-25', impact: '450 kg CO2 offset', status: 'Ongoing' },
    { id: 3, title: 'Single-Use Plastic Ban Campaign', date: '2026-08-01', impact: '80 kg CO2 offset', status: 'Completed' },
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newImpact, setNewImpact] = useState('');

  // Calculation handler
  const calculateFootprint = (e) => {
    e.preventDefault();
    // Standard conversion factors simulation
    const elecCO2 = Number(electricity || 0) * 0.82; // 0.82 kg per kWh
    const transCO2 = Number(transport || 0) * 0.21; // 0.21 kg per km
    const wasteCO2 = Number(waste || 0) * 1.5;   // 1.5 kg per kg waste
    const waterCO2 = Number(water || 0) * 0.001; // 0.001 kg per liter

    const sum = (elecCO2 + transCO2 + wasteCO2 + waterCO2).toFixed(2);
    setTotalCarbon(sum);
  };

  const addInitiative = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const item = {
      id: initiatives.length + 1,
      title: newTitle,
      date: new Date().toISOString().split('T')[0],
      impact: newImpact || '50 kg CO2 offset',
      status: 'Upcoming'
    };
    setInitiatives([item, ...initiatives]);
    setNewTitle('');
    setNewImpact('');
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between bg-gradient-to-r from-emerald-500/15 to-teal-500/15 p-6 rounded-3xl border border-emerald-500/20 gap-4">
        <div>
          <h1 className="text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
            <Leaf className="w-7 h-7 text-emerald-500" /> Green Campus & Carbon Tracker
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Monitor campus resource consumption, calculate carbon footprints, and track eco-friendly initiatives.
          </p>
        </div>
        <div className="flex gap-2 bg-white dark:bg-zinc-900 p-1 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <button 
            onClick={() => setActiveTab('calculator')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'calculator' ? 'bg-emerald-500 text-white shadow-md' : 'text-zinc-600 dark:text-zinc-400'}`}>
            Carbon Calculator
          </button>
          <button 
            onClick={() => setActiveTab('initiatives')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'initiatives' ? 'bg-emerald-500 text-white shadow-md' : 'text-zinc-600 dark:text-zinc-400'}`}>
            Green Initiatives
          </button>
        </div>
      </div>

      {activeTab === 'calculator' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input Form */}
          <div className="lg:col-span-2 bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-500" /> Monthly Consumption Log
            </h3>
            
            <form onSubmit={calculateFootprint} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-500" /> Electricity Usage (kWh)
                  </label>
                  <input 
                    type="number" 
                    value={electricity} 
                    onChange={(e) => setElectricity(e.target.value)} 
                    placeholder="e.g. 150"
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 rounded-xl text-xs font-bold outline-none text-zinc-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                    <Car className="w-3.5 h-3.5 text-blue-500" /> Transport Travel (KM)
                  </label>
                  <input 
                    type="number" 
                    value={transport} 
                    onChange={(e) => setTransport(e.target.value)} 
                    placeholder="e.g. 400"
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 rounded-xl text-xs font-bold outline-none text-zinc-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                    <Trash2 className="w-3.5 h-3.5 text-red-500" /> Waste Generation (kg)
                  </label>
                  <input 
                    type="number" 
                    value={waste} 
                    onChange={(e) => setWaste(e.target.value)} 
                    placeholder="e.g. 20"
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 rounded-xl text-xs font-bold outline-none text-zinc-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                    <Droplet className="w-3.5 h-3.5 text-sky-500" /> Water Consumption (Liters)
                  </label>
                  <input 
                    type="number" 
                    value={water} 
                    onChange={(e) => setWater(e.target.value)} 
                    placeholder="e.g. 3000"
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 rounded-xl text-xs font-bold outline-none text-zinc-900 dark:text-white"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl text-xs font-black shadow-lg shadow-emerald-500/20 transition-all">
                Calculate Carbon Footprint
              </button>
            </form>
          </div>

          {/* Results Summary Card */}
          <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">Emission Summary</h3>
              <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-center space-y-2">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Total CO2 Output</span>
                <h2 className="text-4xl font-black text-emerald-500">
                  {totalCarbon !== null ? `${totalCarbon} kg` : '---'}
                </h2>
                <p className="text-[11px] text-zinc-500">Equivalent greenhouse gas emissions generated based on provided inputs.</p>
              </div>
            </div>

            <div className="p-4 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl space-y-1">
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" /> Sustainability Tip
              </span>
              <p className="text-[11px] text-zinc-500">Switching to public transport or LED campus lighting can reduce your footprint by up to 25%.</p>
            </div>
          </div>
        </div>
      ) : (
        /* Initiatives Tab */
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white">Propose New Green Initiative</h3>
            <form onSubmit={addInitiative} className="flex flex-col md:flex-row gap-3">
              <input 
                type="text" 
                value={newTitle} 
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Initiative Title (e.g. Hostel Rooftop Gardening)"
                className="flex-1 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 rounded-xl text-xs font-bold outline-none text-zinc-900 dark:text-white"
              />
              <input 
                type="text" 
                value={newImpact} 
                onChange={(e) => setNewImpact(e.target.value)}
                placeholder="Estimated Impact (e.g. 100 kg CO2 offset)"
                className="w-full md:w-64 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 rounded-xl text-xs font-bold outline-none text-zinc-900 dark:text-white"
              />
              <button 
                type="submit"
                className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl text-xs font-black shadow-lg transition">
                Add Drive
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {initiatives.map((item) => (
              <div key={item.id} className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 p-5 rounded-3xl shadow-xl space-y-3">
                <div className="flex justify-between items-start">
                  <span className={`text-[10px] font-black px-2.5 py-1 rounded-xl ${
                    item.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-500' :
                    item.status === 'Ongoing' ? 'bg-blue-500/10 text-blue-500' : 'bg-amber-500/10 text-amber-500'
                  }`}>
                    {item.status}
                  </span>
                  <span className="text-xs text-zinc-400 font-semibold">{item.date}</span>
                </div>
                <h4 className="font-bold text-sm text-zinc-900 dark:text-white">{item.title}</h4>
                <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  🌱 Impact: {item.impact}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-start pt-4">
        <Link to="/" className="px-5 py-2.5 bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-xl text-xs font-bold hover:bg-zinc-300 transition">
          ← Back to Home Dashboard
        </Link>
      </div>
    </div>
  );
};

export default CarbonTracker;