import React, { useState } from 'react';
import { motion } from 'motion/react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, CheckCircle2, Sparkles } from 'lucide-react';

export const ContactView: React.FC = () => {
  const [feedbackSent, setFeedbackSent] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setFeedbackSent(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto space-y-3"
      >
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>CONNECT WITH ADITYA MEDICARE</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Hospital Contact & Location
        </h1>
        <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
          Aditya Medicare Hospitals, Guntur. Reach our 24/7 emergency trauma desk or visit our facility.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="p-7 rounded-3xl bg-[#060e1a] border border-sky-500/30 space-y-5 shadow-2xl">
            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3">Hospital Address & Contacts</h3>

            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex items-start space-x-3.5">
                <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white leading-snug">{HOSPITAL_INFO.address}</p>
                  <p className="text-slate-400 text-[11px] mt-1">{HOSPITAL_INFO.landmarks}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3.5 pt-3 border-t border-slate-800">
                <Phone className="w-5 h-5 text-red-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block font-mono uppercase">24/7 Emergency Line:</span>
                  <a href={`tel:${HOSPITAL_INFO.emergencyPhone}`} className="text-sm font-bold text-red-400 hover:underline">
                    {HOSPITAL_INFO.emergencyPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3.5 pt-3 border-t border-slate-800">
                <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block font-mono uppercase">General Reception / OPD Desk:</span>
                  <a href={`tel:${HOSPITAL_INFO.receptionPhone}`} className="text-xs font-bold text-emerald-400 hover:underline">
                    {HOSPITAL_INFO.receptionPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3.5 pt-3 border-t border-slate-800">
                <Mail className="w-5 h-5 text-teal-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block font-mono uppercase">Email Address:</span>
                  <a href={`mailto:${HOSPITAL_INFO.email}`} className="text-xs text-slate-200">
                    {HOSPITAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3.5 pt-3 border-t border-slate-800">
                <Clock className="w-5 h-5 text-sky-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block font-mono uppercase">OPD Desk Timings:</span>
                  <span className="text-xs text-slate-200">{HOSPITAL_INFO.opdHours}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex gap-3">
              <a
                href={HOSPITAL_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 font-bold text-xs text-center cursor-pointer shadow-lg shadow-sky-500/20 hover:scale-105 transition-all"
              >
                Open Google Maps Navigation
              </a>

              <a
                href={HOSPITAL_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs cursor-pointer flex items-center space-x-1.5 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Quick Message / Feedback Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-7 p-7 md:p-8 rounded-3xl bg-[#060e1a] border border-slate-800 space-y-5 shadow-2xl"
        >
          <h3 className="text-xl font-bold text-white">Send Us a Quick Inquiry</h3>
          <p className="text-xs text-slate-300">
            Have a question regarding treatment plans, insurance schemes, or medical report pickup? Send your inquiry below.
          </p>

          {feedbackSent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3"
            >
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h4 className="text-xl font-bold text-white">Inquiry Sent Successfully!</h4>
              <p className="text-xs text-slate-300">Our patient desk will review your message and reach out via call or SMS shortly.</p>
              <button
                onClick={() => setFeedbackSent(false)}
                className="px-5 py-2.5 rounded-xl bg-slate-900 text-xs text-sky-400 font-bold border border-slate-800 cursor-pointer"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full Name"
                    className="w-full bg-[#08172c] border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="10-Digit Mobile Number"
                    className="w-full bg-[#08172c] border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Email ID (Optional)"
                  className="w-full bg-[#08172c] border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Your Inquiry / Message *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your health query, insurance question, or medical report inquiry..."
                  className="w-full bg-[#08172c] border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-sky-400 to-teal-400 hover:from-sky-300 hover:to-teal-300 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/20 cursor-pointer flex items-center space-x-2 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
};
