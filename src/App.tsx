import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { CursorGlow } from './components/CursorGlow';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { HomeDirectory } from './components/HomeDirectory';
import { Navbar } from './components/Navbar';
import { PenguChatbot } from './components/PenguChatbot';
import { ProjectsSection } from './components/ProjectsSection';
import { SiteFooter } from './components/SiteFooter';
import { SkillsSection } from './components/SkillsSection';
import {
  type PageRoute,
  parseHashRoute,
  routeToHash,
} from './utils/routingAndChat';

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window === 'undefined' ? 'about' : parseHashRoute(window.location.hash),
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextRoute: PageRoute) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#09080C] text-[#FAF7F2]">
        {/* Living prismatic rainbow atmosphere behind all pages */}
        <div
          aria-hidden="true"
          className="rainbow-bg-canvas pointer-events-none fixed inset-0 z-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div
            className="animate-aurora-slow absolute -left-32 top-[8%] h-[460px] w-[460px] rounded-full opacity-35"
            style={{
              background: 'radial-gradient(circle, rgba(255, 94, 126, 0.34), transparent 68%)',
              filter: 'blur(90px)',
            }}
          />
          <div
            className="animate-aurora-slow absolute -right-28 top-[24%] h-[440px] w-[440px] rounded-full opacity-30"
            style={{
              background: 'radial-gradient(circle, rgba(255, 179, 71, 0.32), transparent 68%)',
              filter: 'blur(92px)',
              animationDelay: '-6s',
            }}
          />
          <div
            className="animate-aurora-slow absolute left-[18%] top-[52%] h-[460px] w-[460px] rounded-full opacity-28"
            style={{
              background: 'radial-gradient(circle, rgba(52, 211, 153, 0.28), transparent 70%)',
              filter: 'blur(96px)',
              animationDelay: '-12s',
            }}
          />
          <div
            className="animate-aurora-slow absolute right-[12%] bottom-[6%] h-[500px] w-[500px] rounded-full opacity-32"
            style={{
              background: 'radial-gradient(circle, rgba(168, 85, 247, 0.32), transparent 70%)',
              filter: 'blur(96px)',
              animationDelay: '-16s',
            }}
          />
        </div>

        <CursorGlow />
        <Navbar currentRoute={route} onNavigate={navigate} />

        <main className="relative z-20 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              {route === 'about' && (
                <>
                  <HeroSection onNavigate={navigate} />
                  <div aria-hidden="true" className="rainbow-rule-fade mx-auto h-px max-w-6xl" />
                  <AboutSection />
                  <div aria-hidden="true" className="rainbow-rule-fade mx-auto h-px max-w-6xl" />
                  <HomeDirectory onNavigate={navigate} />
                </>
              )}

              {route !== 'about' && (
                <div className="pt-20 sm:pt-24">
                  <div className="mx-auto max-w-6xl px-5 pt-2 sm:px-6 lg:px-8">
                    <button
                      type="button"
                      onClick={() => navigate('about')}
                      className="inline-flex items-center gap-2 rounded-full py-1.5 font-mono text-xs text-[#A79DB2] transition-colors hover:text-[#FAF7F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Back to Home / About</span>
                    </button>
                  </div>

                  {route === 'experience' && <ExperienceSection />}
                  {route === 'projects' && <ProjectsSection />}
                  {route === 'skills' && <SkillsSection />}
                  {route === 'certifications' && <CertificationsSection />}
                  {route === 'contact' && <ContactSection />}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <div className="relative z-20">
          <SiteFooter onNavigate={navigate} />
        </div>

        {/* Sticky bottom-right animated Penguin AI Gemini Chatbot */}
        <PenguChatbot />
      </div>
    </MotionConfig>
  );
}
