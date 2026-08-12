import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, MapPin, ChevronRight, Phone, Calendar, Info, ShieldCheck, CheckCircle2 } from 'lucide-react';

export interface HospitalFloor {
  level: number;
  name: string;
  shortDesc: string;
  icon: string;
  rooms: { id: string; name: string; deptId: string; status: 'active' | 'busy' | 'restricted'; x: number; y: number; width: number; height: number; color: string }[];
  keyHighlights: string[];
}

const FLOORS_DATA: HospitalFloor[] = [
  {
    level: 0,
    name: 'Ground Floor',
    shortDesc: '24/7 Trauma Emergency, Diagnostic Radiology & Pharmacy',
    icon: '🚨',
    keyHighlights: ['Level-3 Emergency Trauma Triage', '3.0 Tesla Siemens MRI Suite', '128-Slice Cardiac CT Scan', '24/7 In-House Pharmacy'],
    rooms: [
      { id: 'r1', name: 'Emergency Trauma Bay', deptId: 'emergency', status: 'active', x: 20, y: 30, width: 200, height: 120, color: '#ef4444' },
      { id: 'r2', name: '3.0T MRI Diagnostic Suite', deptId: 'radiology', status: 'active', x: 240, y: 30, width: 180, height: 120, color: '#0284c7' },
      { id: 'r3', name: '128-Slice CT Scan', deptId: 'radiology', status: 'active', x: 440, y: 30, width: 160, height: 120, color: '#0284c7' },
      { id: 'r4', name: 'Central OPD Reception', deptId: 'general', status: 'active', x: 20, y: 170, width: 300, height: 100, color: '#10b981' },
      { id: 'r5', name: '24/7 Pharmacy & Lab', deptId: 'general', status: 'active', x: 340, y: 170, width: 260, height: 100, color: '#14b8a6' },
    ],
  },
  {
    level: 1,
    name: 'First Floor',
    shortDesc: 'Outpatient Speciality Clinics & Primary Angioplasty Cath Lab',
    icon: '🫀',
    keyHighlights: ['Cardiology OPD Desk', 'Flat-Panel Cardiac Cath Lab', 'Non-Invasive ECHO & TMT', 'Sample Collection Lounge'],
    rooms: [
      { id: 'r6', name: 'Cardiac Cath Lab', deptId: 'cardiology', status: 'busy', x: 20, y: 30, width: 220, height: 130, color: '#e11d48' },
      { id: 'r7', name: 'Orthopedic OPD Consultation', deptId: 'orthopedics', status: 'active', x: 260, y: 30, width: 180, height: 130, color: '#0369a1' },
      { id: 'r8', name: 'Gastroenterology OPD', deptId: 'gastroenterology', status: 'active', x: 460, y: 30, width: 140, height: 130, color: '#ea580c' },
      { id: 'r9', name: 'Neurology Consultation', deptId: 'neurology', status: 'active', x: 20, y: 180, width: 280, height: 90, color: '#4f46e5' },
      { id: 'r10', name: 'Patient Waiting Lounge', deptId: 'general', status: 'active', x: 320, y: 180, width: 280, height: 90, color: '#0f766e' },
    ],
  },
  {
    level: 2,
    name: 'Second Floor',
    shortDesc: 'MISSO Robotic Surgical Operating Theatres & SICU Wing',
    icon: '🤖',
    keyHighlights: ['4 Ultra-Clean Modular OTs', 'MISSO Robotic Knee Surgical Unit', 'Surgical ICU (15 Beds)', 'Sterile Supply (CSSD)'],
    rooms: [
      { id: 'r11', name: 'Robotic Surgery OT 1', deptId: 'orthopedics', status: 'busy', x: 20, y: 30, width: 280, height: 130, color: '#0284c7' },
      { id: 'r12', name: 'Laparoscopic Surgery OT 2', deptId: 'gastroenterology', status: 'active', x: 320, y: 30, width: 280, height: 130, color: '#16a34a' },
      { id: 'r13', name: 'Surgical ICU (SICU)', deptId: 'icu', status: 'restricted', x: 20, y: 180, width: 380, height: 90, color: '#dc2626' },
      { id: 'r14', name: 'Post-Op Recovery Ward', deptId: 'general', status: 'active', x: 420, y: 180, width: 180, height: 90, color: '#0d9488' },
    ],
  },
  {
    level: 3,
    name: 'Third Floor',
    shortDesc: 'Inpatient Cardiac Wards & Intensive Care Unit (CCU / ICCU)',
    icon: '🏥',
    keyHighlights: ['Intensive Cardiac Care Unit (20 Beds)', 'Telemetry Monitored Beds', 'Private Inpatient Deluxe Rooms', 'Nurse Central Station'],
    rooms: [
      { id: 'r15', name: 'CCU / ICCU Ward', deptId: 'cardiology', status: 'restricted', x: 20, y: 30, width: 320, height: 130, color: '#be123c' },
      { id: 'r16', name: 'Private Inpatient Suite A', deptId: 'general', status: 'active', x: 360, y: 30, width: 240, height: 130, color: '#0284c7' },
      { id: 'r17', name: 'Semi-Private Wards', deptId: 'general', status: 'active', x: 20, y: 180, width: 580, height: 90, color: '#0d9488' },
    ],
  },
  {
    level: 4,
    name: 'Fourth Floor',
    shortDesc: 'Mother & Child Care Wing, Pediatrics & NICU Suite',
    icon: '👶',
    keyHighlights: ['LDR Birthing Suites', 'Neonatal ICU (NICU Level-3)', 'Pediatric Care Pavilion', 'Child Play Therapy Area'],
    rooms: [
      { id: 'r18', name: 'Neonatal ICU (NICU)', deptId: 'pediatrics', status: 'restricted', x: 20, y: 30, width: 260, height: 130, color: '#db2777' },
      { id: 'r19', name: 'Birthing Suite & Maternity', deptId: 'mother_child', status: 'active', x: 300, y: 30, width: 300, height: 130, color: '#e11d48' },
      { id: 'r20', name: 'Pediatric Inpatient Pavilion', deptId: 'pediatrics', status: 'active', x: 20, y: 180, width: 580, height: 90, color: '#0284c7' },
    ],
  },
  {
    level: 5,
    name: 'Fifth Floor',
    shortDesc: 'Executive VIP Suites, Laser Urology & Dialysis Center',
    icon: '👑',
    keyHighlights: ['Executive Suite Rooms', 'Holmium Laser Urology Center', '24/7 Hemodialysis Unit', 'Doctor Conference Lounge'],
    rooms: [
      { id: 'r21', name: 'Laser Urology Center', deptId: 'urology', status: 'active', x: 20, y: 30, width: 280, height: 130, color: '#7e22ce' },
      { id: 'r22', name: 'Dialysis Unit', deptId: 'urology', status: 'active', x: 320, y: 30, width: 280, height: 130, color: '#0284c7' },
      { id: 'r23', name: 'Executive VIP Suite Lounge', deptId: 'general', status: 'active', x: 20, y: 180, width: 580, height: 90, color: '#b45309' },
    ],
  },
];

interface HospitalFloorMapProps {
  onOpenAppointment?: (deptId?: string) => void;
}

export const HospitalFloorMap: React.FC<HospitalFloorMapProps> = ({ onOpenAppointment }) => {
  const [selectedLevel, setSelectedLevel] = useState<number>(0);
  const [activeRoom, setActiveRoom] = useState<HospitalFloor['rooms'][0] | null>(null);

  const currentFloor = FLOORS_DATA.find((f) => f.level === selectedLevel) || FLOORS_DATA[0];

  return (
    <div className="glass-panel p-6 md:p-8 rounded-3xl bg-gradient-to-br from-[#061224] via-[#08182f] to-[#040e1d] border border-sky-500/30 text-white space-y-6 shadow-2xl relative overflow-hidden">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-widest">
            3D DIGITAL FACILITY MAP
          </span>
          <h3 className="text-xl md:text-2xl font-extrabold text-white mt-0.5">
            Interactive Hospital Floorplan Navigation
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Toggle floor levels below to locate departments, OTs, diagnostic suites, and inpatient wards.
          </p>
        </div>

        {/* Level Switcher Pills */}
        <div className="flex items-center space-x-1.5 flex-wrap gap-y-2">
          {FLOORS_DATA.map((floor) => {
            const isSelected = selectedLevel === floor.level;
            return (
              <button
                key={floor.level}
                onClick={() => {
                  setSelectedLevel(floor.level);
                  setActiveRoom(null);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 shadow-lg shadow-sky-500/30 font-extrabold scale-105'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-700'
                }`}
              >
                <span>{floor.icon}</span>
                <span className="ml-1">L{floor.level}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Floor Subheader Banner */}
      <div className="bg-[#040b17] p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-white flex items-center space-x-2">
            <span>{currentFloor.icon}</span>
            <span>
              Level {currentFloor.level}: {currentFloor.name}
            </span>
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">{currentFloor.shortDesc}</p>
        </div>

        <div className="flex items-center space-x-2 flex-wrap gap-y-1 text-[11px] text-sky-300 font-mono">
          {currentFloor.keyHighlights.slice(0, 2).map((h, idx) => (
            <span key={idx} className="px-2.5 py-1 rounded-full bg-sky-500/10 border border-sky-500/20">
              ✓ {h}
            </span>
          ))}
        </div>
      </div>

      {/* SVG Interactive Floor Plan Canvas */}
      <div className="relative bg-[#020712] rounded-2xl border border-slate-800 p-4 overflow-x-auto shadow-inner">
        <svg viewBox="0 0 620 290" className="w-full max-w-[620px] mx-auto min-w-[500px]">
          {/* Floor Blueprint Outer Wall */}
          <rect x="10" y="10" width="600" height="270" rx="16" fill="#030b18" stroke="#1e293b" strokeWidth="2" strokeDasharray="6 4" />

          {/* Central Corridor Axis */}
          <line x1="20" y1="160" x2="600" y2="160" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.4" />
          <text x="310" y="156" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="bold" opacity="0.6">
            CENTRAL ELEVATOR & CORRIDOR AXIS
          </text>

          {/* Render Rooms */}
          {currentFloor.rooms.map((room) => {
            const isSelected = activeRoom?.id === room.id;
            return (
              <g
                key={room.id}
                onClick={() => setActiveRoom(room)}
                className="cursor-pointer transition-all hover:opacity-90"
              >
                <rect
                  x={room.x}
                  y={room.y}
                  width={room.width}
                  height={room.height}
                  rx="10"
                  fill={room.color}
                  fillOpacity={isSelected ? 0.45 : 0.25}
                  stroke={isSelected ? '#ffffff' : room.color}
                  strokeWidth={isSelected ? 3 : 1.5}
                />

                <text
                  x={room.x + room.width / 2}
                  y={room.y + room.height / 2 - 4}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="bold"
                >
                  {room.name}
                </text>

                <text
                  x={room.x + room.width / 2}
                  y={room.y + room.height / 2 + 12}
                  textAnchor="middle"
                  fill={room.status === 'busy' ? '#f59e0b' : room.status === 'restricted' ? '#ef4444' : '#34d399'}
                  fontSize="9"
                  fontWeight="600"
                >
                  ● {room.status.toUpperCase()}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Room Details Panel */}
      <AnimatePresence mode="wait">
        {activeRoom ? (
          <motion.div
            key={activeRoom.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-[#040b17] p-4 rounded-2xl border border-sky-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div>
              <span className="text-[10px] font-mono font-bold text-sky-400 uppercase">
                SELECTED FACILITY WING
              </span>
              <h5 className="text-sm font-bold text-white">{activeRoom.name}</h5>
              <p className="text-xs text-slate-300 mt-0.5">
                Status: <span className="text-emerald-400 font-semibold">{activeRoom.status.toUpperCase()}</span> • Level {currentFloor.level}
              </p>
            </div>

            {onOpenAppointment && (
              <button
                onClick={() => onOpenAppointment(activeRoom.deptId)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-400 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-md cursor-pointer shrink-0"
              >
                Book Wing Consultation
              </button>
            )}
          </motion.div>
        ) : (
          <div className="text-center text-xs text-slate-400 py-1 font-mono">
            💡 Tip: Click any room/suite block on the floorplan to inspect live wing details.
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
