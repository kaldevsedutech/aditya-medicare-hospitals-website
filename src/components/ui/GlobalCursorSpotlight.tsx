import React, { useEffect, useState } from 'react';

export const GlobalCursorSpotlight: React.FC = () => {
  const [position, setPosition] = useState({ x: -1000, y: -1000 });
  const [isHoveredOverGlass, setIsHoveredOverGlass] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Detect if cursor is hovering over a glass panel or interactive card
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.closest('.glass-panel') ||
          target.closest('.rounded-3xl') ||
          target.closest('.rounded-2xl') ||
          target.closest('button') ||
          target.closest('a'))
      ) {
        setIsHoveredOverGlass(true);
      } else {
        setIsHoveredOverGlass(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* 1. Primary Global Spotlight Radial Glow */}
      <div
        className="fixed inset-0 pointer-events-none z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(650px circle at ${position.x}px ${position.y}px, rgba(56, 189, 248, ${
            isHoveredOverGlass ? '0.12' : '0.06'
          }), rgba(14, 165, 233, 0.02) 40%, transparent 80%)`,
        }}
      />
    </>
  );
};
