import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, ShieldCheck, Activity, Cpu, Sparkles, CheckCircle2, ChevronRight, Layers, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FacilityItem {
  id: string;
  name: string;
  category: 'Surgical' | 'Imaging' | 'Critical Care' | 'Interventional';
  tagline: string;
  specs: string[];
  description: string;
  photoUrl: string;
  icon: string;
}

const FACILITIES: FacilityItem[] = [
  {
    id: 'misso-robotics',
    name: 'MISSO 3D Surgical Robotic Suite',
    category: 'Surgical',
    tagline: 'Sub-Millimeter Precision Joint Replacements',
    specs: ['Sub-Millimeter Alignment', 'Laminar Flow Air Filtration', 'C-Arm 3D Intra-operative CT'],
    description: 'Our state-of-the-art modular operation theater integrated with the MISSO Surgical Robotic System. Provides sub-millimeter precision for knee alignment and total hip arthroplasty with minimal blood loss and rapid recovery.',
    photoUrl: '/resources/hospital_logos_and_media/MISSO_Robotic_Knee_Surgery.jpg',
    icon: '🤖',
  },
  {
    id: 'mri-3t',
    name: '3.0T Siemens MRI & 128-Slice CT Wing',
    category: 'Imaging',
    tagline: 'Ultra-High Field Neuro & Whole-Body Imaging',
    specs: ['128-Slice Volumetric CT', 'Silent Scan Acoustic Tech', 'Sub-15 Minute Scan Time'],
    description: 'Equipped with 128-Slice CT and 3.0T high-field MRI technology for crystal-clear neuro, cardiac, musculoskeletal, and vascular diagnostics without unnecessary radiation exposure.',
    photoUrl: '/resources/hospital_logos_and_media/128_Slice_CT_Scan.png',
    icon: '🧲',
  },
  {
    id: 'cath-lab',
    name: '24/7 Primary Angioplasty Cath Lab',
    category: 'Interventional',
    tagline: 'Sub-15 Min Emergency Cardiac Intervention',
    specs: ['Intravascular Ultrasound (IVUS)', 'Rotablation System', 'Fractional Flow Reserve (FFR)'],
    description: 'Dedicated round-the-clock cardiac catheterization laboratory staffed by senior interventional cardiologists for immediate acute myocardial infarction stenting and pacemaker implants.',
    photoUrl: '/resources/hospital_logos_and_media/Flat_Panel_Cath_Lab.png',
    icon: '🫀',
  },
  {
    id: 'icu-trauma',
    name: '100-Bed Level-III Trauma & ICU Ward',
    category: 'Critical Care',
    tagline: '24/7 Multi-Para Monitoring & Invasive Ventilation',
    specs: ['100 Dedicated ICU Beds', 'Advanced Servo Ventilators', 'Isolation Negative-Pressure Bays'],
    description: 'Comprehensive critical care unit featuring centralized multi-parameter monitoring, continuous bedside hemodialysis, and round-the-clock intensivist doctors for trauma, stroke, and organ failure care.',
    photoUrl: '/resources/hospital_logos_and_media/100_Bed_Intensive_Care_Unit_ICU.png',
    icon: '🏥',
  },
  {
    id: 'endoscopy-gi',
    name: 'Advanced Endoscopy & GI Suite',
    category: 'Interventional',
    tagline: 'Therapeutic ERCP & SpyGlass Cholangioscopy',
    specs: ['SpyGlass Cholangioscopy', 'Narrow Band Imaging (NBI)', 'Therapeutic Endosonography'],
    description: 'Equipped with high-definition video endoscopes and ERCP suites for non-surgical gallstone extraction, GI bleeding management, and early gastrointestinal cancer detection.',
    photoUrl: '/resources/hospital_logos_and_media/Endoscopy_Colonoscopy_Suite.png',
    icon: '🔬',
  },
  {
    id: 'modular-ot',
    name: '8 Modular Operation Theatres',
    category: 'Surgical',
    tagline: 'Class 100 HEPA Air Filtration & Stainless Walls',
    specs: ['Class 100 HEPA Laminar Flow', 'Anti-Bacterial Stainless Panels', 'Integrated Surgical Camera'],
    description: 'Specialized modular operation theatres designed to maintain zero-infection surgical suites for complex joint replacements, GI oncology, and emergency trauma operations.',
    photoUrl: '/resources/hospital_logos_and_media/Modular_Operation_Theatre.png',
    icon: '🧪',
  },
];

export const InteractiveFacilityTour: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeFacility, setActiveFacility] = useState<FacilityItem | null>(FACILITIES[0]);

  // Filtered facilities
  const filteredFacilities = FACILITIES.filter(
    (f) => selectedCategory === 'All' || f.category === selectedCategory
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate section header
      gsap.fromTo(
        '.tour-header-anim',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          },
        }
      );

      // Animate facility cards stagger on scroll depth
      if (cardsRef.current.length > 0) {
        gsap.fromTo(
          cardsRef.current,
          { opacity: 0, y: 50, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.tour-cards-grid',
              start: 'top 75%',
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [selectedCategory]);

  return (
    <section ref={containerRef} className="space-y-8 my-16">
      {/* Tour Header */}
      <div className="tour-header-anim text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>GSAP SCROLLTRIGGER INTERACTIVE TOUR</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white">
          Explore Our World-Class Hospital Infrastructure
        </h2>
        <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
          Scroll through our ultra-modern 100+ bed facility in Guntur, built to international NABH standards for surgical robotics, emergency trauma, and advanced diagnostic care.
        </p>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {['All', 'Surgical', 'Imaging', 'Interventional', 'Critical Care'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 font-bold shadow-lg shadow-sky-500/25 scale-105'
                  : 'bg-[#060e1a] text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* GSAP Scroll Trigger Animated Grid */}
      <div className="tour-cards-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFacilities.map((facility, index) => {
          const isSelected = activeFacility?.id === facility.id;
          return (
            <div
              key={facility.id}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              onClick={() => setActiveFacility(facility)}
              className={`group relative rounded-3xl overflow-hidden border transition-all duration-300 cursor-pointer p-6 flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#0a1c36] border-sky-400/60 shadow-2xl shadow-sky-500/15 ring-2 ring-sky-400/30'
                  : 'bg-[#060e1a] border-slate-800 hover:border-slate-700 hover:bg-[#081528]'
              }`}
            >
              {/* Card Image Banner */}
              <div className="relative h-44 rounded-2xl overflow-hidden mb-4">
                <img
                  src={facility.photoUrl}
                  alt={facility.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060e1a] via-transparent to-black/30" />

                <span className="absolute top-3 left-3 text-2xl p-2 rounded-xl bg-slate-950/80 backdrop-blur-md border border-slate-800">
                  {facility.icon}
                </span>

                <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-sky-500/20 backdrop-blur-md border border-sky-400/40 text-sky-300 text-[10px] font-mono font-bold">
                  {facility.category}
                </span>
              </div>

              {/* Card Text Content */}
              <div className="space-y-2 flex-1">
                <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                  {facility.name}
                </h3>
                <p className="text-xs text-sky-400 font-medium">{facility.tagline}</p>
                <p className="text-slate-300 text-xs leading-relaxed line-clamp-3">
                  {facility.description}
                </p>
              </div>

              {/* Specs Chips */}
              <div className="pt-4 border-t border-slate-800/80 mt-4 space-y-1.5">
                {facility.specs.map((spec, sIdx) => (
                  <div key={sIdx} className="flex items-center text-[11px] text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-2 shrink-0" />
                    <span className="truncate">{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
