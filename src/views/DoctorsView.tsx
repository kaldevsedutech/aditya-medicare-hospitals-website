import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'motion/react';
import { DOCTORS, DEPARTMENTS } from '../data/hospitalData';
import { Doctor } from '../types';
import {
  Search,
  Calendar,
  Star,
  Clock,
  UserCheck,
  ShieldCheck,
  Sparkles,
  Filter,
  Mic,
  X,
  Award,
  Stethoscope,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Phone,
  Building2,
  Heart,
  LayoutGrid,
  SlidersHorizontal,
  Play,
  Pause,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';

interface DoctorsViewProps {
  onOpenAppointment: (deptId?: string, docId?: string) => void;
}

// Helper function for realistic hospital duty status
const getDoctorDutyStatus = (docId: string) => {
  if (docId === 'doc-subbarao' || docId === 'doc-pakanati' || docId === 'doc-jyothi') {
    return {
      status: 'Available in OPD',
      badgeClass: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400',
      dotClass: 'bg-emerald-400 animate-pulse',
    };
  } else if (docId === 'doc-bhanuvijay' || docId === 'doc-saikrishna') {
    return {
      status: 'In OT / Cath Lab',
      badgeClass: 'bg-purple-500/15 border-purple-500/40 text-purple-300',
      dotClass: 'bg-purple-400',
    };
  } else {
    return {
      status: 'Consulting / Ward Rounds',
      badgeClass: 'bg-sky-500/15 border-sky-500/40 text-sky-300',
      dotClass: 'bg-sky-400 animate-pulse',
    };
  }
};

export const DoctorsView: React.FC<DoctorsViewProps> = ({ onOpenAppointment }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<string>('all');
  const [isListening, setIsListening] = useState<boolean>(false);
  const [selectedDoctorModal, setSelectedDoctorModal] = useState<Doctor | null>(null);

  // View Mode: Grid vs Interactive Sliding Showcase
  const [viewMode, setViewMode] = useState<'grid' | 'carousel'>('grid');
  const [carouselIndex, setCarouselIndex] = useState<number>(0);
  const [isAutoplay, setIsAutoplay] = useState<boolean>(false);
  const [slideDirection, setSlideDirection] = useState<number>(1);

  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.departmentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.expertise.some((e) => e.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesDept = selectedDeptFilter === 'all' || doc.departmentId === selectedDeptFilter;

    return matchesSearch && matchesDept;
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedDoctorModal) {
        setSelectedDoctorModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDoctorModal]);

  // Reset carousel index if search or filter changes
  useEffect(() => {
    setCarouselIndex(0);
  }, [searchTerm, selectedDeptFilter]);

  // Autoplay slider interval
  useEffect(() => {
    if (!isAutoplay || viewMode !== 'carousel' || filteredDoctors.length === 0) return;
    const interval = setInterval(() => {
      setSlideDirection(1);
      setCarouselIndex((prev) => (prev + 1) % filteredDoctors.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoplay, viewMode, filteredDoctors.length]);

  const handleNextSlide = () => {
    if (filteredDoctors.length === 0) return;
    setSlideDirection(1);
    setCarouselIndex((prev) => (prev + 1) % filteredDoctors.length);
  };

  const handlePrevSlide = () => {
    if (filteredDoctors.length === 0) return;
    setSlideDirection(-1);
    setCarouselIndex((prev) => (prev - 1 + filteredDoctors.length) % filteredDoctors.length);
  };

  // Web Speech Recognition handler
  const handleVoiceSearch = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Speech Recognition is not supported by your browser. Please type your search query.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchTerm(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Page Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto space-y-3"
      >
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>SENIOR CHIEF FACULTY & SURGEONS</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Find Your Doctor & Schedule OPD Slot
        </h1>
        <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
          Search senior specialists, chief robotic surgeons, and interventional cardiologists at Aditya Medicare Hospitals, Guntur. Click any doctor profile to view full qualifications and treatment lists.
        </p>
      </motion.div>

      {/* Filter Navigation Bar (Department Segment Bar) */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-3"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-2">
            <Filter className="w-3.5 h-3.5 text-sky-400" />
            <span>Filter by Department Segment:</span>
          </span>
          <span className="text-xs text-sky-400 font-mono">
            Showing {filteredDoctors.length} of {DOCTORS.length} Senior Consultants
          </span>
        </div>

        {/* Horizontal Scrollable Department Navigation Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 pt-1 scrollbar-none no-scrollbar">
          <button
            onClick={() => setSelectedDeptFilter('all')}
            className={`relative px-4 py-2.5 rounded-2xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center space-x-2 border ${
              selectedDeptFilter === 'all'
                ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-lg shadow-sky-500/25'
                : 'bg-[#060e1a] text-slate-300 hover:text-white border-slate-800 hover:border-slate-700'
            }`}
          >
            <Stethoscope className="w-4 h-4" />
            <span>All Specialities</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                selectedDeptFilter === 'all' ? 'bg-slate-950 text-sky-300' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {DOCTORS.length}
            </span>
          </button>

          {DEPARTMENTS.map((dept) => {
            const count = DOCTORS.filter((d) => d.departmentId === dept.id).length;
            const isSelected = selectedDeptFilter === dept.id;

            return (
              <button
                key={dept.id}
                onClick={() => setSelectedDeptFilter(dept.id)}
                className={`relative px-4 py-2.5 rounded-2xl text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center space-x-2 border ${
                  isSelected
                    ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-lg shadow-sky-500/25'
                    : 'bg-[#060e1a] text-slate-300 hover:text-white border-slate-800 hover:border-slate-700'
                }`}
              >
                <span>{dept.name}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                    isSelected ? 'bg-slate-950 text-sky-300' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Search Bar & Voice Search Control */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="p-5 rounded-2xl bg-[#060e1a] border border-slate-800 shadow-xl space-y-3"
      >
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 z-10" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search doctor by name, specialty, or condition (e.g., Robotic Knee, Angioplasty, 3T MRI, Dialysis)..."
              className="w-full bg-[#08172c] border border-slate-800 rounded-xl pl-10 pr-28 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
            {/* Voice Search Toggle Button */}
            <button
              onClick={handleVoiceSearch}
              type="button"
              className={`absolute right-2.5 px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 cursor-pointer transition-all z-10 ${
                isListening
                  ? 'bg-rose-500 text-white animate-pulse shadow-lg shadow-rose-500/50'
                  : 'bg-sky-500/15 hover:bg-sky-500 text-sky-400 hover:text-slate-950 border border-sky-500/30'
              }`}
              title="Click to search doctor or department using Voice Command"
            >
              <Mic className={`w-3.5 h-3.5 ${isListening ? 'animate-bounce' : ''}`} />
              <span className="text-[10px] hidden sm:inline">{isListening ? 'Listening...' : 'Voice Search'}</span>
            </button>
          </div>

          <div className="relative w-full sm:w-72">
            <Filter className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <select
              value={selectedDeptFilter}
              onChange={(e) => setSelectedDeptFilter(e.target.value)}
              className="w-full bg-[#08172c] border border-slate-800 rounded-xl pl-9 pr-3.5 py-3 text-xs text-white focus:outline-none focus:border-sky-500"
            >
              <option value="all">All Clinical Specialities ({DOCTORS.length})</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>

      {/* View Mode Bar: Grid vs Interactive Sliding Showcase */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-[#060e1a] border border-slate-800 shadow-lg"
      >
        <div className="flex items-center space-x-2 text-xs font-bold text-slate-300">
          <Sparkles className="w-4 h-4 text-sky-400" />
          <span>FACULTY DISPLAY ARCHITECTURE:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Grid View Mode Button */}
          <button
            onClick={() => setViewMode('grid')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 cursor-pointer border ${
              viewMode === 'grid'
                ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-md shadow-sky-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-white border-slate-800 hover:border-slate-700'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>3D Grid</span>
          </button>

          {/* Sliding Carousel Mode Button */}
          <button
            onClick={() => setViewMode('carousel')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 cursor-pointer border ${
              viewMode === 'carousel'
                ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-md shadow-sky-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-white border-slate-800 hover:border-slate-700'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Sliding Showcase</span>
            <span className="px-1.5 py-0.5 rounded-full bg-teal-400/20 text-teal-300 text-[9px] font-extrabold uppercase">
              Left / Right
            </span>
          </button>

          {/* Carousel Autoplay Toggle */}
          {viewMode === 'carousel' && filteredDoctors.length > 0 && (
            <div className="flex items-center space-x-2 border-l border-slate-800 pl-2">
              <button
                onClick={() => setIsAutoplay(!isAutoplay)}
                className={`p-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center space-x-1.5 ${
                  isAutoplay
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-sm'
                    : 'bg-slate-900 text-slate-400 hover:text-white border-slate-800'
                }`}
                title="Toggle Auto Sliding Doctors Showcase"
              >
                {isAutoplay ? <Pause className="w-3.5 h-3.5 text-emerald-400" /> : <Play className="w-3.5 h-3.5 text-sky-400" />}
                <span className="text-[11px] hidden md:inline">{isAutoplay ? 'Auto Sliding' : 'Auto Play'}</span>
              </button>

              <button
                onClick={handlePrevSlide}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 transition-all cursor-pointer active:scale-95"
                title="Previous Doctor Card"
                aria-label="Previous Doctor Card"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>

              <span className="text-[11px] font-mono font-bold text-sky-400 px-1">
                {carouselIndex + 1} / {filteredDoctors.length}
              </span>

              <button
                onClick={handleNextSlide}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 transition-all cursor-pointer active:scale-95"
                title="Next Doctor Card"
                aria-label="Next Doctor Card"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </motion.div>

      {/* Interactive Sliding Showcase Carousel View */}
      {viewMode === 'carousel' && (
        <div className="space-y-6">
          {filteredDoctors.length > 0 ? (
            <div className="relative min-h-[420px] flex items-center justify-center py-4">
              {/* Left Navigation Touch/Click Control */}
              <button
                onClick={handlePrevSlide}
                className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-20 p-3 sm:p-4 rounded-2xl bg-[#060e1a]/90 hover:bg-sky-500 text-slate-300 hover:text-slate-950 border border-slate-800 hover:border-sky-400 transition-all shadow-2xl backdrop-blur-md cursor-pointer group hover:scale-110"
                aria-label="Previous Doctor Slide"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-0.5 transition-transform" />
              </button>

              {/* Central Sliding Active Card */}
              <div className="w-full max-w-2xl px-8 sm:px-12">
                <AnimatePresence mode="wait" custom={slideDirection}>
                  {(() => {
                    const currentDoc = filteredDoctors[carouselIndex % filteredDoctors.length];
                    if (!currentDoc) return null;
                    const dutyStatus = getDoctorDutyStatus(currentDoc.id);

                    return (
                      <motion.div
                        key={currentDoc.id}
                        custom={slideDirection}
                        initial={{
                          opacity: 0,
                          x: slideDirection > 0 ? 120 : -120,
                          scale: 0.95,
                        }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{
                          opacity: 0,
                          x: slideDirection > 0 ? -120 : 120,
                          scale: 0.95,
                        }}
                        transition={{
                          duration: 0.35,
                          ease: [0.25, 1, 0.5, 1],
                        }}
                        className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#060e1a] via-[#08172c] to-[#040914] border-2 border-sky-500/30 shadow-2xl shadow-sky-500/10 space-y-6 relative overflow-hidden"
                      >
                        {/* Background Accent Glow */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

                        {/* Top Duty Badge & Department Tag */}
                        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                          <div className="flex items-center space-x-2">
                            <Stethoscope className="w-4 h-4 text-sky-400" />
                            <span className="text-xs font-bold text-sky-300 uppercase tracking-wider">
                              {currentDoc.departmentName}
                            </span>
                          </div>

                          <div className={`px-3 py-1 rounded-full border text-xs font-bold flex items-center space-x-2 ${dutyStatus.badgeClass}`}>
                            <span className={`w-2 h-2 rounded-full ${dutyStatus.dotClass}`} />
                            <span>{dutyStatus.status}</span>
                          </div>
                        </div>

                        {/* Doctor Main Info Row */}
                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
                          <div className="relative shrink-0">
                            <img
                              src={currentDoc.photoUrl}
                              alt={currentDoc.name}
                              className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-sky-400/50 shadow-xl shadow-sky-500/20"
                            />
                            <div className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-emerald-500 text-slate-950 border-2 border-slate-900 shadow-md" title="Senior OPD Faculty Verified">
                              <ShieldCheck className="w-4 h-4" />
                            </div>
                          </div>

                          <div className="text-center sm:text-left space-y-1.5 flex-1 min-w-0">
                            <div className="inline-block px-2.5 py-0.5 rounded-md bg-sky-500/15 border border-sky-500/30 text-sky-300 text-[10px] font-mono uppercase font-bold mb-1">
                              Senior Faculty Consultant
                            </div>
                            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                              {currentDoc.name}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-300 font-semibold">{currentDoc.designation}</p>
                            <p className="text-xs text-slate-400 font-mono">{currentDoc.qualification}</p>
                          </div>
                        </div>

                        {/* Experience & Schedule Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-[#030a16] border border-slate-800">
                          <div className="space-y-0.5">
                            <span className="text-[10px] text-slate-400 block uppercase">Experience</span>
                            <span className="text-xs font-bold text-sky-300 font-mono">{currentDoc.experience}</span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-[10px] text-slate-400 block uppercase">OPD Timings</span>
                            <span className="text-xs font-semibold text-slate-200">{currentDoc.opdSchedule}</span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-[10px] text-slate-400 block uppercase">Rating & Treated</span>
                            <span className="text-xs font-bold text-emerald-400 font-mono">★ {currentDoc.rating} ({currentDoc.patientsTreated})</span>
                          </div>
                        </div>

                        {/* Specialization Tags */}
                        <div className="space-y-2">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                            Key Surgical & Clinical Expertise:
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {currentDoc.expertise.map((exp, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-sky-200"
                              >
                                {exp}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Card Action Buttons */}
                        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                          <button
                            onClick={() => setSelectedDoctorModal(currentDoc)}
                            className="w-full sm:flex-1 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold text-xs border border-slate-800 transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                          >
                            <span>Full Faculty Dossier</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => onOpenAppointment(currentDoc.departmentId, currentDoc.id)}
                            className="w-full sm:flex-1 py-3 rounded-xl bg-gradient-to-r from-sky-400 to-teal-400 hover:from-sky-300 hover:to-teal-300 text-slate-950 font-extrabold text-xs shadow-lg shadow-sky-500/25 transition-all cursor-pointer flex items-center justify-center space-x-2 hover:scale-[1.02]"
                          >
                            <Calendar className="w-4 h-4" />
                            <span>Schedule OPD Slot</span>
                          </button>
                        </div>
                      </motion.div>
                    );
                  })()}
                </AnimatePresence>
              </div>

              {/* Right Navigation Touch/Click Control */}
              <button
                onClick={handleNextSlide}
                className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-20 p-3 sm:p-4 rounded-2xl bg-[#060e1a]/90 hover:bg-sky-500 text-slate-300 hover:text-slate-950 border border-slate-800 hover:border-sky-400 transition-all shadow-2xl backdrop-blur-md cursor-pointer group hover:scale-110"
                aria-label="Next Doctor Slide"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          ) : (
            <div className="text-center py-12 bg-[#060e1a] rounded-3xl border border-slate-800 text-slate-400 text-xs">
              No doctors found matching filters.
            </div>
          )}

          {/* Interactive Pagination Dot Indicators */}
          {filteredDoctors.length > 0 && (
            <div className="flex items-center justify-center gap-2 pt-2">
              {filteredDoctors.map((doc, idx) => (
                <button
                  key={doc.id}
                  onClick={() => {
                    setSlideDirection(idx > carouselIndex ? 1 : -1);
                    setCarouselIndex(idx);
                  }}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === carouselIndex % filteredDoctors.length
                      ? 'w-8 bg-sky-400 shadow-md shadow-sky-400/50'
                      : 'w-2.5 bg-slate-800 hover:bg-slate-700'
                  }`}
                  aria-label={`Jump to Doctor Slide ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3D Grid View Mode (Standard Multi-card layout) */}
      {viewMode === 'grid' && (
        <LayoutGroup id="doctors-list-group">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredDoctors.map((doc) => {
              const dutyStatus = getDoctorDutyStatus(doc.id);
              return (
                <motion.div
                  key={doc.id}
                  layout
                  layoutId={doc.id}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: -20 }}
                  transition={{
                    layout: { type: 'spring', stiffness: 300, damping: 25 },
                    opacity: { duration: 0.25 },
                    scale: { duration: 0.25 }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View full profile and treatment list for ${doc.name}`}
                  onClick={() => setSelectedDoctorModal(doc)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedDoctorModal(doc);
                    }
                  }}
                  className="p-6 rounded-3xl bg-[#060e1a] border border-slate-800 hover:border-sky-500/50 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all space-y-4 flex flex-col justify-between group shadow-xl cursor-pointer hover:shadow-sky-500/10"
                >
                  <div className="space-y-4">
                    {/* Top Duty Status Badge */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wider block">
                        {doc.departmentName}
                      </span>
                      <div className={`px-2.5 py-1 rounded-full border text-[10px] font-bold flex items-center space-x-1.5 ${dutyStatus.badgeClass}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${dutyStatus.dotClass}`} />
                        <span>{dutyStatus.status}</span>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="relative shrink-0">
                        <img
                          src={doc.photoUrl}
                          alt={doc.name}
                          className="w-16 h-16 rounded-2xl object-cover border border-sky-500/30 group-hover:border-sky-400 transition-colors"
                        />
                        <div className="absolute -bottom-1 -right-1 p-1 rounded-full bg-emerald-500 text-slate-950 border border-slate-900" title="Available for OPD Consultation">
                          <ShieldCheck className="w-3 h-3" />
                        </div>
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-bold text-white truncate group-hover:text-sky-300 transition-colors">
                          {doc.name}
                        </h3>
                        <p className="text-[11px] text-slate-300 font-medium line-clamp-1">{doc.designation}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5 truncate">{doc.qualification}</p>
                      </div>
                    </div>

                  <div className="text-[11px] text-slate-300 space-y-1.5 bg-[#08172c] p-3.5 rounded-2xl border border-slate-800/80">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Clinical Experience:</span>
                      <span className="font-bold text-sky-300">{doc.experience}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">OPD Timings:</span>
                      <span className="text-slate-200">{doc.opdSchedule}</span>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-800 pt-1.5 text-emerald-400 font-semibold">
                      <span>★ {doc.rating} Rating</span>
                      <span>{doc.patientsTreated} Treated</span>
                    </div>
                  </div>

                  <div>
                    <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Key Clinical Focus & Procedures:
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {doc.expertise.slice(0, 3).map((exp, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[10px] text-sky-200">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center space-x-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedDoctorModal(doc);
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-bold text-xs border border-slate-800 transition-all flex items-center justify-center space-x-1"
                  >
                    <span>View Profile</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenAppointment(doc.departmentId, doc.id);
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-sky-500/10 hover:bg-gradient-to-r hover:from-sky-400 hover:to-teal-400 text-sky-400 hover:text-slate-950 font-bold text-xs border border-sky-500/30 transition-all flex items-center justify-center space-x-1.5 shadow-md"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book OPD</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        </motion.div>
      </LayoutGroup>
      )}

      {filteredDoctors.length === 0 && (
        <div className="text-center py-16 bg-[#060e1a] rounded-3xl border border-slate-800">
          <p className="text-slate-400 text-sm">
            No doctors found matching &quot;{searchTerm}&quot;. Try clearing search or selecting &quot;All Specialities&quot;.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedDeptFilter('all');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-sky-500/10 text-sky-400 font-bold text-xs border border-sky-500/30 hover:bg-sky-500 hover:text-slate-950 transition-all cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Detailed Doctor Modal */}
      <AnimatePresence>
        {selectedDoctorModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Modal Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDoctorModal(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Content Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className="relative w-full max-w-2xl bg-[#060e1a] border border-sky-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 z-10 my-auto text-white"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedDoctorModal(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Doctor Header Profile */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
                <img
                  src={selectedDoctorModal.photoUrl}
                  alt={selectedDoctorModal.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-sky-500/50 shadow-xl shrink-0"
                />

                <div className="space-y-1.5 text-center sm:text-left flex-1">
                  <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-[10px] font-bold uppercase">
                    <Building2 className="w-3 h-3" />
                    <span>{selectedDoctorModal.departmentName}</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                    {selectedDoctorModal.name}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-sky-300">
                    {selectedDoctorModal.designation}
                  </p>
                  <p className="text-xs text-slate-400">{selectedDoctorModal.qualification}</p>

                  <div className="pt-1 flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-slate-300">
                    <span className="flex items-center text-amber-400 font-bold">
                      <Star className="w-3.5 h-3.5 fill-current mr-1" />
                      {selectedDoctorModal.rating} Rating
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="text-emerald-400 font-semibold">
                      {selectedDoctorModal.patientsTreated} Patients Treated
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="text-sky-300 font-medium">
                      {selectedDoctorModal.experience} Exp
                    </span>
                  </div>
                </div>
              </div>

              {/* Doctor Biography */}
              <div className="space-y-2 bg-[#08172c] p-4 rounded-2xl border border-slate-800">
                <h4 className="text-xs font-bold text-sky-400 uppercase tracking-wider flex items-center space-x-2">
                  <UserCheck className="w-4 h-4 text-sky-400" />
                  <span>Clinical Profile & Background:</span>
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {selectedDoctorModal.bio}
                </p>
              </div>

              {/* Full Treatment & Expertise List */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-2">
                  <Stethoscope className="w-4 h-4 text-teal-400" />
                  <span>Sub-Specializations & Clinical Procedures:</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedDoctorModal.expertise.map((exp, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-sky-200 flex items-start space-x-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{exp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* OPD Schedule & Location */}
              <div className="p-4 rounded-2xl bg-sky-500/5 border border-sky-500/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-slate-400 font-semibold block">OPD Schedule Timings:</span>
                  <span className="text-white font-bold flex items-center justify-center sm:justify-start space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    <span>{selectedDoctorModal.opdSchedule}</span>
                  </span>
                </div>

                <div className="text-center sm:text-right">
                  <span className="text-slate-400 font-semibold block">Location:</span>
                  <span className="text-slate-200">Aditya Medicare Main OPD Tower, Guntur</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => {
                    const doc = selectedDoctorModal;
                    setSelectedDoctorModal(null);
                    onOpenAppointment(doc.departmentId, doc.id);
                  }}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/25 hover:scale-[1.02] transition-all cursor-pointer flex items-center justify-center space-x-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule OPD Consultation Slot</span>
                </button>

                <a
                  href={`https://wa.me/919100049445?text=Hello%20Aditya%20Medicare,%20I%20would%20like%20to%20book%20a%20consultation%20with%20${encodeURIComponent(selectedDoctorModal.name)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 font-bold text-xs border border-emerald-500/30 transition-all flex items-center justify-center space-x-2 shrink-0"
                >
                  <Phone className="w-4 h-4" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
