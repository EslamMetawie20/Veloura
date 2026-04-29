import React from 'react';
import { motion } from 'framer-motion';

interface CTAButtonsProps {
  onRSVP?: () => void;
  onMoreDetails?: () => void;
}

export const CTAButtons: React.FC<CTAButtonsProps> = ({ onRSVP, onMoreDetails }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs mx-auto mt-8">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onMoreDetails}
        className="px-8 py-3 rounded-full border border-[#D4AF37] text-[#D4AF37] font-medium tracking-wide hover:bg-[#D4AF37]/5 transition-colors"
      >
        More Details
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onRSVP}
        className="px-8 py-3 rounded-full bg-[#D4AF37] text-white font-medium tracking-wide shadow-lg shadow-[#D4AF37]/20 hover:bg-[#C4A030] transition-colors"
      >
        RSVP
      </motion.button>
    </div>
  );
};
