import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Cpu, Zap, Activity, CheckCircle2, Crosshair, X } from 'lucide-react';

interface HotspotPin {
  id: string;
  name: string;
  dept: string;
  desc: string;
  top: string;
  left: string;
}

const HOTSPOT_PINS: HotspotPin[] = [
  {
    id: 'ct-scanner',
    name: '128-Slice Ultra-Fast CT Scanner',
    dept: 'Diagnostic Radiology',
    desc: 'Provides 0.28-second full-cardiac scanning for immediate emergency coronary triage and trauma evaluations.',
    top: '38%',
    left: '34%',
  },
  {
    id: 'workstation',
    name: '3D Anatomical Workstation',
    dept: 'Neuro & Vascular Imaging',
    desc: 'Real-time multiplanar anatomical reconstruction for sub-millimeter precision pre-surgical planning.',
    top: '52%',
    left: '64%',
  },
  {
    id: 'genetics',
    name: 'Genetics & Molecular Diagnostic Suite',
    dept: 'Molecular Diagnostics & DNA Analysis',
    desc: 'Targeted molecular oncology and personalized genetic diagnostics for rare hereditary conditions.',
    top: '46%',
    left: '50%',
  },
];

export const HighTechRadiologyShowcase: React.FC<{
  onOpenAppointment?: () => void;
}> = ({ onOpenAppointment }) => {
  const [activePin, setActivePin] = useState<HotspotPin | null>(HOTSPOT_PINS[0]);

  return (
    <div className="w-full bg-[#030d1a] py-16 px-4 sm:px-6 relative overflow-hidden border-b border-sky-500/20 text-white">
      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/40 text-sky-400 text-xs font-mono font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>NEXT-GEN MEDICAL TECH</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Advanced Diagnostic & Robotic Innovations
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Leveraging sub-millimeter surgical robotics and ultra-fast 3D digital imaging for unmatched clinical outcomes.
          </p>
        </div>

        {/* Top 3 Tech Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ y: -6 }}
            className="p-6 rounded-3xl bg-[#061428] border border-sky-500/30 hover:border-sky-400 shadow-xl transition-all space-y-4"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400 flex items-center justify-center text-sky-400 font-bold text-lg">
                🤖
              </div>
              <h3 className="text-lg font-extrabold text-white">MISSO Robotic System</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Patient-specific 3D anatomical planning with sub-millimeter bone resection accuracy for total joint replacements.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Sub-millimeter implant placement precision</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Minimal soft tissue trauma & quick recovery</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Real-time intraoperative optical tracking</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="p-6 rounded-3xl bg-[#061428] border border-sky-500/30 hover:border-sky-400 shadow-xl transition-all space-y-4"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400 flex items-center justify-center text-sky-400 font-bold text-lg">
                ⚡
              </div>
              <h3 className="text-lg font-extrabold text-white">3T Siemens MRI Imaging</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              High-field 3.0 Tesla magnetic resonance imaging suite providing ultra-crisp structural brain, spine, and joint scans.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Quiet-Suite acoustic noise suppression</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>High-resolution 3D neuro vascular imaging</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Non-invasive cardiac MRI evaluations</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="p-6 rounded-3xl bg-[#061428] border border-sky-500/30 hover:border-sky-400 shadow-xl transition-all space-y-4"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400 flex items-center justify-center text-sky-400 font-bold text-lg">
                🫀
              </div>
              <h3 className="text-lg font-extrabold text-white">Flat-Panel Digital Cath Lab</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Ultra-low radiation fluoroscopy system operating 24/7 for primary emergency angioplasties and complex stenting.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Sub-second emergency vascular access</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>DoseReduction AI radiation optimization</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>3D Coronary roadmapping integration</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Interactive High-Res 128-Slice CT Radiology Scanner Banner */}
        <div className="relative rounded-3xl border-2 border-sky-400/60 overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.3)] bg-slate-950">
          <img
            src="/resources/hospital_logos_and_media/128_Slice_CT_Scan.png"
            alt="128-Slice High-Precision CT & Radiology Suite"
            className="w-full h-[400px] sm:h-[480px] object-cover filter contrast-125 brightness-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030d1a] via-transparent to-[#030d1a]/60 pointer-events-none" />

          {/* Interactive Hotspot Pins */}
          {HOTSPOT_PINS.map((pin) => {
            const isActive = activePin?.id === pin.id;
            return (
              <div
                key={pin.id}
                style={{ top: pin.top, left: pin.left }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group"
                onClick={() => setActivePin(pin)}
              >
                <div className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                  isActive
                    ? 'bg-sky-400 border-white shadow-[0_0_25px_rgba(0,240,255,0.9)] scale-125'
                    : 'bg-sky-500/40 border-sky-300 hover:bg-sky-400 shadow-lg'
                }`}>
                  <span className="w-3 h-3 rounded-full bg-white animate-ping" />
                </div>
              </div>
            );
          })}

          {/* Active Hotspot Info Overlay Card */}
          {activePin && (
            <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-30 p-5 rounded-2xl bg-[#040e1d]/95 backdrop-blur-xl border border-sky-400/80 text-white shadow-2xl space-y-2 animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-sky-400 uppercase tracking-widest font-extrabold flex items-center space-x-1">
                  <Crosshair className="w-3 h-3 text-emerald-400" />
                  <span>{activePin.dept}</span>
                </span>
                <button
                  onClick={() => setActivePin(null)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h4 className="text-base font-extrabold text-white">{activePin.name}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{activePin.desc}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
