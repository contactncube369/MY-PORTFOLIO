import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EXPLORE_PAGES } from '../data/portfolio';
import type { PageRoute } from '../utils/routingAndChat';

interface HomeDirectoryProps {
  onNavigate: (route: PageRoute) => void;
}

const NUM_COLORS = [
  'text-[#FF6B8B]',
  'text-[#FFB347]',
  'text-[#34D399]',
  'text-[#38BDF8]',
  'text-[#C084FC]',
];

export function HomeDirectory({ onNavigate }: HomeDirectoryProps) {
  return (
    <section aria-label="Explore portfolio pages" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="rainbow-text inline-block font-mono text-xs font-medium tracking-wider">
            Explore Pages
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF7F2] sm:text-4xl">
            Navigate each section on its own page
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CFC8D4] sm:text-base">
            Jump directly into experience, projects, technical skills, certifications, or get in touch.
          </p>
        </motion.div>

        <div className="mt-10 border-t border-white/10">
          {EXPLORE_PAGES.map((item, idx) => {
            const color = NUM_COLORS[idx % NUM_COLORS.length];
            return (
              <motion.div
                key={item.route}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative border-b border-white/10"
              >
                <span
                  aria-hidden="true"
                  className="rainbow-hairline pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                />
                <button
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="flex w-full flex-col gap-3 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347] rounded md:grid md:grid-cols-12 md:items-center md:gap-6"
                >
                  <div className="flex items-center gap-4 md:col-span-4">
                    <span className={`font-mono text-sm font-semibold tabular-nums ${color}`}>
                      {item.number}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#FAF7F2] sm:text-2xl">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#B8B0C0] md:col-span-6">
                    {item.description}
                  </p>

                  <div className="flex items-center gap-2 font-mono text-xs text-[#9E95A8] md:col-span-2 md:justify-end">
                    <span>{item.meta}</span>
                    <ArrowUpRight className="h-4.5 w-4.5 text-[#8C8396] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FFB347]" />
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
