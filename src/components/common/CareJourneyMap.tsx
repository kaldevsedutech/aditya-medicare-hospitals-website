import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Activity,
  Stethoscope,
  Zap,
  HeartPulse,
  Home,
  CheckCircle2,
  Clock,
  ShieldCheck,
  ChevronRight,
  UserCheck,
  Sparkles,
} from 'lucide-react';

export interface JourneyMilestone {
  id: string;
  stepNumber: number;
  title: string;
  stage: string;
  timeframe: string;
  description: string;
  location: string;
  checklist: string[];
  departmentId: string;
  icon: 'file' | 'triage' | 'diag' | 'proc' | 'icu' | 'home';
}

const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'm-1',
    stepNumber: 1,
    title: 'Emergency Admission & Digital Passport Intake',
    stage: 'ADMISSION',
    timeframe: '0 - 10 Minutes',
    description: 'Instant contactless registration via QR code, biometric digital passport sync, and zero-wait emergency bed allocation.',
    location: '108 Triage & Reception Desk',
    checklist: ['Digital ID Verification', 'Vitals Logged (BP, HR, SpO2)', 'Insurance Clearance'],
    departmentId: 'emergency',
    icon: 'file',
  },
  {
    id: 'm-2',
    stepNumber: 2,
    title: 'AI Symptom Triage & Rapid Protocol Assignment',
    stage: 'ASSESSMENT',
    timeframe: '10 - 20 Minutes',
    description: 'Automated clinical triage prioritizes critical cardiac, neurological, and trauma cases for sub-15 minute specialist intervention.',
    location: 'Level-3 Trauma Bay',
    checklist: ['EKG Rhythm Scan', 'Blood Sample Collection', 'Specialist Escalation Call'],
    departmentId: 'emergency',
    icon: 'triage',
  },
  {
    id: 'm-3',
    stepNumber: 3,
    title: 'Ultra-Fast 3.0T MRI & CT Scan Diagnostics',
    stage: 'DIAGNOSTICS',
    timeframe: '20 - 45 Minutes',
    description: 'High-definition imaging produces sub-millimeter anatomical reconstructions, guiding surgeons before incision.',
    location: 'Advanced Imaging Wing (3T MRI)',
    checklist: ['Contrast Fluoroscopy', '3Dorgan Reconstruction', 'Interventional Radiologist Report'],
    departmentId: 'neurology',
    icon: 'diag',
  },
  {
    id: 'm-4',
    stepNumber: 4,
    title: 'Specialized Procedure / Robotic Intervention',
    stage: 'TREATMENT',
    timeframe: 'Day 1 - Surgery',
    description: 'Surgeons execute procedure using MISSO Robotic arm or Cath Lab flat-panel angiography with real-time bio-feedback.',
    location: 'Modular Sterile OT / Cath Lab',
    checklist: ['MISSO Robotic Calibration', 'Sub-millimeter Implant Placement', 'Post-Op Hemostasis'],
    departmentId: 'orthopedics',
    icon: 'proc',
  },
  {
    id: 'm-5',
    stepNumber: 5,
    title: 'CCU / ICU Monitoring & Early Mobilization',
    stage: 'RECOVERY',
    timeframe: '24 - 48 Hours',
    description: 'Continuous cardiac telemetry and physical therapy guide patient to stand, walk, and achieve functional independence.',
    location: 'Cardiac Care Unit (CCU)',
    checklist: ['Telemetry Pulse Sync', 'Physiotherapy Step 1', 'Pain-Free Range of Motion'],
    departmentId: 'cardiology',
    icon: 'icu',
  },
  {
    id: 'm-6',
    stepNumber: 6,
    title: 'Digital Discharge & Remote Tele-Rehab',
    stage: 'DISCHARGE',
    timeframe: 'Day 2 - Day 3',
    description: 'Patient receives e-Prescription, digital lab reports, and home monitoring device link for seamless recovery.',
    location: 'Patient Discharge Lounge',
    checklist: ['Discharge Summary Sync', 'Tele-Consultation Scheduled', 'Home Medication Pack'],
    departmentId: 'general',
    icon: 'home',
  },
];

export const CareJourneyMap: React.FC<{
  onOpenAppointment?: (deptId?: string) => void;
}> = ({ onOpenAppointment }) => {
  const [selectedMilestone, setSelectedMilestone] = useState<JourneyMilestone>(JOURNEY_MILESTONES[0]);

  return (
    <div className="w-full glass-panel p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#061223] via-[#081a33] to-[#040e1d] border border-sky-500/30 text-white shadow-2xl relative overflow-hidden space-y-8 my-8">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-sky-400 uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
            <span>PATIENT CARE JOURNEY MAP • ADMISSION TO RECOVERY</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Patient Pathway & Milestone Visualizer
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Track each clinical checkpoint along our standardized care pathway from initial emergency triage to discharge.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-[#040c19] px-3.5 py-2 rounded-2xl border border-slate-800 text-xs font-mono">
          <Clock className="w-4 h-4 text-emerald-400" />
          <span className="text-slate-400">AVERAGE TOTAL TIME:</span>
          <span className="text-emerald-400 font-bold">48 HOURS</span>
        </div>
      </div>

      {/* SVG PATH ANIMATED JOURNEY TIMELINE CANVAS */}
      <div className="relative w-full py-8 px-4 bg-[#030a16] rounded-3xl border border-slate-800 overflow-hidden shadow-inner">
        {/* Animated SVG Path Wire */}
        <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="w-full h-24 overflow-visible">
          {/* Background Track Line */}
          <path
            d="M 50 60 Q 200 20, 350 60 T 650 60 T 950 60"
            fill="none"
            stroke="#0f172a"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Framer Motion Animated Glowing Path */}
          <motion.path
            d="M 50 60 Q 200 20, 350 60 T 650 60 T 950 60"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: selectedMilestone.stepNumber / JOURNEY_MILESTONES.length }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ filter: 'drop-shadow(0px 0px 8px #38bdf8)' }}
          />
        </svg>

        {/* Milestone Checkpoint Nodes Overlay */}
        <div className="absolute inset-0 flex items-center justify-between px-6 sm:px-12 pointer-events-none">
          {JOURNEY_MILESTONES.map((m) => {
            const isSelected = selectedMilestone.id === m.id;
            const isPassed = selectedMilestone.stepNumber >= m.stepNumber;

            return (
              <div key={m.id} className="relative pointer-events-auto flex flex-col items-center group">
                <button
                  onClick={() => setSelectedMilestone(m)}
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold font-mono transition-all duration-300 cursor-pointer shadow-xl relative ${
                    isSelected
                      ? 'bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 scale-125 ring-4 ring-sky-300/40 z-20 shadow-sky-500/50'
                      : isPassed
                      ? 'bg-sky-950 border-2 border-sky-400 text-sky-300 hover:scale-110 z-10'
                      : 'bg-slate-900 border border-slate-800 text-slate-500 hover:text-slate-300 hover:scale-105 z-10'
                  }`}
                  title={m.title}
                >
                  {isSelected && (
                    <span className="absolute -inset-2 rounded-3xl bg-sky-400/30 animate-ping pointer-events-none" />
                  )}
                  {isPassed && !isSelected ? (
                    <CheckCircle2 className="w-5 h-5 text-sky-400" />
                  ) : (
                    <span>0{m.stepNumber}</span>
                  )}
                </button>

                {/* Milestone Node Label */}
                <span
                  className={`mt-2 text-[10px] font-bold font-mono uppercase tracking-wider text-center hidden sm:block ${
                    isSelected ? 'text-sky-300' : 'text-slate-400'
                  }`}
                >
                  {m.stage}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* SELECTED MILESTONE DETAIL CARD */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedMilestone.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="p-6 sm:p-8 rounded-3xl bg-[#030914] border border-sky-500/40 space-y-6 shadow-2xl relative overflow-hidden"
        >
          {/* Stage & Timeframe Tag */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-mono font-bold">
                STAGE 0{selectedMilestone.stepNumber}: {selectedMilestone.stage}
              </span>
              <span className="text-xs text-slate-400 font-mono">Location: {selectedMilestone.location}</span>
            </div>

            <div className="flex items-center space-x-2 text-xs text-emerald-400 font-mono font-bold bg-emerald-950/40 px-3 py-1.5 rounded-xl border border-emerald-500/30">
              <Clock className="w-3.5 h-3.5" />
              <span>EXPECTED TIMEFRAME: {selectedMilestone.timeframe}</span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xl sm:text-2xl font-extrabold text-white">{selectedMilestone.title}</h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{selectedMilestone.description}</p>
          </div>

          {/* Clinical Checkpoints List */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
              Milestone Checklist & Protocol Requirements:
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {selectedMilestone.checklist.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-[#061224] border border-slate-800 flex items-center space-x-2.5 text-xs text-sky-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action CTA Button */}
          <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-slate-400">
              Need personalized clinical orientation prior to admission?
            </span>
            <button
              onClick={() => onOpenAppointment && onOpenAppointment(selectedMilestone.departmentId)}
              className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-lg shadow-sky-500/20"
            >
              <span>Schedule Pre-Admission Consult</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
