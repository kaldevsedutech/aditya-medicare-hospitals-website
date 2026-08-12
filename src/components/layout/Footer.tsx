import React from 'react';
import { Activity, Phone, Mail, MapPin, ExternalLink, ShieldCheck, Heart } from 'lucide-react';
import { HOSPITAL_INFO, DEPARTMENTS } from '../../data/hospitalData';

interface FooterProps {
  onNavigate: (tab: string) => void;
  onOpenAppointment: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAppointment }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80 pt-16 pb-12 relative overflow-hidden">
      {/* Background Decorative Lighting Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-cyan-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12 relative z-10">
        {/* Top CTA Banner */}
        <div className="p-8 md:p-10 rounded-3xl bg-gradient-to-r from-[#081d36] via-[#09294d] to-[#061224] border border-cyan-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">24/7 ADVANCED MULTI-SPECIALITY HEALTHCARE</span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white">Your Health Deserves Cutting-Edge Precision.</h3>
            <p className="text-slate-300 text-xs md:text-sm max-w-xl">
              Experience MISSO Surgical Robotics, 3.0T Siemens MRI, and 24/7 Primary Angioplasty Cath Lab in Guntur.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
              className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/30 transition-all flex items-center space-x-2"
            >
              <Phone className="w-4 h-4 animate-pulse" />
              <span>Emergency 24/7 ({HOSPITAL_INFO.emergencyPhone})</span>
            </a>

            <button
              onClick={onOpenAppointment}
              className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/30 transition-all cursor-pointer"
            >
              Book OPD Slot
            </button>
          </div>
        </div>

        {/* Main Grid Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 text-xs">
          {/* Brand & Address */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-white/10 p-1 border border-cyan-500/30 flex items-center justify-center overflow-hidden">
                <img
                  src={HOSPITAL_INFO.logoUrl}
                  alt="Aditya Medicare Logo"
                  className="w-full h-full object-contain"
                  onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                />
              </div>
              <div>
                <span className="text-lg font-black tracking-tight text-white block">ADITYA MEDICARE</span>
                <span className="text-[10px] text-slate-400 uppercase font-mono">HOSPITALS • GUNTUR</span>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed">
              Aditya Medicare Hospitals is Guntur's premier 100+ bed NABH & ISO accredited multi-speciality tertiary care center delivering MISSO sub-millimeter robotic knee surgery, 24/7 primary angioplasty Cath Lab, 3.0T Siemens MRI, and Level-III NICU care.
            </p>

            <div className="space-y-2 text-slate-300 pt-1">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block text-xs">Unit 1 (Main Campus):</strong>
                  <span className="text-slate-300">{HOSPITAL_INFO.address}</span>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block text-xs">Unit 2 (Highway Campus):</strong>
                  <span className="text-slate-300">{HOSPITAL_INFO.highwayAddress}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2 pt-1">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Emergency: {HOSPITAL_INFO.emergencyPhone} | SPOC: {HOSPITAL_INFO.spocWhatsapp1}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <span>{HOSPITAL_INFO.email}</span>
              </div>
            </div>
          </div>

          {/* Speciality Departments */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">Centers of Excellence</h5>
            <ul className="space-y-2 text-slate-400">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.id}>
                  <button onClick={() => onNavigate('departments')} className="hover:text-cyan-400 transition-colors cursor-pointer text-left">
                    • {dept.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Resources */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">Quick Access</h5>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => onNavigate('health-card')} className="hover:text-cyan-400 transition-colors cursor-pointer text-amber-300 font-bold flex items-center space-x-1">
                  <span>★ Health Card Program</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  About Hospital
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('doctors')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Senior Consultants
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('technology')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  3D Tech Showcase
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('resources')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Health Blogs & Guides
                </button>
              </li>
              <li>
                <a href={HOSPITAL_INFO.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 flex items-center space-x-1">
                  <span>Google Maps View</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Quality Accreditations */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">Quality & Safety</h5>
            <div className="space-y-2.5">
              {HOSPITAL_INFO.accreditations.map((acc, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start space-x-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h6 className="font-bold text-slate-200 text-xs">{acc.title}</h6>
                    <p className="text-[10px] text-slate-400 mt-0.5">{acc.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Aditya Medicare Hospitals, Guntur. All Rights Reserved.</p>
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1 text-slate-400">
              <Heart className="w-3 h-3 text-red-400" />
              <span>Dedicated to Patient Health & Healing</span>
            </span>
            <span>• NABH Accredited Care</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
