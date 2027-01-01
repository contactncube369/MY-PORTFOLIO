import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Brain,
  CheckCircle2,
  Cpu,
  Shield,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import {
  countProjectsByCategory,
  filterProjectsByCategory,
} from '../utils/portfolioLogic';

function getCategoryIcon(category: ProjectItem['category']) {
  if (category === 'AI & LLMs') return Brain;
  if (category === 'Cybersecurity & Networking') return Shield;
  return Cpu;
}

function getCategoryColor(category: ProjectItem['category']) {
  if (category === 'AI & LLMs') return 'text-[#FF6B8B]';
  if (category === 'Cybersecurity & Networking') return 'text-[#34D399]';
  return 'text-[#38BDF8]';
}

const INDEX_COLORS = [
  'text-[#FF6B8B]',
  'text-[#FFB347]',
  'text-[#34D399]',
  'text-[#38BDF8]',
  'text-[#C084FC]',
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const counts = useMemo(() => countProjectsByCategory(PROJECTS), []);
  const filteredProjects = useMemo(
    () => filterProjectsByCategory(PROJECTS, activeCategory),
    [activeCategory],
  );

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs font-medium tracking-wider text-[#34D399]">
              03. Projects Showcase
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAF7F2] sm:text-4xl">
              Selected engineering systems & research
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#CFC8D4] sm:text-base">
              Select any entry below to inspect its architecture, engineering highlights, and stack.
            </p>
          </motion.div>

          {/* Open Underline Filter Tabs (zero boxed tab container) */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex w-full flex-wrap items-center gap-x-7 gap-y-3 border-b border-white/10 pb-0.5 sm:flex-nowrap"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative shrink-0 whitespace-nowrap pb-3 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347] rounded-sm ${
                    isActive
                      ? 'rainbow-text font-semibold'
                      : 'text-[#9E95A8] hover:text-[#FAF7F2]'
                  }`}
                >
                  <span>{category}</span>
                  <span className="ml-1.5 font-mono text-[11px] tabular-nums text-[#8C8396]">
                    {counts[category]}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="projects-tab-underline"
                      className="rainbow-hairline absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Editorial Numbered Ledger (zero cards, zero squares) */}
        <motion.div layout className="mt-2 flex flex-col">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const Icon = getCategoryIcon(project.category);
              const colorClass = getCategoryColor(project.category);
              const numColor = INDEX_COLORS[index % INDEX_COLORS.length];
              const numberLabel = String(index + 1).padStart(2, '0');

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative border-b border-white/10"
                >
                  {/* Subtle hover rainbow bottom highlight */}
                  <span
                    aria-hidden="true"
                    className="rainbow-hairline pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <button
                    type="button"
                    aria-label={`View details for ${project.title}`}
                    onClick={() => setSelectedProject(project)}
                    className="flex w-full flex-col gap-4 py-7 text-left transition-transform duration-200 hover:translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347] rounded md:grid md:grid-cols-12 md:items-start md:gap-6"
                  >
                    {/* Index & Category */}
                    <div className="flex items-center gap-3 md:col-span-3 md:flex-col md:items-start md:gap-2">
                      <span className={`font-mono text-sm font-semibold tabular-nums ${numColor}`}>
                        {numberLabel}
                      </span>
                      <span className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-medium ${colorClass}`}>
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span>{project.category}</span>
                      </span>
                    </div>

                    {/* Title, Description & Flowing Stack */}
                    <div className="md:col-span-7">
                      <h3 className="font-display text-xl font-semibold leading-snug text-[#FAF7F2] transition-colors group-hover:text-white sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#C2BAC9]">
                        {project.shortDescription}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-[#9E95A8]">
                        {project.tech.map((techItem) => (
                          <span key={techItem} className="whitespace-nowrap">
                            {techItem}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Year & Arrow */}
                    <div className="flex items-center gap-2 font-mono text-xs text-[#9E95A8] md:col-span-2 md:justify-end md:pt-1">
                      <span>{project.year}</span>
                      <ArrowUpRight className="h-4.5 w-4.5 text-[#8C8396] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FFB347]" />
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Accessible Borderless Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] bg-[#110D18]/98 p-6 shadow-[0_36px_96px_rgba(0,0,0,0.88),0_0_50px_rgba(168,85,247,0.16)] sm:p-9"
            >
              {/* Delicate rainbow shimmer line along top */}
              <div
                aria-hidden="true"
                className="rainbow-hairline absolute inset-x-10 top-0 h-[2px] rounded-full"
              />

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full text-[#C8C2CC] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="pr-12">
                <p className="rainbow-text inline-block font-mono text-xs font-medium">
                  {selectedProject.category} · {selectedProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-[#FAF7F2] sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#D0C8D6] sm:text-base">
                {selectedProject.fullDescription}
              </p>

              <div className="mt-7">
                <h4 className="font-mono text-xs font-medium text-[#9E95A8]">
                  Key Engineering Highlights
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#EBE6F0]">
                  {selectedProject.highlights.map((item, hIdx) => {
                    const iconColor = INDEX_COLORS[hIdx % INDEX_COLORS.length];
                    return (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
                        <span>{item}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <h4 className="font-mono text-xs font-medium text-[#9E95A8]">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#E4DFEA]">
                  {selectedProject.tech.map((t) => (
                    <span key={t} className="whitespace-nowrap">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full bg-white/[0.08] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-white/[0.15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
