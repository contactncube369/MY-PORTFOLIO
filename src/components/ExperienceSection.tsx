import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { useState } from 'react';
import { EXPERIENCES } from '../data/portfolio';

export function ExperienceSection() {
  const [selectedId, setSelectedId] = useState<string>(EXPERIENCES[0]?.id ?? '');

  return (
    <section id="experience" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-wider text-[#00F0FF]">
            02. Experience & Training
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Applied machine learning and engineering training
          </h2>
        </motion.div>

        {/* Interactive Glowing Timeline */}
        <div className="relative mt-12 pl-6 sm:pl-10">
          {/* Glowing vertical spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-2 top-3 w-[2px] rounded-full bg-gradient-to-b from-[#00F0FF] via-[#7C3AED] to-[#7C3AED]/15 sm:left-3"
          />

          <div className="flex flex-col gap-8">
            {EXPERIENCES.map((exp, idx) => {
              const isSelected = selectedId === exp.id;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="relative"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-7 h-3.5 w-3.5 rounded-full border-2 transition-all duration-200 sm:-left-[34px] ${
                      isSelected
                        ? 'scale-110 border-[#00F0FF] bg-[#00F0FF] shadow-[0_0_16px_rgba(0,240,255,0.75)]'
                        : 'border-[#7C3AED] bg-[#07070D]'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setSelectedId(exp.id)}
                    aria-expanded={isSelected}
                    className={`glass-panel w-full rounded-2xl p-6 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] sm:p-7 ${
                      isSelected
                        ? 'border-[#00F0FF]/45 shadow-[0_24px_60px_-24px_rgba(0,240,255,0.18)]'
                        : 'hover:border-white/20'
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#94A3B8]">
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#00F0FF]">
                            <Briefcase className="h-3.5 w-3.5" />
                            {exp.organization}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {exp.location}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">
                          {exp.role}
                        </h3>
                      </div>

                      <div className="inline-flex shrink-0 items-center gap-2 font-mono text-xs text-[#CBD5E1]">
                        <Calendar className="h-3.5 w-3.5 text-[#7C3AED]" />
                        <span>
                          {exp.duration} · {exp.period}
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#AEB9CF] sm:text-[15px]">
                      {exp.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#D4DCEE]">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00F0FF]/80"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-white/8 pt-4 font-mono text-xs text-[#8FA0BE]">
                      {exp.tags.map((tag, i) => (
                        <span key={tag} className="inline-flex items-center gap-3">
                          {i > 0 && <span aria-hidden="true" className="text-white/20">/</span>}
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
