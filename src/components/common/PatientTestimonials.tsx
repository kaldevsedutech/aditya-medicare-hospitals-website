import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Play, Pause, Quote, UserCheck, MapPin } from 'lucide-react';
import { TESTIMONIALS } from '../../data/hospitalData';

export const PatientTestimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const currentTestimonial = TESTIMONIALS[currentIndex];

  return (
    <div className="w-full glass-panel p-6 md:p-10 rounded-3xl bg-gradient-to-br from-[#0a182e] via-[#071326] to-[#040c1a] border border-sky-500/30 text-white space-y-6 shadow-2xl relative overflow-hidden">
      {/* Top Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-widest">
            PATIENT RECOVERY STORIES
          </span>
          <h3 className="text-xl md:text-2xl font-extrabold text-white mt-0.5">
            Real Words from Healed Patients
          </h3>
        </div>

        {/* Carousel Control Buttons */}
        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sky-400 cursor-pointer transition-all"
            title={isPlaying ? 'Pause Auto-Play' : 'Start Auto-Play'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <button
            onClick={handlePrev}
            className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white cursor-pointer transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={handleNext}
            className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white cursor-pointer transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Animated Carousel Slide */}
      <div className="relative min-h-[200px] flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTestimonial.id}
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          >
            {/* Left Patient Profile Info */}
            <div className="md:col-span-4 space-y-3 bg-[#040b17] p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400 to-teal-400 text-slate-950 font-black text-lg flex items-center justify-center shadow-lg shadow-sky-500/20">
                  {currentTestimonial.patientName.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{currentTestimonial.patientName}</h4>
                  <div className="flex items-center space-x-1 text-[11px] text-slate-400">
                    <MapPin className="w-3 h-3 text-sky-400" />
                    <span>{currentTestimonial.location}</span>
                  </div>
                </div>
              </div>

              {/* Star Rating */}
              <div className="flex items-center space-x-1 pt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
                <span className="text-xs font-bold text-amber-300 ml-1">5.0 Verified</span>
              </div>

              <div className="text-[11px] text-slate-300 space-y-1 pt-2 border-t border-slate-800/80">
                <div>
                  <span className="text-slate-400">Treatment:</span>{' '}
                  <span className="text-sky-300 font-bold">{currentTestimonial.treatment}</span>
                </div>
                <div>
                  <span className="text-slate-400">Surgeon:</span>{' '}
                  <span className="text-emerald-400 font-semibold">{currentTestimonial.doctorName}</span>
                </div>
              </div>
            </div>

            {/* Right Story Quote */}
            <div className="md:col-span-8 space-y-3 relative">
              <Quote className="w-10 h-10 text-sky-500/20 absolute -top-4 -left-2 pointer-events-none" />
              <p className="text-xs md:text-sm text-slate-200 leading-relaxed italic relative z-10 pl-4 border-l-2 border-sky-400">
                "{currentTestimonial.story}"
              </p>

              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2">
                <span className="flex items-center space-x-1 text-emerald-400 font-medium">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Verified Patient Outcome</span>
                </span>
                <span className="font-mono">{currentTestimonial.date}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination Dot Indicator Bar */}
      <div className="flex items-center justify-center space-x-2 pt-2">
        {TESTIMONIALS.map((t, idx) => (
          <button
            key={t.id}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              currentIndex === idx
                ? 'w-8 bg-gradient-to-r from-sky-400 to-teal-400 shadow-sm shadow-sky-500/50'
                : 'w-2 bg-slate-800 hover:bg-slate-700'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
