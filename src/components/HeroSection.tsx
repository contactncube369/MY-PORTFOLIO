import { motion } from 'framer-motion';
import { ArrowDownRight, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { AnimatedProfile } from './AnimatedProfile';
import { HeroScene3D } from './HeroScene3D';
import { MagneticButton } from './MagneticButton';
import { SocialLinksBar } from './SocialLinksBar';
import type { PageRoute } from '../utils/routingAndChat';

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

interface HeroSectionProps {
  onNavigate: (route: PageRoute) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const typedRole = useTypingCycle(PROFILE.roles);

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-28 sm:pt-28 sm:pb-24"
    >
      {/* Interactive Three.js 3D Rainbow Neural Core */}
      <HeroScene3D />

      {/* Warm obsidian directional readability scrim over WebGL */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09080C]/86 via-[#09080C]/48 to-transparent lg:bg-gradient-to-r lg:from-[#09080C]/84 lg:via-[#09080C]/44 lg:to-transparent"
      />

      {/* Foreground Split Content */}
      <div className="relative z-20 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-5 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Intro Column */}
        <motion.div
          className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Unboxed eyebrow text with small rainbow bar */}
          <p className="inline-flex items-center gap-3 font-mono text-xs font-medium tracking-wider text-[#E6DCEB]">
            <span
              aria-hidden="true"
              className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#FF5E7E] via-[#FFB347] to-[#34D399]"
            />
            <span>{PROFILE.badge}</span>
          </p>

          <h1
            className="mt-5 font-display text-4xl font-bold tracking-tight text-[#FAF7F2] sm:text-5xl lg:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            {PROFILE.name}
          </h1>

          {/* Animated Typing Subtitle in full rainbow spectrum */}
          <div
            className="mt-3 flex min-h-[2.25rem] items-center font-display text-xl font-medium sm:text-2xl"
            aria-live="polite"
          >
            <span className="rainbow-text">{typedRole}</span>
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-6 w-[2px] rounded-full bg-gradient-to-b from-[#FF5E7E] via-[#FFB347] to-[#A855F7]"
            />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#CFC8D4] sm:text-[17px]">
            {PROFILE.bio}
          </p>

          {/* Primary CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-4">
            <MagneticButton variant="primary" onClick={() => onNavigate('projects')}>
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton variant="secondary" onClick={() => onNavigate('contact')}>
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </MagneticButton>
          </div>

          {/* Open Social Links Bar */}
          <div className="mt-5 flex flex-col items-start gap-2.5 pr-20 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:pr-0">
            <SocialLinksBar />
            <span
              aria-hidden="true"
              className="hidden h-3.5 w-px bg-white/15 sm:inline-block"
            />
            <span className="font-mono text-xs text-[#9E95A8]">
              {PROFILE.location}
            </span>
          </div>
        </motion.div>

        {/* Animated Circular Profile Portrait Column */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <AnimatedProfile />
        </div>
      </div>
    </section>
  );
}
