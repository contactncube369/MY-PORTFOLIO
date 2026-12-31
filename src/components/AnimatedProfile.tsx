import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { PROFILE, PROFILE_IMAGE_PATH } from '../data/portfolio';

export function AnimatedProfile() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const sheenX = useTransform(smoothX, [-0.5, 0.5], ['15%', '85%']);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], ['15%', '85%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      className="relative mx-auto flex flex-col items-center justify-center lg:mx-0"
      initial={{ opacity: 0, scale: 0.92, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Gentle continuous floating oscillation */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
        style={{ perspective: 1100 }}
      >
        {/* Outer ambient pulse halo */}
        <div
          aria-hidden="true"
          className="animate-ambient-pulse pointer-events-none absolute -inset-5 rounded-[2.6rem]"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, rgba(0, 240, 255, 0.34), transparent 55%), radial-gradient(circle at 75% 75%, rgba(124, 58, 237, 0.38), transparent 58%)',
            filter: 'blur(26px)',
          }}
        />

        {/* 3D Tiltable Squircle Portrait Frame */}
        <motion.div
          ref={frameRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.25 }}
          className="group relative h-[280px] w-[280px] rounded-[2.25rem] p-[3px] sm:h-[330px] sm:w-[330px] lg:h-[360px] lg:w-[360px]"
        >
          {/* Rotating cyan-to-violet conic gradient border ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.25rem]"
          >
            <div
              className="animate-conic-spin absolute -inset-[50%]"
              style={{
                background:
                  'conic-gradient(from 0deg, #00F0FF, #38BDF8, #7C3AED, #0B0D18, #00F0FF)',
              }}
            />
          </div>

          {/* Inner masked portrait */}
          <div className="relative h-full w-full overflow-hidden rounded-[2.08rem] bg-[#0B0D17] shadow-2xl">
            {!imgFailed ? (
              <img
                src={PROFILE_IMAGE_PATH}
                alt="Portrait of Nikhil Chaudhary, AI Engineer and Cybersecurity Specialist"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-[46%_18%] transition-transform duration-500 ease-out group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#07070D] p-6 text-center">
                <span className="font-display text-5xl font-bold tracking-tight text-white">
                  NC
                </span>
                <span className="mt-2 font-mono text-xs text-[#00F0FF]">
                  {PROFILE.name}
                </span>
              </div>
            )}

            {/* Crisp diagonal sheen overlay on hover */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background: useTransform(
                  [sheenX, sheenY],
                  ([x, y]) =>
                    `radial-gradient(circle at ${x} ${y}, rgba(255, 255, 255, 0.22), transparent 48%)`,
                ),
              }}
            />

            {/* Bottom contrast vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07070D]/80 to-transparent"
            />
          </div>

          {/* Bottom overlapping glassmorphism status pill (requested explicitly) */}
          <div
            className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#00F0FF]/35 bg-[#0A0C16]/95 px-4 py-1.5 text-xs font-medium text-white shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
            style={{ transform: 'translateZ(26px)' }}
          >
            <span className="h-2 w-2 rounded-full bg-[#00F0FF]" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
