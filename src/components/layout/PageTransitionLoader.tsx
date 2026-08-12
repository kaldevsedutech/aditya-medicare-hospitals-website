import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PageTransitionLoaderProps {
  currentTab: string;
}

export const PageTransitionLoader: React.FC<PageTransitionLoaderProps> = ({ currentTab }) => {
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef<boolean>(true);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (!topCurtainRef.current || !bottomCurtainRef.current || !badgeRef.current) return;

    const tl = gsap.timeline();

    // Reset initial state
    gsap.set([topCurtainRef.current, bottomCurtainRef.current], {
      scaleY: 0,
      opacity: 1,
    });
    gsap.set(badgeRef.current, { opacity: 0, scale: 0.8 });

    // Curtain Swipe In -> Swap -> Curtain Swipe Out
    tl.to(topCurtainRef.current, {
      scaleY: 1,
      duration: 0.35,
      ease: 'power3.inOut',
      transformOrigin: 'top center',
    })
      .to(
        bottomCurtainRef.current,
        {
          scaleY: 1,
          duration: 0.35,
          ease: 'power3.inOut',
          transformOrigin: 'bottom center',
        },
        '<'
      )
      .to(badgeRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.2,
        ease: 'back.out(1.7)',
      })
      .to(badgeRef.current, {
        opacity: 0,
        scale: 1.1,
        duration: 0.2,
        delay: 0.1,
      })
      .to(topCurtainRef.current, {
        scaleY: 0,
        duration: 0.4,
        ease: 'power3.inOut',
        transformOrigin: 'top center',
      })
      .to(
        bottomCurtainRef.current,
        {
          scaleY: 0,
          duration: 0.4,
          ease: 'power3.inOut',
          transformOrigin: 'bottom center',
        },
        '<'
      );

    return () => {
      tl.kill();
    };
  }, [currentTab]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[120] overflow-hidden">
      {/* Top Half Curtain */}
      <div
        ref={topCurtainRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-[#030a16] via-[#071933] to-[#0a254a] border-b border-sky-400/40 shadow-2xl origin-top"
        style={{ transform: 'scaleY(0)' }}
      />

      {/* Bottom Half Curtain */}
      <div
        ref={bottomCurtainRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#030a16] via-[#071933] to-[#0a254a] border-t border-sky-400/40 shadow-2xl origin-bottom"
        style={{ transform: 'scaleY(0)' }}
      />

      {/* Center Medical Badge */}
      <div
        ref={badgeRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 rounded-2xl bg-[#060e1a]/95 border border-sky-400/60 shadow-2xl shadow-sky-500/30 flex items-center space-x-3 text-white pointer-events-none opacity-0"
      >
        <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-400 flex items-center justify-center text-sky-400 font-extrabold text-sm animate-pulse">
          🏥
        </div>
        <div>
          <span className="text-[10px] font-mono text-sky-400 uppercase tracking-widest block">ADITYA MEDICARE</span>
          <span className="text-xs font-bold text-white uppercase tracking-wider">{currentTab} View</span>
        </div>
      </div>
    </div>
  );
};
