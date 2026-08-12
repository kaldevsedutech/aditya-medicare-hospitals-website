import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Play, Pause, RefreshCw, Zap, Eye, ShieldAlert, Cpu, Sparkles, CheckCircle2 } from 'lucide-react';

export interface MedicalAnimationFeed {
  id: string;
  title: string;
  category: string;
  doctorName: string;
  techSpec: string;
  loopDescription: string;
  accentColor: string;
  badge: string;
  type: 'cardio' | 'robotic' | 'neuro' | 'laser';
}

export interface MedicalAnimationFeed {
  id: string;
  title: string;
  category: string;
  doctorName: string;
  techSpec: string;
  loopDescription: string;
  accentColor: string;
  badge: string;
  type: 'cardio' | 'robotic' | 'neuro' | 'laser';
  gifUrl: string;
}

const MEDICAL_ANIMATION_FEEDS: MedicalAnimationFeed[] = [
  {
    id: 'feed-cardio',
    title: 'Coronary Stent Deployment & Arterial Revascularization',
    category: 'CARDIOLOGY CATH LAB',
    doctorName: 'Dr. Guttikonda Bhanu Vijay',
    techSpec: 'Flat-Panel Angiography • Real-Time Fluoroscopy',
    loopDescription: 'High-speed balloon inflation deploying a cobalt-chromium drug-eluting stent into the Left Anterior Descending (LAD) artery with instant coronary perfusion restoration.',
    accentColor: '#f43f5e',
    badge: 'LIVE ANGIOGRAM',
    type: 'cardio',
    gifUrl: '/resources/gifs/CARDIOLOGY.gif',
  },
  {
    id: 'feed-robotic',
    title: 'MISSO Robotic Knee Resection & Sub-Millimeter Alignment',
    category: 'ROBOTIC ORTHOPEDICS',
    doctorName: 'Dr. Krishna Sravanth Pakanati',
    techSpec: 'Sub-Millimeter Haptic Guidance • 3D CT Reconstruction',
    loopDescription: 'Autonomous haptic-guided robotic milling tool executing precise bone resections preserving natural posterior cruciate ligament tension.',
    accentColor: '#0284c7',
    badge: 'MISSO ROBOTIC OT',
    type: 'robotic',
    gifUrl: '/resources/gifs/ORTHOPEDICS.gif',
  },
  {
    id: 'feed-neuro',
    title: '3.0T MRI Functional Synaptic Tractography',
    category: 'NEURO-RADIOLOGY',
    doctorName: 'Dr. Viswa Jyothi Yakkala',
    techSpec: '3.0 Tesla Siemens MRI • Diffusion Tensor Imaging',
    loopDescription: 'Real-time neural fiber tracking mapping eloquent motor pathways around brain tumor margin prior to awake craniotomy.',
    accentColor: '#818cf8',
    badge: '3.0T MRI SCAN',
    type: 'neuro',
    gifUrl: '/resources/gifs/NEUROLOGY.gif',
  },
  {
    id: 'feed-laser',
    title: 'Holmium-YAG Laser Lithotripsy (Stone Dusting)',
    category: 'LASER UROLOGY',
    doctorName: 'Dr. Raghu Sarath Punukollu',
    techSpec: '100W Holmium Laser • Flexible Ureteroscopy',
    loopDescription: 'High-frequency 50Hz laser pulses fragmenting a 14mm staghorn renal calculus directly into fine dust particles expelled naturally.',
    accentColor: '#a855f7',
    badge: 'HOLMIUM LASER 100W',
    type: 'laser',
    gifUrl: '/resources/gifs/NEPHROLOGY.gif',
  },
];

export const RealtimeMedicalGifVisualizer: React.FC = () => {
  const [activeFeed, setActiveFeed] = useState<MedicalAnimationFeed>(MEDICAL_ANIMATION_FEEDS[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Dynamic canvas animated procedural wave simulation (ECG / Laser Beam / Robotic Guidance Grid)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const render = () => {
      time += 0.04;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;

      // Dark background grid
      ctx.fillStyle = '#020813';
      ctx.fillRect(0, 0, w, h);

      // Subtle Grid Lines
      ctx.strokeStyle = '#0f1d36';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      if (activeFeed.type === 'cardio') {
        // Render Coronary Arterial Pulse & EKG Wave
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, h / 2);

        for (let x = 0; x < w; x += 2) {
          const dx = (x + time * 120) % w;
          let y = h / 2;

          // EKG Spike Math
          const pos = dx / w;
          if (pos > 0.45 && pos < 0.5) {
            y -= Math.sin((pos - 0.45) * 20 * Math.PI) * 45;
          } else if (pos >= 0.5 && pos < 0.55) {
            y += Math.sin((pos - 0.5) * 20 * Math.PI) * 80;
          } else if (pos >= 0.55 && pos < 0.6) {
            y -= Math.sin((pos - 0.55) * 20 * Math.PI) * 110;
          } else {
            y += Math.sin(dx * 0.03 + time * 4) * 6;
          }

          ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Pulsing Stent Circle
        const radius = 35 + Math.sin(time * 6) * 4;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      } else if (activeFeed.type === 'robotic') {
        // Render MISSO Robotic Guidance Crosshair & Laser Arc
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 60, 0, Math.PI * 2);
        ctx.stroke();

        // Rotating Sub-Millimeter Targeting Beam
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(w / 2, h / 2);
        ctx.lineTo(w / 2 + Math.cos(time * 3) * 80, h / 2 + Math.sin(time * 3) * 80);
        ctx.stroke();

        // Haptic Sensor Nodes
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(w / 2 + Math.cos(time * 3) * 80, h / 2 + Math.sin(time * 3) * 80, 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (activeFeed.type === 'neuro') {
        // Render Neural Fiber Synapses
        for (let i = 0; i < 8; i++) {
          const angle = (i * Math.PI) / 4 + time * 0.2;
          ctx.strokeStyle = i % 2 === 0 ? '#818cf8' : '#38bdf8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(w / 2, h / 2);
          ctx.quadraticCurveTo(
            w / 2 + Math.cos(angle + 0.5) * 60,
            h / 2 + Math.sin(angle + 0.5) * 60,
            w / 2 + Math.cos(angle) * 110,
            h / 2 + Math.sin(angle) * 110
          );
          ctx.stroke();
        }

        // Central Neural Pulse
        ctx.fillStyle = '#a5b4fc';
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 8 + Math.sin(time * 8) * 3, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Holmium Laser Beam Dusting Sparks
        ctx.strokeStyle = '#e879f9';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(20, 20);
        ctx.lineTo(w / 2 + Math.sin(time * 10) * 10, h / 2 + Math.cos(time * 10) * 10);
        ctx.stroke();

        // Sparkle Particles
        for (let p = 0; p < 15; p++) {
          const px = w / 2 + (Math.sin(p * 12 + time * 5) * 50);
          const py = h / 2 + (Math.cos(p * 12 + time * 5) * 50);
          ctx.fillStyle = p % 2 === 0 ? '#f0abfc' : '#38bdf8';
          ctx.fillRect(px, py, 3, 3);
        }
      }

      if (isPlaying) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [activeFeed, isPlaying]);

  return (
    <div className="w-full glass-panel p-6 md:p-8 rounded-3xl bg-gradient-to-br from-[#061224] via-[#08182f] to-[#040e1d] border border-sky-500/30 text-white space-y-6 shadow-2xl relative overflow-hidden my-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
            <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-widest">
              LIVE CLINICAL PROCEDURAL FEEDS
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-extrabold text-white mt-1">
            Real-Time Medical Animation & Procedure Feed
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Select a specialized department below to inspect live procedural simulations in high definition.
          </p>
        </div>

        {/* Play/Pause Live Simulation Feed */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 shrink-0 ${
            isPlaying
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
          }`}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{isPlaying ? 'Live Simulation On' : 'Paused Feed'}</span>
        </button>
      </div>

      {/* Main Grid Viewport & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Interactive Animated Canvas HUD */}
        <div className="lg:col-span-7 relative h-[280px] rounded-2xl bg-[#020813] border border-sky-500/30 overflow-hidden shadow-2xl">
          <canvas ref={canvasRef} width={500} height={280} className="w-full h-full object-cover" />

          {/* Top Badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 border border-sky-400/40 text-sky-300 text-[10px] font-mono font-bold flex items-center space-x-1">
            <Activity className="w-3 h-3 text-sky-400 animate-pulse" />
            <span>{activeFeed.badge}</span>
          </div>

          {/* Bottom Telemetry Bar */}
          <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-[11px] text-slate-300 flex items-center justify-between">
            <span className="font-mono text-emerald-400 font-bold">{activeFeed.techSpec}</span>
            <span className="text-[10px] text-slate-400">{activeFeed.doctorName}</span>
          </div>
        </div>

        {/* Right Department Feed Buttons & Explanations */}
        <div className="lg:col-span-5 space-y-3">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Select Procedural Animation
          </h4>

          <div className="grid grid-cols-1 gap-2.5">
            {MEDICAL_ANIMATION_FEEDS.map((feed) => {
              const isSelected = activeFeed.id === feed.id;
              return (
                <button
                  key={feed.id}
                  onClick={() => setActiveFeed(feed)}
                  className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-gradient-to-r from-sky-500/20 via-teal-500/15 to-emerald-500/10 border-sky-400 shadow-lg shadow-sky-500/10 scale-[1.02]'
                      : 'bg-[#040b17] border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-sky-400 uppercase">
                      {feed.category}
                    </span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </div>

                  <h5 className="text-xs font-bold text-white mt-1 leading-snug">{feed.title}</h5>

                  {isSelected && (
                    <p className="text-[11px] text-slate-300 mt-2 leading-relaxed border-t border-slate-800/80 pt-2">
                      {feed.loopDescription}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
