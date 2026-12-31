import { motion } from 'framer-motion';
import {
  Brain,
  Code2,
  Database,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolio';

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
  const [focusedGroup, setFocusedGroup] = useState<string | null>(null);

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
          <p className="font-mono text-xs font-medium tracking-wider text-[#00F0FF]">
            04. Technical Skills
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Full-stack depth from LLM pipelines to packet diagnostics
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = getGroupIcon(group.id);
            const isWide = group.id === 'ai-ml' || group.id === 'cyber-networking';
            const isFocused = focusedGroup === group.id;

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                onMouseEnter={() => setFocusedGroup(group.id)}
                onMouseLeave={() => setFocusedGroup(null)}
                className={`glass-panel glass-panel-hover rounded-2xl p-6 ${
                  isWide ? 'lg:col-span-2' : ''
                } ${isFocused ? 'border-[#00F0FF]/35' : ''}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                      {group.description}
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#00F0FF]/14 to-[#7C3AED]/20 text-[#00F0FF]">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.035] px-3 py-1.5 font-mono text-xs text-[#D6E0F0] transition-colors duration-150 hover:border-[#00F0FF]/50 hover:bg-[#00F0FF]/10 hover:text-white"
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
