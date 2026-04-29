import React from 'react';
import { motion } from 'framer-motion';

export const CoupleIllustration = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 400 600" className={className} fill="currentColor">
    {/* Elegant Groom Silhouette */}
    <motion.path 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 0.15, x: 0 }}
      transition={{ duration: 2 }}
      d="M150 150 Q160 120 180 120 T210 150 L220 300 Q225 450 200 580 L140 580 Q130 450 140 300 Z" 
    />
    {/* Elegant Bride Silhouette with flowing dress */}
    <motion.path 
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 0.2, x: 0 }}
      transition={{ duration: 2.2 }}
      d="M250 160 Q260 135 280 135 T310 160 L320 280 Q350 450 380 580 L220 580 Q250 450 260 280 Z" 
    />
    {/* Decorative details */}
    <circle cx="230" cy="180" r="2" opacity="0.4" />
    <circle cx="240" cy="175" r="1.5" opacity="0.3" />
  </svg>
);

export const ArabicArch = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 500 800" className={className} fill="none" stroke="currentColor" strokeWidth="1">
    <path d="M50 800 V400 C50 200 150 100 250 100 C350 100 450 200 450 400 V800" opacity="0.2" />
    <path d="M70 800 V420 C70 250 160 150 250 150 C340 150 430 250 430 420 V800" opacity="0.1" />
    {/* Ornamental details on the arch */}
    <path d="M250 100 L250 50 M220 120 L200 80 M280 120 L300 80" opacity="0.3" />
    <circle cx="250" cy="100" r="10" opacity="0.1" />
  </svg>
);

export const LanternSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 200" className={className} fill="currentColor">
    <path d="M50 20 L30 50 L30 150 L50 180 L70 150 L70 50 Z" />
    <path d="M50 0 L50 20" stroke="currentColor" strokeWidth="2" />
    <rect x="40" y="60" width="20" height="80" fill="white" opacity="0.3" className="animate-flicker" />
  </svg>
);

export const OrnamentalFrame = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={`relative p-8 md:p-16 ${className}`}>
    <div className="absolute inset-0 border-[1px] border-[#D4AF37]/20 m-4 pointer-events-none" />
    <div className="absolute inset-0 border-[1px] border-[#D4AF37]/10 m-8 pointer-events-none" />
    
    {/* Corners */}
    {[
      'top-0 left-0 rotate-0',
      'top-0 right-0 rotate-90',
      'bottom-0 right-0 rotate-180',
      'bottom-0 left-0 rotate-270'
    ].map((pos, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 0.6, scale: 1 }}
        className={`absolute w-20 h-20 text-[#D4AF37] p-2 pointer-events-none ${pos}`}
      >
        <svg viewBox="0 0 100 100" fill="currentColor">
          <path d="M0 0 L100 0 L100 5 L5 5 L5 100 L0 100 Z" />
          <circle cx="20" cy="20" r="8" opacity="0.4" />
        </svg>
      </motion.div>
    ))}
    
    <div className="relative z-10">
      {children}
    </div>
  </div>
);

export const SectionTitle = ({ title, subtitle, isRtl }: { title: string, subtitle?: string, isRtl: boolean }) => (
  <div className="text-center space-y-4 mb-24 relative z-10">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      className="flex justify-center mb-8"
    >
      <svg viewBox="0 0 200 60" className="w-48 h-auto text-[#D4AF37]/30" fill="currentColor">
        <path d="M0 30 Q100 0 200 30 Q100 60 0 30" opacity="0.2" />
        <circle cx="100" cy="30" r="4" />
      </svg>
    </motion.div>
    
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className={`text-[#D4AF37] text-5xl md:text-8xl gold-text ${isRtl ? 'font-arabic-heading' : 'font-english-heading italic'}`}
    >
      {title}
    </motion.h2>
    
    {subtitle && (
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className={`text-[#FFF8F3]/60 text-lg md:text-2xl tracking-[0.4em] uppercase font-bold ${isRtl ? 'font-arabic-body' : 'font-english-body'}`}
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

export const FloatingOrnament = ({ delay = 0, size = 100, x = "0%", y = "0%", opacity = 0.1, rotate = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ 
      opacity: opacity,
      scale: 1,
      y: [0, -30, 0],
      rotate: [rotate, rotate + 10, rotate]
    }}
    transition={{ 
      duration: 10, 
      delay, 
      repeat: Infinity, 
      ease: "easeInOut" 
    }}
    style={{ position: 'absolute', left: x, top: y, width: size, height: size, zIndex: 0 }}
    className="text-[#D4AF37] pointer-events-none"
  >
    <svg viewBox="0 0 100 100" fill="currentColor" opacity="0.6">
      <path d="M50 0 C60 20 80 20 100 50 C80 80 60 80 50 100 C40 80 20 80 0 50 C20 20 40 20 50 0" />
    </svg>
  </motion.div>
);
