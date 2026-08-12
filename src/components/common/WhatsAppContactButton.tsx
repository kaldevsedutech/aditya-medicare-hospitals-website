import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Phone, X, Sparkles, ShieldCheck, ExternalLink } from 'lucide-react';
import { HOSPITAL_INFO } from '../../data/hospitalData';

export const WhatsAppContactButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Official SPOC WhatsApp Contacts from hospital configuration
  const spocContacts = [
    {
      name: 'Health Card & OPD Registration',
      number: '+91 9100049445',
      raw: '919100049445',
      duty: '24/7 Desk Representative',
    },
    {
      name: 'Emergency & Surgery Desk',
      number: '+91 7331110873',
      raw: '917331110873',
      duty: 'IPD & Package Officer',
    },
  ];

  const getWhatsAppUrl = (phoneRaw: string, text?: string) => {
    const msg = text || 'Hello Aditya Medicare Hospitals, I would like to inquire about OPD Appointment and Health Card Registration.';
    return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Popover Menu with SPOC Options */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="mb-4 w-80 sm:w-88 p-5 rounded-3xl bg-[#061224]/95 backdrop-blur-xl border border-emerald-400/40 shadow-2xl shadow-emerald-950/60 text-white space-y-4"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 text-emerald-400 fill-emerald-400" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white">Aditya Medicare Support</h4>
                  <p className="text-[10px] text-emerald-400 font-mono flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1.5" />
                    24/7 Official WhatsApp Chat
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close WhatsApp chat popup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Connect directly with our hospital desk officers for Health Card registration, emergency booking, or general inquiries.
            </p>

            {/* Contact Action Cards */}
            <div className="space-y-2.5">
              {spocContacts.map((contact, idx) => (
                <a
                  key={idx}
                  href={getWhatsAppUrl(contact.raw)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 hover:bg-emerald-950/20 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {contact.name}
                    </div>
                    <div className="text-[10px] font-mono text-emerald-400">
                      {contact.number} • <span className="text-slate-400">{contact.duty}</span>
                    </div>
                  </div>
                  <div className="p-2 rounded-xl bg-emerald-500/10 group-hover:bg-emerald-500 text-emerald-400 group-hover:text-slate-950 transition-colors">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </a>
              ))}
            </div>

            {/* Helpline Quick Dial */}
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center text-sky-300 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 mr-1 text-sky-400" />
                Verified Hospital Desk
              </span>
              <a
                href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/-/g, '')}`}
                className="flex items-center text-amber-300 hover:underline font-mono"
              >
                <Phone className="w-3 h-3 mr-1" />
                {HOSPITAL_INFO.emergencyPhone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pulse Animated Floating Action Button */}
      <motion.button
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="relative group p-4 rounded-full bg-gradient-to-tr from-emerald-600 via-teal-500 to-emerald-400 text-white shadow-2xl shadow-emerald-500/50 border border-emerald-300/40 cursor-pointer flex items-center justify-center overflow-hidden"
        aria-label="Open Official WhatsApp Support Chat"
      >
        {/* Radar Ring Pulses */}
        <span className="absolute inset-0 rounded-full bg-emerald-400/40 animate-ping pointer-events-none" />
        <span className="absolute -inset-1 rounded-full bg-emerald-500/20 animate-pulse pointer-events-none" />

        <div className="relative z-10 flex items-center space-x-2">
          <MessageSquare className="w-6 h-6 fill-white text-white group-hover:rotate-12 transition-transform duration-300" />
          <span className="hidden sm:inline-block font-extrabold text-xs tracking-wide pr-1">
            WhatsApp Support
          </span>
        </div>

        {/* Unread Badge Indicator */}
        <span className="absolute top-2 right-2 w-3 h-3 rounded-full bg-amber-400 border-2 border-slate-950 animate-bounce" />
      </motion.button>
    </div>
  );
};
