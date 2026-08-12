import React from 'react';
import { motion } from 'motion/react';

export interface ClinicalDeptItem {
  name: string;
  gifUrl: string;
  fallbackGifUrl?: string;
  deptId: string;
}

const CLINICAL_DEPTS: ClinicalDeptItem[] = [
  // Row 1
  { name: 'Cardiology', gifUrl: '/resources/gifs/CARDIOLOGY.gif', fallbackGifUrl: '/resources/gifs/heart beat line gif.gif', deptId: 'cardiology' },
  { name: 'Cardiothoracic', gifUrl: '/resources/gifs/CARDIOTHORACIC.gif', deptId: 'cardiology' },
  { name: 'Neurosurgery', gifUrl: '/resources/gifs/NEUROSURGERY.gif', deptId: 'neurology' },
  { name: 'Neurology', gifUrl: '/resources/gifs/NEUROLOGY.gif', fallbackGifUrl: '/resources/gifs/brain.gif', deptId: 'neurology' },
  { name: 'Nephrology', gifUrl: '/resources/gifs/NEPHROLOGY.gif', deptId: 'urology' },
  // Row 2
  { name: 'Urology', gifUrl: '/resources/gifs/Integrateddepartments.gif', deptId: 'urology' },
  { name: 'Gastroenterology', gifUrl: '/resources/gifs/gastology.gif', deptId: 'gastroenterology' },
  { name: 'Surgical Gastro', gifUrl: '/resources/gifs/gastology.gif', deptId: 'gastroenterology' },
  { name: 'General Medicine', gifUrl: '/resources/gifs/generalmedicane.gif', deptId: 'general_medicine' },
  // Row 3
  { name: 'Pulmonology', gifUrl: '/resources/gifs/pulumology.gif', deptId: 'pulmonology' },
  { name: 'Pediatrics', gifUrl: '/resources/gifs/PEDIATRICS.gif', deptId: 'pediatrics' },
  { name: 'Neonatology', gifUrl: '/resources/gifs/NEONATOLOGY.gif', deptId: 'pediatrics' },
  { name: 'Orthopedics', gifUrl: '/resources/gifs/ORTHOPEDICS.gif', deptId: 'orthopedics' },
  { name: 'Mother & Child', gifUrl: '/resources/gifs/babygif.gif', deptId: 'mother_&_child' },
];

export const ClinicalServicesGIFGrid: React.FC<{
  onSelectDept?: (deptId: string) => void;
}> = ({ onSelectDept }) => {
  return (
    <div className="w-full bg-[#030c1a] py-16 px-4 sm:px-6 relative overflow-hidden border-t border-b border-sky-500/20">
      {/* Ambient Radial Gradient Background */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-600/10 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/40 text-sky-400 text-xs font-mono font-bold uppercase tracking-widest">
            🏥 CLINICAL DEPARTMENTS
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Explore Our Clinical Care Wings
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Delivering full-spectrum tertiary healthcare consultations and critical services 24/7.
          </p>
        </div>

        {/* 15-Department Interactive GIF Layout Grid with Center Circle */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 items-center">
          {CLINICAL_DEPTS.slice(0, 7).map((dept, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -4 }}
              onClick={() => onSelectDept && onSelectDept(dept.deptId)}
              className="group p-4 rounded-2xl bg-[#061428]/90 border border-sky-500/30 hover:border-sky-400 shadow-xl hover:shadow-sky-500/20 transition-all cursor-pointer flex flex-col items-center text-center space-y-3"
            >
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-sky-400/60 shadow-lg group-hover:border-sky-300 transition-colors">
                <img
                  src={dept.gifUrl}
                  alt={dept.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    if (dept.fallbackGifUrl) {
                      (e.target as HTMLImageElement).src = dept.fallbackGifUrl;
                    }
                  }}
                />
              </div>
              <span className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                {dept.name}
              </span>
            </motion.div>
          ))}

          {/* Central Highlighted Glowing Circle */}
          <motion.div
            whileHover={{ scale: 1.06 }}
            className="col-span-2 sm:col-span-3 lg:col-span-1 p-6 rounded-full bg-gradient-to-b from-[#072142] to-[#041226] border-2 border-sky-400 shadow-[0_0_40px_rgba(0,240,255,0.4)] flex flex-col items-center justify-center text-center space-y-2 cursor-pointer my-4 lg:my-0"
          >
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-sky-300 shadow-md">
              <img
                src="/resources/gifs/ClinicalServices.gif"
                alt="Clinical Services"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-base font-black text-white tracking-wide">Clinical Services</h3>
            <p className="text-[11px] text-sky-200 font-semibold leading-tight max-w-[140px]">
              Integrated departments with 24/7 care wings
            </p>
          </motion.div>

          {CLINICAL_DEPTS.slice(7).map((dept, index) => (
            <motion.div
              key={index + 7}
              whileHover={{ scale: 1.05, y: -4 }}
              onClick={() => onSelectDept && onSelectDept(dept.deptId)}
              className="group p-4 rounded-2xl bg-[#061428]/90 border border-sky-500/30 hover:border-sky-400 shadow-xl hover:shadow-sky-500/20 transition-all cursor-pointer flex flex-col items-center text-center space-y-3"
            >
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-sky-400/60 shadow-lg group-hover:border-sky-300 transition-colors">
                <img
                  src={dept.gifUrl}
                  alt={dept.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    if (dept.fallbackGifUrl) {
                      (e.target as HTMLImageElement).src = dept.fallbackGifUrl;
                    }
                  }}
                />
              </div>
              <span className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                {dept.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
