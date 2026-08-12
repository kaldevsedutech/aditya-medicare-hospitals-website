import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, CheckCircle2, ChevronRight, ShieldCheck, Sparkles, Clock, Heart, Zap, ArrowRight, Award } from 'lucide-react';

interface ProcedureStep {
  phase: string;
  title: string;
  timeframe: string;
  description: string;
  clinicalMilestone: string;
  patientTask: string;
}

interface ProcedureTrack {
  id: string;
  title: string;
  department: string;
  leadDoctor: string;
  averageDischargeTime: string;
  recoverySuccessRate: string;
  steps: ProcedureStep[];
}

const PROCEDURES: ProcedureTrack[] = [
  {
    id: 'proc-robotic-knee',
    title: 'MISSO Robotic Total Knee Arthroplasty',
    department: 'ROBOTIC ORTHOPEDICS',
    leadDoctor: 'Dr. Krishna Sravanth Pakanati',
    averageDischargeTime: '48 Hours Post-Op',
    recoverySuccessRate: '99.2% Sub-Millimeter Precision',
    steps: [
      {
        phase: 'PRE-OP DAY -7 TO -1',
        title: '3D CT Bone Reconstruction & Haptic Map',
        timeframe: '7 Days Prior to Surgery',
        description: 'High-resolution CT scan creates a sub-millimeter 3D virtual model of your knee anatomy. Dr. Krishna simulates optimal implant sizing.',
        clinicalMilestone: 'Patient-specific virtual implant plan locked in MISSO Robotic console.',
        patientTask: 'Complete pre-anaesthesia clearance (PAC) and basic blood work.',
      },
      {
        phase: 'SURGERY DAY 0',
        title: 'Haptic-Guided Robotic Bone Milling',
        timeframe: 'Day of Surgery (~60 mins)',
        description: 'The MISSO robotic arm guides the surgeon with sub-millimeter haptic boundaries, cutting only diseased bone while protecting ligaments.',
        clinicalMilestone: 'Cobalt-chromium implant placed with natural soft-tissue balance.',
        patientTask: 'Fasting 8 hours prior. Post-op recovery room observation for 2 hours.',
      },
      {
        phase: 'POST-OP DAY 1',
        title: 'Rapid Mobilization & Supported Walk',
        timeframe: '24 Hours Post-Op',
        description: 'Guided by specialized physical therapists, patient stands and takes assisted steps with full weight bearing on the robotic knee.',
        clinicalMilestone: 'Degree of flexion reaches 90° with minimal pain score.',
        patientTask: 'Engage in quadriceps activation exercises and ankle pumps.',
      },
      {
        phase: 'DAY 2 TO DAY 30',
        title: 'Full Functional Independence & Discharge',
        timeframe: 'Discharge at 48 hrs • Full Recovery 30 Days',
        description: 'Patient walks independently, climbs stairs, and returns home. Remote tele-rehabilitation monitors daily range of motion.',
        clinicalMilestone: 'Complete pain-free joint mobility and unassisted stair climbing.',
        patientTask: 'Perform daily prescribed knee flexion exercises at home.',
      },
    ],
  },
  {
    id: 'proc-cath-stent',
    title: 'Coronary Angioplasty & Drug-Eluting Stent',
    department: 'CARDIOLOGY CATH LAB',
    leadDoctor: 'Dr. Guttikonda Bhanu Vijay',
    averageDischargeTime: '24-48 Hours Post-Op',
    recoverySuccessRate: '99.7% Acute Perfusion Restoration',
    steps: [
      {
        phase: 'PRE-OP ADMISSION',
        title: 'Flat-Panel Angiography & Vessel Mapping',
        timeframe: 'Immediate upon Triage',
        description: 'Fluoroscopic angiography locates coronary stenosis in LAD or Circumflex artery via radial artery access.',
        clinicalMilestone: 'Obstruction percentage mapped (e.g. 90% LAD stenosis).',
        patientTask: 'Provide medical history and consent for radial access intervention.',
      },
      {
        phase: 'PROCEDURE DAY 0',
        title: 'Micro-Balloon Inflation & Stent Deployment',
        timeframe: 'Procedure Time (~45 mins)',
        description: 'A cobalt-chromium drug-eluting stent is deployed with high-pressure balloon inflation, instantly restoring arterial lumen diameter.',
        clinicalMilestone: 'TIMI-3 coronary blood flow completely re-established.',
        patientTask: 'Rest comfortably under local anesthesia with conscious sedation.',
      },
      {
        phase: 'RECOVERY DAY 1-2',
        title: 'Radial Band Removal & Cardiac Rehab',
        timeframe: '24 Hours Post-Procedure',
        description: 'Hemostatic radial band removed. Patient ambulatory within 4 hours. Cardiac lipid and antiplatelet therapy initiated.',
        clinicalMilestone: 'Stable ECG rhythm without ischemic ST elevation.',
        patientTask: 'Hydrate well to flush contrast agent. Light walking in ward.',
      },
    ],
  },
];

export const ProcedureRoadmapGuide: React.FC<{
  onOpenAppointment: (deptId?: string) => void;
}> = ({ onOpenAppointment }) => {
  const [activeProc, setActiveProc] = useState<ProcedureTrack>(PROCEDURES[0]);
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  const currentStep = activeProc.steps[activeStepIdx] || activeProc.steps[0];

  return (
    <div className="w-full glass-panel p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#061223] via-[#08182e] to-[#040e1c] border border-sky-500/30 text-white shadow-2xl relative overflow-hidden space-y-8 my-8">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-sky-400 uppercase tracking-widest">
            <Activity className="w-4 h-4 text-sky-400 animate-pulse" />
            <span>INTERACTIVE SURGICAL & CLINICAL RECOVERY ROADMAP</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Step-by-Step Procedure & Recovery Journey
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Explore what happens before, during, and after major super-specialty surgeries at NRI General Hospital.
          </p>
        </div>

        {/* Procedure Selector Switcher */}
        <div className="flex items-center space-x-2 bg-[#040c19] p-1.5 rounded-2xl border border-slate-800 shrink-0">
          {PROCEDURES.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setActiveProc(p);
                setActiveStepIdx(0);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeProc.id === p.id
                  ? 'bg-sky-500 text-slate-950 shadow-md font-extrabold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {p.title.split(' ')[0]} {p.title.split(' ')[1]}
            </button>
          ))}
        </div>
      </div>

      {/* Procedure Meta Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#040b17] border border-slate-800 text-xs">
        <div>
          <span className="text-slate-400 uppercase text-[10px] block font-mono">Lead Consultant</span>
          <span className="font-extrabold text-white text-sm">{activeProc.leadDoctor}</span>
        </div>
        <div>
          <span className="text-slate-400 uppercase text-[10px] block font-mono">Average Hospital Stay</span>
          <span className="font-extrabold text-emerald-400 text-sm">{activeProc.averageDischargeTime}</span>
        </div>
        <div>
          <span className="text-slate-400 uppercase text-[10px] block font-mono">Clinical Success Metric</span>
          <span className="font-extrabold text-sky-400 text-sm">{activeProc.recoverySuccessRate}</span>
        </div>
      </div>

      {/* Step Roadmap Stepper */}
      <div className="space-y-6">
        <div className="flex items-center justify-between overflow-x-auto pb-2 gap-2">
          {activeProc.steps.map((step, idx) => {
            const isActive = activeStepIdx === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveStepIdx(idx)}
                className={`flex-1 min-w-[180px] p-3 rounded-2xl border text-left transition-all cursor-pointer relative ${
                  isActive
                    ? 'bg-gradient-to-r from-sky-500/25 to-teal-500/20 border-sky-400 shadow-lg'
                    : 'bg-[#040c18] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                  <span className={isActive ? 'text-sky-300 font-bold' : 'text-slate-400'}>STEP 0{idx + 1}</span>
                  {isActive && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <h5 className="text-xs font-bold text-white truncate">{step.title}</h5>
                <p className="text-[10px] text-slate-400 mt-0.5">{step.timeframe}</p>
              </button>
            );
          })}
        </div>

        {/* Selected Step Detailed View Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStepIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-6 rounded-2xl bg-[#030914] border border-sky-500/40 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-sky-400 uppercase">{currentStep.phase}</span>
              <span className="text-xs font-mono text-emerald-400 font-semibold">{currentStep.timeframe}</span>
            </div>

            <h4 className="text-xl font-extrabold text-white">{currentStep.title}</h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{currentStep.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-3.5 rounded-xl bg-[#061224] border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono text-teal-400 font-bold uppercase block">
                  Clinical Milestone achieved
                </span>
                <p className="text-xs text-white font-medium">{currentStep.clinicalMilestone}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#061224] border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono text-sky-400 font-bold uppercase block">
                  Patient Responsibility
                </span>
                <p className="text-xs text-white font-medium">{currentStep.patientTask}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex justify-end">
              <button
                onClick={() => onOpenAppointment(activeProc.id.includes('robotic') ? 'orthopedics' : 'cardiology')}
                className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-400 hover:to-teal-400 text-slate-950 font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer shadow-lg shadow-sky-500/20"
              >
                <span>Book Pre-Op Consultation with {activeProc.leadDoctor.split(' ')[1]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
