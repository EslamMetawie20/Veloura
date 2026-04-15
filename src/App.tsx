import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Globe } from 'lucide-react';
import weddingData from '../data1.json';
import InvitationContentStage from './components/InvitationContentStage';
import './styles/index.css';

const SHOW_INTRO = false;

function MainContent() {
  const { language, setLanguage } = useLanguage();
  const [isInvitationOpen, setIsInvitationOpen] = useState(!SHOW_INTRO);

  return (
    <div className="min-h-screen bg-[#2D0A14] selection:bg-[#D4AF37] selection:text-[#2D0A14] overflow-x-hidden">
      <div className="fixed top-8 right-8 z-[100] pointer-events-auto">
        <motion.button 
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')} 
          className="flex items-center gap-3 bg-[#D4AF37] text-[#2D0A14] px-6 py-3 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.3)] font-black text-sm tracking-[0.2em] border border-white/20"
        >
          <Globe size={20} />
          <span>{language === 'en' ? 'العربية' : 'ENGLISH'}</span>
        </motion.button>
      </div>

      <motion.div 
        initial={{ opacity: SHOW_INTRO ? 0 : 1 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <InvitationContentStage />
      </motion.div>
    </div>
  );
}

function App() {
  console.log("App component rendering with Visual Storytelling...");
  return (
    <LanguageProvider>
      <MainContent />
    </LanguageProvider>
  );
}

export default App;
