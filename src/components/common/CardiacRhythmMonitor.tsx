import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Activity, Heart, ShieldCheck, Zap, Radio } from 'lucide-react';

export const CardiacRhythmMonitor: React.FC<{
  compact?: boolean;
}> = ({ compact = false }) => {
  const [bpm, setBpm] = useState<number>(75);
  const pathRef = useRef<SVGPathElement>(null);
  const scanLineRef = useRef<HTMLDivElement>(null);

  // Simulated live subtle heart rate fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setBpm(Math.floor(72 + Math.random() * 6));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // GSAP ECG Sweep animation
  useEffect(() => {
    if (!scanLineRef.current || !pathRef.current) return;

    const ctx = gsap.context(() => {
      // Animate scan line beam sweeping across cardiac canvas
      gsap.fromTo(
        scanLineRef.current,
        { left: '0%' },
        {
          left: '100%',
          duration: 2.2,
          repeat: -1,
          ease: 'none',
        }
      );

      // Animate stroke dash offset for ECG rhythm path
      const pathLength = pathRef.current?.getTotalLength() || 1000;
      gsap.set(pathRef.current, { strokeDasharray: pathLength, strokeDashoffset: pathLength });

      gsap.to(pathRef.current, {
        strokeDashoffset: 0,
        duration: 2.2,
        repeat: -1,
        ease: 'none',
      });
    });

    return () => ctx.revert();
  }, []);

  // Responsive ECG Wave SVG path (P wave -> QRS complex -> T wave)
  const ecgPath =
    'M 0 50 L 60 50 L 70 42 L 80 50 L 95 50 L 105 10 L 115 85 L 125 35 L 135 50 L 160 50 L 175 38 L 190 50 L 260 50 L 270 42 L 280 50 L 295 50 L 305 10 L 315 85 L 325 35 L 335 50 L 360 50 L 375 38 L 390 50 L 460 50 L 470 42 L 480 50 L 495 50 L 505 10 L 515 85 L 525 35 L 535 50 L 600 50';

  return (
    <div
      className={`w-full glass-panel rounded-3xl bg-gradient-to-br from-[#051120] via-[#07182e] to-[#030d1a] border border-sky-500/30 text-white shadow-2xl relative overflow-hidden space-y-4 ${
        compact ? 'p-4' : 'p-6 sm:p-8 my-6'
      }`}
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0284c712_1px,transparent_1px),linear-gradient(to_bottom,#0284c712_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

      {/* Header Vitals Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 relative z-10 border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-xl bg-sky-500/15 border border-sky-400/40 flex items-center justify-center text-sky-400">
            <Heart className="w-4 h-4 text-red-500 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-sky-400 uppercase tracking-widest block">
              CARDIAC TELEMETRY • CATH LAB LINK
            </span>
            <h4 className="text-sm font-extrabold text-white">Real-Time ECG Rhythm Monitor</h4>
          </div>
        </div>

        {/* Dynamic Vitals Stats */}
        <div className="flex items-center space-x-4 font-mono text-xs">
          <div className="flex items-center space-x-1.5 bg-[#030b17] px-3 py-1.5 rounded-xl border border-slate-800">
            <Heart className="w-3.5 h-3.5 text-red-500 animate-ping" />
            <span className="text-slate-400">HR:</span>
            <span className="text-emerald-400 font-black text-sm">{bpm} BPM</span>
          </div>

          <div className="hidden sm:flex items-center space-x-1.5 bg-[#030b17] px-3 py-1.5 rounded-xl border border-slate-800">
            <Zap className="w-3.5 h-3.5 text-sky-400" />
            <span className="text-slate-400">SpO2:</span>
            <span className="text-sky-300 font-bold">99%</span>
          </div>

          <div className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold">
            NORMAL SINUS RHYTHM
          </div>
        </div>
      </div>

      {/* ECG SVG Rhythm Canvas with GSAP Scan Line */}
      <div className="relative w-full h-24 sm:h-28 bg-[#020813] rounded-2xl border border-slate-800 overflow-hidden flex items-center">
        {/* Sweeping Laser Beam Line */}
        <div
          ref={scanLineRef}
          className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-sky-400 via-emerald-400 to-transparent shadow-[0_0_15px_#38bdf8] z-20 pointer-events-none"
        />

        {/* Background Ghost Path */}
        <svg viewBox="0 0 600 100" preserveAspectRatio="none" className="w-full h-full absolute inset-0 opacity-20">
          <path d={ecgPath} fill="none" stroke="#0284c7" strokeWidth="2" />
        </svg>

        {/* GSAP Animated ECG Stroke Path */}
        <svg viewBox="0 0 600 100" preserveAspectRatio="none" className="w-full h-full relative z-10 drop-shadow-[0_0_10px_#38bdf8]">
          <path
            ref={pathRef}
            d={ecgPath}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};
