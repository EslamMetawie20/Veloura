import React, { useRef, forwardRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Calendar, Send, Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { InvitationConfig } from '../../types/invitation';
import { 
  CoupleIllustration, 
  ArabicArch, 
  LanternSVG, 
  OrnamentalFrame, 
  SectionTitle, 
  FloatingOrnament 
} from '../../components/common/Decorations';

interface TemplateProps {
  config: InvitationConfig;
}

interface SceneWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

const SceneWrapper = forwardRef<HTMLElement, SceneWrapperProps>(({ children, className, id }, ref) => (
  <section
    ref={ref}
    id={id}
    className={`relative min-h-screen py-32 flex flex-col items-center justify-center overflow-hidden ${className}`}
  >
    {children}
  </section>
));

SceneWrapper.displayName = 'SceneWrapper';

const HeroScene = ({ config }: { config: InvitationConfig }) => {
  const { language, isRtl } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <SceneWrapper ref={ref}>
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0 flex items-center justify-center">
        <CoupleIllustration className="w-full max-w-[800px] h-auto text-[#D4AF37]/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#2D0A14]" />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="relative z-10 text-center px-6"
      >
        <OrnamentalFrame className="max-w-4xl">
          <h2 className={`text-[#D4AF37] text-2xl md:text-3xl mb-8 tracking-[0.5em] uppercase font-bold gold-text ${isRtl ? 'font-arabic-heading' : 'font-english-heading italic'}`}>
            {config.event.type[language]}
          </h2>
          <h1 className={`text-[#FFF8F3] text-7xl md:text-[10rem] mb-10 leading-none ${isRtl ? 'font-arabic-heading' : 'font-english-heading'}`}>
            {config.couple.displayName[language]}
          </h1>
          <p className={`text-[#FFF8F3]/70 text-2xl md:text-4xl max-w-3xl mx-auto mb-16 italic ${isRtl ? 'font-arabic-body' : 'font-english-body'}`}>
            {config.hero.subtitle[language]}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#D4AF37] text-[#2D0A14] px-16 py-6 rounded-full font-black text-xl tracking-[0.2em] shadow-2xl transition-all uppercase"
          >
            {config.hero.buttonText[language]}
          </motion.button>
        </OrnamentalFrame>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#D4AF37]/40"
      >
        <ChevronDown size={40} />
      </motion.div>
    </SceneWrapper>
  );
};

const StoryScene = ({ config }: { config: InvitationConfig }) => {
  const { language, isRtl } = useLanguage();
  return (
    <SceneWrapper id="story">
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-10">
        <ArabicArch className="w-full h-full text-[#D4AF37]" />
      </div>
      
      <div className="relative z-10 max-w-5xl px-6 text-center">
        <SectionTitle title={isRtl ? 'قصتنا' : 'Our Story'} subtitle="A BEAUTIFUL JOURNEY" isRtl={isRtl} />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="luxury-card-ivory p-12 md:p-20 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 pattern-arabesque opacity-10" />
          <p className={`text-2xl md:text-4xl leading-[1.8] ${isRtl ? 'font-arabic-body' : 'font-english-body italic'}`}>
            {config.storyText[language]}
          </p>
        </motion.div>
      </div>
    </SceneWrapper>
  );
};

const VenueScene = ({ config }: { config: InvitationConfig }) => {
  const { language, isRtl } = useLanguage();
  return (
    <SceneWrapper className="bg-[#FFF8F3] text-[#2D0A14]">
      <div className="absolute inset-0 pattern-arabesque opacity-[0.03] pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className={`space-y-12 ${isRtl ? 'lg:order-2' : ''}`}
        >
          <SectionTitle title={isRtl ? 'المكان والزمان' : 'The Venue'} isRtl={isRtl} />
          
          <div className="space-y-10">
            {[
              { icon: MapPin, title: config.venue.name[language], lines: [config.venue.addressLine1[language], config.venue.addressLine2[language]] },
              { icon: Calendar, title: config.event.date, lines: [config.event.day[language]] },
              { icon: Clock, title: config.event.time[language], lines: [] }
            ].map((item, i) => (
              <div key={i} className={`flex items-start gap-8 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-[#2D0A14] text-[#D4AF37] flex items-center justify-center shadow-lg">
                  <item.icon size={32} />
                </div>
                <div className="flex-1">
                  <h4 className="text-3xl font-bold text-[#2D0A14]">{item.title}</h4>
                  {item.lines.map((line, li) => (
                    <p key={li} className="text-xl text-[#2D0A14]/70">{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className={`flex ${isRtl ? 'justify-end' : 'justify-start'}`}>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              href={config.venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-[#2D0A14] text-[#D4AF37] px-12 py-5 rounded-xl font-bold text-xl transition-all"
            >
              <Globe size={24} />
              {isRtl ? 'فتح في خرائط جوجل' : 'Open in Google Maps'}
            </motion.a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: isRtl ? -2 : 2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.5 }}
          className={`relative h-[600px] rounded-[3rem] overflow-hidden shadow-2xl border-[15px] border-white ${isRtl ? 'lg:order-1' : ''}`}
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-[#2D0A14]/10" />
        </motion.div>
      </div>
    </SceneWrapper>
  );
};

const TimelineScene = ({ config }: { config: InvitationConfig }) => {
  const { language, isRtl } = useLanguage();
  return (
    <SceneWrapper>
      <div className="absolute top-0 left-0 w-full h-full flex justify-around opacity-10 pointer-events-none">
        {[...Array(4)].map((_, i) => (
          <LanternSVG key={i} className={`w-32 h-auto text-[#D4AF37] ${i % 2 === 0 ? 'mt-20' : 'mt-40'}`} />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-6xl px-6">
        <SectionTitle title={isRtl ? 'جدول الزفاف' : 'Wedding Timeline'} subtitle="MOMENTS TO REMEMBER" isRtl={isRtl} />
        
        <div className="grid gap-12">
          {config.timeline.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col md:flex-row items-center gap-12 ${i % 2 === 0 ? '' : 'md:flex-row-reverse'}`}
            >
              <div className="w-32 h-32 shrink-0 rounded-full border-2 border-[#D4AF37] flex items-center justify-center bg-[#2D0A14] shadow-[0_0_30px_rgba(212,175,55,0.2)]">
                <span className="text-[#D4AF37] text-2xl font-black">{item.time[language]}</span>
              </div>
              <div className={`flex-1 luxury-glass p-8 rounded-3xl border border-[#D4AF37]/20 ${i % 2 === 0 ? 'text-left' : 'text-right'}`}>
                <h4 className="text-[#D4AF37] text-3xl font-bold mb-3">{item.title[language]}</h4>
                <p className="text-[#FFF8F3]/70 text-xl leading-relaxed">{item.description[language]}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SceneWrapper>
  );
};

const RSVPScene = ({ config }: { config: InvitationConfig }) => {
  const { language, isRtl } = useLanguage();
  return (
    <SceneWrapper className="bg-[#1A050B]">
      <div className="absolute inset-0 pattern-arabesque opacity-[0.05] mix-blend-overlay" />
      <FloatingOrnament x="10%" y="20%" size={200} opacity={0.1} delay={0} />
      <FloatingOrnament x="80%" y="60%" size={150} opacity={0.08} delay={2} />

      <div className="relative z-10 max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="space-y-12"
        >
          <CoupleIllustration className="w-48 h-auto mx-auto text-[#D4AF37]/40 mb-12" />
          <h3 className={`text-[#D4AF37] text-6xl md:text-9xl gold-text ${isRtl ? 'font-arabic-heading' : 'font-english-heading italic'}`}>
            {config.rsvp.title[language]}
          </h3>
          <p className={`text-[#FFF8F3]/80 text-2xl md:text-4xl mb-16 max-w-2xl mx-auto ${isRtl ? 'font-arabic-body' : 'font-english-body'}`}>
            {language === 'en' 
              ? 'We would be honored to celebrate our special day with you.'
              : 'نتشرف بحضوركم ومشاركتنا فرحتنا في هذا اليوم المميز.'}
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={`https://wa.me/${config.rsvp.whatsappNumber}?text=${encodeURIComponent(config.rsvp.whatsappMessage[language])}`}
            target="_blank"
            className="inline-flex items-center gap-6 bg-[#D4AF37] text-[#2D0A14] px-16 py-8 rounded-full font-black text-2xl md:text-4xl shadow-2xl transition-all"
          >
            <Send size={40} />
            {config.rsvp.buttonText[language]}
          </motion.a>
        </motion.div>
      </div>
    </SceneWrapper>
  );
};

export const ArabicRoyalTemplate: React.FC<TemplateProps> = ({ config }) => {
  const { language, isRtl, setLanguage } = useLanguage();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div 
      className="relative w-full overflow-x-hidden selection:bg-[#D4AF37] selection:text-[#2D0A14]"
      style={{ 
        backgroundColor: config.theme.backgroundColor,
        color: config.theme.textColor 
      }}
    >
      {/* Language Switcher */}
      <div className="fixed top-8 right-8 z-[100] pointer-events-auto">
        <motion.button 
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')} 
          className="flex items-center gap-3 px-6 py-3 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.3)] font-black text-sm tracking-[0.2em] border border-white/20"
          style={{ backgroundColor: config.theme.secondaryColor, color: config.theme.primaryColor }}
        >
          <Globe size={20} />
          <span>{language === 'en' ? 'العربية' : 'ENGLISH'}</span>
        </motion.button>
      </div>

      <motion.div 
        className="fixed top-0 left-0 right-0 h-1.5 origin-left z-[1000] shadow-[0_0_15px_rgba(212,175,55,0.5)]" 
        style={{ scaleX, backgroundColor: config.theme.secondaryColor }} 
      />

      <HeroScene config={config} />
      <StoryScene config={config} />
      <VenueScene config={config} />
      <TimelineScene config={config} />
      <RSVPScene config={config} />
      
      <footer className="py-32 text-center border-t border-[#D4AF37]/10 relative overflow-hidden" style={{ backgroundColor: '#1A050B' /* Or another darker shade of primary */ }}>
        <div className="absolute inset-0 pattern-arabesque opacity-[0.02]" />
        <div className="relative z-10 space-y-6">
          <p className={`text-2xl ${isRtl ? 'font-arabic-body' : 'font-english-body'}`} style={{ color: `${config.theme.secondaryColor}99` }}>
            © 2026 {config.couple.displayName[language]}
          </p>
          <div className="h-[1px] w-20 mx-auto" style={{ backgroundColor: `${config.theme.secondaryColor}33` }} />
          <p className="text-sm tracking-[0.4em] uppercase" style={{ color: `${config.theme.secondaryColor}4D` }}>Created with Veloura</p>
        </div>
      </footer>
    </div>
  );
};

export default ArabicRoyalTemplate;
