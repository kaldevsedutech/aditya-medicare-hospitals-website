import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DEPARTMENTS, DOCTORS } from '../data/hospitalData';
import { Calendar, Check, Sparkles, Stethoscope, Cpu, Users } from 'lucide-react';
import { MedicalIconSystem } from '../components/common/MedicalIconSystem';
import { PBRMedicalIcon } from '../components/three/PBRMedicalIcon';
import { GlassRefractionPanel } from '../components/ui/GlassRefractionPanel';
import { MagneticBookingButton } from '../components/common/MagneticBookingButton';
import { DailyHealthTips } from '../components/common/DailyHealthTips';
import { PatientTestimonials } from '../components/common/PatientTestimonials';
import { DepartmentProceduresChart } from '../components/common/DepartmentProceduresChart';

interface DepartmentsViewProps {
  onOpenAppointment: (deptId?: string, docId?: string) => void;
}

export const DepartmentsView: React.FC<DepartmentsViewProps> = ({ onOpenAppointment }) => {
  const [selectedDeptId, setSelectedDeptId] = useState<string>('orthopedics');

  const selectedDept = DEPARTMENTS.find((d) => d.id === selectedDeptId) || DEPARTMENTS[0];
  const deptDoctors = DOCTORS.filter((d) => d.departmentId === selectedDeptId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Page Title Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto space-y-3"
      >
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>NABH ACCREDITED CENTERS OF EXCELLENCE</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Clinical Departments & Specialities
        </h1>
        <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
          Explore specialized clinical divisions equipped with sub-millimeter surgical robotics, 3.0T MRI diagnostics, 24/7 cath labs, and senior chief consultants in Guntur.
        </p>
      </motion.div>

      {/* Filter Category Grid Tabs with Physically-Based Low-Poly 3D Medical Icons */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3"
      >
        {DEPARTMENTS.map((dept) => {
          const isSelected = selectedDeptId === dept.id;
          return (
            <button
              key={dept.id}
              onClick={() => setSelectedDeptId(dept.id)}
              className={`p-4 rounded-2xl text-left transition-all cursor-pointer flex flex-col items-center justify-between group ${
                isSelected
                  ? 'bg-gradient-to-b from-sky-400 to-teal-400 text-slate-950 font-bold shadow-lg shadow-sky-500/25 scale-105 border border-sky-300'
                  : 'bg-[#060e1a] text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              <div className="mb-2 flex justify-center">
                <PBRMedicalIcon type={dept.id} size="md" />
              </div>
              <div className="text-center">
                <div className="text-xs font-bold leading-snug">{dept.name}</div>
                <div className={`text-[10px] mt-1 ${isSelected ? 'text-slate-900 font-semibold' : 'text-slate-400'}`}>
                  {dept.doctorCount} Specialists
                </div>
              </div>
            </button>
          );
        })}
      </motion.div>

      {/* Selected Department Overview Banner */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedDept.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35 }}
          className="p-8 rounded-3xl bg-[#060e1a] border border-sky-500/30 space-y-8 shadow-2xl relative overflow-hidden"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center">
                <PBRMedicalIcon type={selectedDept.id} size="lg" />
              </div>
              <div>
                <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">{selectedDept.bedCapacity || '24/7 Emergency Wing'}</span>
                <h2 className="text-2xl md:text-4xl font-extrabold text-white mt-1">{selectedDept.name}</h2>
              </div>
            </div>

            <MagneticBookingButton
              onClick={() => onOpenAppointment(selectedDept.id)}
              label="Book Department Consultation"
            />
          </div>

          <p className="text-slate-300 text-xs md:text-sm leading-relaxed">{selectedDept.fullDescription}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Key Clinical Procedures */}
            <div className="p-6 rounded-2xl bg-[#08172c] border border-slate-800 space-y-4">
              <h3 className="text-xs font-bold text-sky-400 uppercase tracking-wider flex items-center space-x-2">
                <Stethoscope className="w-4 h-4 text-sky-400" />
                <span>Key Procedures & Clinical Spectrum:</span>
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-300">
                {selectedDept.keyServices.map((service, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mr-2.5 mt-0.5" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technology & Infrastructure */}
            <div className="p-6 rounded-2xl bg-[#08172c] border border-slate-800 space-y-4">
              <h3 className="text-xs font-bold text-teal-300 uppercase tracking-wider flex items-center space-x-2">
                <Cpu className="w-4 h-4 text-teal-300" />
                <span>Advanced Technology & Equipment:</span>
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-300">
                {selectedDept.technologyUsed.map((tech, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-sky-400 mr-2.5 font-bold">•</span>
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Assigned Doctors */}
          <div className="pt-4 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Users className="w-4 h-4 text-sky-400" />
              <span>Department Chief Consultants & Surgeons:</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {deptDoctors.map((doc) => (
                <motion.div
                  key={doc.id}
                  whileHover={{ y: -4 }}
                  className="p-5 rounded-2xl bg-[#08172c] border border-slate-800 flex items-center space-x-4 hover:border-sky-500/40 transition-all"
                >
                  <img src={doc.photoUrl} alt={doc.name} className="w-16 h-16 rounded-2xl object-cover border border-sky-500/30 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-white truncate">{doc.name}</h4>
                    <p className="text-[11px] text-sky-400 truncate">{doc.designation}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{doc.experience} Exp • {doc.opdSchedule}</p>
                    <button
                      onClick={() => onOpenAppointment(selectedDept.id, doc.id)}
                      className="mt-2 text-[10px] text-emerald-400 hover:underline font-bold cursor-pointer"
                    >
                      Schedule Slot →
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Annual Specialized Procedures Recharts Visualization */}
      <DepartmentProceduresChart />

      {/* Daily Health Tips & Patient Testimonials Carousel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        <div className="lg:col-span-5">
          <DailyHealthTips />
        </div>
        <div className="lg:col-span-7">
          <PatientTestimonials />
        </div>
      </div>
    </div>
  );
};

