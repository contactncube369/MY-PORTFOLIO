import { motion } from 'framer-motion';
import {
  Brain,
  Code2,
  Database,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';

const GROUP_STYLES = [
  { text: 'text-[#FF6B8B]', hover: 'hover:text-[#FF8FA3]' },
  { text: 'text-[#FFB347]', hover: 'hover:text-[#FFD280]' },
  { text: 'text-[#34D399]', hover: 'hover:text-[#6EE7B7]' },
  { text: 'text-[#38BDF8]', hover: 'hover:text-[#7DD3FC]' },
  { text: 'text-[#C084FC]', hover: 'hover:text-[#D8B4FE]' },
];

function getGroupIcon(id: string) {
  switch (id) {
    case 'languages':
      return Code2;
    case 'ai-ml':
      return Brain;
    case 'backend-db':
      return Database;
    case 'cyber-networking':
      return ShieldCheck;
    default:
      return Terminal;
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-wider text-[#38BDF8]">
            04. Technical Skills
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF7F2] sm:text-4xl">
            Full-stack depth from LLM pipelines to packet diagnostics
          </h2>
        </motion.div>

        {/* Open Editorial Index Rows (zero cards, zero squares, zero skill pills) */}
        <div className="mt-12 border-t border-white/10">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = getGroupIcon(group.id);
            const style = GROUP_STYLES[idx % GROUP_STYLES.length];

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group grid grid-cols-1 gap-4 border-b border-white/10 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="md:col-span-4">
                  <div className="flex items-center gap-2.5">
                    <Icon className={`h-4.5 w-4.5 shrink-0 ${style.text}`} />
                    <h3 className="font-display text-lg font-semibold text-[#FAF7F2]">
                      {group.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9E95A8]">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 font-mono text-sm text-[#DFDAE6] md:col-span-8">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`whitespace-nowrap border-b border-transparent pb-0.5 transition-colors duration-150 hover:border-current ${style.hover}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
