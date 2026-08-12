import React from 'react';

export type MedicalIconType =
  | 'orthopedics'
  | 'cardiology'
  | 'gastroenterology'
  | 'urology'
  | 'neurology'
  | 'pulmonology'
  | 'pediatrics'
  | 'mother_child'
  | 'emergency'
  | 'general';

interface MedicalIconSystemProps {
  type: MedicalIconType | string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const MedicalIconSystem: React.FC<MedicalIconSystemProps> = ({
  type,
  className = '',
  size = 'md',
}) => {
  const sizeMap = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  };

  const dimClass = sizeMap[size] || 'w-10 h-10';

  switch (type.toLowerCase()) {
    case 'cardiology':
      return (
        <svg
          className={`${dimClass} ${className} transition-transform duration-300 hover:scale-110`}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="cardioGlow" x1="0" y1="0" x2="64" y2="64">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="50%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#881337" />
            </linearGradient>
            <linearGradient id="cardioPulse" x1="0" y1="0" x2="64" y2="0">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>
          {/* Heart Base Frame */}
          <path
            d="M32 56S8 38 8 22c0-7.7 6.3-14 14-14 4.8 0 9.1 2.4 11.8 6.2C36.5 10.4 40.8 8 45.6 8 53.3 8 59.6 14.3 59.6 22 59.6 38 32 56 32 56z"
            fill="url(#cardioGlow)"
            stroke="#fb7185"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* ECG Arterial Pulse Path */}
          <path
            d="M12 28h10l3-8 5 16 4-12 3 6h15"
            stroke="url(#cardioPulse)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Vascular Coronary Sparkle */}
          <circle cx="46" cy="18" r="3" fill="#38bdf8" className="animate-ping" />
        </svg>
      );

    case 'orthopedics':
      return (
        <svg
          className={`${dimClass} ${className} transition-transform duration-300 hover:scale-110`}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="orthoGlow" x1="0" y1="0" x2="64" y2="64">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <linearGradient id="jointRing" x1="0" y1="0" x2="64" y2="64">
              <stop offset="0%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>
          {/* Femur / Bone Joint Axis */}
          <path
            d="M22 12c-3 0-5 2-5 4s2 4 4 4c1 0 2 1 2 2v20c0 1-1 2-2 2-2 0-4 2-4 4s2 4 5 4 4-2 4-4v-2c0-1 1-2 2-2h8c1 0 2 1 2 2v2c0 2 2 4 4 4s5-2 5-4-2-4-4-4c-1 0-2-1-2-2V22c0-1 1-2 2-2 2 0 4-2 4-4s-2-4-5-4-4 2-4 4v2c0 1-1 2-2 2h-8c-1 0-2-1-2-2v-2c0-2-2-4-4-4z"
            fill="url(#orthoGlow)"
            stroke="#7dd3fc"
            strokeWidth="2"
          />
          {/* MISSO Robotic Sub-Millimeter Alignment Ring */}
          <circle cx="32" cy="32" r="16" stroke="url(#jointRing)" strokeWidth="3" strokeDasharray="4 4" className="animate-spin" />
          <circle cx="32" cy="32" r="4" fill="#38bdf8" />
        </svg>
      );

    case 'gastroenterology':
      return (
        <svg
          className={`${dimClass} ${className} transition-transform duration-300 hover:scale-110`}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="gastroGrad" x1="0" y1="0" x2="64" y2="64">
              <stop offset="0%" stopColor="#fb923c" />
              <stop offset="100%" stopColor="#ea580c" />
            </linearGradient>
          </defs>
          {/* Digestive Stomach Tract Contour */}
          <path
            d="M28 10c0 4 4 8 4 12v4c0 8-6 14-14 14S8 32 8 24s6-10 12-10h4V10z"
            fill="url(#gastroGrad)"
            stroke="#fdba74"
            strokeWidth="2"
          />
          <path
            d="M28 26c8 0 16 6 16 16 0 8-6 14-14 14-6 0-10-4-10-8v-6"
            stroke="#fdba74"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Laparoscopic Camera Optics Sparkle */}
          <circle cx="44" cy="42" r="6" fill="#38bdf8" opacity="0.8" />
          <circle cx="44" cy="42" r="2" fill="#ffffff" />
        </svg>
      );

    case 'urology':
      return (
        <svg
          className={`${dimClass} ${className} transition-transform duration-300 hover:scale-110`}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="uroGrad" x1="0" y1="0" x2="64" y2="64">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#7e22ce" />
            </linearGradient>
          </defs>
          {/* Kidney Anatomical Contour */}
          <path
            d="M20 12c-8 0-12 8-12 18s4 22 16 22 18-8 18-20c0-6-3-10-8-10s-7 4-10 4-4-4-4-14z"
            fill="url(#uroGrad)"
            stroke="#c084fc"
            strokeWidth="2.5"
          />
          {/* Holmium Laser Beam Ray */}
          <path d="M48 10L24 34" stroke="#e879f9" strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="34" r="4" fill="#38bdf8" className="animate-ping" />
        </svg>
      );

    case 'neurology':
      return (
        <svg
          className={`${dimClass} ${className} transition-transform duration-300 hover:scale-110`}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="neuroGrad" x1="0" y1="0" x2="64" y2="64">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
          </defs>
          {/* Brain Left Hemisphere */}
          <path
            d="M32 12c-6 0-10 3-12 8-3 0-6 3-6 7 0 2 1 4 2 5-2 2-3 5-3 8 0 6 5 10 11 10h8V12z"
            fill="url(#neuroGrad)"
            stroke="#a5b4fc"
            strokeWidth="2"
          />
          {/* Brain Right Hemisphere */}
          <path
            d="M32 12c6 0 10 3 12 8 3 0 6 3 6 7 0 2-1 4-2 5 2 2 3 5 3 8 0 6-5 10-11 10h-8V12z"
            fill="url(#neuroGrad)"
            stroke="#a5b4fc"
            strokeWidth="2"
          />
          {/* Synapse Network Nodes */}
          <circle cx="20" cy="24" r="2.5" fill="#38bdf8" />
          <circle cx="44" cy="24" r="2.5" fill="#38bdf8" />
          <circle cx="32" cy="36" r="3" fill="#34d399" />
          <path d="M20 24L32 36L44 24" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="2 2" />
        </svg>
      );

    case 'pulmonology':
      return (
        <svg
          className={`${dimClass} ${className} transition-transform duration-300 hover:scale-110`}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="pulmoGrad" x1="0" y1="0" x2="64" y2="64">
              <stop offset="0%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#0f766e" />
            </linearGradient>
          </defs>
          {/* Trachea & Dual Lung Lobe Contour */}
          <path d="M32 8v16M28 24l-8 8M36 24l8 8" stroke="#5eead4" strokeWidth="3" strokeLinecap="round" />
          <path
            d="M12 28c-4 0-6 6-6 14s4 14 12 14 10-6 10-14V28H12z"
            fill="url(#pulmoGrad)"
            stroke="#5eead4"
            strokeWidth="2"
          />
          <path
            d="M52 28c4 0 6 6 6 14s-4 14-12 14-10-6-10-14V28H52z"
            fill="url(#pulmoGrad)"
            stroke="#5eead4"
            strokeWidth="2"
          />
        </svg>
      );

    case 'pediatrics':
    case 'mother_child':
      return (
        <svg
          className={`${dimClass} ${className} transition-transform duration-300 hover:scale-110`}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="pedsGrad" x1="0" y1="0" x2="64" y2="64">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#db2777" />
            </linearGradient>
          </defs>
          {/* Mother and Child Protective Heart Shield */}
          <path
            d="M32 54S12 38 12 24c0-6 5-10 10-10 4 0 8 2 10 6 2-4 6-6 10-6 5 0 10 4 10 10 0 14-20 30-20 30z"
            fill="url(#pedsGrad)"
            stroke="#fbcfe8"
            strokeWidth="2"
          />
          <circle cx="28" cy="24" r="4" fill="#ffffff" />
          <circle cx="38" cy="28" r="2.5" fill="#fbcfe8" />
        </svg>
      );

    case 'emergency':
      return (
        <svg
          className={`${dimClass} ${className} transition-transform duration-300 hover:scale-110`}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="emgGrad" x1="0" y1="0" x2="64" y2="64">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
          </defs>
          {/* Red Cross Shield */}
          <rect x="8" y="8" width="48" height="48" rx="16" fill="url(#emgGrad)" stroke="#fca5a5" strokeWidth="2" />
          <path d="M32 18v28M18 32h28" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg
          className={`${dimClass} ${className} transition-transform duration-300 hover:scale-110`}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="genGrad" x1="0" y1="0" x2="64" y2="64">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
          </defs>
          {/* Stethoscope Loop */}
          <path d="M20 12v12c0 6 5 12 12 12s12-6 12-12V12" stroke="url(#genGrad)" strokeWidth="4" strokeLinecap="round" />
          <path d="M32 36v12c0 4-3 8-7 8" stroke="url(#genGrad)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="21" cy="56" r="4" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
        </svg>
      );
  }
};
