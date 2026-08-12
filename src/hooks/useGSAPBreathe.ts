import { useEffect } from 'react';
import gsap from 'gsap';

export function useGSAPBreathe(idleThresholdMs: number = 2000) {
  useEffect(() => {
    let idleTimer: NodeJS.Timeout | null = null;
    let breatheTween: gsap.core.Tween | null = null;

    const startBreathe = () => {
      const panels = document.querySelectorAll('.glass-panel, [data-breathe="true"]');
      if (panels.length === 0) return;

      breatheTween = gsap.to(panels, {
        scale: 1.008,
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        stagger: {
          each: 0.15,
          from: 'random',
        },
      });
    };

    const resetBreathe = () => {
      if (breatheTween) {
        breatheTween.kill();
        breatheTween = null;
        // Smoothly return scale back to 1
        gsap.to('.glass-panel, [data-breathe="true"]', {
          scale: 1,
          duration: 0.5,
          ease: 'power2.out',
        });
      }

      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(startBreathe, idleThresholdMs);
    };

    // User activity listeners
    window.addEventListener('mousemove', resetBreathe, { passive: true });
    window.addEventListener('scroll', resetBreathe, { passive: true });
    window.addEventListener('keydown', resetBreathe, { passive: true });
    window.addEventListener('click', resetBreathe, { passive: true });

    // Initial timer
    idleTimer = setTimeout(startBreathe, idleThresholdMs);

    return () => {
      if (idleTimer) clearTimeout(idleTimer);
      if (breatheTween) breatheTween.kill();
      window.removeEventListener('mousemove', resetBreathe);
      window.removeEventListener('scroll', resetBreathe);
      window.removeEventListener('keydown', resetBreathe);
      window.removeEventListener('click', resetBreathe);
    };
  }, [idleThresholdMs]);
}
