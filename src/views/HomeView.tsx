import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Hero3DGlobe } from '../components/three/Hero3DGlobe';
import { DNAHelix3D } from '../components/three/DNAHelix3D';
import { HeroSceneLighting } from '../components/three/HeroSceneLighting';
import { CinematicHeroScene } from '../components/three/CinematicHeroScene';
import { WebGLDepthParallax } from '../components/three/WebGLDepthParallax';
import { GlassRefractionPanel } from '../components/ui/GlassRefractionPanel';
import { MagneticBookingButton } from '../components/common/MagneticBookingButton';
import { Equipment3DViewer } from '../components/three/Equipment3DViewer';
import { HumanAnatomy3D } from '../components/three/HumanAnatomy3D';
import { MedicalVisualizationCanvas } from '../components/three/MedicalVisualizationCanvas';
import { AnimatedStatCard } from '../components/common/AnimatedStatCard';
import { EmergencyAmbulanceTicker } from '../components/common/EmergencyAmbulanceTicker';
import { DailyHealthTips } from '../components/common/DailyHealthTips';
import { PatientTestimonials } from '../components/common/PatientTestimonials';
import { EmergencyCapacityMonitor } from '../components/common/EmergencyCapacityMonitor';
import { CareJourneyMap } from '../components/common/CareJourneyMap';
import { HumanAnatomyExplorer } from '../components/three/HumanAnatomyExplorer';
import { HospitalFloorMap } from '../components/common/HospitalFloorMap';
import { PatientOverviewDashboard } from '../components/common/PatientOverviewDashboard';
import { AISymptomTriageWizard } from '../components/common/AISymptomTriageWizard';
import { HealthCheckupCustomizer } from '../components/common/HealthCheckupCustomizer';
import { ProcedureRoadmapGuide } from '../components/common/ProcedureRoadmapGuide';
import { DigitalPatientPassport } from '../components/common/DigitalPatientPassport';
import { CardiacRhythmMonitor } from '../components/common/CardiacRhythmMonitor';
import { AmbulanceRouteTracker } from '../components/common/AmbulanceRouteTracker';
import { HospitalPhotoCube3D } from '../components/three/HospitalPhotoCube3D';
import { HospitalFacility3DGrid } from '../components/three/HospitalFacility3DGrid';
import { ClinicalServicesGIFGrid } from '../components/home/ClinicalServicesGIFGrid';
import { HighTechRadiologyShowcase } from '../components/home/HighTechRadiologyShowcase';
import { HealthAwarenessLifestyleHub } from '../components/home/HealthAwarenessLifestyleHub';
import { useGSAPMagnetic } from '../hooks/useGSAPMagnetic';
import { HOSPITAL_INFO, DEPARTMENTS, DOCTORS, PATIENT_JOURNEY, HEALTH_BLOGS } from '../data/hospitalData';
import { Phone, Calendar, ArrowRight, ShieldCheck, Activity, Award, Users, Heart, Zap, Sparkles, CheckCircle2, ChevronRight, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HomeViewProps {
  onNavigate: (tab: string) => void;
  onOpenAppointment: (deptId?: string, docId?: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onOpenAppointment }) => {
  const [activeDeptTab, setActiveDeptTab] = useState<string>('orthopedics');
  const [selectedBlog, setSelectedBlog] = useState<typeof HEALTH_BLOGS[0] | null>(null);

  const heroImageRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroGlobeRef = useRef<HTMLDivElement>(null);
  const heroDnaRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // GSAP Magnetic Attraction Effect for CTA Buttons with Blue Glow Expansion
  const primaryCtaRef = useGSAPMagnetic<HTMLButtonElement>({
    strength: 0.38,
    scale: 1.08,
    glowColor: 'rgba(56, 189, 248, 0.85)',
    enableGlow: true,
  });

  const secondaryCtaRef = useGSAPMagnetic<HTMLButtonElement>({
    strength: 0.32,
    scale: 1.06,
    glowColor: 'rgba(14, 165, 233, 0.75)',
    enableGlow: true,
  });

  const activeDept = DEPARTMENTS.find((d) => d.id === activeDeptTab) || DEPARTMENTS[0];
  const activeDeptDoctors = DOCTORS.filter((d) => d.departmentId === activeDeptTab);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedBlog) {
        setSelectedBlog(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedBlog]);

  // GSAP Multi-layered ScrollTrigger Parallax Effect
  useEffect(() => {
    const imgEl = heroImageRef.current;
    const textEl = heroTextRef.current;
    const globeEl = heroGlobeRef.current;
    const dnaEl = heroDnaRef.current;
    const secEl = sectionRef.current;

    if (!secEl) return;

    const ctx = gsap.context(() => {
      // 1. Hospital Image background parallax velocity
      if (imgEl) {
        gsap.to(imgEl, {
          yPercent: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: secEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 2. Foreground text overlay velocity
      if (textEl) {
        gsap.to(textEl, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: secEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 3. 3D Globe card velocity
      if (globeEl) {
        gsap.to(globeEl, {
          yPercent: -15,
          ease: 'none',
          scrollTrigger: {
            trigger: secEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 4. DNA Helix background velocity
      if (dnaEl) {
        gsap.to(dnaEl, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: secEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, secEl);

    return () => ctx.revert();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div className="space-y-20 pb-16">
      {/* 1. CINEMATIC HERO SECTION WITH HOSPITAL BUILDING PHOTO & BLENDED 3D GLOBE */}
      <section ref={sectionRef} className="relative pt-8 pb-12 overflow-hidden rounded-3xl mx-2 sm:mx-6 border border-sky-500/20 shadow-2xl bg-[#030914]/90">
        {/* Hospital Building Facade Backdrop with Multi-Layered Blended Veil & WebGL Volumetric DepthMap Parallax */}
        <div ref={heroImageRef} className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <WebGLDepthParallax imageUrl={HOSPITAL_INFO.hospitalImageUrl} className="opacity-40" />
          <img
            src={HOSPITAL_INFO.hospitalImageUrl}
            alt="Aditya Medicare Hospitals Exterior Facade"
            className="w-full h-[120%] object-cover object-center filter brightness-[0.45] contrast-125 saturate-110 opacity-20 animate-pulse duration-[8000ms]"
          />
          {/* Multi-layered Gradient Mesh Overlay for Legibility & 3D Globe Light Blending */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#030914] via-[#030914]/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030914] via-transparent to-[#030914]/70" />
          <div className="absolute top-1/3 left-1/4 w-[700px] h-[700px] bg-sky-500/10 rounded-full blur-[160px]" />
        </div>

        {/* HeroSceneLighting: Three.js Point Light Source & Volumetric Light Beam */}
        <HeroSceneLighting />

        {/* Cinematic 3D Hospital Architecture Model with Dynamic Fresnel Edge-Glow Backdrop */}
        <CinematicHeroScene />

        {/* Rotating 3D DNA Helix Background Element */}
        <div ref={heroDnaRef} className="absolute right-0 top-0 bottom-0 w-full lg:w-1/2 pointer-events-none z-0">
          <DNAHelix3D />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Hero Left Content Column with Parallax */}
            <div ref={heroTextRef} className="lg:col-span-6 space-y-6 text-center lg:text-left z-10">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-sky-500/20 via-teal-500/20 to-emerald-500/20 border border-sky-400/40 text-sky-300 text-xs font-semibold shadow-md">
                <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
                <span>NABH & ISO 9001:2015 ACCREDITED TERTIARY CARE</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.15]">
                Pioneering <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400">3D Robotic Surgery</span> & Modern Healthcare in Guntur.
              </h1>

              <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {HOSPITAL_INFO.name} offers sub-millimeter MISSO Robotic Knee Replacements, 3.0 Tesla Siemens MRI diagnostic suite, 24/7 Primary Angioplasty Cath Lab, and Level-3 Emergency Trauma Center.
              </p>

              {/* Hero Action Buttons with Magnetic Elasticity & Liquid Ripple Effect */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <MagneticBookingButton onClick={() => onOpenAppointment()} label="Book OPD Appointment" />

                <button
                  ref={secondaryCtaRef}
                  onClick={() => onNavigate('technology')}
                  className="px-6 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 font-semibold text-xs md:text-sm border border-sky-500/30 transition-all flex items-center space-x-2 cursor-pointer shadow-md"
                >
                  <span>Explore 3D Medical Tech</span>
                  <ArrowRight className="w-4 h-4 text-sky-400" />
                </button>
              </div>

              {/* GSAP Animated Stat Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-800/80">
                <AnimatedStatCard number={100} suffix="+" label="Hospital Beds" sublabel="ICU & Private Wings" icon={<Activity className="w-4 h-4" />} />
                <AnimatedStatCard number={50000} suffix="+" label="Happy Patients" sublabel="99.8% Success Rate" icon={<Users className="w-4 h-4" />} />
                <AnimatedStatCard number={25} suffix="+" label="Senior Consultants" sublabel="Super Specialists" icon={<Award className="w-4 h-4" />} />
                <AnimatedStatCard number={15} suffix=" Mins" label="Emergency Triage" sublabel="Sub-15 Min Response" icon={<Phone className="w-4 h-4 text-red-400" />} />
              </div>

              {/* Integrated Real-Time GSAP Cardiac Rhythm ECG Monitor */}
              <div className="pt-2">
                <CardiacRhythmMonitor compact />
              </div>
            </div>

            {/* Hero Right Column: 3D Digital Twin Globe Canvas Blended with Hospital Image */}
            <div ref={heroGlobeRef} className="lg:col-span-6 z-10">
              <Hero3DGlobe />
            </div>
          </div>
        </div>
      </section>

      {/* 1B. EMERGENCY AMBULANCE TICKER WITH ECG HEART RATE LINE */}
      <EmergencyAmbulanceTicker />

      {/* 1B-2. ADITYA HEALTH CARD PROMOTIONAL BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#081f3d] via-[#09284f] to-[#041124] border border-amber-400/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-3 text-center md:text-left relative z-10">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-mono font-bold">
              <span>★ OFFICIAL ADITYA HEALTH CARD • REG FEE ₹499/- (VALID 3 YRS)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Get 2 Free OP Consultations + 20% OFF Lab, Radiology & Surgeries
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
              Includes Basic Health Checkup at ₹499/-, CT Angiography at ₹4,999/-, MRI Brain at ₹2,999/-, plus WhatsApp SPOC registration (+91 9100049445 / +91 7331110873).
            </p>
          </div>

          <div className="shrink-0 relative z-10">
            <button
              onClick={() => onNavigate('health-card')}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 text-slate-950 font-black text-xs sm:text-sm shadow-xl shadow-amber-400/20 hover:scale-105 transition-all cursor-pointer flex items-center space-x-2"
            >
              <span>Explore Health Card Packages →</span>
            </button>
          </div>
        </div>
      </section>

      {/* 1C. REAL-TIME 24/7 AMBULANCE ROUTE TELEMETRY & GPS TRACKER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <AmbulanceRouteTracker />
      </section>

      {/* 2. FLOATING MEDICAL STATUS & ACCREDITATIONS BADGES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <motion.div variants={itemVariants} className="glass-panel p-5 rounded-2xl bg-[#0a182e]/90 border border-slate-800/90 hover:border-sky-500/40 transition-all duration-300 flex items-start space-x-3.5 group shadow-lg">
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 group-hover:scale-110 transition-transform">
              <Phone className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">24/7 Trauma Emergency</h4>
              <p className="text-xs text-slate-300 mt-0.5">Sub-15 Min Emergency Response Protocol & ALS Ambulances.</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-panel p-5 rounded-2xl bg-[#0a182e]/90 border border-slate-800/90 hover:border-sky-500/40 transition-all duration-300 flex items-start space-x-3.5 group shadow-lg">
            <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">NABH & ISO Certified</h4>
              <p className="text-xs text-slate-300 mt-0.5">National Accreditation Board for Hospitals & Healthcare.</p>
            </div>
          </motion.div>

          {/* 3rd Box: 3D-styled Carousel Grid of High-Quality Hospital Facility Images */}
          <motion.div variants={itemVariants} className="h-[140px] relative">
            <HospitalFacility3DGrid className="w-full h-full" />
          </motion.div>

          <motion.div variants={itemVariants} className="glass-panel p-5 rounded-2xl bg-[#0a182e]/90 border border-slate-800/90 hover:border-sky-500/40 transition-all duration-300 flex items-start space-x-3.5 group shadow-lg">
            <div className="p-3 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400 group-hover:scale-110 transition-transform">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">MISSO Robotic Surgery</h4>
              <p className="text-xs text-slate-300 mt-0.5">Sub-millimeter accuracy & 24-hour post-op walkability.</p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 3. CENTERS OF EXCELLENCE - INTERACTIVE TABS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">ADVANCED SPECIALITIES</span>
          <h2 className="text-2xl md:text-3xl font-bold text-white">Centers of Excellence</h2>
          <p className="text-slate-300 text-xs md:text-sm">
            Select a clinical speciality below to explore procedures, key technology, and assigned senior consultants.
          </p>
        </div>

        {/* Tab Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-8">
          {DEPARTMENTS.map((dept) => {
            const isActive = activeDeptTab === dept.id;
            return (
              <button
                key={dept.id}
                onClick={() => setActiveDeptTab(dept.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer relative ${
                  isActive
                    ? 'text-slate-950 font-bold bg-gradient-to-r from-sky-400 to-teal-400 shadow-lg shadow-sky-500/25 scale-105'
                    : 'bg-[#0a182e] text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {dept.name}
              </button>
            );
          })}
        </div>

        {/* Tab Active Card Showcase with Motion Fade */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDeptTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="p-6 md:p-8 rounded-3xl bg-[#0a182e]/90 border border-sky-500/30 shadow-2xl backdrop-blur-xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4 text-slate-200">
                <h3 className="text-2xl font-bold text-white">{activeDept.name}</h3>
                <p className="text-xs md:text-sm leading-relaxed text-slate-300">{activeDept.fullDescription}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-[#060e1a] p-3.5 rounded-2xl border border-slate-800/80">
                    <h5 className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-2">Key Clinical Services:</h5>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {activeDept.keyServices.map((service, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-2 shrink-0 mt-0.5" />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#060e1a] p-3.5 rounded-2xl border border-slate-800/80">
                    <h5 className="text-xs font-bold text-teal-300 uppercase tracking-wider mb-2">Technology & OTs:</h5>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {(activeDept.technologyUsed || [
                        'MISSO Robotic Surgery Console',
                        '24/7 Primary Cath Lab Fluoroscopy',
                        '128-Slice CT & 3T Siemens MRI',
                        'Modular HEPA Laminar Flow OT'
                      ]).map((tech, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mr-2 shrink-0 mt-1.5" />
                          <span>{tech}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => onOpenAppointment(activeDept.id)}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-400 hover:to-teal-400 text-slate-950 font-bold text-xs cursor-pointer shadow-lg shadow-sky-500/20"
                  >
                    Book Speciality Consultation
                  </button>
                  <button
                    onClick={() => onNavigate('departments')}
                    className="px-5 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 cursor-pointer"
                  >
                    View All Specialities
                  </button>
                </div>
              </div>

              {/* Department Consultants Preview */}
              <div className="lg:col-span-5 space-y-3">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Chief Consultants in {activeDept.name}:</h5>
                <div className="space-y-3">
                  {activeDeptDoctors.map((doc) => (
                    <div key={doc.id} className="p-4 rounded-2xl bg-[#060e1a] border border-slate-800 flex items-center space-x-4 hover:border-sky-500/30 transition-colors">
                      <img src={doc.photoUrl} alt={doc.name} className="w-14 h-14 rounded-2xl object-cover border border-sky-500/30" />
                      <div className="min-w-0 flex-1">
                        <h6 className="text-xs font-bold text-white truncate">{doc.name}</h6>
                        <p className="text-[11px] text-sky-400 truncate">{doc.designation}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{doc.qualification}</p>
                        <button
                          onClick={() => onOpenAppointment(activeDept.id, doc.id)}
                          className="mt-2 text-[10px] text-emerald-400 hover:underline font-bold flex items-center space-x-1 cursor-pointer"
                        >
                          <span>Schedule Appointment</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 4. 3D MEDICAL EQUIPMENT SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <Equipment3DViewer />
      </section>

      {/* 4B. 15-DEPARTMENT CLINICAL SERVICES GIF GRID */}
      <ClinicalServicesGIFGrid onSelectDept={(deptId) => onOpenAppointment(deptId)} />

      {/* 4C. HIGH-TECH RADIOLOGY 128-SLICE CT SCANNER SHOWCASE */}
      <HighTechRadiologyShowcase onOpenAppointment={() => onOpenAppointment()} />

      {/* 5. 3D ANATOMICAL BODY EXPLORER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <HumanAnatomy3D onBookAppointment={(deptId) => onOpenAppointment(deptId)} />
      </section>

      {/* 5B. THREE.JS + GSAP 3D ANATOMICAL EXPLORER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <HumanAnatomyExplorer onBookAppointment={(deptId) => onOpenAppointment(deptId)} />
      </section>

      {/* 5C. HEALTH AWARENESS & HEALTHY LIFESTYLE HUB */}
      <HealthAwarenessLifestyleHub />

      {/* 5C. FRAMER MOTION SVG CARE JOURNEY MAP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <CareJourneyMap onOpenAppointment={(deptId) => onOpenAppointment(deptId)} />
      </section>

      {/* 5D. 3D CARDIAC & ANATOMICAL VISUALIZATION CANVAS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <MedicalVisualizationCanvas />
      </section>

      {/* 6. DOCTORS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">DISTINGUISHED FACULTY</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">Senior Medical Specialists</h2>
            <p className="text-slate-300 text-xs md:text-sm mt-1">Consult with highly experienced Chief Surgeons and Consultants in Guntur.</p>
          </div>

          <button
            onClick={() => onNavigate('doctors')}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sky-400 font-semibold text-xs cursor-pointer flex items-center space-x-2"
          >
            <span>View All Doctors Directory</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {DOCTORS.slice(0, 6).map((doc) => (
            <motion.div
              key={doc.id}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="glass-panel p-5 rounded-3xl bg-[#0a182e]/90 border border-slate-800 hover:border-sky-500/40 transition-all duration-300 space-y-4 flex flex-col justify-between group shadow-xl"
            >
              <div className="space-y-3">
                <div className="relative rounded-2xl overflow-hidden h-48 bg-slate-950 border border-slate-800">
                  <img src={doc.photoUrl} alt={doc.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md text-[10px] font-bold text-emerald-400 border border-emerald-500/30 flex items-center space-x-1">
                    <Star className="w-3 h-3 fill-emerald-400" />
                    <span>{doc.rating} ({doc.patientsTreated})</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wider">{doc.departmentName}</span>
                  <h3 className="text-base font-bold text-white mt-0.5">{doc.name}</h3>
                  <p className="text-xs text-slate-300 font-medium">{doc.designation}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{doc.qualification}</p>
                </div>

                <div className="text-[11px] text-slate-300 space-y-1 bg-[#060e1a] p-2.5 rounded-xl border border-slate-800">
                  <div><strong>Experience:</strong> {doc.experience}</div>
                  <div><strong>OPD Hours:</strong> {doc.opdSchedule}</div>
                </div>
              </div>

              <button
                onClick={() => onOpenAppointment(doc.departmentId, doc.id)}
                className="w-full py-2.5 rounded-xl bg-sky-500/10 hover:bg-sky-500 text-sky-400 hover:text-slate-950 font-bold text-xs border border-sky-500/30 transition-all cursor-pointer"
              >
                Book Consultation
              </button>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 7. PATIENT CARE JOURNEY TIMELINE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-[#0a182e] via-[#081d36] to-[#050d18] border border-sky-500/30 space-y-8 shadow-2xl">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">5-STEP PATIENT CARE PROTOCOL</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Your Seamless Healing Journey</h2>
            <p className="text-slate-300 text-xs md:text-sm">
              From instant online slot booking to 3D diagnostics and 24-hour mobility recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {PATIENT_JOURNEY.map((step, idx) => (
              <motion.div
                key={step.step || step.stepNumber || idx}
                whileHover={{ y: -4 }}
                className="glass-panel p-4 rounded-2xl bg-[#060e1a]/90 border border-slate-800 space-y-3 relative group hover:border-sky-500/40 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-sky-400 font-mono">{step.stepNumber}</span>
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-sky-500/10 text-sky-300 border border-sky-500/30">
                    {step.highlight}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-white">{step.title}</h4>
                <p className="text-[11px] text-slate-300 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7B. AI CLINICAL SYMPTOM TRIAGE WIZARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <AISymptomTriageWizard onOpenAppointment={onOpenAppointment} />
      </section>

      {/* 7C. STEP-BY-STEP PROCEDURE & RECOVERY ROADMAP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <ProcedureRoadmapGuide onOpenAppointment={onOpenAppointment} />
      </section>

      {/* 7D. MASTER EXECUTIVE HEALTH CHECKUP PACKAGE CUSTOMIZER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <HealthCheckupCustomizer onOpenAppointment={onOpenAppointment} />
      </section>

      {/* 7E. DIGITAL PATIENT PASSPORT & HEALTH PORTAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <DigitalPatientPassport onOpenAppointment={() => onOpenAppointment()} />
      </section>

      {/* 7F. LIVE EMERGENCY CAPACITY TELEMETRY MONITOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <EmergencyCapacityMonitor />
      </section>

      {/* 7G. INTERACTIVE 3D DIGITAL FACILITY FLOOR MAP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <HospitalFloorMap onOpenAppointment={onOpenAppointment} />
      </section>

      {/* 7D. SECURE PATIENT OVERVIEW DASHBOARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <PatientOverviewDashboard />
      </section>

      {/* 7E. DAILY HEALTH TIPS & PATIENT TESTIMONIALS CAROUSEL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <DailyHealthTips />
          </div>
          <div className="lg:col-span-7">
            <PatientTestimonials />
          </div>
        </div>
      </section>

      {/* 8. HEALTH BLOGS & EDUCATIONAL TALKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">HEALTH EDUCATION</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">Medical Guides & Doctor Articles</h2>
            <p className="text-slate-300 text-xs md:text-sm mt-1">Read expert healthcare insights from chief surgeons at Aditya Medicare.</p>
          </div>

          <button
            onClick={() => onNavigate('resources')}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sky-400 font-semibold text-xs cursor-pointer flex items-center space-x-2"
          >
            <span>Browse All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HEALTH_BLOGS.map((blog) => (
            <motion.div
              key={blog.id}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedBlog(blog)}
              className="glass-panel p-5 rounded-3xl bg-[#0a182e]/90 border border-slate-800 hover:border-sky-500/40 transition-all cursor-pointer space-y-4 group shadow-lg"
            >
              <div className="relative h-44 rounded-2xl overflow-hidden bg-slate-950">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md text-[10px] font-bold text-sky-300 border border-sky-500/30">
                  {blog.category}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors line-clamp-2">{blog.title}</h3>
                <p className="text-xs text-slate-300 line-clamp-2">{blog.summary}</p>
                <div className="pt-2 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800">
                  <span>{blog.doctorName}</span>
                  <span>{blog.readTime}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ARTICLE READER MODAL WITH ANIMATED FADE */}
      <AnimatePresence>
        {selectedBlog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-[#091628] border border-sky-500/30 p-6 space-y-4 text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-mono text-sky-400 uppercase">{selectedBlog.category}</span>
                <button onClick={() => setSelectedBlog(null)} className="p-1.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white cursor-pointer">
                  ✕
                </button>
              </div>

              <h3 className="text-xl font-bold">{selectedBlog.title}</h3>
              <p className="text-xs text-sky-300">By {selectedBlog.doctorName} • {selectedBlog.doctorSpecialty}</p>

              <div className="space-y-3 text-xs text-slate-300 leading-relaxed pt-2">
                {selectedBlog.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end">
                <button onClick={() => setSelectedBlog(null)} className="px-5 py-2 rounded-xl bg-sky-500 text-slate-950 font-bold text-xs cursor-pointer shadow-md">
                  Close Article
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
