import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Navigation, Heart, Zap, ShieldAlert, Activity, Gauge, MapPin, Radio, Flame, Sparkles } from 'lucide-react';
import { HOSPITAL_INFO } from '../../data/hospitalData';

export const EmergencyAmbulanceTicker: React.FC = () => {
  const [speedMode, setSpeedMode] = useState<'code_red' | 'standard' | 'transfer'>('code_red');
  const [sirenActive, setSirenActive] = useState<boolean>(true);
  const [routeProgress, setRouteProgress] = useState<number>(68);

  // Auto-progress route distance simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setRouteProgress((prev) => (prev >= 98 ? 15 : prev + 1));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const getSpeedKm = () => {
    switch (speedMode) {
      case 'code_red':
        return 98;
      case 'standard':
        return 75;
      case 'transfer':
        return 55;
    }
  };

  const getRoadAnimationDuration = () => {
    switch (speedMode) {
      case 'code_red':
        return '0.4s';
      case 'standard':
        return '0.8s';
      case 'transfer':
        return '1.3s';
    }
  };

  return (
    <div className="w-full bg-gradient-to-r from-[#0d0205] via-[#17050a] to-[#0a0204] border-y border-red-500/40 text-white relative shadow-2xl overflow-hidden">
      {/* Top Banner Bar */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 border-b border-red-950/80 text-xs font-mono">
        <div className="flex items-center space-x-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
          <span className="font-extrabold text-red-400 uppercase tracking-widest text-[11px]">
            LIVE 24/7 ADVANCED LIFE SUPPORT (ALS) DISPATCH LANE
          </span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="hidden sm:inline text-slate-300">NRI Emergency Highway Response Center</span>
        </div>

        {/* Live Patient Telemetry Indicators */}
        <div className="flex items-center space-x-4">
          <div className="hidden lg:flex items-center space-x-2 text-emerald-400">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            <span className="font-bold">ECG 78 BPM</span>
          </div>

          <div className="hidden lg:flex items-center space-x-2 text-sky-400">
            <Zap className="w-3.5 h-3.5" />
            <span className="font-bold">SpO2 99%</span>
          </div>

          <a
            href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
            className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-sans font-bold text-xs flex items-center space-x-1.5 transition-all shadow-md shadow-red-600/30 cursor-pointer border border-red-400/40"
          >
            <Phone className="w-3 h-3 animate-bounce" />
            <span>DIAL 108 / {HOSPITAL_INFO.emergencyPhone}</span>
          </a>
        </div>
      </div>

      {/* CONTINUOUS MOVING HIGHWAY ROAD LANE ANIMATION CONTAINER */}
      <div className="relative w-full h-[120px] bg-[#0c1017] border-y border-slate-800 overflow-hidden flex items-center">
        {/* Moving Asphalt Texture & Lane Markings */}
        <div className="absolute inset-0 bg-[#090d14]">
          {/* Top Road Shoulder / Guardrail Line */}
          <div className="absolute top-2 inset-x-0 h-1 bg-amber-500/80 shadow-[0_0_10px_#f59e0b]" />

          {/* Bottom Road Shoulder Line */}
          <div className="absolute bottom-2 inset-x-0 h-1 bg-white/60" />

          {/* Center Moving Dashed Lane Line */}
          <div className="absolute top-1/2 -translate-y-1/2 inset-x-0 h-1.5 flex space-x-6 overflow-hidden">
            <div
              className="w-[200%] flex space-x-8 shrink-0"
              style={{
                animation: `moveRoadLines ${getRoadAnimationDuration()} linear infinite`,
              }}
            >
              {Array.from({ length: 40 }).map((_, i) => (
                <div key={i} className="w-12 h-1.5 bg-yellow-400 rounded-sm shadow-[0_0_8px_#facc15] shrink-0" />
              ))}
            </div>
          </div>

          {/* Moving Reflective Roadside Lights */}
          <div
            className="absolute top-4 inset-x-0 flex space-x-24 opacity-60 pointer-events-none"
            style={{
              animation: `moveRoadLines ${getRoadAnimationDuration()} linear infinite`,
            }}
          >
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-cyan-400 blur-[1px] shadow-[0_0_12px_#22d3ee]" />
            ))}
          </div>
        </div>

        {/* HIGHWAY AMBULANCE VEHICLE WITH FLASHING SIRENS & HEADLIGHT BEAMS */}
        <div className="max-w-7xl mx-auto w-full px-4 relative z-10 flex items-center justify-between">
          {/* Left Lane Section: Moving Ambulance */}
          <div className="relative flex items-center pl-4 sm:pl-12">
            {/* Front Headlight Beam Projection Cone */}
            <div className="absolute left-[210px] top-1/2 -translate-y-1/2 w-[160px] h-[75px] bg-gradient-to-r from-amber-100/40 via-sky-200/20 to-transparent clip-triangle pointer-events-none blur-[2px]" />

            {/* Strobe Siren Flash Effect Light Halo */}
            {sirenActive && (
              <div className="absolute left-[70px] -top-8 w-24 h-24 bg-red-500/30 rounded-full blur-2xl animate-ping pointer-events-none" />
            )}

            {/* Realistic Detailed SVG Vector Ambulance Vehicle with Motion Suspension Bounce */}
            <motion.div
              animate={{ y: [-2, 2, -2], x: [0, 3, 0] }}
              transition={{ repeat: Infinity, duration: 0.5, ease: 'easeInOut' }}
              className="relative shrink-0 flex items-center cursor-pointer group"
            >
              {/* Emergency Siren Flash Beacon Rays */}
              {sirenActive && (
                <div className="absolute -top-12 left-[110px] w-32 h-32 bg-red-500/35 rounded-full blur-2xl animate-ping pointer-events-none" />
              )}

              {/* Front Headlight Beam Projection Cone */}
              <div className="absolute left-[270px] top-[28px] w-[220px] h-[70px] bg-gradient-to-r from-amber-200/50 via-sky-300/20 to-transparent clip-triangle pointer-events-none blur-[2px]" />

              {/* Realistic Vector SVG Ambulance Box Van */}
              <svg width="280" height="95" viewBox="0 0 280 95" className="drop-shadow-[0_10px_20px_rgba(220,38,38,0.4)]">
                {/* Vehicle Shadow */}
                <ellipse cx="140" cy="88" rx="130" ry="6" fill="#000000" opacity="0.6" />

                {/* Main Ambulance Body (White Metallic Box) */}
                <rect x="20" y="22" width="180" height="52" rx="6" fill="url(#vanBodyGrad)" stroke="#cbd5e1" strokeWidth="1.5" />

                {/* Driver Cabin Hood & Slanted Windshield */}
                <path d="M 200 35 L 235 48 L 260 52 L 260 74 L 200 74 Z" fill="url(#cabinGrad)" stroke="#94a3b8" strokeWidth="1.5" />

                {/* Windshield Glass */}
                <path d="M 204 38 L 232 49 L 232 60 L 204 60 Z" fill="#0284c7" fillOpacity="0.8" stroke="#38bdf8" strokeWidth="1" />

                {/* Side Dark Tinted Cabin Window */}
                <rect x="170" y="32" width="26" height="22" rx="3" fill="#0f172a" stroke="#334155" strokeWidth="1" />

                {/* Red Emergency Side Reflective Stripe */}
                <rect x="20" y="52" width="238" height="9" fill="#dc2626" />
                <rect x="20" y="61" width="238" height="2" fill="#ef4444" />

                {/* NRI Hospital Emergency Logo Badge on Side Door */}
                <circle cx="80" cy="42" r="14" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />
                {/* Red Cross */}
                <rect x="75" y="34" width="10" height="16" fill="#dc2626" rx="1" />
                <rect x="72" y="37" width="16" height="10" fill="#dc2626" rx="1" />

                {/* Side Typography */}
                <text x="102" y="39" fill="#0f172a" fontSize="11" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.5">
                  NRI ADVANCED LIFE SUPPORT
                </text>
                <text x="102" y="49" fill="#dc2626" fontSize="9" fontWeight="800" fontFamily="sans-serif">
                  PARAMEDIC EMERGENCY • 108
                </text>

                {/* Rear Emergency Door Lines */}
                <line x1="22" y1="22" x2="22" y2="74" stroke="#94a3b8" strokeWidth="1.5" />
                <line x1="45" y1="22" x2="45" y2="74" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />

                {/* Roof Emergency Light Bar Bar */}
                <rect x="110" y="14" width="36" height="8" rx="3" fill="#0f172a" stroke="#475569" strokeWidth="1" />

                {/* Flashing Red Beacon */}
                <rect x="112" y="10" width="14" height="6" rx="2" fill={sirenActive ? '#ef4444' : '#7f1d1d'} className={sirenActive ? 'animate-pulse' : ''} />
                {/* Flashing Blue Beacon */}
                <rect x="130" y="10" width="14" height="6" rx="2" fill={sirenActive ? '#3b82f6' : '#1e3a8a'} className={sirenActive ? 'animate-ping' : ''} />

                {/* Front Bumper & Grill */}
                <rect x="256" y="62" width="8" height="12" rx="2" fill="#334155" />
                <circle cx="258" cy="56" r="3" fill="#fef08a" className="animate-pulse" />

                {/* Wheel Arch 1 (Rear) */}
                <path d="M 45 74 A 16 16 0 0 1 77 74 Z" fill="#020617" />
                {/* Wheel 1 (Rear Tire & Alloy Rim) */}
                <g transform="translate(61, 74)">
                  <circle cx="0" cy="0" r="14" fill="#0f172a" stroke="#475569" strokeWidth="2" />
                  <circle cx="0" cy="0" r="9" fill="#64748b" stroke="#cbd5e1" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="4" fill="#1e293b" />
                  {/* Wheel Rim Spokes Rotated */}
                  <line
                    x1="-7"
                    y1="0"
                    x2="7"
                    y2="0"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    style={{
                      transformOrigin: 'center',
                      animation: `spinWheel ${getRoadAnimationDuration()} linear infinite`,
                    }}
                  />
                  <line
                    x1="0"
                    y1="-7"
                    x2="0"
                    y2="7"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    style={{
                      transformOrigin: 'center',
                      animation: `spinWheel ${getRoadAnimationDuration()} linear infinite`,
                    }}
                  />
                </g>

                {/* Wheel Arch 2 (Front) */}
                <path d="M 195 74 A 16 16 0 0 1 227 74 Z" fill="#020617" />
                {/* Wheel 2 (Front Tire & Alloy Rim) */}
                <g transform="translate(211, 74)">
                  <circle cx="0" cy="0" r="14" fill="#0f172a" stroke="#475569" strokeWidth="2" />
                  <circle cx="0" cy="0" r="9" fill="#64748b" stroke="#cbd5e1" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="4" fill="#1e293b" />
                  {/* Wheel Rim Spokes Rotated */}
                  <line
                    x1="-7"
                    y1="0"
                    x2="7"
                    y2="0"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    style={{
                      transformOrigin: 'center',
                      animation: `spinWheel ${getRoadAnimationDuration()} linear infinite`,
                    }}
                  />
                  <line
                    x1="0"
                    y1="-7"
                    x2="0"
                    y2="7"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    style={{
                      transformOrigin: 'center',
                      animation: `spinWheel ${getRoadAnimationDuration()} linear infinite`,
                    }}
                  />
                </g>

                {/* Gradients */}
                <defs>
                  <linearGradient id="vanBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="70%" stopColor="#f1f5f9" />
                    <stop offset="100%" stopColor="#e2e8f0" />
                  </linearGradient>
                  <linearGradient id="cabinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#cbd5e1" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
          </div>

          {/* Right Section: GPS Route Progress & Speed Mode Controls */}
          <div className="hidden lg:flex items-center space-x-6">
            {/* GPS Live Route Progress Bar */}
            <div className="w-72 bg-slate-950/90 p-2.5 rounded-2xl border border-slate-800 space-y-1.5 shadow-xl">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-slate-400 flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-red-400" />
                  <span>En Route to Trauma Bay</span>
                </span>
                <span className="text-emerald-400 font-bold">{routeProgress}% COMPLETED</span>
              </div>

              {/* Progress Slider Track */}
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden relative">
                <div
                  className="bg-gradient-to-r from-red-500 via-rose-500 to-emerald-400 h-full rounded-full transition-all duration-300"
                  style={{ width: `${routeProgress}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[9px] text-slate-400">
                <span>Guntur Highway</span>
                <span className="text-amber-300 font-bold">ETA: ~03 MINS</span>
              </div>
            </div>

            {/* Speed & Emergency Level Mode Selectors */}
            <div className="flex items-center space-x-1.5 bg-slate-950/90 p-1.5 rounded-2xl border border-slate-800">
              <button
                onClick={() => setSpeedMode('code_red')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer flex items-center space-x-1 ${
                  speedMode === 'code_red'
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/50'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>CODE RED (98 KM/H)</span>
              </button>

              <button
                onClick={() => setSpeedMode('standard')}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer ${
                  speedMode === 'standard'
                    ? 'bg-sky-500 text-slate-950 shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>STANDARD</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Keyframe Styles for Continuous Road & Wheel Rotation Animations */}
      <style>{`
        @keyframes moveRoadLines {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes spinWheel {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        .clip-triangle {
          clip-path: polygon(0 30%, 100% 0, 100% 100%, 0 70%);
        }
      `}</style>
    </div>
  );
};

