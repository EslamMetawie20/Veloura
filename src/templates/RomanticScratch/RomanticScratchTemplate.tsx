import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartScratchCard } from './components/HeartScratchCard';
import { InvitationConfig } from '../../types/invitation';
import confetti from 'canvas-confetti';

interface RomanticScratchTemplateProps {
  config: InvitationConfig;
}

export const RomanticScratchTemplate: React.FC<RomanticScratchTemplateProps> = ({ config }) => {
  const [isFullyRevealed, setIsFullyRevealed] = useState(false);

  const handleCelebrate = () => {
    if (isFullyRevealed) return;
    setIsFullyRevealed(true);
    
    // Slower, smoother, more elegant confetti
    const duration = 7 * 1000;
    const animationEnd = Date.now() + duration;
    
    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 20; // Fewer particles per burst for elegance
      
      confetti({
        particleCount,
        startVelocity: 15, // Slower velocity
        spread: 360,
        ticks: 200, // Longer life for smoother fall
        gravity: 0.5, // Lighter gravity
        origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 },
        colors: ['#D4AF37', '#FFF8F3', '#F1D382', '#AA8A2E'], // Wedding theme colors
        zIndex: 100
      });
    }, 400); // More time between bursts
  };

  return (
    <div className="fixed inset-0 bg-[#FFF8F3] flex flex-col items-center justify-center p-6 font-english-body text-[#333333] overflow-hidden">
      {/* Background decoration */}
      <div className="fixed inset-0 pattern-paper-ivory opacity-20 pointer-events-none" />
      
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        className="absolute top-[10%] text-center"
      >
        <h2 className="text-xl md:text-3xl uppercase tracking-[0.6em] text-[#D4AF37] font-medium opacity-80">
          Save the Date
        </h2>
      </motion.div>

      {/* Main Heart Container - Centered and Enlarged */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative z-10 w-full max-w-[550px] aspect-square flex items-center justify-center -mt-8"
      >
        <HeartScratchCard onThresholdReached={handleCelebrate}>
          {/* Hidden Content - Smaller text to fit inside the heart properly */}
          <div className="flex flex-col items-center justify-center space-y-3 select-none w-full max-w-[70%]">
            <p className="text-2xl md:text-3xl font-english-heading text-[#2D0A14] leading-tight">
              {config.couple.brideName} & {config.couple.groomName}
            </p>
            <div className="h-[1px] w-12 bg-[#D4AF37]/50" />
            <p className="text-xl md:text-2xl font-english-heading tracking-[0.2em] text-[#2D0A14]">
              {config.event.date}
            </p>
          </div>
        </HeartScratchCard>
      </motion.div>

      {/* Status Hint */}
      <AnimatePresence>
        {!isFullyRevealed && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-[15%] text-sm italic text-[#D4AF37] font-english-heading tracking-[0.3em] animate-pulse"
          >
            Scratch to reveal
          </motion.p>
        )}
      </AnimatePresence>

      {/* Branding */}
      <div className="absolute bottom-8 text-center w-full">
        <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]/40">
          Veloura
        </p>
      </div>
    </div>
  );
};
