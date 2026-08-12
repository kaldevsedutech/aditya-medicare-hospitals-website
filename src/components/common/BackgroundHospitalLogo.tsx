import React from 'react';
import { motion } from 'motion/react';

export const BackgroundHospitalLogo: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none flex items-center justify-center">
      {/* Primary Central Fixed Hospital Logo Image Watermark */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{
          opacity: [0.14, 0.22, 0.14],
          scale: [0.98, 1.02, 0.98],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'easeInOut',
        }}
        style={{
          maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 45%, rgba(0,0,0,0.2) 80%, rgba(0,0,0,0) 95%)',
          WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 45%, rgba(0,0,0,0.2) 80%, rgba(0,0,0,0) 95%)',
        }}
        className="relative w-[650px] h-[650px] sm:w-[850px] sm:h-[850px] md:w-[1000px] md:h-[1000px] lg:w-[1150px] lg:h-[1150px] mix-blend-screen transition-all"
      >
        <img
          src="/resources/hospital_logos_and_media/Aditya_Medicare_Hospital_Logo.png"
          alt="Aditya Medicare Hospital Fixed Background Watermark Logo"
          className="w-full h-full object-contain filter contrast-125 brightness-125 drop-shadow-[0_0_90px_rgba(0,240,255,0.45)]"
        />

        {/* Ambient Glowing Aura Ring around Logo */}
        <div className="absolute inset-8 rounded-full border-2 border-sky-400/25 animate-ping opacity-30" />
      </motion.div>

      {/* Secondary Top-Right Floating Watermark Emblem */}
      <div className="absolute -top-24 -right-24 w-80 h-80 sm:w-[420px] sm:h-[420px] mix-blend-screen opacity-[0.12] pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 140, repeat: Infinity, ease: 'linear' }}
          className="w-full h-full"
        >
          <img
            src="/resources/hospital_logos_and_media/Aditya_Medicare_Hospital_Logo.png"
            alt="Watermark Accent"
            className="w-full h-full object-contain filter contrast-125 brightness-125"
          />
        </motion.div>
      </div>

      {/* Secondary Bottom-Left Floating Watermark Emblem */}
      <div className="absolute -bottom-28 -left-28 w-96 h-96 sm:w-[480px] sm:h-[480px] mix-blend-screen opacity-[0.10] pointer-events-none">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 160, repeat: Infinity, ease: 'linear' }}
          className="w-full h-full"
        >
          <img
            src="/resources/hospital_logos_and_media/Aditya_Medicare_Hospital_Logo.png"
            alt="Watermark Accent"
            className="w-full h-full object-contain filter contrast-125 brightness-125"
          />
        </motion.div>
      </div>
    </div>
  );
};
