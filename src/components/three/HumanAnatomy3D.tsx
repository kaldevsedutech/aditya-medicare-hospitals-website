import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DEPARTMENTS, DOCTORS } from '../../data/hospitalData';
import { Activity, Calendar, CheckCircle2, ChevronRight, UserCheck } from 'lucide-react';

interface OrganNode {
  id: string;
  name: string;
  departmentId: string;
  symbol: string;
  x: number; // percentage coordinates
  y: number;
  description: string;
}

const ORGAN_NODES: OrganNode[] = [
  { id: 'brain', name: 'Brain & Neuro', departmentId: 'neurology', symbol: '🧠', x: 50, y: 15, description: 'Acute stroke thrombolysis, epilepsy care & minimally invasive brain surgery.' },
  { id: 'heart', name: 'Heart & Coronary', departmentId: 'cardiology', symbol: '🫀', x: 52, y: 32, description: '24/7 Primary Angioplasty, complex stenting & pacemaker implants.' },
  { id: 'lungs', name: 'Lungs & Respiratory', departmentId: 'pulmonology', symbol: '🫁', x: 44, y: 30, description: 'COPD, asthma, fiberoptic bronchoscopy & sleep apnea diagnostics.' },
  { id: 'stomach', name: 'Digestive & Liver', departmentId: 'gastroenterology', symbol: '🩺', x: 48, y: 46, description: 'Laparoscopic GI surgery, endoscopy & gallstone removal.' },
  { id: 'kidneys', name: 'Kidney & Renal Care', departmentId: 'urology', symbol: '🧪', x: 53, y: 55, description: 'RIRS laser stone removal, prostate TURP & hemodialysis.' },
  { id: 'joints', name: 'Knee & Hip Joints', departmentId: 'orthopedics', symbol: '🦴', x: 46, y: 78, description: 'MISSO Robotic Joint Replacement & arthroscopy.' },
];

interface HumanAnatomy3DProps {
  onSelectDoctor?: (doctorId: string) => void;
  onBookAppointment?: (departmentId: string) => void;
}

export const HumanAnatomy3D: React.FC<HumanAnatomy3DProps> = ({ onBookAppointment }) => {
  const [activeOrganId, setActiveOrganId] = useState<string>('joints');

  const activeOrgan = ORGAN_NODES.find((o) => o.id === activeOrganId) || ORGAN_NODES[5];
  const activeDept = DEPARTMENTS.find((d) => d.id === activeOrgan.departmentId) || DEPARTMENTS[0];
  const activeDoctors = DOCTORS.filter((doc) => doc.departmentId === activeOrgan.departmentId);

  return (
    <div className="w-full bg-[#0a182e] rounded-3xl p-6 md:p-8 border border-sky-500/20 text-white shadow-2xl">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="text-xs font-mono tracking-widest text-sky-400 uppercase">3D INTERACTIVE BODY NAVIGATOR</span>
        <h3 className="text-2xl md:text-3xl font-bold mt-1 text-white">Anatomical Care Explorer</h3>
        <p className="text-slate-300 text-xs md:text-sm mt-2">
          Click any organ hotspot on the anatomical visualizer to discover specialized clinical treatments and senior chief consultants at Aditya Medicare.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Interactive Silhouette Visualizer */}
        <div className="lg:col-span-5 relative h-[420px] bg-[#060e1a] rounded-2xl border border-slate-800 p-4 flex items-center justify-center overflow-hidden shadow-inner">
          {/* Subtle Silhouette Background */}
          <svg className="h-full w-auto opacity-20 text-sky-400" viewBox="0 0 200 400" fill="currentColor">
            <path d="M100 20 C112 20 120 28 120 40 C120 52 112 60 100 60 C88 60 80 52 80 40 C80 28 88 20 100 20 Z M85 65 L115 65 L135 120 L130 200 L120 280 L115 380 L85 380 L80 280 L70 200 L65 120 Z" />
          </svg>

          {/* Interactive Organ Hotspots */}
          {ORGAN_NODES.map((organ) => {
            const isSelected = activeOrganId === organ.id;
            return (
              <button
                key={organ.id}
                onClick={() => setActiveOrganId(organ.id)}
                style={{ left: `${organ.x}%`, top: `${organ.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 p-2.5 rounded-full transition-all duration-300 cursor-pointer flex items-center justify-center ${
                  isSelected
                    ? 'bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 scale-125 shadow-lg shadow-sky-500/50 ring-4 ring-sky-300/40 z-20'
                    : 'bg-slate-900/90 text-sky-300 hover:bg-sky-500/20 border border-sky-500/40 hover:scale-110 z-10'
                }`}
                title={organ.name}
              >
                <span className="text-lg">{organ.symbol}</span>
                {isSelected && (
                  <motion.span
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold font-mono text-sky-300 whitespace-nowrap bg-slate-950 px-2 py-0.5 rounded border border-sky-500/40 shadow-md"
                  >
                    {organ.name}
                  </motion.span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Organ Care Details Card with Motion AnimatePresence */}
        <div className="lg:col-span-7 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeOrgan.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="p-6 rounded-2xl bg-[#060e1a] border border-sky-500/30 space-y-4 shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/30">{activeOrgan.symbol}</span>
                  <div>
                    <h4 className="text-xl font-bold text-white">{activeOrgan.name}</h4>
                    <span className="text-xs text-sky-400 font-medium">{activeDept.name}</span>
                  </div>
                </div>

                <button
                  onClick={() => onBookAppointment && onBookAppointment(activeDept.id)}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-400 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/20 transition-all cursor-pointer flex items-center space-x-1.5"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Speciality Slot</span>
                </button>
              </div>

              <p className="text-slate-300 text-xs md:text-sm leading-relaxed">{activeOrgan.description}</p>

              <div className="border-t border-slate-800 pt-3">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Key Speciality Procedures:</h5>
                <div className="flex flex-wrap gap-2">
                  {activeDept.keyServices.map((service, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-sky-200 flex items-center space-x-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      <span>{service}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Assigned Specialists */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Assigned Senior Consultants:</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeDoctors.map((doc) => (
                <div key={doc.id} className="p-3.5 rounded-xl bg-[#060e1a] border border-slate-800 hover:border-sky-500/30 transition-all flex items-center space-x-3">
                  <img src={doc.photoUrl} alt={doc.name} className="w-12 h-12 rounded-xl object-cover border border-sky-500/30" />
                  <div className="min-w-0 flex-1">
                    <h6 className="text-xs font-bold text-white truncate">{doc.name}</h6>
                    <p className="text-[11px] text-sky-300 truncate">{doc.designation}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{doc.experience} Exp • {doc.opdSchedule}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

