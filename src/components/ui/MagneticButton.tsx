import React from 'react';
import { useGSAPMagnetic } from '../../hooks/useGSAPMagnetic';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  strength = 0.35,
  onClick,
  ...props
}) => {
  const buttonRef = useGSAPMagnetic<HTMLButtonElement>(strength);

  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center transition-shadow duration-300 hover:shadow-sky-500/30 hover:shadow-xl cursor-pointer ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
