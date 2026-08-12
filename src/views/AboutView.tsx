import React from 'react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { HOSPITAL_FACILITY_MEDIA, HOSPITAL_LOGOS_MEDIA } from '../data/hospitalMedia';
import { ShieldCheck, Award, Building, Activity, Users, Phone, Medal, Camera, CheckCircle2 } from 'lucide-react';
import { InteractiveFacilityTour } from '../components/about/InteractiveFacilityTour';
import { AnimatedAwardCard } from '../components/ui/AnimatedAwardCard';
import { MedicalParticleMorph } from '../components/three/MedicalParticleMorph';

interface AboutViewProps {
  onOpenAppointment: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onOpenAppointment }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-16">
      {/* Hero Banner */}
      <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-[#061224] via-[#092242] to-[#040d1a] border border-sky-500/30 text-white space-y-4 shadow-2xl">
        <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">ABOUT ADITYA MEDICARE HOSPITALS</span>
        <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
          Pioneering Advanced Medical Excellence with Compassion in Guntur.
        </h1>
        <p className="text-slate-300 text-xs md:text-sm max-w-3xl leading-relaxed">
          Established in 2018, Aditya Medicare Hospitals is a 100+ bed NABH and ISO 9001:2015 accredited tertiary healthcare facility offering round-the-clock emergency, 3.0T MRI diagnostics, MISSO Surgical Robotics, and 24/7 Primary Angioplasty Cath Lab capabilities.
        </p>
      </div>

      {/* Hospital Campus & Facility Media Gallery */}
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono text-teal-400 uppercase tracking-widest flex items-center justify-center space-x-1.5">
            <Camera className="w-3.5 h-3.5 text-sky-400" />
            <span>CAMPUS MEDIA & HIGH-RESOLUTION PHOTOGRAPHY</span>
          </span>
          <h2 className="text-2xl font-extrabold text-white">
            State-of-the-Art Tertiary Care Infrastructure
          </h2>
          <p className="text-xs text-slate-300 max-w-xl mx-auto">
            Take a visual tour of our NABH-accredited facilities located at the heart of Guntur, Andhra Pradesh.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOSPITAL_FACILITY_MEDIA.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="rounded-3xl bg-[#060e1a] border border-slate-800 overflow-hidden shadow-xl hover:border-sky-500/40 transition-all flex flex-col justify-between group"
            >
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060e1a] via-transparent to-transparent opacity-80" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-sky-500/30 text-[10px] font-bold text-sky-400 uppercase">
                  {item.category}
                </span>
              </div>

              <div className="p-5 space-y-2">
                <h3 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Core Infrastructure Specifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-[#060e1a] border border-slate-800 space-y-3">
          <Building className="w-8 h-8 text-sky-400" />
          <h3 className="text-lg font-bold text-white">100+ Bed Tertiary Care</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Including 100 dedicated Intensive Care Unit (ICU) beds equipped with advanced multi-para monitoring, invasive/non-invasive ventilators, and Level-III trauma specialists.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-[#060e1a] border border-slate-800 space-y-3">
          <Activity className="w-8 h-8 text-emerald-400" />
          <h3 className="text-lg font-bold text-white">8 Modular Operation OTs</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Ultra-clean laminar airflow systems, seamless anti-bacterial surfaces, C-Arm imaging, and integration with the MISSO Surgical Robotic system for zero infection risk.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-[#060e1a] border border-slate-800 space-y-3">
          <ShieldCheck className="w-8 h-8 text-teal-400" />
          <h3 className="text-lg font-bold text-white">NABH & ISO Quality Standard</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Adheres strictly to National Accreditation Board for Hospitals guidelines for patient safety, clinical audits, medication handling, and zero infection rates.
          </p>
        </div>
      </div>

      {/* GSAP & React Three Fiber Medical Particle Morph Section */}
      <div id="about-particle-morph-section" className="space-y-4">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">3D PARTICLE NETWORK SYNTAX</span>
          <h2 className="text-2xl font-extrabold text-white">Real-Time GSAP Medical Symbol Particle Morph</h2>
          <p className="text-xs text-slate-300 max-w-xl mx-auto">
            Interactive 3D particle field that physically transforms neural network nodes into a Caduceus medical symbol as you scroll into the About section.
          </p>
        </div>
        <MedicalParticleMorph triggerSectionId="about-particle-morph-section" />
      </div>

      {/* Interactive Facility Tour section with GSAP ScrollTrigger */}
      <InteractiveFacilityTour />

      {/* Accreditations & Gold-Standard Awards Grid */}
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono text-amber-400 uppercase tracking-widest">NATIONAL & INTERNATIONAL RECOGNITION</span>
          <h3 className="text-2xl font-extrabold text-white">Gold-Standard Healthcare Accreditations</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOSPITAL_INFO.accreditations.map((acc, idx) => (
            <AnimatedAwardCard
              key={idx}
              title={acc.title}
              desc={acc.desc}
              category={idx % 2 === 0 ? 'NABH Accredited' : 'ISO Quality'}
              year="2026"
              icon={<Medal className="w-7 h-7 text-amber-400" />}
            />
          ))}
        </div>
      </div>

      {/* Hospital Location & Emergency Contacts */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-[#081d36] to-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-xl font-bold text-white">24/7 Emergency & Ambulance Dispatch</h3>
          <p className="text-xs text-slate-300">
            Located beside National Highway, Guntur. Our ALS Ambulances are equipped with ventilators, defibrillators, and trained paramedics.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <a
            href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
            className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center space-x-2 shadow-lg shadow-red-600/30 transition-all"
          >
            <Phone className="w-4 h-4 animate-bounce" />
            <span>Call 0863-294-4444</span>
          </a>

          <button
            onClick={onOpenAppointment}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/20 cursor-pointer transition-all"
          >
            Book OPD Slot
          </button>
        </div>
      </div>
    </div>
  );
};
