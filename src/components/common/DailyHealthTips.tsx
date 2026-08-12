import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lightbulb, RefreshCw, Sparkles, CheckCircle2, ShieldAlert, Heart, Activity } from 'lucide-react';

export interface HealthTip {
  id: string;
  category: string;
  title: string;
  fact: string;
  takeaway: string;
  doctorQuote: string;
  iconType: 'heart' | 'joint' | 'stroke' | 'water' | 'sleep' | 'gut';
}

const HEALTH_TIPS_DATABASE: HealthTip[] = [
  {
    id: 'tip-1',
    category: 'CARDIAC WELLNESS',
    title: 'The "Golden Hour" in Cardiac Emergency',
    fact: 'If a heart attack victim receives primary angioplasty treatment within 60 minutes of symptom onset, over 85% of heart muscle damage can be prevented.',
    takeaway: 'Never ignore persistent chest tightness, sudden cold sweats, or pain radiating to the left arm.',
    doctorQuote: 'Dr. Guttikonda Bhanu Vijay, Chief Cardiologist',
    iconType: 'heart',
  },
  {
    id: 'tip-2',
    category: 'JOINT & SPINE HEALTH',
    title: '30-Minute Posture Reset Rule',
    fact: 'Sitting continuously for more than 45 minutes increases intervertebral disc pressure in the lumbar spine by over 40%.',
    takeaway: 'Stand up and stretch for 2 minutes every 30 minutes to preserve natural spinal curvature and reduce knee load.',
    doctorQuote: 'Dr. Krishna Sravanth Pakanati, MISSO Robotic Surgeon',
    iconType: 'joint',
  },
  {
    id: 'tip-3',
    category: 'STROKE AWARENESS',
    title: 'Remember F.A.S.T. for Acute Stroke',
    fact: 'Brain tissue dies at a rate of nearly 1.9 million neurons every minute during an untreated ischemic stroke event.',
    takeaway: 'F: Face drooping, A: Arm weakness, S: Speech difficulty, T: Time to reach a 24/7 3T MRI center immediately!',
    doctorQuote: 'Dr. Viswa Jyothi Yakkala, Neurologist',
    iconType: 'stroke',
  },
  {
    id: 'tip-4',
    category: 'HYDRATION & KIDNEY HEALTH',
    title: 'Hydration Prevents Laser Kidney Stones',
    fact: 'Drinking 2.5 to 3 liters of fresh water daily reduces urine crystal saturation and lowers kidney stone formation risk by 50%.',
    takeaway: 'Keep your urine pale or straw-colored. Avoid excessive sodium and carbonated sodas during high summer heat.',
    doctorQuote: 'Dr. Raghu Sarath Punukollu, Laser Urologist',
    iconType: 'water',
  },
  {
    id: 'tip-5',
    category: 'SLEEP & PULMONARY CARE',
    title: 'Sleep Apnea & High Blood Pressure',
    fact: 'Loud snoring accompanied by sudden gasping for air during sleep is often an early indicator of Obstructive Sleep Apnea (OSA).',
    takeaway: 'Polysomnography sleep studies help diagnose airflow blockages, preventing secondary hypertension.',
    doctorQuote: 'Dr. Dinesh, Chief Pulmonologist',
    iconType: 'sleep',
  },
  {
    id: 'tip-6',
    category: 'DIGESTIVE HEALTH',
    title: 'Early Detection in GI Laparoscopy',
    fact: 'Consuming high-fiber organic foods reduces gallstone and colon polyps risk by over 35%.',
    takeaway: 'Schedule an upper GI endoscopy if experiencing chronic acid reflux or persistent epigastric discomfort.',
    doctorQuote: 'Dr. Sai Krishna Katakam, Surgical Gastroenterologist',
    iconType: 'gut',
  },
];

const LOCAL_STORAGE_KEY = 'aditya_seen_health_tips_session';

export const DailyHealthTips: React.FC = () => {
  const [currentTip, setCurrentTip] = useState<HealthTip>(HEALTH_TIPS_DATABASE[0]);
  const [isRotating, setIsRotating] = useState<boolean>(false);

  useEffect(() => {
    // Load seen tips from session or local storage
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      let seenIds: string[] = stored ? JSON.parse(stored) : [];

      if (!Array.isArray(seenIds)) seenIds = [];

      // Find unseen tips
      const unseen = HEALTH_TIPS_DATABASE.filter((t) => !seenIds.includes(t.id));

      let nextTip: HealthTip;
      if (unseen.length > 0) {
        nextTip = unseen[Math.floor(Math.random() * unseen.length)];
        seenIds.push(nextTip.id);
      } else {
        // Reset pool if all seen
        seenIds = [HEALTH_TIPS_DATABASE[0].id];
        nextTip = HEALTH_TIPS_DATABASE[0];
      }

      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(seenIds));
      setCurrentTip(nextTip);
    } catch {
      setCurrentTip(HEALTH_TIPS_DATABASE[0]);
    }
  }, []);

  const handleNextTip = () => {
    setIsRotating(true);
    setTimeout(() => {
      try {
        const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
        let seenIds: string[] = stored ? JSON.parse(stored) : [];

        if (!Array.isArray(seenIds)) seenIds = [];

        let unseen = HEALTH_TIPS_DATABASE.filter((t) => !seenIds.includes(t.id));
        if (unseen.length === 0) {
          seenIds = [];
          unseen = HEALTH_TIPS_DATABASE;
        }

        const nextTip = unseen[Math.floor(Math.random() * unseen.length)];
        seenIds.push(nextTip.id);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(seenIds));
        setCurrentTip(nextTip);
      } catch {
        const idx = (HEALTH_TIPS_DATABASE.findIndex((t) => t.id === currentTip.id) + 1) % HEALTH_TIPS_DATABASE.length;
        setCurrentTip(HEALTH_TIPS_DATABASE[idx]);
      }
      setIsRotating(false);
    }, 200);
  };

  return (
    <div className="w-full glass-panel p-6 rounded-3xl bg-gradient-to-br from-[#061325] via-[#091a32] to-[#050e1d] border border-sky-500/30 text-white space-y-4 shadow-xl relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400">
            <Lightbulb className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-sky-400 uppercase tracking-widest">
              DAILY DOCTOR ADVICE
            </span>
            <h4 className="text-xs md:text-sm font-bold text-white">Aditya Medical Wellness Tip</h4>
          </div>
        </div>

        <button
          onClick={handleNextTip}
          disabled={isRotating}
          className="p-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-sky-300 border border-slate-700/80 text-xs font-semibold flex items-center space-x-1.5 cursor-pointer transition-all shadow-sm"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin' : ''}`} />
          <span className="hidden sm:inline">Next Tip</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentTip.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-[10px] font-bold">
              {currentTip.category}
            </span>
            <span className="text-[10px] text-slate-400 font-mono">Session Verified</span>
          </div>

          <h3 className="text-base font-bold text-white leading-snug">{currentTip.title}</h3>

          <p className="text-xs text-slate-300 leading-relaxed bg-[#040a14] p-3 rounded-2xl border border-slate-800">
            <span className="text-sky-400 font-bold mr-1">Medical Fact:</span>
            {currentTip.fact}
          </p>

          <div className="flex items-start space-x-2 text-xs text-emerald-300 bg-emerald-950/25 p-2.5 rounded-xl border border-emerald-500/20">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
            <div>
              <span className="font-bold">Key Takeaway: </span>
              <span>{currentTip.takeaway}</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 italic text-right border-t border-slate-800/80 pt-2">
            — {currentTip.doctorQuote}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
