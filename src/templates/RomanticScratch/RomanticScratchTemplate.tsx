import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartScratchCard } from './components/HeartScratchCard';
import { InvitationConfig } from '../../types/invitation';

interface RomanticScratchTemplateProps {
  config: InvitationConfig;
}

export const RomanticScratchTemplate: React.FC<RomanticScratchTemplateProps> = ({ config }) => {
  const [isRevealed, setIsRevealed] = useState(false);

  const handleScratchComplete = () => {
    setIsRevealed(true);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F3] flex flex-col items-center justify-center p-6 font-english-body text-[#333333]">
      {/* Background decoration or subtle pattern */}
      <div className="fixed inset-0 pattern-paper-ivory opacity-20 pointer-events-none" />
      
      {/* Main Content Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-2xl flex flex-col items-center text-center space-y-12"
      >
        {/* Header Section */}
        <div className="space-y-4">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl uppercase tracking-[0.4em] text-[#D4AF37] font-medium"
          >
            Save the Date
          </motion.h2>
          
          {/* Couple names are always visible in the title as per prompt "Title: 'Save the Date', Couple name: 'Malak & Abdalla', Date: '24.5.2026'" */}
          {/* AND also revealed under the scratch layer as per "Under the scratch layer, the hidden content should be visible: 'Malak & Abdalla', '24.5.2026'" */}
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-5xl md:text-7xl font-english-heading text-[#2D0A14] leading-tight"
          >
            {config.couple.brideName} <span className="text-[#D4AF37]">&</span> {config.couple.groomName}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-2xl md:text-3xl font-english-heading tracking-widest text-[#2D0A14]/60"
          >
            {config.event.date}
          </motion.p>
        </div>

        {/* Scratch Interaction Area */}
        <div className="w-full max-w-md mx-auto">
          <HeartScratchCard onComplete={handleScratchComplete} isRevealed={isRevealed}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center space-y-4"
            >
              <p className="text-2xl md:text-3xl font-english-heading text-[#2D0A14]">
                {config.couple.brideName} & {config.couple.groomName}
              </p>
              <div className="h-[1px] w-12 bg-[#D4AF37]/40" />
              <p className="text-3xl md:text-4xl font-english-heading tracking-widest text-[#2D0A14]">
                {config.event.date}
              </p>
            </motion.div>
          </HeartScratchCard>
        </div>

        {/* Status Text (visible while not revealed) */}
        <AnimatePresence>
          {!isRevealed && (
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-lg italic text-[#D4AF37] font-english-heading tracking-wide"
            >
              Scratch to reveal
            </motion.p>
          )}
        </AnimatePresence>

        {/* Footer / Branding */}
        <div className="pt-8">
          <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]/40">
            Veloura
          </p>
        </div>
      </motion.div>
    </div>
  );
};
