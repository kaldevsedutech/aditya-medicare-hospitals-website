import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Navbar } from './components/layout/Navbar';
import { FloatingSideRail } from './components/layout/FloatingSideRail';
import { FloatingAIChatbot } from './components/layout/FloatingAIChatbot';
import { AppointmentModal } from './components/ui/AppointmentModal';
import { PageTransitionLoader } from './components/layout/PageTransitionLoader';
import { GlobalCursorSpotlight } from './components/ui/GlobalCursorSpotlight';
import { GlobalMagneticButtons } from './components/ui/GlobalMagneticButtons';
import { WhatsAppContactButton } from './components/common/WhatsAppContactButton';
import { BackgroundHospitalLogo } from './components/common/BackgroundHospitalLogo';
import { Footer } from './components/layout/Footer';
import { FullViewSkeleton } from './components/ui/SkeletonLoader';
import { useGSAPBreathe } from './hooks/useGSAPBreathe';
import { useLenis } from './hooks/useLenis';

import { HomeView } from './views/HomeView';

// Lazy-load secondary views & heavy 3D background elements for instant initial page load
const AboutView = lazy(() => import('./views/AboutView').then(m => ({ default: m.AboutView })));
const HealthCardView = lazy(() => import('./views/HealthCardView').then(m => ({ default: m.HealthCardView })));
const DepartmentsView = lazy(() => import('./views/DepartmentsView').then(m => ({ default: m.DepartmentsView })));
const DoctorsView = lazy(() => import('./views/DoctorsView').then(m => ({ default: m.DoctorsView })));
const TechnologyView = lazy(() => import('./views/TechnologyView').then(m => ({ default: m.TechnologyView })));
const PatientResourcesView = lazy(() => import('./views/PatientResourcesView').then(m => ({ default: m.PatientResourcesView })));
const ContactView = lazy(() => import('./views/ContactView').then(m => ({ default: m.ContactView })));

const NeuralNetworkBackground = lazy(() => import('./components/three/NeuralNetworkBackground').then(m => ({ default: m.NeuralNetworkBackground })));
const FloatingMedicalParticles = lazy(() => import('./components/three/FloatingMedicalParticles').then(m => ({ default: m.FloatingMedicalParticles })));
const FluidGradientBackground = lazy(() => import('./components/three/FluidGradientBackground').then(m => ({ default: m.FluidGradientBackground })));
const MovingDNABackground = lazy(() => import('./components/three/MovingDNABackground').then(m => ({ default: m.MovingDNABackground })));
const WebGLDisplacementTransition = lazy(() => import('./components/three/WebGLDisplacementTransition').then(m => ({ default: m.WebGLDisplacementTransition })));

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isTabLoading, setIsTabLoading] = useState<boolean>(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState<boolean>(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState<boolean>(false);
  const [selectedDeptId, setSelectedDeptId] = useState<string | undefined>(undefined);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | undefined>(undefined);
  const [isHighContrast, setIsHighContrast] = useState<boolean>(false);

  const mainContainerRef = useRef<HTMLDivElement>(null);

  // Enable Lenis Smooth Scrolling
  useLenis();

  // Enable GSAP Idle Breathing
  useGSAPBreathe(3000);

  // Toggle WCAG High Contrast body class
  const handleToggleHighContrast = () => {
    setIsHighContrast((prev) => !prev);
    document.body.classList.toggle('high-contrast');
  };

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const handleOpenAppointment = (deptId?: string, doctorId?: string) => {
    setSelectedDeptId(deptId);
    setSelectedDoctorId(doctorId);
    setIsAppointmentModalOpen(true);
  };

  const handleNavigate = (tab: string) => {
    if (tab === currentTab) return;
    setIsTabLoading(true);
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
      setIsTabLoading(false);
    }, 200);
  };

  return (
    <div className="min-h-screen bg-[#071120] text-slate-100 font-sans selection:bg-sky-500 selection:text-slate-950 flex flex-col relative overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400 origin-left z-[100] shadow-md shadow-sky-500/30"
      />

      {/* Global Cursor Spotlight Effect & Magnetic Buttons */}
      <GlobalCursorSpotlight />
      <GlobalMagneticButtons />

      {/* Lazy Loaded WebGL Shaders & 3D Background Layers */}
      <Suspense fallback={null}>
        <WebGLDisplacementTransition currentTab={currentTab} />
        <FluidGradientBackground />
        <NeuralNetworkBackground />
        <FloatingMedicalParticles />
        <MovingDNABackground />
      </Suspense>

      {/* Semi-Transparent Fixed Hospital Logo Image Watermark */}
      <BackgroundHospitalLogo />

      {/* Background Ambient Lighting Mesh Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-sky-600/10 rounded-full blur-[160px]" />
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

      {/* Page Content View Router */}
      <main ref={mainContainerRef} className="flex-1 relative z-10 pt-20">
        <Suspense fallback={<FullViewSkeleton />}>
          {isTabLoading ? (
            <FullViewSkeleton />
          ) : (
            <>
              {currentTab === 'home' && (
                <HomeView
                  onNavigate={handleNavigate}
                  onOpenAppointment={handleOpenAppointment}
                />
              )}
              {currentTab === 'about' && (
                <AboutView
                  onNavigate={handleNavigate}
                  onOpenAppointment={handleOpenAppointment}
                />
              )}
              {currentTab === 'health-card' && (
                <HealthCardView onOpenAppointment={handleOpenAppointment} />
              )}
              {currentTab === 'specialties' && (
                <DepartmentsView onOpenAppointment={handleOpenAppointment} />
              )}
              {currentTab === 'doctors' && (
                <DoctorsView onOpenAppointment={handleOpenAppointment} />
              )}
              {currentTab === 'technology' && (
                <TechnologyView onOpenAppointment={handleOpenAppointment} />
              )}
              {currentTab === 'patient-resources' && (
                <PatientResourcesView onOpenAppointment={handleOpenAppointment} />
              )}
              {currentTab === 'contact' && (
                <ContactView onOpenAppointment={handleOpenAppointment} />
              )}
            </>
          )}
        </Suspense>
      </main>

      {/* Footer Section */}
      <Footer onNavigate={handleNavigate} onOpenAppointment={handleOpenAppointment} />

      {/* Desktop Floating Side Action Bar */}
      <FloatingSideRail
        onOpenAppointment={() => handleOpenAppointment()}
        onToggleChatbot={() => setIsChatbotOpen((prev) => !prev)}
      />

      {/* Floating 24/7 Official WhatsApp Desk Button */}
      <WhatsAppContactButton />

      {/* 24/7 AI Health Assistant Drawer */}
      <FloatingAIChatbot
        isOpen={isChatbotOpen}
        onClose={() => setIsChatbotOpen(false)}
        onOpenAppointment={() => handleOpenAppointment()}
      />

      {/* OPD Appointment Booking Modal */}
      <AppointmentModal
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
        defaultDepartmentId={selectedDeptId}
        defaultDoctorId={selectedDoctorId}
      />

      {/* Initial Page Loading Overlay Animation */}
      <PageTransitionLoader />
    </div>
  );
}
