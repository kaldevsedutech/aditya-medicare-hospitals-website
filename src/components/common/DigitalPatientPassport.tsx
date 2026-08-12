import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QrCode, FileText, Download, ShieldCheck, User, Calendar, CheckCircle2, Activity, Heart, Clock, Search, ArrowRight, Printer, Sparkles } from 'lucide-react';
import { HOSPITAL_INFO } from '../../data/hospitalData';

interface SampleReport {
  id: string;
  testName: string;
  category: string;
  date: string;
  doctorName: string;
  status: 'Ready' | 'In Progress';
  resultSummary: string;
  pdfSimulatedName: string;
}

const SAMPLE_REPORTS: SampleReport[] = [
  {
    id: 'REP-8821',
    testName: 'Coronary CT Angiogram & Calcium Score',
    category: 'CARDIOLOGY CATH LAB',
    date: '10 Aug 2026',
    doctorName: 'Dr. Guttikonda Bhanu Vijay',
    status: 'Ready',
    resultSummary: 'Non-obstructive 15% calcification in LAD. Normal ejection fraction 62%.',
    pdfSimulatedName: 'NRI_Coronary_CT_Report_8821.pdf',
  },
  {
    id: 'REP-8819',
    testName: 'MISSO Robotic Knee 3D CT Reconstruction',
    category: 'ROBOTIC ORTHOPEDICS',
    date: '08 Aug 2026',
    doctorName: 'Dr. Krishna Sravanth Pakanati',
    status: 'Ready',
    resultSummary: 'Sub-millimeter knee joint alignment mapped for robotic resection.',
    pdfSimulatedName: 'NRI_Robotic_Knee_CT_Report_8819.pdf',
  },
  {
    id: 'REP-8804',
    testName: '3.0T MRI Brain Functional Synaptic Tractography',
    category: 'NEURO-RADIOLOGY',
    date: '04 Aug 2026',
    doctorName: 'Dr. Viswa Jyothi Yakkala',
    status: 'Ready',
    resultSummary: 'Motor tract pathways intact. No acute ischemia or intracranial lesion.',
    pdfSimulatedName: 'NRI_3T_MRI_Brain_Report_8804.pdf',
  },
];

export const DigitalPatientPassport: React.FC<{
  onOpenAppointment: () => void;
}> = ({ onOpenAppointment }) => {
  const [uhid, setUhid] = useState<string>('NRI-2026-9842');
  const [patientName, setPatientName] = useState<string>('Ramesh Kumar Varma');
  const [activeTab, setActiveTab] = useState<'pass' | 'reports' | 'prescriptions'>('pass');
  const [downloadNotification, setDownloadNotification] = useState<string | null>(null);

  const triggerDownload = (fileName: string) => {
    setDownloadNotification(`Downloading official signed ${fileName}...`);
    setTimeout(() => {
      setDownloadNotification(null);
    }, 3500);
  };

  return (
    <div className="w-full glass-panel p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#071325] via-[#091b34] to-[#050e1c] border border-sky-500/30 text-white shadow-2xl relative overflow-hidden space-y-6 my-8">
      {/* Background Accent */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4 text-teal-400 animate-pulse" />
            <span>NRI DIGITAL HEALTH RECORDS & OPD FAST-TRACK PASS</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Patient Portal & Digital Health Passport
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Access live diagnostic lab reports, digital OPD priority QR passes, and active prescriptions securely.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 p-1 bg-[#040c19] border border-slate-800 rounded-2xl shrink-0">
          <button
            onClick={() => setActiveTab('pass')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'pass'
                ? 'bg-sky-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Digital Pass</span>
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'reports'
                ? 'bg-sky-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Lab Reports</span>
          </button>
        </div>
      </div>

      {/* Simulated Download Notification Banner */}
      <AnimatePresence>
        {downloadNotification && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center space-x-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{downloadNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Tab Views */}
      {activeTab === 'pass' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Digital QR Health Card Pass */}
          <div className="lg:col-span-5 p-6 rounded-3xl bg-gradient-to-br from-[#0c203b] via-[#08182f] to-[#040e1d] border border-sky-400/40 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-700/80 pb-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-xl bg-sky-500 text-slate-950 font-black flex items-center justify-center text-sm">
                  NRI
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-white">NRI GENERAL HOSPITAL</h4>
                  <p className="text-[10px] text-slate-400 font-mono">Guntur • Andhra Pradesh</p>
                </div>
              </div>
              <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30">
                VERIFIED UHID
              </span>
            </div>

            {/* Simulated QR Code Canvas Block */}
            <div className="flex flex-col items-center justify-center space-y-3 py-2">
              <div className="w-36 h-36 p-3 bg-white rounded-2xl shadow-xl flex items-center justify-center relative border-4 border-sky-400">
                <QrCode className="w-full h-full text-slate-950" />
              </div>
              <span className="text-[11px] font-mono font-bold text-sky-400 tracking-wider">
                UHID: {uhid}
              </span>
            </div>

            {/* Patient Credentials */}
            <div className="space-y-2 bg-[#040b17] p-4 rounded-2xl border border-slate-800 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Patient Name:</span>
                <span className="font-bold text-white">{patientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Registered Mobile:</span>
                <span className="font-mono text-slate-300">+91 98480 *****</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Primary Doctor:</span>
                <span className="font-semibold text-sky-300">Dr. Guttikonda Bhanu Vijay</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">OPD Queue Priority:</span>
                <span className="font-mono text-emerald-400 font-bold">FAST-TRACK LOUNGE</span>
              </div>
            </div>
          </div>

          {/* Right Information & Portal Features */}
          <div className="lg:col-span-7 space-y-5">
            <h4 className="text-base font-bold text-white flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-sky-400" />
              <span>OPD Kiosk Fast-Track Registration & Mobile Check-in</span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Scan this Digital Health Pass at any self-service kiosk located at the NRI Hospital Main Entrance or Cardiology & Orthopedics Block to skip registration queues, receive instant token numbers, and view live queue updates on your phone.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-4 rounded-2xl bg-[#040c19] border border-slate-800 space-y-1.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <h5 className="text-xs font-bold text-white">Paperless OPD Entry</h5>
                <p className="text-[11px] text-slate-400">No printed forms required. Instant digital record sync.</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#040c19] border border-slate-800 space-y-1.5">
                <Activity className="w-5 h-5 text-sky-400" />
                <h5 className="text-xs font-bold text-white">Real-Time Vitals Sync</h5>
                <p className="text-[11px] text-slate-400">BP, Pulse & Oxygen levels logged automatically.</p>
              </div>
            </div>

            <button
              onClick={onOpenAppointment}
              className="py-3 px-6 rounded-2xl bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-400 hover:to-teal-400 text-slate-950 font-bold text-xs flex items-center space-x-2 transition-all cursor-pointer shadow-lg shadow-sky-500/20"
            >
              <span>Book New OPD Appointment Slot</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Diagnostic Reports List View */
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Verified Electronic Medical Diagnostic Reports
            </h4>
            <span className="text-xs text-slate-400">Showing {SAMPLE_REPORTS.length} Recent Scans</span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {SAMPLE_REPORTS.map((report) => (
              <div
                key={report.id}
                className="p-4 rounded-2xl bg-[#040c19] border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-sky-500/40 transition-all"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center space-x-2 text-[11px] font-mono">
                    <span className="text-sky-400 font-bold">{report.category}</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-400">{report.date}</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-emerald-400 font-semibold">{report.status}</span>
                  </div>

                  <h5 className="text-sm font-bold text-white">{report.testName}</h5>
                  <p className="text-xs text-slate-300">{report.resultSummary}</p>
                  <p className="text-[11px] text-slate-400">Signed by: {report.doctorName}</p>
                </div>

                <button
                  onClick={() => triggerDownload(report.pdfSimulatedName)}
                  className="px-4 py-2 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-sky-300 text-xs font-bold flex items-center space-x-2 shrink-0 cursor-pointer transition-all"
                >
                  <Download className="w-4 h-4 text-sky-400" />
                  <span>Download Signed PDF</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
