import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { MapPin, Clock, Calendar, Send, Globe } from 'lucide-react';
import weddingData from '../data1.json';
import './styles/index.css';

const SectionWrapper: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({ children, className, id }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className={`py-24 px-6 max-w-5xl mx-auto text-center ${className}`}
  >
    {children}
  </motion.section>
);

const Dove = ({ delay, customY, size = 60 }: { delay: number; customY: number; size?: number }) => (
  <motion.div
    initial={{ x: "-20vw", y: customY, opacity: 0 }}
    animate={{ 
      x: "120vw", 
      y: [customY, customY - 80, customY + 40, customY],
      opacity: [0, 1, 1, 0]
    }}
    transition={{ 
      duration: 20, 
      delay: delay, 
      repeat: Infinity, 
      ease: "linear" 
    }}
    className="absolute z-20 pointer-events-none"
  >
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-2xl overflow-visible">
      <g fill="#D4AF37" fillOpacity="0.6">
        {/* Dove Body */}
        <path d="M50 50 C60 45 75 45 85 40 C75 50 60 55 50 50 Z" />
        
        {/* Left Wing */}
        <motion.path
          d="M50 50 C30 20 10 30 5 45 C15 45 35 45 50 50 Z"
          style={{ originX: "50px", originY: "50px" }}
          animate={{ scaleY: [1, -0.5, 1], rotateZ: [0, 10, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Right Wing */}
        <motion.path
          d="M50 50 C70 20 90 30 95 45 C85 45 65 45 50 50 Z"
          style={{ originX: "50px", originY: "50px" }}
          animate={{ scaleY: [1, -0.5, 1], rotateZ: [0, -10, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
        />
      </g>
    </svg>
  </motion.div>
);

const EnvelopeIntro = ({ onOpen }: { onOpen: () => void }) => {
  const { language, isRtl } = useLanguage();
  const [isOpening, setIsOpening] = useState(false);
  
  // Extract initials from config
  const groomInitial = weddingData.couple.groomName[0];
  const brideInitial = weddingData.couple.brideName[0];
  const initials = isRtl ? `${brideInitial}${groomInitial}` : `${groomInitial}${brideInitial}`;

  const handleOpen = () => {
    setIsOpening(true);
    // Sequence: 1. Seal animation (0s) -> 2. Flaps open (0.5s) -> 3. Reveal page (1.5s)
    setTimeout(onOpen, 2200);
  };

  const paperTexture = "url('https://www.transparenttextures.com/patterns/floral-paper.png')";

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
      transition={{ duration: 1.5, ease: [0.43, 0.13, 0.23, 0.96] }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#1A1414] overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_#7A1F3D_0%,_transparent_70%)]" />
      <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]" />
      
      <div className="relative w-[95%] max-w-[600px] aspect-[4/3] perspective-1000">
        {/* Shadow under the envelope */}
        <motion.div 
          animate={{ scale: isOpening ? 1.1 : 1, opacity: isOpening ? 0 : 0.4 }}
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-12 bg-black/60 blur-3xl rounded-full" 
        />

        <div className="relative w-full h-full shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)] rounded-sm overflow-hidden">
          {/* Back Layer (Invitation visible behind opening flaps) */}
          <div className="absolute inset-0 bg-[#FFF8F3] flex items-center justify-center">
             <div className="text-center opacity-20 scale-90">
                <h2 className="text-[#7A1F3D] text-4xl font-english-heading italic mb-4">The Invitation</h2>
                <div className="h-[1px] w-24 bg-[#D4AF37] mx-auto" />
             </div>
          </div>

          {/* LEFT FLAP */}
          <motion.div
            initial={false}
            animate={{ 
              rotateY: isOpening ? (isRtl ? 150 : -150) : 0,
              x: isOpening ? (isRtl ? "80%" : "-80%") : "0%" 
            }}
            transition={{ duration: 1.5, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
            style={{ 
              clipPath: "polygon(0 0, 0 100%, 50% 50%)",
              backgroundImage: paperTexture,
              transformOrigin: isRtl ? "right center" : "left center"
            }}
            className="absolute inset-0 bg-[#F5E6DA] z-30 border-r border-black/5"
          />

          {/* RIGHT FLAP */}
          <motion.div
            initial={false}
            animate={{ 
              rotateY: isOpening ? (isRtl ? -150 : 150) : 0,
              x: isOpening ? (isRtl ? "-80%" : "80%") : "0%"
            }}
            transition={{ duration: 1.5, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
            style={{ 
              clipPath: "polygon(100% 0, 100% 100%, 50% 50%)",
              backgroundImage: paperTexture,
              transformOrigin: isRtl ? "left center" : "right center"
            }}
            className="absolute inset-0 bg-[#F5E6DA] z-30 border-l border-black/5"
          />

          {/* BOTTOM FLAP */}
          <motion.div
            initial={false}
            animate={{ 
              rotateX: isOpening ? -140 : 0,
              y: isOpening ? "80%" : "0%"
            }}
            transition={{ duration: 1.5, delay: 0.8, ease: [0.4, 0, 0.2, 1] }}
            style={{ 
              clipPath: "polygon(0 100%, 100% 100%, 50% 50%)",
              backgroundImage: paperTexture,
              transformOrigin: "bottom center"
            }}
            className="absolute inset-0 bg-[#EBD9CD] z-40 border-t border-black/5 shadow-[0_-10px_20px_rgba(0,0,0,0.1)]"
          />

          {/* TOP FLAP (The one that closes over others) */}
          <motion.div
            initial={false}
            animate={{ 
              rotateX: isOpening ? 160 : 0,
              y: isOpening ? "-90%" : "0%",
              zIndex: isOpening ? 10 : 50
            }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
            style={{ 
              clipPath: "polygon(0 0, 100% 0, 50% 50%)",
              backgroundImage: paperTexture,
              transformOrigin: "top center"
            }}
            className="absolute inset-0 bg-[#FFF8F3] z-50 shadow-[0_15px_30px_rgba(0,0,0,0.2)]"
          >
            {/* Elegant Embossing on Top Flap */}
            <div className="absolute top-[15%] left-1/2 -translate-x-1/2 opacity-10 pointer-events-none">
              <div className="w-32 h-32 border border-[#7A1F3D] rotate-45 flex items-center justify-center">
                <div className="w-24 h-24 border border-[#7A1F3D]" />
              </div>
            </div>
          </motion.div>

          {/* THE SEAL - Interaction Point */}
          <div className="absolute inset-0 flex items-center justify-center z-[60]">
            <motion.div
              animate={isOpening ? { 
                scale: [1, 1.2, 0.8],
                opacity: [1, 1, 0],
                rotate: [0, 5, -5],
                y: [0, -20, 100]
              } : { 
                scale: 1,
                rotate: 0
              }}
              transition={{ duration: 0.8, ease: "backIn" }}
            >
              <motion.button
                whileHover={{ scale: 1.05, rotate: 2 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpen}
                disabled={isOpening}
                className="relative group pointer-events-auto"
              >
                {/* Wax Seal Outer Ring */}
                <div className="w-28 h-28 md:w-36 md:h-36 bg-[#7A1F3D] rounded-full shadow-[0_15px_40px_rgba(0,0,0,0.6),inset_0_2px_10px_rgba(255,255,255,0.2)] border-2 border-[#D4AF37]/40 flex items-center justify-center overflow-hidden">
                  {/* Subtle Wax Texture */}
                  <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/granite-rose.png')] pointer-events-none" />
                  
                  {/* Gold Monogram */}
                  <div className="relative z-10 text-center">
                    <div className="text-[#D4AF37] text-4xl md:text-5xl font-english-heading font-black tracking-tighter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                      {initials}
                    </div>
                    <div className="h-[1px] w-12 bg-[#D4AF37]/50 mx-auto mt-1" />
                  </div>

                  {/* Embossed inner circle */}
                  <div className="absolute inset-3 border border-[#D4AF37]/20 rounded-full pointer-events-none" />
                </div>

                {/* Glow behind seal */}
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -inset-6 bg-[#D4AF37]/20 blur-2xl rounded-full -z-10"
                />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Instructions for user */}
      <motion.p
        animate={{ opacity: isOpening ? 0 : 0.6, y: isOpening ? 20 : 0 }}
        className="absolute bottom-12 text-[#D4AF37] text-sm tracking-[0.4em] uppercase font-bold"
      >
        {isRtl ? 'انقر لفتح الدعوة' : 'Tap to open invitation'}
      </motion.p>
    </motion.div>
  );
};

const Hero = () => {
  const { language, isRtl } = useLanguage();

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center text-center bg-[#FFF8F3]">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,_rgba(212,175,55,0.2)_0%,_rgba(255,248,243,1)_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(122,31,61,0.08)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 opacity-[0.04] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#D4AF37] rounded-full blur-[0.5px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.7, 0], y: [0, -150] }}
            transition={{ duration: 6 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 5 }}
            style={{ left: Math.random() * 100 + "%", top: Math.random() * 100 + "%" }}
          />
        ))}
      </div>

      <Dove delay={0} customY={180} size={85} />
      <Dove delay={6} customY={480} size={55} />
      <Dove delay={12} customY={280} size={70} />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="relative z-10 px-6 max-w-5xl"
      >
        <div className="mb-14">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "120px" }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="h-[1px] bg-[#D4AF37] mx-auto mb-8"
          />
          <h2 className={`text-[#D4AF37] text-xl md:text-2xl mb-6 tracking-[0.6em] uppercase font-bold ${isRtl ? 'font-arabic-heading' : 'font-english-heading italic'}`}>
            {weddingData.event.type[language]}
          </h2>
          <h1 className={`text-[#7A1F3D] text-7xl md:text-[11rem] mb-10 leading-none ${isRtl ? 'font-arabic-heading' : 'font-english-heading'}`}>
            {weddingData.couple.displayName[language]}
          </h1>
          <p className={`text-[#2A1E1E]/80 text-2xl md:text-4xl max-w-3xl mx-auto mb-20 tracking-wide ${isRtl ? 'font-arabic-body' : 'font-english-body italic'}`}>
            {weddingData.hero.subtitle[language]}
          </p>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "#D4AF37", color: "#FFF8F3" }}
            whileTap={{ scale: 0.98 }}
            onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#7A1F3D] text-white px-16 py-6 rounded-full font-black text-xl tracking-[0.2em] shadow-2xl transition-all duration-500 uppercase"
          >
            {weddingData.hero.buttonText[language]}
          </motion.button>
        </div>
      </motion.div>

      <motion.div 
        animate={{ height: ["40px", "80px", "40px"] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-[#D4AF37]/40"
      />
    </section>
  );
};

const Story = () => {
  const { language, isRtl } = useLanguage();
  return (
    <SectionWrapper id="story" className="bg-white/40 backdrop-blur-sm border-y border-[#E8CFC1]/30">
      <h3 className={`text-[#7A1F3D] text-4xl md:text-6xl mb-10 ${isRtl ? 'font-arabic-heading' : 'font-english-heading italic'}`}>
        {isRtl ? 'قصتنا' : 'Our Story'}
      </h3>
      <p className={`text-[#2A1E1E]/90 text-2xl md:text-3xl leading-relaxed max-w-4xl mx-auto ${isRtl ? 'font-arabic-body' : 'font-english-body'}`}>
        {weddingData.storyText[language]}
      </p>
    </SectionWrapper>
  );
};

const VenueDetails = () => {
  const { language, isRtl } = useLanguage();
  return (
    <SectionWrapper className="bg-[#FFF8F3] relative overflow-hidden">
      <div className={`grid md:grid-cols-2 gap-16 items-center ${isRtl ? 'text-right' : 'text-left'}`}>
        <div className="space-y-10 relative z-10">
          <h3 className={`text-[#7A1F3D] text-4xl md:text-5xl ${isRtl ? 'font-arabic-heading' : 'font-english-heading italic'}`}>
             {isRtl ? 'تفاصيل المكان' : 'The Venue'}
          </h3>
          <div className="space-y-8">
            <div className={`flex items-start gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <MapPin className="text-[#D4AF37] shrink-0" size={32} />
              <div>
                <p className="font-bold text-2xl text-[#7A1F3D]">{weddingData.venue.name[language]}</p>
                <p className="text-[#2A1E1E]/70 text-lg">{weddingData.venue.addressLine1[language]}</p>
                <p className="text-[#2A1E1E]/70 text-lg">{weddingData.venue.addressLine2[language]}</p>
              </div>
            </div>
            <div className={`flex items-start gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <Calendar className="text-[#D4AF37] shrink-0" size={32} />
              <div>
                <p className="font-bold text-2xl text-[#7A1F3D]">{weddingData.event.date}</p>
                <p className="text-[#2A1E1E]/70 text-lg">{weddingData.event.day[language]}</p>
              </div>
            </div>
            <div className={`flex items-start gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <Clock className="text-[#D4AF37] shrink-0" size={32} />
              <div>
                <p className="font-bold text-xl text-[#7A1F3D]">{weddingData.event.time[language]}</p>
              </div>
            </div>
          </div>
          <a 
            href={weddingData.venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#D4AF37] text-[#7A1F3D] px-10 py-4 rounded-xl hover:bg-[#7A1F3D] hover:text-white transition-all duration-500 font-bold shadow-xl text-lg uppercase tracking-widest"
          >
            {isRtl ? 'فتح in خرائط جوجل' : 'Open in Google Maps'}
          </a>
        </div>
        <div className="h-[450px] bg-white rounded-3xl shadow-2xl border-8 border-white overflow-hidden relative group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-[#7A1F3D]/20 group-hover:bg-transparent transition-colors" />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-full px-6">
               <span className="block text-center text-white font-bold text-lg bg-[#7A1F3D]/80 backdrop-blur-md px-6 py-3 rounded-full">
                {isRtl ? 'قاعة الرويال جاردن' : 'Royal Garden Hall'}
               </span>
            </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

const Timeline = () => {
  const { language, isRtl } = useLanguage();
  return (
    <SectionWrapper className="bg-white">
      <h3 className={`text-[#7A1F3D] text-4xl md:text-6xl mb-20 ${isRtl ? 'font-arabic-heading' : 'font-english-heading italic'}`}>
        {isRtl ? 'جدول الزفاف' : 'Wedding Timeline'}
      </h3>
      <div className={`relative ${isRtl ? 'border-r-2 pr-8 mr-4' : 'border-l-2 pl-8 ml-4'} border-[#D4AF37]/30 md:ml-0 md:mr-0 md:border-l-0 md:border-r-0`}>
        {weddingData.timeline.map((item, index) => (
          <div key={index} className={`mb-16 relative flex items-center md:justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
             <div className={`absolute ${isRtl ? 'right-[-41px] md:right-1/2 md:mr-[-10px]' : 'left-[-41px] md:left-1/2 md:ml-[-8px]'} w-5 h-5 rounded-full bg-[#7A1F3D] ring-4 ring-[#FFF8F3] z-10 shadow-lg`} />
             <div className={`md:w-[42%] p-10 bg-[#FFF8F3] rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all duration-500 border border-[#D4AF37]/10 ${index % 2 === 0 ? (isRtl ? 'text-right md:text-left' : 'text-left md:text-right') : (isRtl ? 'text-right' : 'text-left')}`}>
               <span className="text-[#D4AF37] font-black text-2xl block mb-3 uppercase tracking-tighter">{item.time[language]}</span>
               <h4 className="text-[#7A1F3D] text-3xl font-bold mb-3">{item.title[language]}</h4>
               <p className="text-[#2A1E1E]/60 text-xl leading-relaxed">{item.description[language]}</p>
             </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

const RSVP = () => {
  const { language, isRtl } = useLanguage();
  return (
    <SectionWrapper className="bg-[#7A1F3D] text-white py-40 rounded-[4rem] my-24 shadow-[0_30px_100px_rgba(122,31,61,0.4)] relative overflow-hidden mx-4 md:mx-auto">
      <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_center,_#D4AF37_0%,_transparent_70%)] pointer-events-none" />
      <h3 className={`text-[#D4AF37] text-5xl md:text-8xl mb-8 ${isRtl ? 'font-arabic-heading' : 'font-english-heading italic'}`}>
        {weddingData.rsvp.title[language]}
      </h3>
      <p className={`text-[#FFF8F3]/80 text-2xl md:text-3xl mb-16 max-w-2xl mx-auto ${isRtl ? 'font-arabic-body' : 'font-english-body'}`}>
        {language === 'en' 
          ? 'We would be honored to celebrate our special day with you.'
          : 'نتشرف جداً بحضوركم ومشاركتنا فرحتنا in هذا اليوم المميز.'}
      </p>
      <motion.a
        whileHover={{ scale: 1.05, boxShadow: "0 20px 50px rgba(0,0,0,0.4)" }}
        whileTap={{ scale: 0.95 }}
        href={`https://wa.me/${weddingData.rsvp.whatsappNumber}?text=${encodeURIComponent(weddingData.rsvp.whatsappMessage[language])}`}
        target="_blank"
        className="inline-flex items-center gap-5 bg-[#D4AF37] text-[#7A1F3D] px-16 py-7 rounded-full font-black text-2xl md:text-3xl shadow-2xl hover:bg-white transition-all duration-500"
      >
        <Send size={32} />
        {weddingData.rsvp.buttonText[language]}
      </motion.a>
    </SectionWrapper>
  );
};

function MainContent() {
  const { language, setLanguage, isRtl } = useLanguage();
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFF8F3] selection:bg-[#7A1F3D] selection:text-white overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!isInvitationOpen && (
          <EnvelopeIntro key="envelope" onOpen={() => setIsInvitationOpen(true)} />
        )}
      </AnimatePresence>

      <div style={{ display: isInvitationOpen ? 'block' : 'none' }}>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: isInvitationOpen ? 1 : 0 }}
          transition={{ duration: 1.5 }}
        >
          <div className="fixed top-8 right-8 z-[100] pointer-events-auto">
            <motion.button 
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')} 
              className="flex items-center gap-3 bg-[#7A1F3D] text-[#D4AF37] px-6 py-3 rounded-full shadow-[0_10px_30px_rgba(122,31,61,0.3)] font-black text-sm tracking-[0.2em] border border-[#D4AF37]/30"
            >
              <Globe size={20} />
              <span>{language === 'en' ? 'العربية' : 'ENGLISH'}</span>
            </motion.button>
          </div>

          <Hero />
          <Story />
          <VenueDetails />
          <Timeline />
          <RSVP />
          
          <footer className="py-24 text-center border-t border-[#D4AF37]/20 bg-white/30">
            <p className={`text-[#7A1F3D]/40 text-xl ${isRtl ? 'font-arabic-body' : 'font-english-body'}`}>
              © 2026 {weddingData.couple.displayName[language]} | Created with Ducky
            </p>
          </footer>
        </motion.div>
      </div>
    </div>
  );
}

function App() {
  console.log("App component rendering...");
  return (
    <LanguageProvider>
      <MainContent />
    </LanguageProvider>
  );
}

export default App;
