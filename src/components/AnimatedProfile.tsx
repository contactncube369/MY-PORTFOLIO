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
        {/* Outer ambient prismatic pulse halo */}
        <div
          aria-hidden="true"
          className="animate-ambient-pulse pointer-events-none absolute -inset-6 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 22% 24%, rgba(255, 94, 126, 0.36), transparent 52%), radial-gradient(circle at 78% 28%, rgba(255, 179, 71, 0.28), transparent 52%), radial-gradient(circle at 70% 80%, rgba(52, 211, 153, 0.26), transparent 54%), radial-gradient(circle at 28% 78%, rgba(168, 85, 247, 0.34), transparent 55%)',
            filter: 'blur(28px)',
          }}
        />

        {/* 3D Tiltable Circular Portrait Frame (zero squares) */}
        <motion.div
          ref={frameRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          whileHover={{ scale: 1.035 }}
          transition={{ duration: 0.25 }}
          className="group relative h-[270px] w-[270px] rounded-full p-[3.5px] sm:h-[325px] sm:w-[325px] lg:h-[360px] lg:w-[360px]"
        >
          {/* Rotating full-spectrum rainbow conic border ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
          >
            <div
              className="animate-conic-spin absolute -inset-[45%]"
              style={{
                background:
                  'conic-gradient(from 0deg, #FF5E7E, #FFB347, #34D399, #38BDF8, #A855F7, #FF5E7E)',
              }}
            />
          </div>

          {/* Inner masked circular portrait */}
          <div className="relative h-full w-full overflow-hidden rounded-full bg-[#09080C] shadow-[0_24px_64px_rgba(0,0,0,0.7)]">
            {!imgFailed ? (
              <img
                src={PROFILE_IMAGE_PATH}
                alt="Portrait of Nikhil Chaudhary, AI Engineer and Cybersecurity Specialist"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-[46%_18%] transition-transform duration-500 ease-out group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2B1224] via-[#1B1330] to-[#09080C] p-6 text-center">
                <span className="font-display text-5xl font-bold tracking-tight text-[#FAF7F2]">
                  NC
                </span>
                <span className="rainbow-text mt-2 font-mono text-xs font-medium">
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
                    `radial-gradient(circle at ${x} ${y}, rgba(255, 250, 240, 0.24), transparent 50%)`,
                ),
              }}
            />

            {/* Soft warm vignette at bottom edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#09080C]/80 to-transparent"
            />
          </div>

          {/* Floating borderless availability pill overlapping bottom arc */}
          <div
            className="absolute -bottom-3.5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-[#120E19]/92 px-4 py-1.5 text-xs font-medium text-[#FAF7F2] shadow-[0_12px_32px_rgba(0,0,0,0.72),0_0_24px_rgba(255,94,126,0.22)]"
            style={{ transform: 'translateZ(26px)' }}
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-gradient-to-r from-[#FF5E7E] via-[#FFB347] to-[#34D399]"
            />
            <span>{PROFILE.availability}</span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
