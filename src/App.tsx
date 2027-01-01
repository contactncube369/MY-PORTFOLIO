import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { CursorGlow } from './components/CursorGlow';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#09080C] text-[#FAF7F2]">
        {/* Living prismatic rainbow atmosphere behind all sections */}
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
        <Navbar />
        <main className="relative z-20">
          <HeroSection />
          <div aria-hidden="true" className="rainbow-rule-fade mx-auto h-px max-w-6xl" />
          <AboutSection />
          <div aria-hidden="true" className="rainbow-rule-fade mx-auto h-px max-w-6xl" />
          <ExperienceSection />
          <div aria-hidden="true" className="rainbow-rule-fade mx-auto h-px max-w-6xl" />
          <ProjectsSection />
          <div aria-hidden="true" className="rainbow-rule-fade mx-auto h-px max-w-6xl" />
          <SkillsSection />
          <div aria-hidden="true" className="rainbow-rule-fade mx-auto h-px max-w-6xl" />
          <CertificationsSection />
          <div aria-hidden="true" className="rainbow-rule-fade mx-auto h-px max-w-6xl" />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}
