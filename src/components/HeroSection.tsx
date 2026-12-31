import { motion } from 'framer-motion';
import { ArrowDownRight, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { AnimatedProfile } from './AnimatedProfile';
import { HeroScene3D } from './HeroScene3D';
import { MagneticButton } from './MagneticButton';
import { SocialLinksBar } from './SocialLinksBar';

function useTypingCycle(phrases: string[]) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState(phrases[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayText(phrases[0] ?? '');
      return;
    }

    const current = phrases[phraseIndex] ?? '';
    let delay = isDeleting ? 34 : 62;

    if (!isDeleting && displayText === current) {
      delay = 1900;
    } else if (isDeleting && displayText === '') {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayText === current) {
        setIsDeleting(true);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      } else {
        setDisplayText(
          isDeleting
            ? current.slice(0, displayText.length - 1)
            : current.slice(0, displayText.length + 1),
        );
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex, phrases]);

  return displayText;
}

export function HeroSection() {
  const typedRole = useTypingCycle(PROFILE.roles);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20"
    >
      {/* Subtle layered obsidian aurora meshes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-aurora-slow absolute -left-24 top-16 h-[420px] w-[420px] rounded-full opacity-40"
          style={{
            background: 'radial-gradient(circle, rgba(0, 240, 255, 0.2), transparent 68%)',
            filter: 'blur(72px)',
          }}
        />
        <div
          className="animate-aurora-slow absolute -right-24 bottom-12 h-[480px] w-[480px] rounded-full opacity-45"
          style={{
            background: 'radial-gradient(circle, rgba(124, 58, 237, 0.26), transparent 68%)',
            filter: 'blur(82px)',
            animationDelay: '-7s',
          }}
        />
      </div>

      {/* Interactive Three.js 3D Neural Network Core */}
      <HeroScene3D />

      {/* Readability scrim over WebGL on desktop left & mobile bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07070D]/90 via-[#07070D]/55 to-transparent lg:bg-gradient-to-r lg:from-[#07070D]/88 lg:via-[#07070D]/48 lg:to-transparent"
      />

      {/* Foreground Split Content */}
      <div className="relative z-20 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Intro Column */}
        <motion.div
          className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-flex items-center rounded-full border border-[#00F0FF]/30 bg-[#0A111C]/90 px-4 py-1.5 font-mono text-xs font-medium tracking-wide text-[#7CF7FF]">
            {PROFILE.badge}
          </span>

          <h1
            className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            {PROFILE.name}
          </h1>

          {/* Animated Typing Subtitle */}
          <div
            className="mt-3 flex min-h-[2.25rem] items-center font-display text-xl font-medium sm:text-2xl"
            aria-live="polite"
          >
            <span className="bg-gradient-to-r from-[#00F0FF] via-[#7DD3FC] to-[#A78BFA] bg-clip-text text-transparent">
              {typedRole}
            </span>
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-6 w-[2px] bg-[#00F0FF]"
            />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B8C2D6] sm:text-[17px]">
            {PROFILE.bio}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton variant="primary" onClick={() => scrollToSection('projects')}>
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton variant="secondary" onClick={() => scrollToSection('contact')}>
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </MagneticButton>
          </div>

          {/* Social Links Bar */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <SocialLinksBar />
            <span className="font-mono text-xs text-[#7E8AA3]">
              {PROFILE.location}
            </span>
          </div>
        </motion.div>

        {/* Animated Profile Portrait Column */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <AnimatedProfile />
        </div>
      </div>
    </section>
  );
}
