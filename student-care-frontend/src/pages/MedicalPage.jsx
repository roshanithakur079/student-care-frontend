import React, { useState } from 'react';
import { Stethoscope, Calendar, Clock, MapPin, PhoneCall, CheckCircle2, ShieldAlert, Award, FileText } from 'lucide-react';

export default function MedicalPage() {
  const [doctors, setDoctors] = useState([
    {
      id: 1,
      name: 'Dr. Ramesh Kumar, MBBS, MD (General Medicine)',
      regNo: 'MCI-REG-2014-88421',
      experience: '12 Years Experience',
      timing: '09:00 AM - 02:00 PM',
      cabin: 'Health Centre OPD Room 101',
      status: 'Available Now',
      booked: false,
      token: null
    },
    {
      id: 2,
      name: 'Dr. Sunita Agarwal, MBBS, MS (ENT & General Surgeon)',
      regNo: 'MCI-REG-2016-99310',
      experience: '9 Years Experience',
      timing: '10:00 AM - 01:00 PM',
      cabin: 'Health Centre OPD Room 103',
      status: 'Available Now',
      booked: false,
      token: null
    },
    {
      id: 3,
      name: 'Dr. Vikram Malhotra, MBBS, DCH (Paediatrician & Physician)',
      regNo: 'MCI-REG-2011-44129',
      experience: '15 Years Experience',
      timing: '03:00 PM - 07:00 PM',
      cabin: 'Health Centre OPD Room 105',
      status: 'On Duty',
      booked: false,
      token: null
    },
    {
      id: 4,
      name: 'Dr. Ananya Roy, MBBS, M.Phil (Clinical Psychiatrist)',
      regNo: 'MCI-REG-2018-77123',
      experience: '8 Years Experience',
      timing: '02:00 PM - 06:00 PM',
      cabin: 'Wellness Block Room 202',
      status: 'Available Now',
      booked: false,
      token: null
    }
  ]);

  const [activeTab, setActiveTab] = useState('opd'); // 'opd' or 'records'
  const [successMsg, setSuccessMsg] = useState(null);

  const handleBookAppointment = (id) => {
    const randomTokenNum = Math.floor(Math.random() * 25) + 1;
    setDoctors(doctors.map(doc => {
      if (doc.id === id) {
        const newBookedState = !doc.booked;
        return {
          ...doc,
          booked: newBookedState,
          token: newBookedState ? `TOKEN #${randomTokenNum}` : null
        };
      }
      return doc;
    }));
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3500);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="bg-white/20 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
            🩺 Campus Medical & OPD Wing
          </span>
          <h2 className="text-3xl font-black tracking-tight">Certified MBBS Doctors & Health Care</h2>
          <p className="text-purple-100 text-sm max-w-xl">Consult verified MBBS registered physicians, book OPD tokens instantly, and access your digital medical prescriptions 24/7.</p>
        </div>
        <div className="bg-rose-500/20 backdrop-blur-md p-4 rounded-2xl border border-rose-500/30 flex items-center gap-4 shrink-0">
          <ShieldAlert className="w-8 h-8 text-rose-300" />
          <div>
            <span className="text-[10px] uppercase font-bold text-rose-200">Emergency Ambulance</span>
            <h4 className="text-base font-black text-white">+91 1800-CAMPUS-911</h4>
          </div>
        </div>
      </div>

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          OPD Token generated successfully! Please report to the doctor's cabin 10 minutes prior.
        </div>
      )}

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm w-fit">
        <button 
          onClick={() => setActiveTab('opd')}
          className={`px-6 py-2.5 rounded-xl text-xs font-bold transition ${activeTab === 'opd' ? 'bg-purple-600 text-white shadow-md shadow-purple-100' : 'text-slate-600 hover:bg-slate-50'}`}>
          Live MBBS Doctors OPD
        </button>
        <button 
          onClick={() => setActiveTab('records')}
          className={`px-6 py-2.5 rounded-xl text-xs font-bold transition ${activeTab === 'records' ? 'bg-purple-600 text-white shadow-md shadow-purple-100' : 'text-slate-600 hover:bg-slate-50'}`}>
          My Prescriptions & Medical History
        </button>
      </div>

      {/* Tab Content 1: OPD Doctors */}
      {activeTab === 'opd' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {doctors.map((doc) => (
            <div key={doc.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4 flex flex-col justify-between hover:shadow-md transition">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase px-3 py-1 bg-purple-50 text-purple-700 rounded-lg flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" /> {doc.regNo}
                  </span>
                  <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg">
                    {doc.status}
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-slate-900 text-base">{doc.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 font-semibold">{doc.experience}</p>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-purple-600 shrink-0" /> OPD Hours: <strong>{doc.timing}</strong>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" /> {doc.cabin}
                  </p>
                </div>

                {doc.booked && (
                  <div className="bg-purple-50 border border-purple-200 text-purple-800 p-3 rounded-2xl flex items-center justify-between text-xs font-bold">
                    <span>Assigned Token:</span>
                    <span className="bg-purple-600 text-white px-3 py-1 rounded-xl">{doc.token}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500">Free Consultation for Students</span>
                <button 
                  onClick={() => handleBookAppointment(doc.id)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${doc.booked ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-100'}`}>
                  {doc.booked ? <><CheckCircle2 className="w-4 h-4" /> Token Booked</> : <><Calendar className="w-4 h-4" /> Book OPD Token</>}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab Content 2: Medical Records / Prescriptions */}
      {activeTab === 'records' && (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
          <h3 className="font-black text-slate-900 text-lg border-b border-slate-100 pb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-600" /> Digital Medical History & Prescriptions
          </h3>

          <div className="space-y-4">
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 bg-purple-100 text-purple-700 rounded-lg">General Checkup</span>
                <h4 className="font-black text-slate-900 text-sm">Prescription #RX-2026-0802</h4>
                <p className="text-xs text-slate-500">Consulted Dr. Ramesh Kumar (MBBS, MD) &bull; 02 Aug 2026</p>
              </div>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-bold shadow-sm hover:bg-purple-700 transition">
                Download PDF Prescription
              </button>
            </div>

            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 bg-purple-100 text-purple-700 rounded-lg">ENT Consultation</span>
                <h4 className="font-black text-slate-900 text-sm">Prescription #RX-2026-0715</h4>
                <p className="text-xs text-slate-500">Consulted Dr. Sunita Agarwal (MBBS, MS) &bull; 15 July 2026</p>
              </div>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-bold shadow-sm hover:bg-purple-700 transition">
                Download PDF Prescription
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}