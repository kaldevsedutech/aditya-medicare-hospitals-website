import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Download, Clock, CheckCircle2, FileText, Pill, Heart, ShieldCheck, QrCode, AlertCircle, RefreshCw, ChevronRight } from 'lucide-react';

export const PatientOverviewDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'appointments' | 'reports' | 'prescriptions' | 'vitals'>('appointments');
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const handleSimulateDownload = (title: string) => {
    setDownloadSuccess(title);
    setTimeout(() => setDownloadSuccess(null), 3000);
  };

  return (
    <div className="glass-panel p-6 md:p-8 rounded-3xl bg-gradient-to-br from-[#061224] via-[#091b33] to-[#040e1d] border border-sky-500/30 text-white space-y-6 shadow-2xl relative overflow-hidden">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-sky-500/15 border border-sky-500/30 text-sky-300">
              SECURE PATIENT PORTAL
            </span>
            <span className="text-[10px] text-emerald-400 font-mono">● LIVE SYNCHRONIZED</span>
          </div>
          <h3 className="text-xl md:text-2xl font-extrabold text-white mt-1">
            Personal Care Overview Dashboard
          </h3>
        </div>

        {/* Tab Pills */}
        <div className="flex items-center space-x-1.5 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveTab('appointments')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'appointments'
                ? 'bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 shadow-md'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Appointments
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'reports'
                ? 'bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 shadow-md'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Lab Reports
          </button>
          <button
            onClick={() => setActiveTab('prescriptions')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'prescriptions'
                ? 'bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 shadow-md'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Meds
          </button>
          <button
            onClick={() => setActiveTab('vitals')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'vitals'
                ? 'bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 shadow-md'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            Vitals
          </button>
        </div>
      </div>

      {/* Download Alert Toast */}
      {downloadSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center space-x-2"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Downloaded: {downloadSuccess} (Simulated PDF download complete).</span>
        </motion.div>
      )}

      {/* Dynamic Content Panel */}
      <AnimatePresence mode="wait">
        {activeTab === 'appointments' && (
          <motion.div
            key="appointments"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-4"
          >
            <div className="bg-[#040b17] p-5 rounded-2xl border border-sky-500/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                    CONFIRMED OPD SLOT
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">TOKEN #AD-9042</span>
                </div>
                <h4 className="text-base font-bold text-white">Dr. Guttikonda Bhanu Vijay</h4>
                <p className="text-xs text-sky-400">Chief Consultant Cardiologist & Electrophysiologist</p>
                <p className="text-xs text-slate-300 flex items-center space-x-2 pt-1">
                  <Clock className="w-3.5 h-3.5 text-teal-400" />
                  <span>Tomorrow, 10:30 AM • OPD Clinic 104 (First Floor)</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  onClick={() => handleSimulateDownload('OPD_Appointment_Token_AD9042.pdf')}
                  className="px-3.5 py-2 rounded-xl bg-sky-500/10 hover:bg-sky-500 text-sky-300 hover:text-slate-950 border border-sky-500/30 text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer"
                >
                  <QrCode className="w-4 h-4" />
                  <span>Download Pass</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'reports' && (
          <motion.div
            key="reports"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-3"
          >
            <div className="bg-[#040b17] p-4 rounded-2xl border border-slate-800 flex items-center justify-between hover:border-sky-500/30 transition-all">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white">3.0T Cardiac MRI Imaging Scan</h5>
                  <p className="text-[11px] text-slate-400">Validated by Senior Radiologist • Yesterday</p>
                </div>
              </div>
              <button
                onClick={() => handleSimulateDownload('3T_Cardiac_MRI_Scan_Report.pdf')}
                className="px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500 text-sky-300 hover:text-slate-950 text-xs font-bold border border-sky-500/30 flex items-center space-x-1 cursor-pointer transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>
            </div>

            <div className="bg-[#040b17] p-4 rounded-2xl border border-slate-800 flex items-center justify-between hover:border-sky-500/30 transition-all">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white">Lipid Profile & HbA1c Glycated Blood Panel</h5>
                  <p className="text-[11px] text-slate-400">Verified Pathology Lab Result • 3 Days Ago</p>
                </div>
              </div>
              <button
                onClick={() => handleSimulateDownload('Lipid_Panel_HbA1c_Lab_Report.pdf')}
                className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 text-xs font-bold border border-emerald-500/30 flex items-center space-x-1 cursor-pointer transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>
            </div>
          </motion.div>
        )}

        {activeTab === 'prescriptions' && (
          <motion.div
            key="prescriptions"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            <div className="bg-[#040b17] p-4 rounded-2xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center space-x-1.5">
                  <Pill className="w-4 h-4 text-sky-400" />
                  <span>Rosuvastatin 10mg</span>
                </span>
                <span className="text-[10px] font-bold text-emerald-400">Once Daily</span>
              </div>
              <p className="text-[11px] text-slate-400">Take 1 tablet after dinner at night for lipid regulation.</p>
            </div>

            <div className="bg-[#040b17] p-4 rounded-2xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center space-x-1.5">
                  <Pill className="w-4 h-4 text-teal-400" />
                  <span>Metoprolol Succinate 25mg</span>
                </span>
                <span className="text-[10px] font-bold text-sky-400">Morning Slot</span>
              </div>
              <p className="text-[11px] text-slate-400">Take 1 tablet after breakfast for blood pressure control.</p>
            </div>
          </motion.div>
        )}

        {activeTab === 'vitals' && (
          <motion.div
            key="vitals"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            <div className="bg-[#040b17] p-4 rounded-2xl border border-slate-800">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Blood Pressure</span>
              <p className="text-lg font-black text-emerald-400 mt-1">118 / 78</p>
              <span className="text-[10px] text-slate-500">mmHg (Normal)</span>
            </div>

            <div className="bg-[#040b17] p-4 rounded-2xl border border-slate-800">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Heart Rate</span>
              <p className="text-lg font-black text-rose-400 mt-1">72 BPM</p>
              <span className="text-[10px] text-slate-500">Sinus Rhythm</span>
            </div>

            <div className="bg-[#040b17] p-4 rounded-2xl border border-slate-800">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Blood Oxygen (SpO2)</span>
              <p className="text-lg font-black text-sky-400 mt-1">99%</p>
              <span className="text-[10px] text-slate-500">Optimal Airflow</span>
            </div>

            <div className="bg-[#040b17] p-4 rounded-2xl border border-slate-800">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Fasting Glucose</span>
              <p className="text-lg font-black text-amber-400 mt-1">94 mg/dL</p>
              <span className="text-[10px] text-slate-500">Euglycemic</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
