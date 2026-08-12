import React, { useEffect } from 'react';
import gsap from 'gsap';

export const GlobalMagneticButtons: React.FC = () => {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Find closest primary button or CTA button
      const target = (e.target as HTMLElement)?.closest(
        'button, a.btn-primary, [role="button"]'
      ) as HTMLElement | null;

      if (!target) return;

      // Check if it's a primary CTA or interactive button
      const rect = target.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) * 0.35;
      const deltaY = (e.clientY - centerY) * 0.35;

      gsap.to(target, {
        x: deltaX,
        y: deltaY,
        scale: 1.06,
        boxShadow: '0 0 30px rgba(56, 189, 248, 0.85), 0 0 15px rgba(14, 165, 233, 0.5)',
        duration: 0.25,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const handleMouseLeave = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest(
        'button, a.btn-primary, [role="button"]'
      ) as HTMLElement | null;

      if (!target) return;

      gsap.to(target, {
        x: 0,
        y: 0,
        scale: 1,
        boxShadow: '0 10px 25px -5px rgba(14, 165, 233, 0.2)',
        duration: 0.5,
        ease: 'elastic.out(1, 0.4)',
        overwrite: 'auto',
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave, true);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave, true);
    };
  }, []);

  return null;
};
