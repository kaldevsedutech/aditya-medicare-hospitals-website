import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface AnimatedStatCardProps {
  number: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
  sublabel: string;
  icon?: React.ReactNode;
}

export const AnimatedStatCard: React.FC<AnimatedStatCardProps> = ({
  number,
  suffix = '',
  prefix = '',
  decimals = 0,
  label,
  sublabel,
  icon,
}) => {
  const numberRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obj = { val: 0 };
    const numEl = numberRef.current;
    if (!numEl) return;

    const ctx = gsap.context(() => {
      // Counter animation
      gsap.to(obj, {
        val: number,
        duration: 2.2,
        ease: 'power2.out',
        onUpdate: () => {
          if (numEl) {
            numEl.textContent = `${prefix}${obj.val.toFixed(decimals)}${suffix}`;
          }
        },
      });
    }, cardRef);

    return () => ctx.revert();
  }, [number, suffix, prefix, decimals]);

  // Organic GSAP hover distortion handler
  const handleMouseEnter = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      scale: 1.03,
      borderRadius: '28px 18px 32px 18px',
      borderColor: 'rgba(56, 189, 248, 0.6)',
      boxShadow: '0 20px 40px -15px rgba(14, 165, 233, 0.3)',
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      scale: 1,
      borderRadius: '24px',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.4)',
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="glass-panel p-6 rounded-3xl bg-[#060e1a]/80 backdrop-blur-xl border border-slate-800 text-white space-y-3 cursor-pointer transition-colors"
      style={{ borderRadius: '24px' }}
    >
      <div className="flex items-center justify-between">
        <span ref={numberRef} className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400">
          {prefix}0{suffix}
        </span>
        {icon && <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/30 text-sky-400">{icon}</div>}
      </div>

      <div>
        <h4 className="text-sm font-bold text-slate-100">{label}</h4>
        <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{sublabel}</p>
      </div>
    </div>
  );
};
