import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, CheckCircle2, Plus, ArrowRight, Heart, Sparkles, Home, Building2, Calendar, Award } from 'lucide-react';

interface CheckupPackage {
  id: string;
  name: string;
  category: string;
  tagline: string;
  includedTestsCount: number;
  basePrice: number;
  highlightTests: string[];
  recommendedFor: string;
}

const PACKAGES: CheckupPackage[] = [
  {
    id: 'pkg-cardiac',
    name: 'NRI Executive Cardiac Shield',
    category: 'CARDIOLOGY',
    tagline: 'Comprehensive Heart Health & Coronary Angiogram Screening',
    includedTestsCount: 32,
    basePrice: 4999,
    highlightTests: ['2D Echo with Doppler', 'TMT Stress Test', 'High-Sensitivity CRP', 'Lipid Profile', 'Troponin-I', 'ECG 12-Lead'],
    recommendedFor: 'Adults 35+ with high stress, BP, or cardiac family history',
  },
  {
    id: 'pkg-robotic-joint',
    name: 'MISSO Robotic Joint & Bone Health',
    category: 'ORTHOPEDICS',
    tagline: 'Bone Density, Cartilage & Sub-Millimeter Joint Mapping',
    includedTestsCount: 24,
    basePrice: 3850,
    highlightTests: ['DEXA Bone Mineral Density', 'Vitamin D3 & B12', 'Serum Uric Acid', 'Rheumatoid Factor (RF)', 'Calcium & Phosphorus'],
    recommendedFor: 'Patients experiencing knee stiffness, joint grating, or osteoporosis',
  },
  {
    id: 'pkg-platinum-full',
    name: 'NRI Platinum Whole-Body Master Audit',
    category: 'WHOLE BODY',
    tagline: 'Complete Multi-Organ Diagnostic Screening with Specialist Consult',
    includedTestsCount: 68,
    basePrice: 8999,
    highlightTests: ['Complete Blood Count', 'HbA1c Diabetes Profile', 'Liver & Kidney Function', 'Thyroid Profile (T3, T4, TSH)', '3.0T MRI Screening'],
    recommendedFor: 'Comprehensive annual health audit for executive wellness',
  },
];

interface AddonTest {
  id: string;
  name: string;
  price: number;
}

const ADDON_TESTS: AddonTest[] = [
  { id: 'add-hba1c', name: 'HbA1c Average Blood Glucose', price: 450 },
  { id: 'add-vitd', name: 'Vitamin D3 & B12 Diagnostic Assay', price: 850 },
  { id: 'add-thyroid', name: 'Ultra-Sensitive Thyroid TSH Assay', price: 500 },
  { id: 'add-usg', name: 'Abdominal & Renal Ultrasound Scan', price: 1200 },
];

export const HealthCheckupCustomizer: React.FC<{
  onOpenAppointment: (deptId?: string) => void;
}> = ({ onOpenAppointment }) => {
  const [selectedPkg, setSelectedPkg] = useState<CheckupPackage>(PACKAGES[0]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['add-hba1c']);
  const [collectionType, setCollectionType] = useState<'lounge' | 'home'>('lounge');

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const calculateTotalPrice = () => {
    let price = selectedPkg.basePrice;
    selectedAddons.forEach((addonId) => {
      const addon = ADDON_TESTS.find((a) => a.id === addonId);
      if (addon) price += addon.price;
    });
    if (collectionType === 'home') price += 250; // Nominal home collection fee
    return price;
  };

  return (
    <div className="w-full glass-panel p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#061121] via-[#081930] to-[#040e1c] border border-sky-500/30 text-white shadow-2xl relative overflow-hidden space-y-8 my-8">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-sky-400 uppercase tracking-widest">
            <Award className="w-4 h-4 text-sky-400 animate-pulse" />
            <span>PREVENTIVE HEALTHCARE & WELLNESS AUDIT</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
            Master Executive Health Checkup Packages
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Configure custom diagnostic packages with fast-track VIP lounge access or free home sample collection in Guntur & Vijayawada.
          </p>
        </div>

        <div className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold shrink-0 flex items-center space-x-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>SAME-DAY DIGITAL REPORTS</span>
        </div>
      </div>

      {/* Package Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PACKAGES.map((pkg) => {
          const isSelected = selectedPkg.id === pkg.id;
          return (
            <div
              key={pkg.id}
              onClick={() => setSelectedPkg(pkg)}
              className={`p-5 rounded-2xl cursor-pointer transition-all border flex flex-col justify-between space-y-4 ${
                isSelected
                  ? 'bg-gradient-to-b from-[#0a2347] to-[#06162d] border-sky-400 shadow-xl shadow-sky-500/15 scale-[1.02]'
                  : 'bg-[#040c19] border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-sky-400 font-bold uppercase">{pkg.category}</span>
                  <span className="text-emerald-400 font-bold">{pkg.includedTestsCount} Tests</span>
                </div>

                <h4 className="text-base font-extrabold text-white leading-snug">{pkg.name}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{pkg.tagline}</p>

                <div className="pt-2 border-t border-slate-800/80 space-y-1">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Key Tests Included:</span>
                  <div className="flex flex-wrap gap-1">
                    {pkg.highlightTests.slice(0, 4).map((test, idx) => (
                      <span key={idx} className="text-[10px] bg-slate-900 text-slate-300 px-2 py-0.5 rounded border border-slate-800">
                        {test}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block">Package Price</span>
                  <span className="text-xl font-black text-white">₹{pkg.basePrice.toLocaleString('en-IN')}</span>
                </div>
                {isSelected ? (
                  <span className="text-xs font-bold text-sky-400 flex items-center space-x-1">
                    <CheckCircle2 className="w-4 h-4 text-sky-400" />
                    <span>Selected</span>
                  </span>
                ) : (
                  <span className="text-xs text-slate-400 hover:text-white">Select →</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add-ons & Location Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
        {/* Left Add-ons */}
        <div className="lg:col-span-7 space-y-3">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Optional Diagnostic Add-ons
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ADDON_TESTS.map((addon) => {
              const isChecked = selectedAddons.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  onClick={() => toggleAddon(addon.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between text-xs ${
                    isChecked
                      ? 'bg-sky-500/15 border-sky-400 text-white font-semibold'
                      : 'bg-[#040c19] border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span className="truncate pr-2">{addon.name}</span>
                  <span className="font-mono text-sky-300 font-bold shrink-0">+₹{addon.price}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Collection Mode & Summary */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-[#030a16] border border-sky-500/30 space-y-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Sample Collection Preference
          </h4>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setCollectionType('lounge')}
              className={`p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all flex items-center justify-center space-x-2 ${
                collectionType === 'lounge'
                  ? 'bg-sky-500 text-slate-950 border-sky-400'
                  : 'bg-[#061122] border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>VIP Hospital Lounge</span>
            </button>

            <button
              onClick={() => setCollectionType('home')}
              className={`p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all flex items-center justify-center space-x-2 ${
                collectionType === 'home'
                  ? 'bg-sky-500 text-slate-950 border-sky-400'
                  : 'bg-[#061122] border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Home Sample Collection</span>
            </button>
          </div>

          <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-400 block uppercase font-mono">Total Net Price</span>
              <span className="text-2xl font-black text-emerald-400">₹{calculateTotalPrice().toLocaleString('en-IN')}</span>
            </div>

            <button
              onClick={() => onOpenAppointment('cardiology')}
              className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-400 hover:to-teal-400 text-slate-950 font-bold text-xs flex items-center space-x-1.5 transition-all shadow-lg shadow-sky-500/20 cursor-pointer"
            >
              <span>Book Checkup Slot</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
