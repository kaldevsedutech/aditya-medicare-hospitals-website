import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, QrCode, Sparkles, CheckCircle2, Phone, MessageSquare, RotateCw, RefreshCw } from 'lucide-react';

interface Animated3DHealthCardProps {
  cardHolderName?: string;
  cardNumber?: string;
  validityText?: string;
  className?: string;
}

export const Animated3DHealthCard: React.FC<Animated3DHealthCardProps> = ({
  cardHolderName = 'VALUED HEALTH MEMBER',
  cardNumber = '4444 •••• •••• 2026',
  validityText = '3 YEARS (36 MONTHS)',
  className = '',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isFlipped) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -18; // Degrees tilt
    const rotateY = ((x - centerX) / centerX) * 18;

    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setRotation({ x: rotateX, y: rotateY });
    setGlarePosition({ x: glareX, y: glareY, opacity: 0.35 });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setGlarePosition({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <div className={`relative perspective-1000 w-full max-w-md select-none ${className}`}>
      {/* 3D Card Container Wrapper */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setIsFlipped(!isFlipped)}
        className="relative w-full h-[240px] sm:h-[260px] cursor-pointer transition-transform duration-200 ease-out preserve-3d"
        style={{
          transform: isFlipped
            ? 'rotateY(180deg)'
            : `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        }}
      >
        {/* ================= FRONT SIDE OF 3D HEALTH CARD ================= */}
        <div className="absolute inset-0 w-full h-full rounded-3xl bg-gradient-to-br from-[#0c538c] via-[#094273] to-[#042442] border border-cyan-400/40 p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,100,180,0.35)] flex flex-col justify-between overflow-hidden backface-hidden group">
          {/* Holographic Specular Glare Layer */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded-3xl"
            style={{
              background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,${glarePosition.opacity}), transparent 60%)`,
            }}
          />

          {/* Subtly Textured Background Lines & Medical Cross Watermark */}
          <div className="absolute -right-12 -bottom-12 w-64 h-64 opacity-10 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full fill-cyan-200">
              <path d="M40,0 h20 v40 h40 v20 h-40 v40 h-20 v-40 h-40 v-20 h40 z" />
            </svg>
          </div>

          {/* Top Row: Title + Valued Member Badge */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="space-y-0.5">
              <h3 className="text-base sm:text-lg font-black text-white tracking-wider uppercase drop-shadow-md">
                ADITYA MEDICARE
              </h3>
              <p className="text-[9px] text-cyan-200 font-mono tracking-widest uppercase">3-YEAR OFFICIAL HEALTH PASS</p>
            </div>

            <div className="px-3 py-1 rounded-full bg-cyan-500/80 border border-cyan-300/40 text-cyan-50 text-[10px] sm:text-[11px] font-extrabold tracking-wider uppercase shadow-md backdrop-blur-sm">
              VALUED MEMBER
            </div>
          </div>

          {/* Center Row: Gold Metallic Chip + Card Number */}
          <div className="relative z-10 space-y-4">
            {/* Gold Metallic EMV Chip Design */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-9 rounded-lg bg-gradient-to-tr from-amber-300 via-yellow-400 to-amber-500 border border-yellow-200 shadow-md p-1 relative overflow-hidden flex flex-col justify-between">
                <div className="w-full h-[1px] bg-amber-700/60" />
                <div className="w-full h-[1px] bg-amber-700/60" />
                <div className="w-full h-[1px] bg-amber-700/60" />
                <div className="absolute inset-y-0 left-1/2 w-[1px] bg-amber-700/60" />
              </div>
              <span className="text-[10px] font-mono text-cyan-200/80 uppercase tracking-widest">
                OFFICIAL DIGITAL PASS
              </span>
            </div>

            {/* Embossed Card Number */}
            <div className="font-mono text-lg sm:text-2xl font-extrabold tracking-[0.2em] text-cyan-100 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              {cardNumber}
            </div>
          </div>

          {/* Bottom Row: Card Holder + Validity */}
          <div className="relative z-10 flex items-end justify-between border-t border-cyan-400/20 pt-3">
            <div className="space-y-0.5">
              <span className="text-[9px] sm:text-[10px] text-cyan-300/80 font-mono tracking-wider uppercase block">
                CARD HOLDER
              </span>
              <span className="font-extrabold text-white text-xs sm:text-sm tracking-wide uppercase block drop-shadow-sm">
                {cardHolderName}
              </span>
            </div>

            <div className="space-y-0.5 text-right">
              <span className="text-[9px] sm:text-[10px] text-cyan-300/80 font-mono tracking-wider uppercase block">
                VALIDITY
              </span>
              <span className="font-extrabold text-cyan-300 text-xs sm:text-sm tracking-wide uppercase block">
                {validityText}
              </span>
            </div>
          </div>
        </div>

        {/* ================= BACK SIDE OF 3D HEALTH CARD ================= */}
        <div className="absolute inset-0 w-full h-full rounded-3xl bg-gradient-to-br from-[#062442] via-[#08182b] to-[#040e1b] border border-cyan-400/40 p-6 sm:p-7 shadow-2xl flex flex-col justify-between overflow-hidden backface-hidden rotate-y-180">
          {/* Black Magnetic Strip */}
          <div className="absolute top-6 left-0 right-0 h-10 bg-slate-950 border-y border-slate-800" />

          {/* Signature & QR Desk Section */}
          <div className="relative z-10 pt-12 flex items-center justify-between gap-4">
            <div className="p-2 rounded-xl bg-white shrink-0 shadow-md">
              <QrCode className="w-14 h-14 text-slate-950" />
            </div>

            <div className="text-[10px] font-mono text-slate-300 space-y-1">
              <div className="text-amber-400 font-bold">SPOC WHATSAPP DESK</div>
              <div className="text-white font-bold">+91 9100049445 / +91 7331110873</div>
              <div className="text-slate-400">24/7 Helpline: 0863 294-4444</div>
              <div className="text-emerald-400 font-bold">REG FEE: ₹499/- (VALID 3 YRS)</div>
            </div>
          </div>

          {/* Terms Footer */}
          <div className="relative z-10 border-t border-slate-800 pt-3 text-[9px] text-slate-400 flex justify-between items-center">
            <span>Aditya Medicare Hospitals • Guntur Unit 1 & Unit 2</span>
            <span className="text-cyan-400 font-bold flex items-center">
              <RefreshCw className="w-3 h-3 mr-1 animate-spin" /> Click to Flip Front
            </span>
          </div>
        </div>
      </div>

      {/* Floating Interactive Flip Indicator */}
      <div className="mt-3 flex justify-center">
        <button
          onClick={() => setIsFlipped(!isFlipped)}
          className="px-3.5 py-1.5 rounded-full bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-400/40 text-cyan-300 text-[11px] font-bold transition-all cursor-pointer flex items-center space-x-1.5 shadow-md group"
        >
          <RotateCw className="w-3.5 h-3.5 text-amber-400 group-hover:rotate-180 transition-transform duration-500" />
          <span>Interactive 3D Card • Click to Flip</span>
        </button>
      </div>
    </div>
  );
};
