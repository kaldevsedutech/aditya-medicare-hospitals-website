import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Equipment3DViewer } from '../components/three/Equipment3DViewer';
import { MedicalTechnologyGallery } from '../components/three/MedicalTechnologyGallery';
import { HumanAnatomyExplorer } from '../components/three/HumanAnatomyExplorer';
import { EmergencyCapacityMonitor } from '../components/common/EmergencyCapacityMonitor';
import { TECHNOLOGIES } from '../data/hospitalData';
import { HOSPITAL_FACILITY_MEDIA, HOSPITAL_LOGOS_MEDIA, HospitalMediaItem } from '../data/hospitalMedia';
import { Cpu, ShieldCheck, Zap, Activity, Sparkles, CheckCircle2, Eye, X, Filter, Layers, Camera } from 'lucide-react';

interface TechnologyViewProps {
  onOpenAppointment: () => void;
}

export const TechnologyView: React.FC<TechnologyViewProps> = ({ onOpenAppointment }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeMediaModal, setActiveMediaModal] = useState<HospitalMediaItem | null>(null);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeMediaModal) {
        setActiveMediaModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeMediaModal]);

  const filteredMedia = HOSPITAL_FACILITY_MEDIA.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto space-y-3"
      >
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>NEXT-GEN DIAGNOSTICS & ROBOTICS</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          High-Tech Medical Infrastructure & Surgical Suite
        </h1>
        <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
          Aditya Medicare Hospitals houses state-of-the-art diagnostic radiology and sub-millimeter surgical robotics in coastal Andhra Pradesh.
        </p>
      </motion.div>

      {/* Dynamic Hospital Facility & Equipment Photos Gallery */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="space-y-6"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-mono text-sky-400 uppercase tracking-widest flex items-center space-x-1.5">
              <Camera className="w-3.5 h-3.5 text-teal-400" />
              <span>HOSPITAL LOGOS & MEDIA GALLERY</span>
            </span>
            <h2 className="text-xl md:text-2xl font-bold text-white mt-1">
              Advanced Clinical Equipment & Infrastructure
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-2 sm:pb-0">
            {['All', 'Surgical OT', 'Diagnostics', 'Critical Care', 'Facility'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer border ${
                  selectedCategory === cat
                    ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-md shadow-sky-500/20'
                    : 'bg-[#060e1a] text-slate-300 hover:text-white border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Equipment & Media Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredMedia.map((media) => (
            <motion.div
              key={media.id}
              whileHover={{ y: -6 }}
              onClick={() => setActiveMediaModal(media)}
              className="group rounded-3xl bg-[#060e1a] border border-slate-800 hover:border-sky-500/50 transition-all overflow-hidden cursor-pointer shadow-xl flex flex-col justify-between"
            >
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={media.imageUrl}
                  alt={media.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060e1a] via-transparent to-transparent opacity-80" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-sky-500/30 text-[10px] font-bold text-sky-400 uppercase">
                  {media.category}
                </div>
                <div className="absolute bottom-3 right-3 p-2 rounded-full bg-sky-500 text-slate-950 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                  <Eye className="w-4 h-4" />
                </div>
              </div>

              <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors line-clamp-1">
                    {media.title}
                  </h3>
                  <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
                    {media.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-sky-400 font-bold">
                  <span>View Equipment Specs</span>
                  <span>→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Primary 3D Medical Gallery: Heart, Brain, DNA Helix & MRI */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <MedicalTechnologyGallery />
      </motion.div>

      {/* Main 3D Equipment Visualizer */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Equipment3DViewer />
      </motion.div>

      {/* Detailed Technology Specs Cards with HD Photo Banners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {TECHNOLOGIES.map((tech, idx) => {
          // Find matching media item
          const matchedMedia = HOSPITAL_FACILITY_MEDIA.find((m) =>
            m.title.toLowerCase().includes(tech.name.toLowerCase()) ||
            tech.name.toLowerCase().includes(m.category.toLowerCase())
          ) || HOSPITAL_FACILITY_MEDIA[idx % HOSPITAL_FACILITY_MEDIA.length];

          return (
            <motion.div
              key={tech.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="rounded-3xl bg-[#060e1a] border border-slate-800 overflow-hidden shadow-2xl hover:border-sky-500/40 transition-all flex flex-col justify-between group"
            >
              {/* Card Photo Header */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={matchedMedia.imageUrl}
                  alt={tech.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060e1a] via-[#060e1a]/40 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-sky-300 uppercase tracking-widest px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-sky-500/30">
                      {tech.category}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1.5">{tech.name}</h3>
                  </div>
                </div>
              </div>

              {/* Card Content Body */}
              <div className="p-7 space-y-5">
                <p className="text-xs text-slate-300 leading-relaxed">{tech.description}</p>

                <div className="space-y-2 pt-3 border-t border-slate-800">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Key Technical Specifications:</h4>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {(tech.keySpecs || tech.benefits || []).map((spec, sIdx) => (
                      <li key={sIdx} className="flex items-start">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-2 shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <h4 className="text-xs font-bold text-teal-300 uppercase tracking-wider">Direct Patient Benefits:</h4>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {(tech.patientBenefits || tech.benefits || []).map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-start">
                        <span className="text-sky-400 mr-2 font-bold">•</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 3D Human Anatomy Organ Explorer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <HumanAnatomyExplorer onBookAppointment={onOpenAppointment} />
      </motion.div>

      {/* D3.js Emergency Capacity & Bed Telemetry */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <EmergencyCapacityMonitor />
      </motion.div>

      {/* Equipment Media Modal */}
      <AnimatePresence>
        {activeMediaModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveMediaModal(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-[#060e1a] border border-sky-500/40 rounded-3xl overflow-hidden shadow-2xl z-10 text-white my-auto space-y-4"
            >
              <button
                onClick={() => setActiveMediaModal(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/80 text-white z-20 hover:bg-slate-900 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900">
                <img
                  src={activeMediaModal.imageUrl}
                  alt={activeMediaModal.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060e1a] via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-8 space-y-4 pt-0">
                <div>
                  <span className="text-[10px] font-mono text-sky-400 uppercase tracking-widest px-2.5 py-1 rounded-full bg-sky-500/10 border border-sky-500/30">
                    {activeMediaModal.category}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-white mt-2">
                    {activeMediaModal.title}
                  </h2>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    {activeMediaModal.description}
                  </p>
                </div>

                {activeMediaModal.specs && (
                  <div className="space-y-2 bg-[#08172c] p-4 rounded-2xl border border-slate-800">
                    <h4 className="text-xs font-bold text-teal-300 uppercase tracking-wider">Technical Capability Highlights:</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {activeMediaModal.specs.map((spec, idx) => (
                        <li key={idx} className="flex items-center space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <button
                  onClick={() => {
                    setActiveMediaModal(null);
                    onOpenAppointment();
                  }}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/25 hover:scale-[1.01] transition-all cursor-pointer"
                >
                  Book Diagnostic & Treatment Appointment
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
