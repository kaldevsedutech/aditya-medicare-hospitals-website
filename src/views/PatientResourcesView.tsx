import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HEALTH_BLOGS } from '../data/hospitalData';
import { TreatmentCostEstimator } from '../components/resources/TreatmentCostEstimator';
import { LiveOpdTokenStatus } from '../components/resources/LiveOpdTokenStatus';
import { PatientOverviewDashboard } from '../components/common/PatientOverviewDashboard';
import { HospitalFloorMap } from '../components/common/HospitalFloorMap';
import { DigitalPatientPassport } from '../components/common/DigitalPatientPassport';
import { HealthCheckupCustomizer } from '../components/common/HealthCheckupCustomizer';
import { AISymptomTriageWizard } from '../components/common/AISymptomTriageWizard';
import { AmbulanceRouteTracker } from '../components/common/AmbulanceRouteTracker';
import { FileText, HelpCircle, ShieldCheck, Download, CheckCircle2, Sparkles, Activity, Calculator } from 'lucide-react';

interface PatientResourcesViewProps {
  onOpenAppointment: () => void;
}

export const PatientResourcesView: React.FC<PatientResourcesViewProps> = ({ onOpenAppointment }) => {
  const [selectedBlog, setSelectedBlog] = useState<typeof HEALTH_BLOGS[0] | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedBlog) {
        setSelectedBlog(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedBlog]);

  const faqs = [
    {
      q: 'What are the OPD timings and how do I schedule an appointment?',
      a: 'OPD hours are Monday through Saturday from 9:00 AM to 8:00 PM. You can schedule online via our website, call OPD desk at 0863-294-4445, or WhatsApp us at +91 863 294 4444.',
    },
    {
      q: 'Is the 24/7 Emergency and Cath Lab operational on Sundays?',
      a: 'Yes! Our Level-III Emergency Trauma Care Unit, 24/7 Primary Angioplasty Cath Lab, 3.0T MRI, and 100-Bed ICU operate 24 hours a day, 7 days a week including holidays.',
    },
    {
      q: 'What makes MISSO Robotic Knee Replacement better than traditional surgery?',
      a: 'MISSO Robotic Surgery creates a patient-specific 3D virtual model of your knee to guide bone resection with sub-millimeter precision (< 0.5mm). This preserves healthy bone, reduces pain, and allows most patients to walk within 24 hours.',
    },
    {
      q: 'Does Aditya Medicare Hospitals accept insurance policies and cashless treatment?',
      a: 'Yes, we are empanelled with major insurance providers, TPAs, and government health schemes (Dr. YSR Aarogyasri). Our dedicated Insurance Desk assists with seamless cashless pre-authorizations.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-16">
      {/* Page Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto space-y-3"
      >
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>PATIENT SUPPORT & TRANSPARENCY DESK</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Patient Resources & Care Portal
        </h1>
        <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
          Access real-time OPD live token statuses, treatment cost estimators, health education guides, and insurance desk assistance.
        </p>
      </motion.div>

      {/* 1. Live Doctor OPD Token Queue Monitor */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <LiveOpdTokenStatus onBookAppointment={() => onOpenAppointment()} />
      </motion.section>

      {/* 1A. Real-Time Emergency Ambulance Route GPS Telemetry */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.11 }}
      >
        <AmbulanceRouteTracker />
      </motion.section>

      {/* 1B. Digital Patient Passport & Lab Reports */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12 }}
      >
        <DigitalPatientPassport onOpenAppointment={onOpenAppointment} />
      </motion.section>

      {/* 1C. AI Clinical Symptom Triage Wizard */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.14 }}
      >
        <AISymptomTriageWizard onOpenAppointment={onOpenAppointment} />
      </motion.section>

      {/* 1D. Master Executive Health Checkup Customizer */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.16 }}
      >
        <HealthCheckupCustomizer onOpenAppointment={onOpenAppointment} />
      </motion.section>

      {/* 1E. Personal Care Overview Dashboard */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.18 }}
      >
        <PatientOverviewDashboard />
      </motion.section>

      {/* 1F. Digital Facility Hospital Floor Map */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <HospitalFloorMap onOpenAppointment={() => onOpenAppointment()} />
      </motion.section>

      {/* 2. Interactive Treatment Cost Estimator */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <TreatmentCostEstimator onBookAppointment={onOpenAppointment} />
      </motion.section>

      {/* 3. Health Articles Grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
          <FileText className="w-6 h-6 text-sky-400" />
          <span>Featured Medical & Surgical Articles</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HEALTH_BLOGS.map((blog, idx) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedBlog(blog)}
              className="p-5 rounded-3xl bg-[#060e1a] border border-slate-800 hover:border-sky-500/40 transition-all cursor-pointer space-y-4 group shadow-xl"
            >
              <div className="relative h-44 rounded-2xl overflow-hidden bg-slate-950">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[10px] font-bold text-sky-300 border border-sky-500/30">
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
      </div>

      {/* 4. Hospital Visit Preparation Checklist */}
      <div className="p-8 rounded-3xl bg-[#060e1a] border border-slate-800 space-y-6 shadow-2xl">
        <h2 className="text-xl font-bold text-white flex items-center space-x-2">
          <FileText className="w-5 h-5 text-sky-400" />
          <span>Patient Checklist for Hospital Admission & OPD Visit</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-[#08172c] border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold text-sky-400 uppercase">1. Documents & ID Proof</h3>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li className="flex items-start">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-2 mt-0.5" />
                <span>Government ID (Aadhaar / Voter ID / Driver License)</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-2 mt-0.5" />
                <span>Health Insurance Card / TPA E-Card</span>
              </li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-[#08172c] border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold text-emerald-400 uppercase">2. Medical Records</h3>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li className="flex items-start">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-2 mt-0.5" />
                <span>Previous prescriptions & discharge summaries</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-2 mt-0.5" />
                <span>3T MRI / CT scan films & blood reports</span>
              </li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-[#08172c] border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold text-teal-300 uppercase">3. Medications</h3>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li className="flex items-start">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-2 mt-0.5" />
                <span>List of current daily prescription medicines</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-2 mt-0.5" />
                <span>Allergy history notes if any</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 5. FAQs Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
          <HelpCircle className="w-6 h-6 text-sky-400" />
          <span>Frequently Asked Questions</span>
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={index} className="rounded-2xl bg-[#060e1a] border border-slate-800 overflow-hidden">
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full text-left p-4.5 text-xs md:text-sm font-bold text-white flex items-center justify-between cursor-pointer hover:bg-slate-900 transition-colors"
                >
                  <span>{faq.q}</span>
                  <span className="text-sky-400 text-lg font-bold">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="px-4.5 pb-4 text-xs text-slate-300 border-t border-slate-800/80 pt-3 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ARTICLE READ MODAL */}
      {selectedBlog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-[#060e1a] border border-sky-500/30 p-6 space-y-4 text-white shadow-2xl"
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
              <button onClick={() => setSelectedBlog(null)} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 font-bold text-xs cursor-pointer">
                Close Article
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
