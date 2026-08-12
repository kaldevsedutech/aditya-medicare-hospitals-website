import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface MagneticOptions {
  strength?: number;
  scale?: number;
  glowColor?: string;
  enableGlow?: boolean;
}

export function useGSAPMagnetic<T extends HTMLElement = HTMLButtonElement>(options: MagneticOptions | number = {}) {
  const ref = useRef<T>(null);

  const opts = typeof options === 'number' ? { strength: options } : options;
  const {
    strength = 0.35,
    scale = 1.07,
    glowColor = 'rgba(56, 189, 248, 0.85)',
    enableGlow = true,
  } = opts;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;

      gsap.to(el, {
        x: deltaX,
        y: deltaY,
        scale: scale,
        boxShadow: enableGlow
          ? `0 0 30px ${glowColor}, 0 0 15px rgba(14, 165, 233, 0.5)`
          : '0 10px 25px -5px rgba(14, 165, 233, 0.3)',
        borderColor: enableGlow ? 'rgba(56, 189, 248, 0.9)' : undefined,
        duration: 0.25,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        scale: 1,
        boxShadow: '0 10px 25px -5px rgba(14, 165, 233, 0.2)',
        duration: 0.5,
        ease: 'elastic.out(1, 0.4)',
      });
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength, scale, glowColor, enableGlow]);

  return ref;
}

