import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock, Users, Activity, Sparkles, RefreshCw, CheckCircle2, User } from 'lucide-react';
import { DOCTORS } from '../../data/hospitalData';

export const LiveOpdTokenStatus: React.FC<{ onBookAppointment: (deptId?: string, docId?: string) => void }> = ({ onBookAppointment }) => {
  const [tokens, setTokens] = useState(() =>
    DOCTORS.map((doc, idx) => ({
      doctorId: doc.id,
      doctorName: doc.name,
      departmentName: doc.departmentName,
      departmentId: doc.departmentId,
      roomNo: `OPD Room ${101 + idx}`,
      currentToken: 12 + idx * 3,
      totalWaiting: 4 + (idx % 3),
      status: idx % 2 === 0 ? ('In Consultation' as const) : ('Surgery / Ward Round' as const),
    }))
  );

  const [lastRefreshed, setLastRefreshed] = useState<string>('Just now');

  const refreshTokens = () => {
    setTokens((prev) =>
      prev.map((t) => ({
        ...t,
        currentToken: t.currentToken + (Math.random() > 0.5 ? 1 : 0),
        totalWaiting: Math.max(1, t.totalWaiting + (Math.random() > 0.5 ? 1 : -1)),
      }))
    );
    setLastRefreshed(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  };

  useEffect(() => {
    const interval = setInterval(refreshTokens, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 md:p-8 rounded-3xl bg-[#060e1a] border border-sky-500/30 text-white space-y-6 shadow-2xl">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono text-sky-400 uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>REAL-TIME DIGITAL OPD QUEUE MONITOR</span>
          </div>
          <h3 className="text-2xl font-bold text-white mt-1">Live Doctor OPD Token Tracker</h3>
        </div>

        <button
          onClick={refreshTokens}
          className="px-3.5 py-1.5 rounded-full bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-sky-300 text-xs font-semibold flex items-center space-x-2 cursor-pointer transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5 text-sky-400 animate-spin-slow" />
          <span>Updated: {lastRefreshed}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tokens.map((token) => (
          <div
            key={token.doctorId}
            className="p-5 rounded-2xl bg-[#08172c] border border-slate-800 space-y-3 flex flex-col justify-between hover:border-sky-500/40 transition-all"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                <span className="text-sky-400 font-bold uppercase">{token.departmentName}</span>
                <span className="text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">{token.roomNo}</span>
              </div>

              <h4 className="text-sm font-bold text-white truncate">{token.doctorName}</h4>

              <div className="mt-3 grid grid-cols-2 gap-2 p-3 rounded-xl bg-[#050c17] border border-slate-800/80 text-center">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Current Token</span>
                  <span className="text-xl font-black text-sky-400">#{token.currentToken}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Waiting In Queue</span>
                  <span className="text-xl font-black text-emerald-400">{token.totalWaiting} Patients</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-800">
              <span className={`text-[11px] font-semibold flex items-center space-x-1 ${token.status === 'In Consultation' ? 'text-emerald-400' : 'text-amber-400'}`}>
                <span className={`w-2 h-2 rounded-full ${token.status === 'In Consultation' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                <span>{token.status}</span>
              </span>

              <button
                onClick={() => onBookAppointment(token.departmentId, token.doctorId)}
                className="text-[11px] font-bold text-sky-400 hover:text-sky-300 hover:underline cursor-pointer"
              >
                Join Queue →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
