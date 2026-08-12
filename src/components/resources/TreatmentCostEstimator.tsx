import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, ShieldCheck, CheckCircle2, AlertCircle, FileSpreadsheet, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';

interface ProcedureEstimate {
  id: string;
  name: string;
  category: string;
  approxDays: string;
  estCostRange: string;
  insuranceCovered: boolean;
  aarogyasriEligible: boolean;
  inclusions: string[];
}

const PROCEDURES: ProcedureEstimate[] = [
  {
    id: 'robotic-knee',
    name: 'MISSO 3D Robotic Knee Replacement (Unilateral)',
    category: 'Orthopedics',
    approxDays: '2 - 3 Days Hospitalization',
    estCostRange: '₹1,85,000 - ₹2,20,000',
    insuranceCovered: true,
    aarogyasriEligible: true,
    inclusions: ['Robotic Implant Registration', 'Post-Op Physiotherapy (3 Sessions)', 'Laminar OT Charges', '3D Pre-Op CT Plan'],
  },
  {
    id: 'angioplasty-stent',
    name: 'Primary Coronary Angioplasty + DES Stent',
    category: 'Cardiology',
    approxDays: '2 Days ICU/Ward',
    estCostRange: '₹1,40,000 - ₹1,75,000',
    insuranceCovered: true,
    aarogyasriEligible: true,
    inclusions: ['US-FDA Approved Drug Eluting Stent', '24/7 Cath Lab Team', 'FFR/IVUS Assessment', 'ICU Multi-Para Monitoring'],
  },
  {
    id: 'lap-chole',
    name: 'Laparoscopic Cholecystectomy (Gallbladder)',
    category: 'Gastroenterology & General Surgery',
    approxDays: '1 - 2 Days',
    estCostRange: '₹55,000 - ₹75,000',
    insuranceCovered: true,
    aarogyasriEligible: true,
    inclusions: ['4K HD Laparoscopy Stack', 'Anesthesia Charges', 'Post-Op Antibiotics', 'Single-Bed Room Option'],
  },
  {
    id: 'turp-laser',
    name: 'Laser Prostatectomy (HoLEP / TURP)',
    category: 'Urology',
    approxDays: '1 - 2 Days',
    estCostRange: '₹70,000 - ₹95,000',
    insuranceCovered: true,
    aarogyasriEligible: true,
    inclusions: ['Laser Fiber Consumables', 'Catheterization Management', 'Histopathology Report'],
  },
  {
    id: 'mri-spine-brain',
    name: '3.0T MRI Brain + Cervical Spine Diagnostic',
    category: 'Radiology',
    approxDays: 'Same Day OPD (Outpatient)',
    estCostRange: '₹7,500 - ₹11,000',
    insuranceCovered: true,
    aarogyasriEligible: false,
    inclusions: ['3.0 Tesla Silent Scan', 'Contrast Imaging (if indicated)', 'Senior Radiologist Report within 3 hrs'],
  },
];

export const TreatmentCostEstimator: React.FC<{ onBookAppointment: () => void }> = ({ onBookAppointment }) => {
  const [selectedProcId, setSelectedProcId] = useState<string>(PROCEDURES[0].id);
  const [selectedRoomType, setSelectedRoomType] = useState<string>('Semi-Private');
  const [hasInsurance, setHasInsurance] = useState<boolean>(true);

  const currentProc = PROCEDURES.find((p) => p.id === selectedProcId) || PROCEDURES[0];

  return (
    <div className="p-6 md:p-8 rounded-3xl bg-[#060e1a] border border-sky-500/30 text-white space-y-6 shadow-2xl">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono text-sky-400 uppercase tracking-widest">
            <Calculator className="w-3.5 h-3.5 text-sky-400" />
            <span>FINANCIAL TRANSPARENCY DESK</span>
          </div>
          <h3 className="text-2xl font-bold text-white mt-1">Interactive Treatment Cost Estimator</h3>
        </div>

        <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-full text-xs text-emerald-300 font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Aarogyasri & Cashless TPA Empanelled</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Procedure Selector */}
        <div className="lg:col-span-5 space-y-3">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">Select Treatment Procedure:</label>
          <div className="space-y-2">
            {PROCEDURES.map((proc) => {
              const isSelected = proc.id === selectedProcId;
              return (
                <button
                  key={proc.id}
                  onClick={() => setSelectedProcId(proc.id)}
                  className={`w-full p-3.5 rounded-2xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#0a1f3a] border-sky-400 shadow-md text-white ring-1 ring-sky-400/40'
                      : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <span className="text-[10px] font-mono text-sky-400 block uppercase">{proc.category}</span>
                    <span className="text-xs font-bold block truncate">{proc.name}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 ${isSelected ? 'text-sky-400' : 'text-slate-600'}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Breakdown Output Panel */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-[#09182d] border border-slate-800 space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProc.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              <div>
                <span className="text-xs font-mono text-sky-400 uppercase">{currentProc.category} ESTIMATE</span>
                <h4 className="text-xl font-extrabold text-white">{currentProc.name}</h4>
                <p className="text-xs text-slate-300 mt-1">Hospitalization Stay: <strong className="text-sky-300">{currentProc.approxDays}</strong></p>
              </div>

              {/* Price Tag Box */}
              <div className="p-4 rounded-xl bg-[#060e1a] border border-sky-500/30 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Estimated Cost Range:</span>
                  <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-teal-300">
                    {currentProc.estCostRange}
                  </span>
                </div>

                <div className="text-right">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                    ✓ All-Inclusive Estimate
                  </span>
                </div>
              </div>

              {/* Package Inclusions */}
              <div>
                <h5 className="text-xs font-bold text-slate-300 uppercase mb-2">Package Inclusions:</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {currentProc.inclusions.map((inc, idx) => (
                    <div key={idx} className="flex items-center text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-2 shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Insurance & Government Health Scheme Compatibility */}
              <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-3 text-xs">
                {currentProc.aarogyasriEligible && (
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-semibold">
                    ✓ Dr. YSR Aarogyasri Scheme Eligible
                  </span>
                )}
                {currentProc.insuranceCovered && (
                  <span className="px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 font-semibold">
                    ✓ Cashless Mediclaim Empanelled
                  </span>
                )}
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  Need formal financial clearance for TPA? Contact Desk: <strong className="text-white">0863-294-4445</strong>
                </span>

                <button
                  onClick={onBookAppointment}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/20 cursor-pointer flex items-center space-x-1.5"
                >
                  <span>Book Evaluation Slot</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
