import React from 'react';
import { Phone, MessageSquare, MapPin, Calendar, Bot } from 'lucide-react';
import { HOSPITAL_INFO } from '../../data/hospitalData';

interface FloatingSideRailProps {
  onOpenAppointment: () => void;
  onToggleChatbot: () => void;
}

export const FloatingSideRail: React.FC<FloatingSideRailProps> = ({ onOpenAppointment, onToggleChatbot }) => {
  return (
    <aside className="fixed right-3 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col space-y-3 pointer-events-auto">
      {/* 24/7 Emergency Phone */}
      <a
        href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
        className="group relative flex items-center justify-end"
      >
        <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 mr-2 px-3 py-1.5 rounded-xl bg-red-950/90 border border-red-500/40 text-red-300 text-xs font-bold whitespace-nowrap shadow-xl">
          Call 24/7 Emergency: {HOSPITAL_INFO.emergencyPhone}
        </span>
        <div className="w-12 h-12 rounded-2xl bg-red-600/90 hover:bg-red-500 text-white flex items-center justify-center shadow-lg shadow-red-600/30 border border-red-400/50 transition-all group-hover:scale-110 cursor-pointer">
          <Phone className="w-5 h-5 animate-bounce" />
        </div>
      </a>

      {/* WhatsApp Quick Inquiry */}
      <a
        href={HOSPITAL_INFO.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-end"
      >
        <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 mr-2 px-3 py-1.5 rounded-xl bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 text-xs font-bold whitespace-nowrap shadow-xl">
          WhatsApp Desk ({HOSPITAL_INFO.whatsappPhone})
        </span>
        <div className="w-12 h-12 rounded-2xl bg-emerald-600/90 hover:bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-600/30 border border-emerald-400/50 transition-all group-hover:scale-110 cursor-pointer">
          <MessageSquare className="w-5 h-5" />
        </div>
      </a>

      {/* Location Directions */}
      <a
        href={HOSPITAL_INFO.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-end"
      >
        <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 mr-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-cyan-500/40 text-cyan-300 text-xs font-bold whitespace-nowrap shadow-xl">
          Open Google Maps Location
        </span>
        <div className="w-12 h-12 rounded-2xl bg-slate-900 hover:bg-slate-800 text-cyan-400 flex items-center justify-center shadow-lg border border-cyan-500/30 transition-all group-hover:scale-110 cursor-pointer">
          <MapPin className="w-5 h-5" />
        </div>
      </a>

      {/* Book Appointment Trigger */}
      <button
        onClick={onOpenAppointment}
        className="group relative flex items-center justify-end cursor-pointer"
      >
        <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 mr-2 px-3 py-1.5 rounded-xl bg-cyan-950/90 border border-cyan-500/40 text-cyan-300 text-xs font-bold whitespace-nowrap shadow-xl">
          Book OPD Consultation
        </span>
        <div className="w-12 h-12 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 flex items-center justify-center shadow-lg shadow-cyan-500/30 border border-cyan-300 transition-all group-hover:scale-110">
          <Calendar className="w-5 h-5" />
        </div>
      </button>

      {/* AI Assistant Chatbot Toggle */}
      <button
        onClick={onToggleChatbot}
        className="group relative flex items-center justify-end cursor-pointer"
      >
        <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 mr-2 px-3 py-1.5 rounded-xl bg-teal-950/90 border border-teal-500/40 text-teal-300 text-xs font-bold whitespace-nowrap shadow-xl">
          Launch AI Care Navigator
        </span>
        <div className="w-12 h-12 rounded-2xl bg-slate-950 text-slate-950 overflow-hidden flex items-center justify-center shadow-lg shadow-teal-500/30 border border-teal-300/60 transition-all group-hover:scale-110">
          <img
            src="/resources/gifs/chatbot.gif"
            alt="AI Chatbot Assistant"
            className="w-full h-full object-cover"
          />
        </div>
      </button>
    </aside>
  );
};
