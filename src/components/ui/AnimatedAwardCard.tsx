import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Award, ShieldCheck, Sparkles, CheckCircle2, Medal } from 'lucide-react';

interface AnimatedAwardCardProps {
  title: string;
  desc: string;
  category?: string;
  year?: string;
  icon?: React.ReactNode;
}

export const AnimatedAwardCard: React.FC<AnimatedAwardCardProps> = ({
  title,
  desc,
  category = 'Official Accreditation',
  year = '2026',
  icon,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion Values for 3D Tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth Springs for Tilt
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  // Transform coordinates to 3D Rotation Angles (-15deg to +15deg)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['14deg', '-14deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-14deg', '14deg']);

  // Dynamic metallic reflection sheen coordinates
  const sheenX = useTransform(mouseXSpring, [-0.5, 0.5], ['0%', '100%']);
  const sheenY = useTransform(mouseYSpring, [-0.5, 0.5], ['0%', '100%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-[#0a1628] via-[#081222] to-[#040a14] border border-amber-500/30 shadow-2xl shadow-amber-500/10 transition-all duration-200 cursor-pointer group overflow-hidden"
    >
      {/* Dynamic Gold & Cyan Metallic Reflection Shader / Gradient Sheen Overlay */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(400px circle at ${sheenX} ${sheenY}, rgba(245, 158, 11, 0.25), rgba(56, 189, 248, 0.15) 40%, transparent 80%)`,
        }}
      />

      {/* Gold Edge Highlight Glow */}
      <div className="absolute inset-0 rounded-3xl border border-amber-400/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20" />

      {/* Card Body Content with 3D Depth Push */}
      <div
        className="relative z-30 space-y-4"
        style={{ transform: 'translateZ(25px)' }}
      >
        <div className="flex items-center justify-between">
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-500/20 via-amber-400/10 to-sky-500/10 border border-amber-400/40 text-amber-300 shadow-inner group-hover:scale-110 transition-transform duration-300">
            {icon || <Medal className="w-7 h-7 text-amber-400" />}
          </div>
          <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-[10px] font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
            <span>{category} • {year}</span>
          </div>
        </div>

        <div>
          <h3 className="text-lg sm:text-xl font-extrabold text-white group-hover:text-amber-200 transition-colors tracking-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            {desc}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
          <span className="flex items-center text-emerald-400 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" /> Verified Gold Standard
          </span>
          <span className="text-[10px] text-slate-400 font-mono group-hover:text-amber-300 transition-colors">
            Aditya Medicare
          </span>
        </div>
      </div>
    </motion.div>
  );
};
