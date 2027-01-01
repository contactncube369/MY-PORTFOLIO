import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { useState } from 'react';
import { EXPERIENCES } from '../data/portfolio';

const ROLE_ACCENTS = [
  {
    text: 'text-[#FF6B8B]',
    dot: 'bg-[#FF6B8B]',
    nodeActive: 'bg-[#FF6B8B] shadow-[0_0_20px_rgba(255,107,139,0.85)]',
    nodeIdle: 'bg-[#FF6B8B]/40',
  },
  {
    text: 'text-[#FFB347]',
    dot: 'bg-[#FFB347]',
    nodeActive: 'bg-[#FFB347] shadow-[0_0_20px_rgba(255,179,71,0.85)]',
    nodeIdle: 'bg-[#FFB347]/40',
  },
];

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
          <p className="font-mono text-xs font-medium tracking-wider text-[#FFB347]">
            02. Experience & Training
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF7F2] sm:text-4xl">
            Applied machine learning and engineering training
          </h2>
        </motion.div>

        {/* Open Interactive Rainbow Timeline (zero boxed cards) */}
        <div className="relative mt-14 pl-7 sm:pl-12">
          {/* Glowing rainbow vertical spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-2 top-3 w-[2px] rounded-full sm:left-3"
            style={{
              background:
                'linear-gradient(180deg, #FF5E7E 0%, #FFB347 32%, #34D399 62%, #38BDF8 82%, rgba(168, 85, 247, 0.25) 100%)',
            }}
          />

          <div className="flex flex-col">
            {EXPERIENCES.map((exp, idx) => {
              const isSelected = selectedId === exp.id;
              const accent = ROLE_ACCENTS[idx % ROLE_ACCENTS.length];
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="relative border-b border-white/10 py-8 first:pt-2 last:border-b-0 last:pb-2"
                >
                  {/* Circular timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] h-3 w-3 rounded-full transition-all duration-300 sm:-left-[41px] ${
                      idx === 0 ? 'top-4' : 'top-10'
                    } ${isSelected ? `scale-125 ${accent.nodeActive}` : accent.nodeIdle}`}
                  />

                  <button
                    type="button"
                    onClick={() => setSelectedId(exp.id)}
                    aria-expanded={isSelected}
                    className="group w-full text-left transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347] rounded"
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#9E95A8]">
                          <span className={`inline-flex items-center gap-1.5 font-medium ${accent.text}`}>
                            <Briefcase className="h-3.5 w-3.5" />
                            {exp.organization}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {exp.location}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-2xl font-semibold text-[#FAF7F2] transition-transform duration-200 group-hover:translate-x-1 sm:text-[26px]">
                          {exp.role}
                        </h3>
                      </div>

                      <div className="inline-flex shrink-0 items-center gap-2 font-mono text-xs text-[#D6D0DB]">
                        <Calendar className={`h-3.5 w-3.5 ${accent.text}`} />
                        <span>
                          {exp.duration} · {exp.period}
                        </span>
                      </div>
                    </div>

                    <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-[#CFC8D4] sm:text-[15px]">
                      {exp.summary}
                    </p>

                    <ul className="mt-5 max-w-3xl space-y-2.5 text-sm leading-relaxed text-[#E4DFEA]">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-[#A79DB2]">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="whitespace-nowrap">
                          {tag}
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
