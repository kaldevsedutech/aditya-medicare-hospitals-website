import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HOSPITAL_INFO } from '../../data/hospitalData';
import { Building, Sparkles, ChevronLeft, ChevronRight, Eye, ShieldCheck, Zap, Activity } from 'lucide-react';
import { TiltCard3D, ParallaxLayer3D } from '../ui/TiltCard3D';

interface FacilityImage {
  id: string;
  title: string;
  sub: string;
  url: string;
  badge: string;
}

const FACILITY_IMAGES: FacilityImage[] = [
  {
    id: 'facade',
    title: 'Aditya Medicare Main Campus',
    sub: '100-Bed Super-Speciality Hospital in Guntur',
    url: HOSPITAL_INFO.hospitalImageUrl,
    badge: '3D TERTIARY CAMPUS',
  },
  {
    id: 'mri',
    title: '128-Slice High-Speed CT & 3T MRI Suite',
    sub: 'Ultra-HD Diagnostic Radiology & Cardiac Angiography',
    url: '/resources/hospital_logos_and_media/128_Slice_CT_Scan.png',
    badge: '128-SLICE CT SCAN',
  },
  {
    id: 'robotic',
    title: 'MISSO 3D Robotic Surgery OT',
    sub: 'Sub-Millimeter Joint Replacement Precision',
    url: '/resources/hospital_logos_and_media/MISSO_Robotic_Knee_Surgery.jpg',
    badge: 'ROBOTIC SURGERY OT',
  },
  {
    id: 'icu',
    title: 'Level-III Trauma & Emergency ICU',
    sub: 'Sub-15 Minute Emergency Response Protocol',
    url: '/resources/hospital_logos_and_media/100_Bed_Intensive_Care_Unit_ICU.png',
    badge: '24/7 TRAUMA ICU',
  },
  {
    id: 'cathlab',
    title: 'Flat-Panel Digital Cath Lab Suite',
    sub: 'Primary Angioplasty & Emergency Cardiac Care',
    url: '/resources/hospital_logos_and_media/Flat_Panel_Cath_Lab.png',
    badge: 'CARDIOLOGY LAB',
  },
  {
    id: 'unit2',
    title: 'Unit-2 Highway Extension Wing',
    sub: 'Budampadu NH-16 Highway Junction Campus',
    url: HOSPITAL_INFO.hospitalFacadeUrl,
    badge: 'UNIT-2 HIGHWAY CAMPUS',
  },
];

interface HospitalFacility3DGridProps {
  className?: string;
}

export const HospitalFacility3DGrid: React.FC<HospitalFacility3DGridProps> = ({
  className = '',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % FACILITY_IMAGES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % FACILITY_IMAGES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + FACILITY_IMAGES.length) % FACILITY_IMAGES.length);
  };

  const currentFacility = FACILITY_IMAGES[currentIndex];

  return (
    <TiltCard3D maxTilt={10} depth={20} className={`w-full h-full ${className}`}>
      <div className="relative w-full h-full rounded-2xl bg-slate-950 border border-sky-500/40 overflow-hidden shadow-2xl flex flex-col justify-between group">
        {/* Background Image Carousel with Framer Motion AnimatePresence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentFacility.id}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={currentFacility.url}
              alt={currentFacility.title}
              className="w-full h-full object-cover brightness-[0.55] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Top Header Badge & Navigation Controls */}
        <ParallaxLayer3D depth={25} className="relative z-10 p-3.5 flex items-center justify-between">
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-slate-950/80 border border-sky-400/40 backdrop-blur-md text-[10px] font-mono font-bold text-sky-300 shadow-lg">
            <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
            <span>{currentFacility.badge}</span>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={handlePrev}
              className="p-1 rounded-lg bg-slate-950/80 hover:bg-slate-800 text-white border border-slate-700 transition-colors cursor-pointer"
              title="Previous Facility Image"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleNext}
              className="p-1 rounded-lg bg-slate-950/80 hover:bg-slate-800 text-white border border-slate-700 transition-colors cursor-pointer"
              title="Next Facility Image"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </ParallaxLayer3D>

        {/* Bottom Text Content & Carousel Indicators */}
        <ParallaxLayer3D depth={35} className="relative z-10 p-3.5 space-y-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentFacility.id}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h4 className="text-xs sm:text-sm font-extrabold text-white line-clamp-1 drop-shadow-md">
                {currentFacility.title}
              </h4>
              <p className="text-[10px] text-slate-300 line-clamp-1">
                {currentFacility.sub}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Slide Indicators */}
          <div className="flex items-center space-x-1 pt-1">
            {FACILITY_IMAGES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1 rounded-full transition-all cursor-pointer ${
                  currentIndex === idx ? 'w-5 bg-sky-400' : 'w-1.5 bg-slate-600/60'
                }`}
              />
            ))}
          </div>
        </ParallaxLayer3D>
      </div>
    </TiltCard3D>
  );
};
