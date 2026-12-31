import { motion } from 'framer-motion';
import { GraduationCap, Sparkles } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolio';
import { TiltCard } from './TiltCard';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-wider text-[#00F0FF]">
            01. About & Education
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineering intelligent, secure, and resilient systems
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#AEB9CF]">
            {PROFILE.aboutSummary}
          </p>
        </motion.div>

        {/* Education Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {EDUCATION.map((edu, index) => (
            <motion.div key={edu.id} variants={itemVariants} className="h-full">
              <TiltCard
                maxTilt={4}
                className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00F0FF]/15 to-[#7C3AED]/20 text-[#00F0FF]">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-[#94A3B8]">{edu.period}</span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9DA9C1]">
                    {edu.institution}
                  </p>
                </div>

                <div className="mt-6 flex items-baseline justify-between border-t border-white/8 pt-4">
                  <span className="text-xs text-[#7E8AA3]">{edu.scoreLabel}</span>
                  <span
                    className={`font-mono text-base font-semibold tabular-nums ${
                      index === 0 ? 'text-[#00F0FF]' : 'text-white'
                    }`}
                  >
                    {edu.scoreValue}
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Personal Note / Hobbies Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="glass-panel mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl px-6 py-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#7C3AED]/18 text-[#C4B5FD]">
              <Sparkles className="h-4.5 w-4.5" />
            </span>
            <div>
              <p className="text-xs font-medium text-[#94A3B8]">Personal Note & Hobbies</p>
              <p className="font-display text-base font-semibold text-white">
                {PROFILE.hobbies}
              </p>
            </div>
          </div>
          <p className="text-sm text-[#94A3B8]">
            Grounding technical focus through clarity, stillness, and discipline.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
