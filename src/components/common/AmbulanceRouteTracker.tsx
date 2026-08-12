import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navigation, MapPin, Phone, ShieldAlert, Zap, Clock, Activity, Flame, Radio, RotateCcw, AlertTriangle } from 'lucide-react';
import { HOSPITAL_INFO } from '../../data/hospitalData';

interface RouteOption {
  id: string;
  name: string;
  distanceKm: number;
  estimatedMins: number;
  trafficLevel: 'LOW' | 'MODERATE' | 'CLEAR HIGHWAY';
  pathD: string;
  ambulanceStartPos: { x: number; y: number };
  ambulanceEndPos: { x: number; y: number };
}

const ROUTES: RouteOption[] = [
  {
    id: 'nh16',
    name: 'NH-16 Express Highway Corridor',
    distanceKm: 4.2,
    estimatedMins: 8,
    trafficLevel: 'CLEAR HIGHWAY',
    pathD: 'M 40 220 Q 120 180, 220 120 T 420 80 T 600 160',
    ambulanceStartPos: { x: 40, y: 220 },
    ambulanceEndPos: { x: 600, y: 160 },
  },
  {
    id: 'ring-road',
    name: 'Inner Ring Road Green Corridor',
    distanceKm: 5.8,
    estimatedMins: 11,
    trafficLevel: 'LOW',
    pathD: 'M 40 220 C 100 80, 300 40, 480 90 T 600 160',
    ambulanceStartPos: { x: 40, y: 220 },
    ambulanceEndPos: { x: 600, y: 160 },
  },
  {
    id: 'bypass',
    name: 'Old Guntur Bypass Rapid Arterial',
    distanceKm: 6.4,
    estimatedMins: 14,
    trafficLevel: 'MODERATE',
    pathD: 'M 40 220 Q 200 280, 400 220 T 600 160',
    ambulanceStartPos: { x: 40, y: 220 },
    ambulanceEndPos: { x: 600, y: 160 },
  },
];

export const AmbulanceRouteTracker: React.FC = () => {
  const [selectedRoute, setSelectedRoute] = useState<RouteOption>(ROUTES[0]);
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [isSirenActive, setIsSirenActive] = useState<boolean>(true);
  const [currentSpeed, setCurrentSpeed] = useState<number>(88);

  // Auto-animate progress along route
  useEffect(() => {
    const interval = setInterval(() => {
      setProgressPercent((prev) => {
        if (prev >= 100) return 0;
        return prev + 1.2;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [selectedRoute]);

  // Compute remaining distance & ETA
  const remainingDist = (selectedRoute.distanceKm * (1 - progressPercent / 100)).toFixed(1);
  const remainingMins = Math.max(1, Math.ceil(selectedRoute.estimatedMins * (1 - progressPercent / 100)));

  return (
    <div className="w-full glass-panel p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#061021] via-[#081830] to-[#040d1a] border border-red-500/30 text-white shadow-2xl relative overflow-hidden space-y-6 my-8">
      {/* Background Red Ambient Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Telemetry Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-red-400 uppercase tracking-widest">
            <Radio className="w-4 h-4 text-red-500 animate-pulse" />
            <span>24/7 LIVE GPS AMBULANCE DISPATCH & ROUTE TELEMETRY</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Emergency Response Time Tracker
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Real-time GPS tracking of NRI Hospital Advanced Life Support (ALS) Mobile Intensive Care Units en route across Guntur Highway corridors.
          </p>
        </div>

        {/* Live Call Hotline */}
        <div className="flex items-center space-x-3 shrink-0">
          <a
            href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
            className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs flex items-center space-x-2 transition-all shadow-lg shadow-red-600/30 cursor-pointer border border-red-400/40"
          >
            <Phone className="w-4 h-4 animate-bounce" />
            <span>DISPATCH 108 / {HOSPITAL_INFO.emergencyPhone}</span>
          </a>
        </div>
      </div>

      {/* Route Switcher & Live Vitals Toolbar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Route Selector Tabs */}
        <div className="md:col-span-7 flex flex-wrap gap-2">
          {ROUTES.map((route) => {
            const isSelected = selectedRoute.id === route.id;
            return (
              <button
                key={route.id}
                onClick={() => {
                  setSelectedRoute(route);
                  setProgressPercent(0);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer border flex items-center space-x-2 ${
                  isSelected
                    ? 'bg-red-600 text-white border-red-400 shadow-lg shadow-red-600/30'
                    : 'bg-[#040c19] text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{route.name.split(' ')[0]} {route.name.split(' ')[1]}</span>
                <span className="text-[10px] opacity-80">({route.estimatedMins} min)</span>
              </button>
            );
          })}
        </div>

        {/* Live Speed & Siren Controls */}
        <div className="md:col-span-5 flex items-center justify-end space-x-3 font-mono text-xs">
          <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center space-x-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <span className="text-slate-400">SPEED:</span>
            <span className="text-amber-300 font-extrabold">{currentSpeed} KM/H</span>
          </div>

          <button
            onClick={() => setIsSirenActive(!isSirenActive)}
            className={`px-3 py-1.5 rounded-xl border font-bold flex items-center space-x-1.5 cursor-pointer transition-all ${
              isSirenActive
                ? 'bg-red-950/80 text-red-400 border-red-500/50'
                : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-red-400 animate-pulse" />
            <span>SIREN: {isSirenActive ? 'ACTIVE' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* SVG INTERACTIVE VECTOR GPS MAP CANVAS */}
      <div className="relative w-full h-[280px] sm:h-[320px] rounded-3xl bg-[#040b17] border border-slate-800 overflow-hidden shadow-2xl flex items-center justify-center">
        {/* Map Dark Grid Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

        {/* Vector SVG Map Terrain & Highway Roads */}
        <svg viewBox="0 0 680 300" className="w-full h-full relative z-10">
          {/* Topography River / Highway Lines */}
          <path d="M 0 100 Q 200 40, 400 120 T 680 80" fill="none" stroke="#0f2744" strokeWidth="18" opacity="0.6" />
          <path d="M 0 240 Q 200 290, 450 200 T 680 250" fill="none" stroke="#0f2744" strokeWidth="14" opacity="0.4" />

          {/* Inactive Route Path Backgrounds */}
          {ROUTES.map((r) => (
            <path
              key={r.id}
              d={r.pathD}
              fill="none"
              stroke={r.id === selectedRoute.id ? '#dc2626' : '#1e293b'}
              strokeWidth={r.id === selectedRoute.id ? '6' : '3'}
              strokeDasharray={r.id === selectedRoute.id ? 'none' : '4 4'}
            />
          ))}

          {/* Animated Glowing Active Route Path */}
          <motion.path
            d={selectedRoute.pathD}
            fill="none"
            stroke="#f87171"
            strokeWidth="6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: progressPercent / 100 }}
            transition={{ duration: 0.1, ease: 'linear' }}
          />

          {/* Start Dispatch Station Marker */}
          <g transform="translate(40, 220)">
            <circle cx="0" cy="0" r="12" fill="#0f172a" stroke="#ef4444" strokeWidth="2" />
            <circle cx="0" cy="0" r="4" fill="#ef4444" />
            <text x="0" y="24" fill="#94a3b8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              ALS Base Station
            </text>
          </g>

          {/* NRI Hospital Destination Target Marker */}
          <g transform="translate(600, 160)">
            <circle cx="0" cy="0" r="18" fill="#15803d" fillOpacity="0.3" className="animate-ping" />
            <circle cx="0" cy="0" r="14" fill="#166534" stroke="#22c55e" strokeWidth="2" />
            <text x="0" y="5" fill="#ffffff" fontSize="12" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
              +
            </text>
            <text x="0" y="30" fill="#4ade80" fontSize="11" fontWeight="extrabold" textAnchor="middle" fontFamily="sans-serif">
              NRI Trauma Center
            </text>
          </g>

          {/* Moving 3D/Realistic Ambulance Icon along Route */}
          <g style={{ offsetPath: `path("${selectedRoute.pathD}")`, offsetDistance: `${progressPercent}%` }}>
            {/* Flashing Light Halo */}
            {isSirenActive && (
              <circle cx="0" cy="0" r="22" fill="#ef4444" opacity="0.4" className="animate-ping" />
            )}

            {/* Ambulance Vehicle Graphic */}
            <g transform="translate(-16, -12)">
              <rect x="0" y="0" width="32" height="18" rx="3" fill="#ffffff" stroke="#dc2626" strokeWidth="1.5" />
              <rect x="22" y="3" width="8" height="12" rx="1" fill="#0284c7" />
              <rect x="0" y="8" width="32" height="3" fill="#dc2626" />
              <text x="10" y="7" fill="#dc2626" fontSize="7" fontWeight="900">+</text>
              <circle cx="6" cy="18" r="3" fill="#020617" />
              <circle cx="24" cy="18" r="3" fill="#020617" />
              {/* Emergency Flasher */}
              <circle cx="12" cy="-2" r="2" fill={isSirenActive ? '#ef4444' : '#7f1d1d'} className="animate-pulse" />
            </g>
          </g>
        </svg>

        {/* Overlay Telemetry HUD Card */}
        <div className="absolute top-4 left-4 bg-slate-950/90 border border-slate-800 p-3.5 rounded-2xl text-xs space-y-1.5 shadow-xl font-mono">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-slate-300 font-bold uppercase">{selectedRoute.name}</span>
          </div>
          <div className="flex items-center justify-between text-[11px] gap-4">
            <span className="text-slate-400">DISTANCE LEFT:</span>
            <span className="text-sky-300 font-bold">{remainingDist} KM</span>
          </div>
          <div className="flex items-center justify-between text-[11px] gap-4">
            <span className="text-slate-400">ESTIMATED ETA:</span>
            <span className="text-emerald-400 font-extrabold">{remainingMins} MINS</span>
          </div>
        </div>
      </div>
    </div>
  );
};
