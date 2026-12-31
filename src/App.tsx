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
      <div className="relative min-h-screen overflow-x-clip bg-[#07070D] text-[#F4F6FB]">
        <CursorGlow />
        <Navbar />
        <main className="relative z-20">
          <HeroSection />
          <div
            aria-hidden="true"
            className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />
          <AboutSection />
          <div
            aria-hidden="true"
            className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />
          <ExperienceSection />
          <div
            aria-hidden="true"
            className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />
          <ProjectsSection />
          <div
            aria-hidden="true"
            className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />
          <SkillsSection />
          <div
            aria-hidden="true"
            className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />
          <CertificationsSection />
          <div
            aria-hidden="true"
            className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}
