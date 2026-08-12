import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { Calendar } from 'lucide-react';

interface MagneticBookingButtonProps {
  onClick: () => void;
  children?: React.ReactNode;
  className?: string;
  label?: string;
}

export const MagneticBookingButton: React.FC<MagneticBookingButtonProps> = ({
  onClick,
  children,
  className = '',
  label = 'Book OPD Appointment',
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  // 1. Magnetic Hover with Overshoot Elastic Spring Snap Back
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = buttonRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * 0.42;
    const deltaY = (e.clientY - centerY) * 0.42;

    gsap.to(el, {
      x: deltaX,
      y: deltaY,
      scale: 1.08,
      boxShadow: '0 0 35px rgba(56, 189, 248, 0.9), 0 0 20px rgba(14, 165, 233, 0.6)',
      duration: 0.2,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    const el = buttonRef.current;
    if (!el) return;

    // Snaps back with a spring elasticity overshoot
    gsap.to(el, {
      x: 0,
      y: 0,
      scale: 1,
      boxShadow: '0 10px 25px -5px rgba(14, 165, 233, 0.3)',
      duration: 0.75,
      ease: 'elastic.out(1.2, 0.3)', // Magnetic-elastic spring overshoot
    });
  };

  // 2. Liquid-Ripple Expansion Effect on Click
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = buttonRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newRipple = { id: Date.now(), x, y };
    setRipples((prev) => [...prev, newRipple]);

    // Remove ripple after expansion animation completes
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 800);

    onClick();
  };

  return (
    <button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className={`relative overflow-hidden px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sky-400 via-sky-500 to-teal-400 hover:from-sky-300 hover:to-teal-300 text-slate-950 font-extrabold text-xs md:text-sm shadow-xl shadow-sky-500/30 transition-all flex items-center space-x-2 cursor-pointer border border-sky-300/50 group select-none ${className}`}
    >
      {/* Liquid Ripple Expansion Canvas Layers */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-white/60 pointer-events-none animate-[ripple_0.8s_cubic-bezier(0,0,0.2,1)_forwards]"
          style={{
            left: `${ripple.x}px`,
            top: `${ripple.y}px`,
            width: '20px',
            height: '20px',
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}

      <Calendar className="w-4 h-4 text-slate-950 transition-transform duration-300 group-hover:rotate-12" />
      <span className="relative z-10 tracking-wide">{children || label}</span>
    </button>
  );
};
