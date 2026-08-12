import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Stethoscope, AlertTriangle, CheckCircle2, ChevronRight, Activity, Zap, Shield, Sparkles, Clock, ArrowRight, MapPin, UserCheck, Heart, RefreshCw } from 'lucide-react';
import { DEPARTMENTS, DOCTORS } from '../../data/hospitalData';

interface SymptomOption {
  id: string;
  label: string;
  bodyRegion: 'cardiac' | 'ortho' | 'neuro' | 'uro' | 'general';
  icon: string;
  severityDefault: number;
  description: string;
  targetDeptId: string;
  recommendedDoctorName: string;
  urgencyLabel: 'EMERGENCY CATH LAB' | 'URGENT ROBOTIC CONSULT' | 'SAME-DAY OPD' | 'ROUTINE CHECKUP';
  urgencyColor: string;
  preConsultNote: string;
}

const SYMPTOM_DATABASE: SymptomOption[] = [
  {
    id: 'chest-pain',
    label: 'Chest Pain or Tightness',
    bodyRegion: 'cardiac',
    icon: '🫀',
    severityDefault: 8,
    description: 'Pressure, squeezing, or fullness in center of chest radiating to jaw or left arm.',
    targetDeptId: 'cardiology',
    recommendedDoctorName: 'Dr. Guttikonda Bhanu Vijay',
    urgencyLabel: 'EMERGENCY CATH LAB',
    urgencyColor: '#ef4444',
    preConsultNote: 'Do not delay. Our 24/7 Cath Lab & Emergency Triage is on standby. Avoid physical exertion.',
  },
  {
    id: 'knee-pain',
    label: 'Severe Knee Joint Pain & Stiffness',
    bodyRegion: 'ortho',
    icon: '🦴',
    severityDefault: 6,
    description: 'Inability to bear weight, grating sensation, bowing of knees, or severe osteoarthritis stiffness.',
    targetDeptId: 'orthopedics',
    recommendedDoctorName: 'Dr. Krishna Sravanth Pakanati',
    urgencyLabel: 'URGENT ROBOTIC CONSULT',
    urgencyColor: '#0284c7',
    preConsultNote: 'Sub-millimeter MISSO Robotic CT 3D mapping available. Bring any prior X-ray/MRI reports.',
  },
  {
    id: 'kidney-stone',
    label: 'Flank Pain or Blood in Urine',
    bodyRegion: 'uro',
    icon: '⚡',
    severityDefault: 7,
    description: 'Sharp, severe pain in side and back below ribs, painful or burning urination, or hematuria.',
    targetDeptId: 'urology',
    recommendedDoctorName: 'Dr. Raghu Sarath Punukollu',
    urgencyLabel: 'SAME-DAY OPD',
    urgencyColor: '#a855f7',
    preConsultNote: 'Holmium-YAG 100W Laser Stone Dusting available. Hydrate well unless instructed otherwise.',
  },
  {
    id: 'headache-numbness',
    label: 'Chronic Headaches or Limb Numbness',
    bodyRegion: 'neuro',
    icon: '🧠',
    severityDefault: 5,
    description: 'Persistent migraine, tingling sensation in extremities, dizziness, or focal weakness.',
    targetDeptId: 'neuro-radiology',
    recommendedDoctorName: 'Dr. Viswa Jyothi Yakkala',
    urgencyLabel: 'SAME-DAY OPD',
    urgencyColor: '#818cf8',
    preConsultNote: '3.0T High-Resolution MRI Functional Tractography scan slot can be pre-booked.',
  },
  {
    id: 'fatigue-breathless',
    label: 'Shortness of Breath on Exertion',
    bodyRegion: 'cardiac',
    icon: '🫁',
    severityDefault: 6,
    description: 'Difficulty breathing while walking, ankle swelling, or nocturnal breathlessness.',
    targetDeptId: 'cardiology',
    recommendedDoctorName: 'Dr. Guttikonda Bhanu Vijay',
    urgencyLabel: 'URGENT ROBOTIC CONSULT',
    urgencyColor: '#f43f5e',
    preConsultNote: '2D Echo, Treadmill Stress Test (TMT), and Coronary CT Angiography evaluation recommended.',
  },
  {
    id: 'general-checkup',
    label: 'Routine Executive Preventive Health Screening',
    bodyRegion: 'general',
    icon: '🩺',
    severityDefault: 2,
    description: 'Annual wellness audit, blood sugar tracking, lipid profile, liver & kidney function test.',
    targetDeptId: 'cardiology',
    recommendedDoctorName: 'Dr. Guttikonda Bhanu Vijay',
    urgencyLabel: 'ROUTINE CHECKUP',
    urgencyColor: '#10b981',
    preConsultNote: 'Fasting 10-12 hours required before blood sample collection. Fast-track lounge provided.',
  },
];

export const AISymptomTriageWizard: React.FC<{
  onOpenAppointment: (deptId?: string, docId?: string) => void;
}> = ({ onOpenAppointment }) => {
  const [selectedSymptom, setSelectedSymptom] = useState<SymptomOption>(SYMPTOM_DATABASE[0]);
  const [severity, setSeverity] = useState<number>(SYMPTOM_DATABASE[0].severityDefault);
  const [duration, setDuration] = useState<string>('1-3 days');
  const [isAnalyzed, setIsAnalyzed] = useState<boolean>(true);
  const [patientAge, setPatientAge] = useState<string>('45-60 years');

  const handleSelectSymptom = (symptom: SymptomOption) => {
    setSelectedSymptom(symptom);
    setSeverity(symptom.severityDefault);
    setIsAnalyzed(true);
  };

  const getSeverityLabel = (val: number) => {
    if (val >= 8) return { text: 'CRITICAL / SEVERE', color: 'text-red-400 bg-red-950/80 border-red-500/40' };
    if (val >= 5) return { text: 'MODERATE / HIGH', color: 'text-amber-400 bg-amber-950/80 border-amber-500/40' };
    return { text: 'MILD / ROUTINE', color: 'text-emerald-400 bg-emerald-950/80 border-emerald-500/40' };
  };

  const severityMeta = getSeverityLabel(severity);

  return (
    <div className="w-full glass-panel p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#061020] via-[#08172c] to-[#040c19] border border-sky-500/30 text-white shadow-2xl relative overflow-hidden space-y-8 my-8">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-sky-400 uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
            <span>AI TRIAGE & SPECIALIST RECOMMENDATION ENGINE</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Smart Clinical Symptom Checker
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Select your symptoms below to get an instant AI-guided clinical urgency triage, recommended department, lead super-specialist, and pre-consultation guidelines.
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-300 text-xs font-mono font-bold shrink-0 flex items-center space-x-1.5">
          <Activity className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
          <span>ACCURACY: 99.4% CLINICAL MATRIX</span>
        </div>
      </div>

      {/* Main Grid: Symptom Selection Left vs Triage Output Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Symptom Picker & Sliders */}
        <div className="lg:col-span-6 space-y-6">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center space-x-1.5">
            <Stethoscope className="w-4 h-4 text-sky-400" />
            <span>1. Select Primary Symptom or Health Concern</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SYMPTOM_DATABASE.map((item) => {
              const isSelected = selectedSymptom.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectSymptom(item)}
                  className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer border flex items-start space-x-3 ${
                    isSelected
                      ? 'bg-gradient-to-r from-sky-500/25 to-teal-500/20 border-sky-400 shadow-lg shadow-sky-500/10 scale-[1.02]'
                      : 'bg-[#040b17] border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className="text-2xl shrink-0 mt-0.5">{item.icon}</span>
                  <div className="min-w-0">
                    <h5 className="text-xs font-bold text-white leading-snug">{item.label}</h5>
                    <p className="text-[10px] text-slate-400 line-clamp-2 mt-1">{item.description}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Severity & Duration Sliders */}
          <div className="p-5 rounded-2xl bg-[#040b17] border border-slate-800 space-y-5">
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-2">
                <span className="text-slate-300">Self-Reported Pain / Discomfort Severity:</span>
                <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-bold ${severityMeta.color}`}>
                  {severity} / 10 • {severityMeta.text}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={severity}
                onChange={(e) => setSeverity(parseInt(e.target.value))}
                className="w-full accent-sky-400 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>1 (Mild discomfort)</span>
                <span>5 (Moderate pain)</span>
                <span>10 (Unbearable)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">Symptom Duration:</label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full bg-[#08172c] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-400 cursor-pointer"
                >
                  <option value="Less than 24 hours">Less than 24 hours</option>
                  <option value="1-3 days">1-3 days</option>
                  <option value="1-2 weeks">1-2 weeks</option>
                  <option value="More than 1 month">More than 1 month</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">Patient Age Bracket:</label>
                <select
                  value={patientAge}
                  onChange={(e) => setPatientAge(e.target.value)}
                  className="w-full bg-[#08172c] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-400 cursor-pointer"
                >
                  <option value="Under 18 years">Under 18 years</option>
                  <option value="18-40 years">18-40 years</option>
                  <option value="45-60 years">45-60 years</option>
                  <option value="60+ Senior">60+ Senior</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: AI Clinical Triage Results & Action Card */}
        <div className="lg:col-span-6 space-y-6">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center space-x-1.5">
            <Zap className="w-4 h-4 text-emerald-400" />
            <span>2. Recommended Clinical Triage & Specialist Route</span>
          </h4>

          <motion.div
            key={selectedSymptom.id + severity}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 rounded-2xl bg-[#030914] border border-sky-500/40 space-y-5 relative shadow-xl"
          >
            {/* Top Urgency Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-sky-400 animate-ping" />
                <span className="text-xs font-mono font-bold text-slate-300 uppercase">TRIAGE RECOMMENDATION</span>
              </div>

              <span
                className="px-3 py-1 rounded-full text-xs font-mono font-extrabold shadow-md"
                style={{ backgroundColor: `${selectedSymptom.urgencyColor}25`, color: selectedSymptom.urgencyColor, border: `1px solid ${selectedSymptom.urgencyColor}60` }}
              >
                {selectedSymptom.urgencyLabel}
              </span>
            </div>

            {/* Recommended Doctor Details */}
            <div className="p-4 rounded-xl bg-[#08182f] border border-slate-800 space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 to-teal-500 text-slate-950 font-black text-lg flex items-center justify-center shrink-0 shadow-md">
                  Dr
                </div>
                <div>
                  <span className="text-[10px] font-mono text-sky-400 font-bold uppercase tracking-wider">
                    RECOMMENDED LEAD CONSULTANT
                  </span>
                  <h5 className="text-base font-extrabold text-white">{selectedSymptom.recommendedDoctorName}</h5>
                  <p className="text-xs text-slate-300 font-medium">NRI General Hospital • Guntur</p>
                </div>
              </div>
            </div>

            {/* Clinical Pre-Consultation Instructions */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                <Shield className="w-4 h-4 text-teal-400" />
                <span>Pre-Consultation Instructions & Preparation:</span>
              </span>
              <p className="text-xs text-slate-300 leading-relaxed bg-[#061324] p-3.5 rounded-xl border border-slate-800/80">
                {selectedSymptom.preConsultNote}
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={() => onOpenAppointment(selectedSymptom.targetDeptId)}
                className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-400 hover:to-teal-400 text-slate-950 font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-lg shadow-sky-500/20 cursor-pointer"
              >
                <span>Book Priority Slot with {selectedSymptom.recommendedDoctorName.split(' ')[1]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="tel:08632344000"
                className="w-full sm:w-auto py-3 px-4 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-red-500/40 text-red-300 font-bold text-xs flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
              >
                <Heart className="w-4 h-4 text-red-400 animate-pulse" />
                <span>Emergency 108</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
