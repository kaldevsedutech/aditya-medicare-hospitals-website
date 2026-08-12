import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Phone,
  Calendar,
  Menu,
  X,
  MapPin,
  Activity,
  Award,
  Clock,
  Eye,
  ChevronRight,
  Sparkles,
  Stethoscope,
  HeartPulse,
  Building2,
  FileText,
  UserCheck
} from 'lucide-react';
import { HOSPITAL_INFO } from '../../data/hospitalData';

interface NavbarProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
  onOpenAppointment: () => void;
  isHighContrast?: boolean;
  onToggleHighContrast?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onNavigate,
  onOpenAppointment,
  isHighContrast = false,
  onToggleHighContrast,
}) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home', icon: Activity },
    { id: 'about', label: 'About Us', icon: Building2 },
    { id: 'health-card', label: 'Health Card', icon: Sparkles },
    { id: 'departments', label: 'Specialities', icon: Stethoscope },
    { id: 'doctors', label: 'Find Doctor', icon: UserCheck },
    { id: 'technology', label: '3D Tech', icon: HeartPulse },
    { id: 'resources', label: 'Health Care', icon: FileText },
    { id: 'contact', label: 'Contact', icon: Phone },
  ];

  return (
    <>
      {/* Sleek Compact Top Bar */}
      <div className="bg-[#030812] text-slate-300 text-[11px] py-1.5 px-3 sm:px-6 border-b border-slate-800/80 font-sans relative z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* Emergency Hotline Banner */}
          <a
            href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
            className="flex items-center space-x-2 text-emerald-400 font-bold hover:text-emerald-300 transition-colors shrink-0"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="truncate">24/7 Trauma Hotline: <strong className="font-mono text-white">{HOSPITAL_INFO.emergencyPhone}</strong></span>
          </a>

          {/* Location & Accreditation Badges */}
          <div className="hidden md:flex items-center space-x-4 text-slate-300 text-[11px]">
            <div className="flex items-center space-x-1 text-amber-300 font-semibold">
              <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>NABH & ISO 9001:2015 Accredited</span>
            </div>
            <span className="text-slate-700">|</span>
            <a
              href={HOSPITAL_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 hover:text-sky-400 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              <span>Guntur, AP</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Glassmorphic Compact Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#060f1e]/92 backdrop-blur-xl border-b border-sky-500/20 shadow-xl shadow-slate-950/70 py-2.5'
            : 'bg-[#060f1e]/85 backdrop-blur-md border-b border-slate-800/60 py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Hospital Brand Emblem */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-3 text-left cursor-pointer group focus:outline-none focus:ring-2 focus:ring-sky-400 rounded-xl p-1"
            aria-label="Aditya Medicare Hospitals Home"
          >
            <div className="w-10 h-10 rounded-xl bg-white/10 p-1 border border-sky-400/30 shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform flex items-center justify-center overflow-hidden">
              <img
                src={HOSPITAL_INFO.logoUrl}
                alt="Aditya Medicare Hospitals Logo"
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div>
              <span className="text-base font-black tracking-tight text-white block leading-none">
                ADITYA <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-teal-300">MEDICARE</span>
              </span>
              <span className="text-[9px] tracking-wider text-slate-400 uppercase font-mono block mt-0.5">
                HOSPITALS • GUNTUR
              </span>
            </div>
          </button>

          {/* Desktop Compact Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-0.5 bg-slate-900/80 p-1 rounded-xl border border-slate-800/90 shadow-inner">
            {navLinks.map((link) => {
              const isActive = currentTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer relative ${
                    isActive ? 'text-sky-300 font-bold' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-gradient-to-r from-sky-500/20 to-teal-500/20 border border-sky-400/40 rounded-lg"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden sm:flex items-center space-x-2.5">
            {onToggleHighContrast && (
              <button
                onClick={onToggleHighContrast}
                className={`p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                  isHighContrast
                    ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-md font-extrabold'
                    : 'bg-slate-900/90 text-sky-300 hover:text-white border border-slate-800 hover:bg-slate-800'
                }`}
                title="Toggle High Contrast Accessibility Mode"
                aria-label="Toggle High Contrast Accessibility Mode"
              >
                <Eye className="w-3.5 h-3.5" />
                <span className="hidden xl:inline text-[11px]">{isHighContrast ? 'Standard' : 'WCAG'}</span>
              </button>
            )}

            <a
              href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
              className="px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 text-xs font-bold transition-all flex items-center space-x-1.5 shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 animate-pulse shrink-0" />
              <span className="text-[11px]">Trauma Bay</span>
            </a>

            <button
              onClick={onOpenAppointment}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs shadow-md shadow-sky-500/20 transition-all hover:scale-[1.02] flex items-center space-x-1.5 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>Book OPD</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-sky-400" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Backdrop & Compact Floating Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              {/* Semi-transparent backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-30 lg:hidden"
              />

              {/* Mobile Menu Panel */}
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full left-0 right-0 bg-[#060f1e]/98 border-b border-sky-500/30 px-4 py-4 space-y-4 shadow-2xl z-40 lg:hidden max-h-[82vh] overflow-y-auto rounded-b-3xl"
              >
                {/* Mobile Menu Links Grid (2 Columns for sleek compactness) */}
                <div className="grid grid-cols-2 gap-2">
                  {navLinks.map((link) => {
                    const IconComp = link.icon;
                    const isActive = currentTab === link.id;
                    return (
                      <button
                        key={link.id}
                        onClick={() => {
                          onNavigate(link.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`p-2.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-2 border text-left ${
                          isActive
                            ? 'bg-sky-500/15 border-sky-500/40 text-sky-300 font-bold'
                            : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                        }`}
                      >
                        <IconComp className={`w-4 h-4 shrink-0 ${isActive ? 'text-sky-400' : 'text-slate-400'}`} />
                        <span className="truncate">{link.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Mobile Action Buttons */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center gap-2">
                  <button
                    onClick={() => {
                      onOpenAppointment();
                      setMobileMenuOpen(false);
                    }}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 font-bold text-xs text-center cursor-pointer shadow-lg shadow-sky-500/25 flex items-center justify-center space-x-1.5"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book OPD Appointment</span>
                  </button>

                  <a
                    href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
                    className="px-3.5 py-3 rounded-xl bg-red-600/20 border border-red-500/40 text-red-400 font-bold text-xs flex items-center justify-center shrink-0"
                    title="Call 24/7 Emergency Dispatch"
                  >
                    <Phone className="w-4 h-4 animate-pulse" />
                  </a>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
