import React from 'react';
import { motion } from 'motion/react';
import { Youtube, Heart, Video, Sparkles, ArrowRight } from 'lucide-react';

export const HealthAwarenessLifestyleHub: React.FC = () => {
  return (
    <div className="w-full bg-[#030d1a] text-white py-16 px-4 sm:px-6 relative overflow-hidden border-t border-b border-sky-500/20">
      {/* Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-600/10 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Expert Talks & Health Awareness */}
          <motion.div
            whileHover={{ y: -4 }}
            className="p-8 rounded-3xl bg-[#061428]/95 border border-sky-500/30 hover:border-sky-400 shadow-2xl space-y-6 flex flex-col justify-between transition-all group"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/40 text-sky-300 text-xs font-mono font-bold uppercase tracking-widest">
                <Video className="w-3.5 h-3.5" />
                <span>EXPERT TALKS</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-sky-300 transition-colors">
                Health Awareness & Insights
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                From prevention to treatment, our senior medical consultants explain critical health topics to keep you and your family informed.
              </p>

              {/* Video Thumbnail Frame */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-sky-500/40 bg-slate-950 group/thumb">
                <img
                  src="/resources/hospital_logos_and_media/Expert_Doctor_Medical_Seminar.jpg"
                  alt="Aditya Medicare Senior Doctor Health Seminar"
                  className="w-full h-56 object-cover filter contrast-125 brightness-110 group-hover/thumb:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center">
                  <a
                    href="https://www.youtube.com/@adityamedicare.institute"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-16 h-16 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center shadow-2xl shadow-red-600/50 hover:scale-110 transition-all cursor-pointer"
                  >
                    <Youtube className="w-8 h-8 fill-current" />
                  </a>
                </div>
              </div>
            </div>

            <a
              href="https://www.youtube.com/@adityamedicare.institute"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-xl bg-slate-950 hover:bg-sky-950 border border-sky-500/30 hover:border-sky-400 text-white font-bold text-xs shadow-lg transition-all cursor-pointer flex items-center justify-center space-x-2"
            >
              <Youtube className="w-4 h-4 text-red-500" />
              <span>View YouTube Channel</span>
            </a>
          </motion.div>

          {/* Card 2: Healthy Lifestyle Factors */}
          <motion.div
            whileHover={{ y: -4 }}
            className="p-8 rounded-3xl bg-[#061428]/95 border border-sky-500/30 hover:border-sky-400 shadow-2xl space-y-6 flex flex-col justify-between transition-all group"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/40 text-emerald-300 text-xs font-mono font-bold uppercase tracking-widest">
                <Heart className="w-3.5 h-3.5" />
                <span>HEALTHY LIFESTYLE</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-emerald-300 transition-colors">
                Factors for a Healthy Family
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                A healthy family is built on active choices, preventive health screenings, and balanced daily wellness habits.
              </p>

              {/* 6 Healthy Lifestyle Factors Grid */}
              <div className="grid grid-cols-2 gap-3.5 pt-2">
                <div className="p-3.5 rounded-2xl bg-[#040e1d] border border-sky-500/30 flex items-center space-x-3 hover:border-emerald-400 transition-colors">
                  <span className="text-xl">🥦</span>
                  <span className="text-xs font-bold text-slate-200">Balanced Nutrition</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#040e1d] border border-sky-500/30 flex items-center space-x-3 hover:border-emerald-400 transition-colors">
                  <span className="text-xl">🚭</span>
                  <span className="text-xs font-bold text-slate-200">Avoiding Harmful Habits</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#040e1d] border border-sky-500/30 flex items-center space-x-3 hover:border-emerald-400 transition-colors">
                  <span className="text-xl">🏃</span>
                  <span className="text-xs font-bold text-slate-200">Staying Physically Active</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#040e1d] border border-sky-500/30 flex items-center space-x-3 hover:border-emerald-400 transition-colors">
                  <span className="text-xl">💧</span>
                  <span className="text-xs font-bold text-slate-200">Drink Enough Water</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#040e1d] border border-sky-500/30 flex items-center space-x-3 hover:border-emerald-400 transition-colors">
                  <span className="text-xl">🧘</span>
                  <span className="text-xs font-bold text-slate-200">Stress Management</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#040e1d] border border-sky-500/30 flex items-center space-x-3 hover:border-emerald-400 transition-colors">
                  <span className="text-xl">😴</span>
                  <span className="text-xs font-bold text-slate-200">Adequate Sleep</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>Preventive Health Screening Available</span>
              <span className="text-sky-400 font-bold flex items-center space-x-1 hover:text-sky-300">
                <span>Aditya Health Card</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
