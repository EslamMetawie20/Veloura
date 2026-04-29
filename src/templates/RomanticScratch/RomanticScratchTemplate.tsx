import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartScratchCard } from './components/HeartScratchCard';
import { CTAButtons } from './components/CTAButtons';
import { InvitationConfig } from '../../types/invitation';

interface RomanticScratchTemplateProps {
  config: InvitationConfig;
}

export const RomanticScratchTemplate: React.FC<RomanticScratchTemplateProps> = ({ config }) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [showDemoToggle, setShowDemoToggle] = useState(true);

  const handleScratchComplete = () => {
    setIsRevealed(true);
  };

  const handleRSVP = () => {
    if (config.rsvp.whatsappNumber) {
      const message = encodeURIComponent(config.rsvp.whatsappMessage.en);
      window.open(`https://wa.me/${config.rsvp.whatsappNumber}?text=${message}`, '_blank');
    }
  };

  const handleMoreDetails = () => {
    alert("Scroll down for more details (to be implemented)");
  };

  return (
    <div className="min-h-screen bg-[#FFF8F3] flex flex-col items-center justify-center p-6 font-english-body text-[#333333]">
      {/* Background decoration or subtle pattern */}
      <div className="fixed inset-0 pattern-paper-ivory opacity-20 pointer-events-none" />
      
      {/* Main Content Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-2xl flex flex-col items-center text-center space-y-8"
      >
        {/* Header Section */}
        <div className="space-y-2">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg uppercase tracking-[0.3em] text-[#D4AF37] font-medium"
          >
            Save the Date
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-5xl md:text-7xl font-english-heading text-[#2D0A14] leading-tight"
          >
            {config.couple.brideName} <span className="text-[#D4AF37]">&</span> {config.couple.groomName}
          </motion.h1>
        </div>

        {/* Scratch Interaction Area */}
        <div className="w-full py-4">
          <HeartScratchCard onComplete={handleScratchComplete} isRevealed={isRevealed}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center space-y-4"
            >
              <p className="text-xl md:text-2xl font-english-heading italic text-[#2D0A14]">
                We're Getting Married!
              </p>
              <div className="h-[1px] w-12 bg-[#D4AF37]/40" />
              <p className="text-3xl md:text-4xl font-english-heading tracking-widest text-[#2D0A14]">
                {config.event.date}
              </p>
            </motion.div>
          </HeartScratchCard>
        </div>

        {/* Status Text (visible while not revealed) */}
        {!isRevealed && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm italic text-[#D4AF37]/80 animate-pulse"
          >
            Scratch the heart to reveal the date
          </motion.p>
        )}

        {/* CTA Buttons */}
        <CTAButtons onRSVP={handleRSVP} onMoreDetails={handleMoreDetails} />

        {/* Footer / Branding */}
        <div className="pt-12">
          <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]/50">
            Veloura
          </p>
        </div>
      </motion.div>

      {/* Demo Toggle (as requested) */}
      <div className="fixed bottom-4 left-4 z-50">
        <button 
          onClick={() => setIsRevealed(!isRevealed)}
          className="bg-[#2D0A14] text-white text-[10px] px-3 py-1 rounded-full opacity-30 hover:opacity-100 transition-opacity uppercase tracking-tighter"
        >
          Toggle Version: {isRevealed ? 'Revealed' : 'Scratch'}
        </button>
      </div>
    </div>
  );
};
