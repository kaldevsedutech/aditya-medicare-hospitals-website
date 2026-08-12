import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Activity, Zap, CheckCircle2, ShieldCheck, Crosshair, Sparkles } from 'lucide-react';
import { RealtimeMedicalGifVisualizer } from '../common/RealtimeMedicalGifVisualizer';

interface Hotspot {
  id: string;
  title: string;
  description: string;
  department: string;
  specs: string[];
}

const HEART_HOTSPOTS: Hotspot[] = [
  {
    id: 'coronary_artery',
    title: 'Coronary Artery System',
    department: 'Interventional Cardiology',
    description: 'Sub-millimeter vessels supplying oxygenated blood to cardiac myocardium. Primary target for 24/7 emergency balloon angioplasty and cobalt-chromium drug-eluting stenting.',
    specs: [
      'Door-to-Balloon emergency response under 30 minutes',
      'Flat-Panel Digital Angiography Fluoroscopy',
      'AI-Guided DoseReduction radiation optimization',
    ],
  },
  {
    id: 'left_ventricle',
    title: 'Left Ventricle & Pumping Chamber',
    department: 'Cath Lab & Heart Failure Center',
    description: 'Primary high-pressure pumping chamber. Monitored via non-invasive 2D Color Doppler Echo, 3.0T Cardiac MRI, and continuous telemetry.',
    specs: [
      'Real-time ejection fraction & wall motion analysis',
      'Advanced 3.0T Siemens Cardiac MRI evaluation',
      'Level-III Cardiac Intensive Care (CCU) monitoring',
    ],
  },
  {
    id: 'aorta',
    title: 'Aortic Arch & Great Vessels',
    department: 'Cardiothoracic Surgery',
    description: 'Main arterial trunk delivering oxygen-rich blood to systemic brain and systemic circulation. Center for minimally invasive vascular repairs and CABG.',
    specs: [
      'Minimally Invasive Coronary Artery Bypass Grafting (CABG)',
      'Aortic aneurysm & thoracic vascular repair',
      '8 HEPA Laminar Flow Modular Operation Theatres',
    ],
  },
  {
    id: 'sa_node',
    title: 'SA Node Conduction System',
    department: 'Electrophysiology Clinic',
    description: 'Natural cardiac pacemaker initiating rhythmic electrical impulses. Supported by electrophysiology mapping and dual-chamber pacemaker implantation.',
    specs: [
      'Dual-chamber MRI-compatible pacemaker implantation',
      'Holter 24/48-hour continuous ECG rhythm analysis',
      'Catheter ablation for complex arrhythmia',
    ],
  },
];

export const MedicalVisualizationCanvas: React.FC = () => {
  const [bpm, setBpm] = useState<number>(78);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot>(HEART_HOTSPOTS[0]);
  const [activeGifIndex, setActiveGifIndex] = useState<number>(0);

  const cardiacGifs = [
    { name: 'Cardiology 3D Anatomy', url: '/resources/gifs/CARDIOLOGY.gif' },
    { name: 'Cardiothoracic Surgery', url: '/resources/gifs/CARDIOTHORACIC.gif' },
  ];

  return (
    <div className="w-full bg-gradient-to-br from-[#040e1d] via-[#06182e] to-[#030a16] rounded-3xl p-6 md:p-8 border border-sky-500/30 shadow-2xl relative overflow-hidden space-y-6 text-white">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-sky-400 uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
            <span>24/7 CARDIAC SCIENCES & CATH LAB DIAGNOSTIC SUITE</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Interactive Cardiac Diagnostic Canvas
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Full-fledged cardiac wing led by Dr. Viswa Jyothi Yakkala & Dr. Guttikonda Bhanu Vijay, operating a 24/7 Flat-Panel Cath Lab in Guntur.
          </p>
        </div>

        {/* Gif Switcher Buttons */}
        <div className="flex items-center space-x-2">
          {cardiacGifs.map((gif, idx) => (
            <button
              key={idx}
              onClick={() => setActiveGifIndex(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                activeGifIndex === idx
                  ? 'bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 border-sky-300 shadow-lg shadow-sky-500/30 scale-105'
                  : 'bg-[#040c19] text-slate-300 hover:text-white border-slate-800'
              }`}
            >
              <span>{gif.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Animated Medical Cardiac GIF Viewport */}
        <div className="lg:col-span-7 relative h-[400px] sm:h-[460px] rounded-3xl bg-gradient-to-b from-[#020712] via-[#051427] to-[#01050e] border-2 border-sky-400/50 overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.3)] group flex flex-col justify-between p-4">
          <div className="absolute inset-0 z-0 overflow-hidden flex items-center justify-center bg-black">
            <img
              src={cardiacGifs[activeGifIndex].url}
              alt="Aditya Medicare Hospital Cardiac Science Visualizer"
              className="w-full h-full object-cover filter contrast-125 brightness-110 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020712] via-transparent to-[#020712]/80" />
          </div>

          {/* Top Canvas Bar Overlay */}
          <div className="relative z-20 flex items-center justify-between pointer-events-none">
            <span className="text-[11px] font-mono text-sky-300 bg-slate-950/85 px-3 py-1 rounded-full border border-sky-500/40 backdrop-blur-md flex items-center space-x-1.5 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>CARDIAC TELEMETRY • CATH LAB LINK</span>
            </span>

            <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-xs font-mono font-bold backdrop-blur-md">
              NORMAL SINUS RHYTHM
            </span>
          </div>

          {/* Bottom Live ECG Rhythm Line & Telemetry Overlay */}
          <div className="relative z-20 flex items-end justify-between pointer-events-none">
            <div className="pointer-events-auto space-y-1">
              <img
                src="/resources/gifs/heart beat line gif.gif"
                alt="ECG Heartbeat Telemetry Line"
                className="w-56 h-10 object-contain filter contrast-150 brightness-125"
              />
              <div className="text-[10px] font-mono text-emerald-400 bg-slate-950/90 px-3 py-1 rounded-full border border-emerald-500/40 backdrop-blur-md flex items-center space-x-3">
                <span>❤️ ECG TELEMETRY: {bpm} BPM</span>
                <span>• BP: 120/80 mmHg</span>
                <span>• SpO2: 99%</span>
              </div>
            </div>

            <span className="text-[10px] font-mono text-slate-300 bg-slate-950/85 px-3 py-1 rounded-full border border-slate-800 backdrop-blur-md hidden sm:inline-block">
              🔍 Select a target structure below to view specs
            </span>
          </div>
        </div>

        {/* Selected Structure Info & Hotspot Panel */}
        <div className="lg:col-span-5 space-y-5 text-slate-200">
          {/* Simulated Heart Rate Slider */}
          <div className="p-4 rounded-2xl bg-[#030a16] border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span className="flex items-center space-x-1.5">
                <Heart className="w-4 h-4 text-fuchsia-400 fill-fuchsia-400 animate-pulse" />
                <span>Simulated Cardiac Heart Rate:</span>
              </span>
              <span className="text-sky-400 font-mono">{bpm} BPM</span>
            </div>

            <input
              type="range"
              min="50"
              max="130"
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
              className="w-full accent-sky-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>50 (Resting)</span>
              <span>78 (Normal Sinus)</span>
              <span>130 (Tachycardia)</span>
            </div>
          </div>

          {/* Hotspots List */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span>Key Cardiac Structures & Targets</span>
              <span className="text-[10px] text-sky-400 font-mono">4 TARGETS AVAILABLE</span>
            </h4>

            <div className="grid grid-cols-1 gap-2.5">
              {HEART_HOTSPOTS.map((hotspot) => {
                const isSelected = activeHotspot.id === hotspot.id;
                return (
                  <button
                    key={hotspot.id}
                    onClick={() => setActiveHotspot(hotspot)}
                    className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-gradient-to-r from-sky-500/20 via-teal-500/15 to-emerald-500/10 border-sky-400/60 shadow-lg shadow-sky-500/10'
                        : 'bg-[#030a16]/80 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h5 className={`text-xs font-bold ${isSelected ? 'text-sky-300' : 'text-white'}`}>
                        {hotspot.title}
                      </h5>
                      <span className="text-[10px] font-mono text-slate-400">{hotspot.department}</span>
                    </div>

                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="text-[11px] text-slate-300 mt-2 leading-relaxed border-t border-slate-800/80 pt-2 space-y-2"
                      >
                        <p>{hotspot.description}</p>
                        <ul className="space-y-1 pt-1">
                          {hotspot.specs.map((spec, idx) => (
                            <li key={idx} className="flex items-center space-x-1.5 text-[10px] text-emerald-400 font-medium">
                              <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Real-time Procedural GIF Visualizer Section */}
      <div className="mt-8 border-t border-slate-800/80 pt-6">
        <RealtimeMedicalGifVisualizer />
      </div>
    </div>
  );
};
