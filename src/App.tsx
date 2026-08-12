import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import gsap from 'gsap';
import { Navbar } from './components/layout/Navbar';
import { FloatingSideRail } from './components/layout/FloatingSideRail';
import { FloatingAIChatbot } from './components/layout/FloatingAIChatbot';
import { AppointmentModal } from './components/ui/AppointmentModal';
import { PageTransitionLoader } from './components/layout/PageTransitionLoader';
import { NeuralNetworkBackground } from './components/three/NeuralNetworkBackground';
import { FloatingMedicalParticles } from './components/three/FloatingMedicalParticles';
import { FluidGradientBackground } from './components/three/FluidGradientBackground';
import { WebGLDisplacementTransition } from './components/three/WebGLDisplacementTransition';
import { GlobalCursorSpotlight } from './components/ui/GlobalCursorSpotlight';
import { GlobalMagneticButtons } from './components/ui/GlobalMagneticButtons';
import { WhatsAppContactButton } from './components/common/WhatsAppContactButton';
import { BackgroundHospitalLogo } from './components/common/BackgroundHospitalLogo';
import { MovingDNABackground } from './components/three/MovingDNABackground';
import { Footer } from './components/layout/Footer';
import { FullViewSkeleton } from './components/ui/SkeletonLoader';
import { useGSAPBreathe } from './hooks/useGSAPBreathe';
import { useLenis } from './hooks/useLenis';

import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { HealthCardView } from './views/HealthCardView';
import { DepartmentsView } from './views/DepartmentsView';
import { DoctorsView } from './views/DoctorsView';
import { TechnologyView } from './views/TechnologyView';
import { PatientResourcesView } from './views/PatientResourcesView';
import { ContactView } from './views/ContactView';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isTabLoading, setIsTabLoading] = useState<boolean>(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState<boolean>(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState<boolean>(false);
  const [selectedDeptId, setSelectedDeptId] = useState<string | undefined>(undefined);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | undefined>(undefined);
  const [isHighContrast, setIsHighContrast] = useState<boolean>(false);

  const mainContainerRef = useRef<HTMLDivElement>(null);

  // Enable Lenis Smooth Scrolling across the application
  useLenis();

  // Enable GSAP Idle Breathing animation on all interactive glass panels
  useGSAPBreathe(2200);

  // Toggle WCAG High Contrast body class
  const handleToggleHighContrast = () => {
    setIsHighContrast((prev) => {
      const next = !prev;
      if (next) {
        document.body.classList.add('high-contrast-mode');
      } else {
        document.body.classList.remove('high-contrast-mode');
      }
      return next;
    });
  };

  // Animated Scroll Depth Progress Bar using Framer Motion
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // GSAP Spring-Physics Stagger animation on view change
  useEffect(() => {
    if (!mainContainerRef.current) return;

    const ctx = gsap.context(() => {
      // Find direct child sections inside the view container
      const sections = mainContainerRef.current?.querySelectorAll('.gsap-stagger-view > section, .gsap-stagger-view > div');
      if (sections && sections.length > 0) {
        gsap.fromTo(
          sections,
          { opacity: 0, y: 45, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'back.out(1.8)', // Organic spring-physics bounce entrance
            clearProps: 'transform,opacity',
          }
        );
      }
    }, mainContainerRef);

    return () => ctx.revert();
  }, [currentTab, isTabLoading]);

  const handleOpenAppointment = (deptId?: string, docId?: string) => {
    setSelectedDeptId(deptId);
    setSelectedDoctorId(docId);
    setIsAppointmentModalOpen(true);
  };

  const handleNavigate = (tab: string) => {
    if (tab === currentTab) return;
    setIsTabLoading(true);
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Brief skeleton presentation to prevent layout shifts
    setTimeout(() => {
      setIsTabLoading(false);
    }, 280);
  };

  return (
    <div className="min-h-screen bg-[#071120] text-slate-100 font-sans selection:bg-sky-500 selection:text-slate-950 flex flex-col relative overflow-x-hidden">
      {/* Top Viewport Scroll Depth Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400 origin-left z-[100] shadow-md shadow-sky-500/30"
      />

      {/* Global Cursor Spotlight Effect & Magnetic Buttons */}
      <GlobalCursorSpotlight />
      <GlobalMagneticButtons />

      {/* WebGL Displacement Shader Transition Loader */}
      <WebGLDisplacementTransition currentTab={currentTab} />

      {/* Interactive GLSL Fluid Gradient Background Shader */}
      <FluidGradientBackground />

      {/* 3D Neural Particle Network Background */}
      <NeuralNetworkBackground />

      {/* 3D Floating Medical Particles Background */}
      <FloatingMedicalParticles />

      {/* 3D Moving DNA Double-Helix Background */}
      <MovingDNABackground />

      {/* Semi-Transparent Fixed Hospital Logo Image Watermark */}
      <BackgroundHospitalLogo />

      {/* Background Ambient Lighting Mesh Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-sky-600/10 rounded-full blur-[160px] animate-pulse" />
        <div className="absolute top-1/3 -right-20 w-[500px] h-[500px] bg-teal-500/8 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 left-10 w-[550px] h-[550px] bg-sky-600/8 rounded-full blur-[150px]" />
      </div>

      {/* Navigation Header */}
      <Navbar
        currentTab={currentTab}
        onNavigate={handleNavigate}
        onOpenAppointment={() => handleOpenAppointment()}
        isHighContrast={isHighContrast}
        onToggleHighContrast={handleToggleHighContrast}
      />

      {/* Main Animated View Transition Area with GSAP Stagger Container */}
      <main ref={mainContainerRef} className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          {isTabLoading ? (
            <motion.div
              key="skeleton-loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <FullViewSkeleton type={currentTab} />
            </motion.div>
          ) : (
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="gsap-stagger-view"
            >
              {currentTab === 'home' && (
                <HomeView
                  onNavigate={handleNavigate}
                  onOpenAppointment={(deptId, docId) => handleOpenAppointment(deptId, docId)}
                />
              )}

              {currentTab === 'about' && (
                <AboutView onOpenAppointment={() => handleOpenAppointment()} />
              )}

              {currentTab === 'health-card' && (
                <HealthCardView onOpenAppointment={() => handleOpenAppointment()} />
              )}

              {currentTab === 'departments' && (
                <DepartmentsView onOpenAppointment={(deptId, docId) => handleOpenAppointment(deptId, docId)} />
              )}

              {currentTab === 'doctors' && (
                <DoctorsView onOpenAppointment={(deptId, docId) => handleOpenAppointment(deptId, docId)} />
              )}

              {currentTab === 'technology' && (
                <TechnologyView onOpenAppointment={() => handleOpenAppointment()} />
              )}

              {currentTab === 'resources' && (
                <PatientResourcesView onOpenAppointment={() => handleOpenAppointment()} />
              )}

              {currentTab === 'contact' && <ContactView />}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Persistent Floating Quick Action Rail & WhatsApp Contact Button */}
      <FloatingSideRail
        onOpenAppointment={() => handleOpenAppointment()}
        onToggleChatbot={() => setIsChatbotOpen(!isChatbotOpen)}
      />
      <WhatsAppContactButton />

      {/* Floating AI Care Navigator Assistant Chatbot */}
      <FloatingAIChatbot
        isOpen={isChatbotOpen}
        onClose={() => setIsChatbotOpen(false)}
        onOpenAppointment={() => {
          setIsChatbotOpen(false);
          handleOpenAppointment();
        }}
      />

      {/* Appointment Booking Wizard Modal */}
      <AppointmentModal
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
        preSelectedDeptId={selectedDeptId}
        preSelectedDoctorId={selectedDoctorId}
      />

      {/* Multi-layer Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenAppointment={() => handleOpenAppointment()}
      />
    </div>
  );
}
