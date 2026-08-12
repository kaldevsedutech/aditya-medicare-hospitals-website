import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ShieldCheck,
  CreditCard,
  QrCode,
  Sparkles,
  CheckCircle2,
  Phone,
  MessageSquare,
  Award,
  Clock,
  MapPin,
  Heart,
  Activity,
  Percent,
  FileText,
  UserCheck,
  ChevronRight,
  Info,
  CheckSquare,
  Square,
  Sliders,
  Download,
  Share2,
  Lock,
  Plus
} from 'lucide-react';
import { GlassRefractionPanel } from '../components/ui/GlassRefractionPanel';
import { PBRMedicalIcon } from '../components/three/PBRMedicalIcon';
import { HospitalPhotoCube3D } from '../components/three/HospitalPhotoCube3D';
import { Animated3DHealthCard } from '../components/common/Animated3DHealthCard';
import { TiltCard3D, ParallaxLayer3D } from '../components/ui/TiltCard3D';

gsap.registerPlugin(ScrollTrigger);

interface HealthCardViewProps {
  onOpenAppointment: () => void;
}

export const HealthCardView: React.FC<HealthCardViewProps> = ({ onOpenAppointment }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePackageTab, setActivePackageTab] = useState<'all' | 'checkups' | 'specialty' | 'maternity'>('all');
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);

  // Interactive Patient Health Documentation Checklist state
  const [checklist, setChecklist] = useState({
    identityProof: true,
    photoUploaded: true,
    phoneVerified: true,
    familyMember1Added: false,
    familyMember2Added: false,
  });

  const completedChecklistCount = Object.values(checklist).filter(Boolean).length;
  const checklistProgressPct = Math.round((completedChecklistCount / 5) * 100);

  const spocNumbers = [
    { name: 'SPOC Registration Desk 1', number: '+91 9100049445', raw: '919100049445', role: 'OPD & Health Card Officer' },
    { name: 'SPOC Registration Desk 2', number: '+91 7331110873', raw: '917331110873', role: 'IPD & Surgery Coordinator' },
  ];

  const createWhatsAppLink = (phoneRaw: string, customText?: string) => {
    const text = customText || 'Hello Aditya Medicare Hospitals, I want to register for the Aditya Health Card and avail special package benefits.';
    return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(text)}`;
  };

  const benefitsList = [
    {
      title: 'Pharmacy Discount',
      discount: '15% OFF',
      desc: 'Applicable on all genuine prescribed medications & pharmaceuticals.',
      details: 'Save on outpatient medications, chronic therapy drugs, and discharge medicine bills.',
      icon: 'gastroenterology',
    },
    {
      title: 'Laboratory Services',
      discount: '20% OFF',
      desc: 'All pathology, biochemistry, hematology & specialized lab tests.',
      details: 'Covers CBP, Lipid Profile, Liver & Kidney Function tests, Thyroid, and hormone assays.',
      icon: 'neurology',
    },
    {
      title: 'Radiology Diagnostics',
      discount: '20% OFF',
      desc: '20% discount on 3.0T MRI, CT Scan, Ultrasound & Digital X-Ray.',
      icon: 'orthopedics',
      details: 'High-definition 3T MRI, 128-Slice CT Angiography, Colour Doppler, and Digital Mammography.',
    },
    {
      title: 'Free OP Consultations',
      discount: '2 FREE / Year',
      desc: '2 Free Outpatient Consultations every year across 40+ specialities.',
      details: 'Valid for General Medicine, Cardiology, Orthopedics, Neurology, Pediatrics, & Gynaecology.',
      icon: 'cardiology',
    },
    {
      title: 'Surgery Packages',
      discount: '20% OFF',
      desc: '20% off surgical IP bills (Excluding implant cost / stent cost).',
      details: 'Laparoscopic surgeries, general surgeries, ENT, urology, and orthopedic procedures.',
      icon: 'pulmonology',
    },
    {
      title: 'Inpatient (IP) Billing',
      discount: '20% OFF',
      desc: '20% discount on room stay, nursing & general inpatient hospital bills.',
      details: 'Applicable on Deluxe, Semi-Private, and General ward inpatient bed charges.',
      icon: 'general',
    },
  ];

  // GSAP ScrollTrigger for Scroll-Triggered Text Reveal + Stagger Card Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. GSAP Stagger-fade animation on component mount for interactive cards
      gsap.fromTo(
        '.gsap-card-stagger',
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
        }
      );

      // 2. GSAP ScrollTrigger reveal effect for all text content blocks
      const textElements = containerRef.current?.querySelectorAll('.gsap-text-reveal');
      textElements?.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-16 text-slate-100">
      {/* 1. HERO HEADER WITH 3D ANIMATED HEALTH CARD & WHATSAPP QUICK REGISTRATION */}
      <section className="relative rounded-3xl p-6 sm:p-10 bg-gradient-to-r from-[#031d38] via-[#022e56] to-[#014175] border border-cyan-500/30 shadow-2xl overflow-hidden gsap-card-stagger">
        {/* Ambient Glows */}
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Text Column Matching Exact Design */}
          <div className="lg:col-span-7 space-y-6">
            {/* Exclusive Membership Badge */}
            <div className="gsap-text-reveal inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#006699]/80 border border-cyan-400/40 text-cyan-200 text-xs font-mono font-bold uppercase tracking-wider shadow-md">
              <span>EXCLUSIVE HEALTHCARE MEMBERSHIP</span>
            </div>

            {/* Main Headline */}
            <div className="gsap-text-reveal space-y-1">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#002f5a] tracking-tight">
                Aditya Medicare
              </h2>
              <h1 className="text-3xl sm:text-5xl font-black text-cyan-300 tracking-tight leading-none">
                3-Year Health Card
              </h1>
            </div>

            {/* Paragraph Description */}
            <p className="gsap-text-reveal text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-xl">
              Your complete healthcare solution for family wellness. Enjoy 3 years of free OP consultations, 20% discounts on lab tests & surgeries, 15% off pharmacy, and senior citizen AIIMS specialist consultations.
            </p>

            {/* Stat Badges: Registration Fee & Card Validity */}
            <div className="gsap-text-reveal flex flex-wrap items-center gap-4 pt-1">
              <div className="px-5 py-3.5 rounded-2xl bg-[#092a47]/80 border border-cyan-500/30 shadow-lg min-w-[140px]">
                <div className="text-[11px] font-mono text-slate-300">Registration Fee</div>
                <div className="text-2xl sm:text-3xl font-black text-white mt-0.5">₹499/-</div>
              </div>

              <div className="px-5 py-3.5 rounded-2xl bg-[#092a47]/80 border border-cyan-500/30 shadow-lg min-w-[140px]">
                <div className="text-[11px] font-mono text-slate-300">Card Validity</div>
                <div className="text-2xl sm:text-3xl font-black text-cyan-300 mt-0.5">3 Years</div>
              </div>
            </div>

            {/* Green WhatsApp Call to Action Button */}
            <div className="gsap-text-reveal pt-3">
              <a
                href={createWhatsAppLink(spocNumbers[0].raw)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 rounded-full bg-[#10b981] hover:bg-[#059669] text-white font-extrabold text-sm sm:text-base shadow-xl shadow-emerald-600/30 transition-all flex items-center justify-center sm:inline-flex space-x-3 cursor-pointer group hover:scale-[1.02]"
              >
                <MessageSquare className="w-5 h-5 fill-white text-white group-hover:scale-110 transition-transform" />
                <span>Register via WhatsApp (+91 9100049445)</span>
              </a>
            </div>
          </div>

          {/* Right Column: 3D Interactive Animated Health Card */}
          <div className="lg:col-span-5 flex justify-center items-center py-4">
            <Animated3DHealthCard
              cardHolderName="VALUED HEALTH MEMBER"
              cardNumber="4444 •••• •••• 2026"
              validityText="3 YEARS (36 MONTHS)"
            />
          </div>
        </div>
      </section>

      {/* QR CODE ENLARGED MODAL */}
      <AnimatePresence>
        {showQrModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setShowQrModal(false)}
          >
            <motion.div
              initial={{ scale: 0.85, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 20 }}
              className="bg-[#08172c] border border-sky-400/40 p-6 sm:p-8 rounded-3xl max-w-sm w-full text-center space-y-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-bold text-white">Scan QR for Health Card Registration</h3>
              <div className="p-4 bg-white rounded-2xl inline-block mx-auto">
                <QrCode className="w-48 h-48 text-slate-950" />
              </div>
              <p className="text-xs text-slate-300">Registration Fee: ₹499/- (Valid 3 Years)</p>
              <div className="pt-2 flex justify-center space-x-3">
                <a
                  href={createWhatsAppLink(spocNumbers[0].raw)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-1.5"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Register on WhatsApp</span>
                </a>
                <button
                  onClick={() => setShowQrModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-bold"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. INTERACTIVE PATIENT HEALTH DOCUMENTATION CHECKLIST CARD */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[#061224] border border-sky-500/30 shadow-2xl space-y-6 gsap-card-stagger">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 text-xs font-mono text-sky-400 uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5" />
              <span>PATIENT HEALTH DOCUMENTATION REQUIREMENTS</span>
            </div>
            <h2 className="gsap-text-reveal text-xl sm:text-2xl font-black text-white">
              Health Card Registration Document Checklist
            </h2>
          </div>

          <div className="flex items-center space-x-3 bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800 text-xs">
            <span className="text-slate-400">Card Readiness:</span>
            <span className="font-mono font-extrabold text-emerald-400">{checklistProgressPct}% Complete</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-sky-400 via-teal-400 to-emerald-400 transition-all duration-500"
            style={{ width: `${checklistProgressPct}%` }}
          />
        </div>

        {/* Document Checklist Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <TiltCard3D maxTilt={8} depth={15} className="w-full">
            <div
              onClick={() => setChecklist((p) => ({ ...p, identityProof: !p.identityProof }))}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start space-x-3 h-full ${
                checklist.identityProof
                  ? 'bg-slate-950/80 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-950/40 border-slate-800 text-slate-400'
              }`}
            >
              <ParallaxLayer3D depth={25}>
                {checklist.identityProof ? (
                  <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                )}
              </ParallaxLayer3D>
              <ParallaxLayer3D depth={15}>
                <div className="font-bold text-white">Aadhaar / Identity Proof</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Government issued Aadhaar, Voter ID, or Driving License.</div>
              </ParallaxLayer3D>
            </div>
          </TiltCard3D>

          <TiltCard3D maxTilt={8} depth={15} className="w-full">
            <div
              onClick={() => setChecklist((p) => ({ ...p, photoUploaded: !p.photoUploaded }))}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start space-x-3 h-full ${
                checklist.photoUploaded
                  ? 'bg-slate-950/80 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-950/40 border-slate-800 text-slate-400'
              }`}
            >
              <ParallaxLayer3D depth={25}>
                {checklist.photoUploaded ? (
                  <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                )}
              </ParallaxLayer3D>
              <ParallaxLayer3D depth={15}>
                <div className="font-bold text-white">Patient Passport Photo</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Recent photograph for digital card printing.</div>
              </ParallaxLayer3D>
            </div>
          </TiltCard3D>

          <TiltCard3D maxTilt={8} depth={15} className="w-full">
            <div
              onClick={() => setChecklist((p) => ({ ...p, phoneVerified: !p.phoneVerified }))}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start space-x-3 h-full ${
                checklist.phoneVerified
                  ? 'bg-slate-950/80 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-950/40 border-slate-800 text-slate-400'
              }`}
            >
              <ParallaxLayer3D depth={25}>
                {checklist.phoneVerified ? (
                  <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                )}
              </ParallaxLayer3D>
              <ParallaxLayer3D depth={15}>
                <div className="font-bold text-white">Active Mobile Contact</div>
                <div className="text-[11px] text-slate-400 mt-0.5">For OTP SMS health records & WhatsApp booking.</div>
              </ParallaxLayer3D>
            </div>
          </TiltCard3D>

          <TiltCard3D maxTilt={8} depth={15} className="w-full">
            <div
              onClick={() => setChecklist((p) => ({ ...p, familyMember1Added: !p.familyMember1Added }))}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start space-x-3 h-full ${
                checklist.familyMember1Added
                  ? 'bg-slate-950/80 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-950/40 border-slate-800 text-slate-400'
              }`}
            >
              <ParallaxLayer3D depth={25}>
                {checklist.familyMember1Added ? (
                  <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                )}
              </ParallaxLayer3D>
              <ParallaxLayer3D depth={15}>
                <div className="font-bold text-white">Spouse / Dependent Addition</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Add spouse to share 20% OPD & lab discounts.</div>
              </ParallaxLayer3D>
            </div>
          </TiltCard3D>

          <TiltCard3D maxTilt={8} depth={15} className="w-full">
            <div
              onClick={() => setChecklist((p) => ({ ...p, familyMember2Added: !p.familyMember2Added }))}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start space-x-3 h-full ${
                checklist.familyMember2Added
                  ? 'bg-slate-950/80 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-950/40 border-slate-800 text-slate-400'
              }`}
            >
              <ParallaxLayer3D depth={25}>
                {checklist.familyMember2Added ? (
                  <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                )}
              </ParallaxLayer3D>
              <ParallaxLayer3D depth={15}>
                <div className="font-bold text-white">Senior Parent Addition</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Includes monthly free AIIMS Endocrinologist OP consults.</div>
              </ParallaxLayer3D>
            </div>
          </TiltCard3D>

          <TiltCard3D maxTilt={8} depth={15} className="w-full">
            <div className="p-4 rounded-2xl bg-sky-950/40 border border-sky-500/30 flex flex-col justify-between h-full">
              <ParallaxLayer3D depth={15} className="space-y-1">
                <div className="font-bold text-sky-300 flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Instant SPOC Verification</span>
                </div>
                <p className="text-[11px] text-slate-400">Share completed documents over WhatsApp for fast processing.</p>
              </ParallaxLayer3D>
              <ParallaxLayer3D depth={25}>
                <a
                  href={createWhatsAppLink(spocNumbers[0].raw, 'Hello, I have my documents ready for Aditya Health Card registration.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center justify-center space-x-1"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-white" />
                  <span>Send Docs via WhatsApp</span>
                </a>
              </ParallaxLayer3D>
            </div>
          </TiltCard3D>
        </div>
      </section>

      {/* 3. CORE HEALTH CARD BENEFIT DISCOUNTS (6 CARDS WITH 3D PBR METALLIC ICONS) */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <span className="gsap-text-reveal text-xs font-mono text-sky-400 uppercase tracking-widest">MEMBERSHIP ADVANTAGES</span>
          <h2 className="gsap-text-reveal text-2xl sm:text-3xl font-black text-white">Health Card Membership Benefits</h2>
          <p className="gsap-text-reveal text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
            Comprehensive savings on outpatient visits, diagnostic imaging, pathology tests, surgeries, inpatient admissions, and pharmacy prescriptions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefitsList.map((benefit, idx) => (
            <TiltCard3D key={idx} maxTilt={12} depth={30} className="w-full">
              <div className="gsap-card-stagger h-full p-6 rounded-3xl bg-[#061224] border border-sky-500/20 hover:border-sky-400/60 shadow-2xl flex flex-col justify-between group">
                <ParallaxLayer3D depth={35} className="flex items-start justify-between">
                  <div className="p-2.5 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center">
                    <PBRMedicalIcon type={benefit.icon} size="md" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-extrabold font-mono shadow-md">
                    {benefit.discount}
                  </span>
                </ParallaxLayer3D>

                <ParallaxLayer3D depth={25} className="mt-4 space-y-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {benefit.desc}
                  </p>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 mt-2">
                    {benefit.details}
                  </div>
                </ParallaxLayer3D>

                <ParallaxLayer3D depth={15} className="mt-4 pt-3 border-t border-slate-800 text-[10px] text-slate-400 font-mono flex items-center justify-between">
                  <span>Validity: 3 Years</span>
                  <span className="text-emerald-400 font-semibold">Includes OPD & IPD</span>
                </ParallaxLayer3D>
              </div>
            </TiltCard3D>
          ))}
        </div>
      </section>

      {/* 4. MATERNITY, PEDIATRIC & SENIOR CITIZEN SPECIAL BENEFITS */}
      <section className="p-8 rounded-3xl bg-gradient-to-r from-[#0a1b33] via-[#07162b] to-[#040e1d] border border-teal-500/30 shadow-2xl space-y-8 gsap-card-stagger">
        <div className="text-center space-y-2">
          <span className="gsap-text-reveal text-xs font-mono text-teal-400 uppercase tracking-widest">FAMILY & ELDERLY PROTECTION</span>
          <h2 className="gsap-text-reveal text-2xl sm:text-3xl font-black text-white">Maternity, Pediatrics & Senior Citizen Benefits</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Normal & LSCS Delivery */}
          <TiltCard3D maxTilt={12} depth={25} className="w-full">
            <div className="gsap-card-stagger h-full p-6 rounded-2xl bg-slate-950/80 border border-pink-500/30 space-y-4">
              <ParallaxLayer3D depth={35} className="p-3 rounded-xl bg-pink-500/10 border border-pink-500/30 text-pink-400 w-fit">
                <Heart className="w-6 h-6" />
              </ParallaxLayer3D>
              <ParallaxLayer3D depth={25} className="space-y-3">
                <h3 className="text-base font-bold text-white">Maternity Delivery Packages</h3>
                <div className="space-y-2 text-xs text-slate-300">
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
                    <span>Normal Delivery:</span>
                    <span className="font-extrabold text-pink-400">₹30,000 (With Card)</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
                    <span>LSCS Uncomplicated:</span>
                    <span className="font-extrabold text-pink-400">₹50,000 (With Card)</span>
                  </div>
                </div>
              </ParallaxLayer3D>
              <ParallaxLayer3D depth={15}>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Complete labor room care, obstetrician guidance, and neonatal assistance under high safety standards.
                </p>
              </ParallaxLayer3D>
            </div>
          </TiltCard3D>

          {/* Pediatric Care */}
          <TiltCard3D maxTilt={12} depth={25} className="w-full">
            <div className="gsap-card-stagger h-full p-6 rounded-2xl bg-slate-950/80 border border-sky-500/30 space-y-4">
              <ParallaxLayer3D depth={35} className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 w-fit">
                <Activity className="w-6 h-6" />
              </ParallaxLayer3D>
              <ParallaxLayer3D depth={25} className="space-y-3">
                <h3 className="text-base font-bold text-white">Pediatric Child Care</h3>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center space-y-1">
                  <div className="text-xl font-extrabold text-sky-400">6 Pediatric Consultations</div>
                  <div className="text-[10px] text-emerald-400 font-bold uppercase">PER YEAR FREE WITH HEALTH CARD</div>
                </div>
              </ParallaxLayer3D>
              <ParallaxLayer3D depth={15}>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Routine growth monitoring, vaccination consultations, and pediatric emergency guidance.
                </p>
              </ParallaxLayer3D>
            </div>
          </TiltCard3D>

          {/* Senior Citizen & Chronic Disease */}
          <TiltCard3D maxTilt={12} depth={25} className="w-full">
            <div className="gsap-card-stagger h-full p-6 rounded-2xl bg-slate-950/80 border border-amber-500/30 space-y-4">
              <ParallaxLayer3D depth={35} className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 w-fit">
                <Award className="w-6 h-6" />
              </ParallaxLayer3D>
              <ParallaxLayer3D depth={25} className="space-y-3">
                <h3 className="text-base font-bold text-white">Senior Citizen & Chronic Disease</h3>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center space-y-1">
                  <div className="text-xs font-bold text-amber-300">Monthly Free OP Consultation</div>
                  <div className="text-[10px] text-slate-300">With AIIMS Alumni Senior Endocrinologist</div>
                </div>
              </ParallaxLayer3D>
              <ParallaxLayer3D depth={15}>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Dedicated monthly monitoring for elderly patients with Diabetes, Hypertension (BP), or Thyroid disorders.
                </p>
              </ParallaxLayer3D>
            </div>
          </TiltCard3D>
        </div>
      </section>

      {/* 5. HEALTH CHECK-UP PACKAGES & SPECIAL OPENING OFFERS (VALID TILL 1ST OCTOBER 2026) */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="gsap-text-reveal inline-flex items-center space-x-2 text-xs font-mono text-amber-400 uppercase tracking-widest mb-1">
              <Clock className="w-3.5 h-3.5" />
              <span>SPECIAL OPENING OFFERS • VALID TILL 1ST OCTOBER 2026</span>
            </div>
            <h2 className="gsap-text-reveal text-2xl sm:text-3xl font-black text-white">
              Health Check-Up Packages for Card Holders
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center space-x-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setActivePackageTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activePackageTab === 'all' ? 'bg-sky-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              All Packages
            </button>
            <button
              onClick={() => setActivePackageTab('checkups')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activePackageTab === 'checkups' ? 'bg-sky-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Preventive Checkups
            </button>
            <button
              onClick={() => setActivePackageTab('specialty')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activePackageTab === 'specialty' ? 'bg-sky-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Cardiac & Neuro
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* BASIC HEALTH CHECK-UP PACKAGE */}
          {(activePackageTab === 'all' || activePackageTab === 'checkups') && (
            <TiltCard3D maxTilt={12} depth={30} className="w-full">
              <div className="gsap-card-stagger h-full p-6 rounded-3xl bg-[#061224] border border-sky-400/40 shadow-2xl space-y-5 flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 bg-gradient-to-l from-sky-500 to-teal-400 text-slate-950 font-extrabold text-[10px] px-3 py-1 rounded-bl-xl font-mono uppercase">
                  MOST POPULAR
                </div>

                <ParallaxLayer3D depth={25} className="space-y-3">
                  <span className="text-[10px] font-mono text-sky-400 uppercase tracking-wider">BASIC HEALTH CHECK-UP</span>
                  <h3 className="text-xl font-black text-white">Basic Preventive Health Package</h3>

                  <div className="flex items-baseline space-x-3">
                    <span className="text-3xl font-extrabold text-emerald-400">₹499/-</span>
                    <span className="text-sm text-slate-500 line-through">Worth ₹2,499</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs text-slate-300">
                    <div className="font-bold text-sky-300">10 Essential Tests Included:</div>
                    <ul className="grid grid-cols-1 gap-1 text-[11px]">
                      <li className="flex items-center">✓ Complete Blood Picture (CBP)</li>
                      <li className="flex items-center">✓ Complete Urine Examination</li>
                      <li className="flex items-center">✓ Fasting Blood Sugar (FBS)</li>
                      <li className="flex items-center">✓ Urea Serum & Serum Creatinine</li>
                      <li className="flex items-center">✓ Thyroid Stimulating Hormone (TSH)</li>
                      <li className="flex items-center">✓ Lipid Profile & ECG</li>
                      <li className="flex items-center">✓ Chest X-Ray PA & General Consultation</li>
                    </ul>
                  </div>
                </ParallaxLayer3D>

                <ParallaxLayer3D depth={35} className="pt-2">
                  <a
                    href={createWhatsAppLink(spocNumbers[0].raw, 'Hello, I want to book the Basic Health Check-Up Package (₹499/-).')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-lg transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>Book Basic Package via WhatsApp</span>
                  </a>
                </ParallaxLayer3D>
              </div>
            </TiltCard3D>
          )}

          {/* COMPREHENSIVE HEALTH CHECK-UP PACKAGE */}
          {(activePackageTab === 'all' || activePackageTab === 'checkups') && (
            <TiltCard3D maxTilt={12} depth={30} className="w-full">
              <div className="gsap-card-stagger h-full p-6 rounded-3xl bg-[#061224] border border-amber-400/40 shadow-2xl space-y-5 flex flex-col justify-between relative overflow-hidden group">
                <ParallaxLayer3D depth={25} className="space-y-3">
                  <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider">FULL BODY DIAGNOSTICS</span>
                  <h3 className="text-xl font-black text-white">Comprehensive Health Check-Up</h3>

                  <div className="flex items-baseline space-x-3">
                    <span className="text-3xl font-extrabold text-amber-400">₹1,299/-</span>
                    <span className="text-sm text-slate-500 line-through">Worth ₹4,999</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs text-slate-300">
                    <div className="font-bold text-amber-300">Comprehensive Testing + 3 Consultations:</div>
                    <ul className="grid grid-cols-1 gap-1 text-[11px]">
                      <li className="flex items-center">✓ Lipid Profile, HbA1c, CBP, FBS, PLBS</li>
                      <li className="flex items-center">✓ 2D ECHO & ECG (Electrocardiogram)</li>
                      <li className="flex items-center">✓ SGOT, SGPT (Liver Function Tests)</li>
                      <li className="flex items-center">✓ RFT (Renal Function Test) & Urine Exam</li>
                      <li className="flex items-center text-amber-300 font-bold">✓ ANY THREE SPECIALIST CONSULTATIONS</li>
                    </ul>
                  </div>
                </ParallaxLayer3D>

                <ParallaxLayer3D depth={35} className="pt-2">
                  <a
                    href={createWhatsAppLink(spocNumbers[0].raw, 'Hello, I want to book the Comprehensive Health Check-Up Package (₹1,299/-).')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-lg transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>Book Comprehensive Package</span>
                  </a>
                </ParallaxLayer3D>
              </div>
            </TiltCard3D>
          )}

          {/* CARDIOLOGY PACKAGE 1 */}
          {(activePackageTab === 'all' || activePackageTab === 'specialty') && (
            <TiltCard3D maxTilt={12} depth={30} className="w-full">
              <div className="gsap-card-stagger h-full p-6 rounded-3xl bg-[#061224] border border-rose-500/30 shadow-2xl space-y-5 flex flex-col justify-between">
                <ParallaxLayer3D depth={25} className="space-y-3">
                  <span className="text-[10px] font-mono text-rose-400 uppercase tracking-wider">CARDIAC CARE</span>
                  <h3 className="text-xl font-black text-white">CT Angiography & Cardiac Package</h3>

                  <div className="flex items-baseline space-x-3">
                    <span className="text-3xl font-extrabold text-rose-400">₹4,999/-</span>
                    <span className="text-sm text-slate-500 line-through">Worth ₹12,000</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5 text-xs text-slate-300">
                    <div className="flex items-center font-semibold text-white">✓ CT Coronary Angiography</div>
                    <div className="flex items-center font-semibold text-white">✓ Senior Cardiology Consultation</div>
                    <div className="flex items-center font-semibold text-white">✓ 2D Echo Cardiac Scan</div>
                  </div>
                </ParallaxLayer3D>

                <ParallaxLayer3D depth={35} className="pt-2">
                  <a
                    href={createWhatsAppLink(spocNumbers[1].raw, 'Hello, I want to book the CT Angiography Package (₹4,999/-).')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-lg transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>Book Cardiac Package</span>
                  </a>
                </ParallaxLayer3D>
              </div>
            </TiltCard3D>
          )}

          {/* NEUROLOGY PACKAGE */}
          {(activePackageTab === 'all' || activePackageTab === 'specialty') && (
            <TiltCard3D maxTilt={12} depth={30} className="w-full">
              <div className="gsap-card-stagger h-full p-6 rounded-3xl bg-[#061224] border border-purple-500/30 shadow-2xl space-y-5 flex flex-col justify-between">
                <ParallaxLayer3D depth={25} className="space-y-3">
                  <span className="text-[10px] font-mono text-purple-400 uppercase tracking-wider">NEUROLOGY SUITE</span>
                  <h3 className="text-xl font-black text-white">3.0T MRI Brain & Neuro Package</h3>

                  <div className="flex items-baseline space-x-3">
                    <span className="text-3xl font-extrabold text-purple-400">₹2,999/-</span>
                    <span className="text-sm text-slate-500 line-through">Worth ₹5,000</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5 text-xs text-slate-300">
                    <div className="flex items-center font-semibold text-white">✓ 3.0 Tesla MRI Brain Imaging</div>
                    <div className="flex items-center font-semibold text-white">✓ Senior Neurologist Consultation</div>
                    <div className="text-[10px] text-slate-400 mt-1">CT Brain + Neuro Consult available at ₹1,099/-</div>
                  </div>
                </ParallaxLayer3D>

                <ParallaxLayer3D depth={35} className="pt-2">
                  <a
                    href={createWhatsAppLink(spocNumbers[0].raw, 'Hello, I want to book the MRI Brain Neurology Package (₹2,999/-).')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-lg transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>Book Neuro Package</span>
                  </a>
                </ParallaxLayer3D>
              </div>
            </TiltCard3D>
          )}

          {/* KIDNEY STONE / UROLOGY PACKAGE */}
          {(activePackageTab === 'all' || activePackageTab === 'specialty') && (
            <TiltCard3D maxTilt={12} depth={30} className="w-full">
              <div className="gsap-card-stagger h-full p-6 rounded-3xl bg-[#061224] border border-teal-500/30 shadow-2xl space-y-5 flex flex-col justify-between">
                <ParallaxLayer3D depth={25} className="space-y-3">
                  <span className="text-[10px] font-mono text-teal-400 uppercase tracking-wider">RENAL & UROLOGY</span>
                  <h3 className="text-xl font-black text-white">Kidney Stone & Renal Checkup</h3>

                  <div className="flex items-baseline space-x-3">
                    <span className="text-3xl font-extrabold text-teal-400">₹2,999/-</span>
                    <span className="text-xs text-slate-400 font-normal"> / ₹1,499 Spl Checkup</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5 text-xs text-slate-300">
                    <div className="flex items-center font-semibold text-white">✓ CT KUB Scan & Urine Exam</div>
                    <div className="flex items-center font-semibold text-white">✓ Senior Urology Consultation</div>
                    <div className="text-[10px] text-slate-400 mt-1">Special Kidney U/S KUB + RFT package at ₹1,499/-</div>
                  </div>
                </ParallaxLayer3D>

                <ParallaxLayer3D depth={35} className="pt-2">
                  <a
                    href={createWhatsAppLink(spocNumbers[1].raw, 'Hello, I want to book the Kidney Stone Urology Package (₹2,999/-).')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-lg transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>Book Kidney Package</span>
                  </a>
                </ParallaxLayer3D>
              </div>
            </TiltCard3D>
          )}

          {/* ROBOTIC ORTHOPEDIC SURGERIES */}
          {(activePackageTab === 'all' || activePackageTab === 'specialty') && (
            <TiltCard3D maxTilt={12} depth={30} className="w-full">
              <div className="gsap-card-stagger h-full p-6 rounded-3xl bg-[#061224] border border-sky-400/30 shadow-2xl space-y-5 flex flex-col justify-between">
                <ParallaxLayer3D depth={25} className="space-y-3">
                  <span className="text-[10px] font-mono text-sky-400 uppercase tracking-wider">MISSO ROBOTIC SURGERY</span>
                  <h3 className="text-xl font-black text-white">Robotic Joint Replacement</h3>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs text-slate-300">
                    <div className="flex justify-between items-center font-bold text-sky-300">
                      <span>Robotic Knee Replacement:</span>
                      <span className="text-emerald-400 font-mono">Min ₹1.2 Lakhs</span>
                    </div>
                    <div className="flex justify-between items-center font-bold text-sky-300">
                      <span>Robotic Hip Replacement:</span>
                      <span className="text-emerald-400 font-mono">Min ₹1.5 Lakhs</span>
                    </div>
                    <div className="text-[10px] text-amber-300 font-bold mt-1">✓ ROBOTIC SURGERIES WITH NO EXTRA COST</div>
                  </div>
                </ParallaxLayer3D>

                <ParallaxLayer3D depth={35} className="pt-2">
                  <a
                    href={createWhatsAppLink(spocNumbers[0].raw, 'Hello, I want to inquire about MISSO Robotic Knee/Hip Replacement.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-lg transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>Inquire Robotic Surgery</span>
                  </a>
                </ParallaxLayer3D>
              </div>
            </TiltCard3D>
          )}
        </div>
      </section>

      {/* 6. WHATSAPP REGISTRATION & CONTACT LOCATIONS */}
      <section className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#061833] via-[#051124] to-[#030914] border border-emerald-500/40 shadow-2xl space-y-8 gsap-card-stagger">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono font-bold">
            <MessageSquare className="w-3.5 h-3.5 fill-emerald-300" />
            <span>DIRECT WHATSAPP DESK & SPOC CONTACTS</span>
          </div>
          <h2 className="gsap-text-reveal text-2xl sm:text-3xl font-black text-white">Instant Health Card Registration via WhatsApp</h2>
          <p className="gsap-text-reveal text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Click any SPOC number below to send an instant registration message directly to Aditya Medicare Hospitals desk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {spocNumbers.map((spoc, idx) => (
            <TiltCard3D key={idx} maxTilt={10} depth={20} className="w-full">
              <div className="gsap-card-stagger h-full p-6 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-4 flex flex-col justify-between">
                <ParallaxLayer3D depth={30} className="flex items-center space-x-4">
                  <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400">
                    <MessageSquare className="w-6 h-6 fill-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-white">{spoc.name}</h3>
                    <p className="text-xs text-emerald-400 font-mono font-bold">{spoc.number}</p>
                  </div>
                </ParallaxLayer3D>

                <ParallaxLayer3D depth={15}>
                  <p className="text-xs text-slate-300">
                    Official single point of contact for Health Card verification, OPD booking, and package registration.
                  </p>
                </ParallaxLayer3D>

                <ParallaxLayer3D depth={35}>
                  <a
                    href={createWhatsAppLink(spoc.raw)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-lg transition-all cursor-pointer"
                  >
                    <span>Click to Chat on WhatsApp ({spoc.number})</span>
                  </a>
                </ParallaxLayer3D>
              </div>
            </TiltCard3D>
          ))}
        </div>

        {/* Hospital Unit Locations */}
        <div className="pt-6 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="font-bold text-sky-400 flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>UNIT 1 (KOTHAPETA)</span>
            </div>
            <p>3rd Line, Gunturvari Thota, Kothapeta, Guntur - 522 001, Andhra Pradesh</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="font-bold text-teal-400 flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>UNIT 2 (BUDAMPADU BYPASS)</span>
            </div>
            <p>19-15-95/1, National Highway - 16 (Guntur - Chennai), Beside National Highway, Near Budampadu Highway Junction, Guntur - 522 003</p>
          </div>
        </div>
      </section>
    </div>
  );
};
