import { motion } from 'framer-motion';
import { GraduationCap, Sparkles } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolio';

const EDU_ACCENTS = [
  { text: 'text-[#FF6B8B]', line: 'from-[#FF5E7E] via-[#FF8FA3]/40 to-transparent' },
  { text: 'text-[#FFB347]', line: 'from-[#FFB347] via-[#FFD280]/40 to-transparent' },
  { text: 'text-[#34D399]', line: 'from-[#34D399] via-[#6EE7B7]/40 to-transparent' },
];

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
          <p className="font-mono text-xs font-medium tracking-wider text-[#FF8FA3]">
            01. About & Education
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF7F2] sm:text-4xl">
            Engineering intelligent, secure, and resilient systems
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#CFC8D4]">
            {PROFILE.aboutSummary}
          </p>
        </motion.div>

        {/* Open 3-Column Editorial Education Strip (zero cards or squares) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-9"
        >
          {EDUCATION.map((edu, index) => {
            const accent = EDU_ACCENTS[index % EDU_ACCENTS.length];
            return (
              <motion.article
                key={edu.id}
                variants={itemVariants}
                className="group flex h-full flex-col justify-between"
              >
                <div>
                  <div
                    aria-hidden="true"
                    className={`h-px w-full bg-gradient-to-r ${accent.line} transition-all duration-300 group-hover:opacity-100 opacity-85`}
                  />

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <GraduationCap className={`h-5 w-5 ${accent.text}`} />
                    <span className="font-mono text-xs text-[#9E95A8]">{edu.period}</span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-[#FAF7F2]">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B5ACB9]">
                    {edu.institution}
                  </p>
                </div>

                <div className="mt-7 flex items-baseline justify-between border-b border-white/10 pb-4">
                  <span className="text-xs text-[#9E95A8]">{edu.scoreLabel}</span>
                  <span
                    className={`font-mono text-base font-semibold tabular-nums ${
                      index === 0 ? accent.text : 'text-[#FAF7F2]'
                    }`}
                  >
                    {edu.scoreValue}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Open Personal Note & Hobbies Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-14 flex flex-col items-start justify-between gap-4 border-y border-white/10 py-6 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-3.5">
            <Sparkles className="h-5 w-5 shrink-0 text-[#C084FC]" />
            <div>
              <p className="text-xs font-medium text-[#9E95A8]">Personal Note & Hobbies</p>
              <p className="font-display text-lg font-semibold text-[#FAF7F2]">
                {PROFILE.hobbies}
              </p>
            </div>
          </div>
          <p className="max-w-md text-sm text-[#B5ACB9] sm:text-right">
            Grounding technical focus through clarity, stillness, and discipline.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
