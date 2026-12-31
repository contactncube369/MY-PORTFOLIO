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
import { TiltCard } from './TiltCard';

function getCategoryIcon(category: ProjectItem['category']) {
  if (category === 'AI & LLMs') return Brain;
  if (category === 'Cybersecurity & Networking') return Shield;
  return Cpu;
}

function getCategoryAccent(category: ProjectItem['category']) {
  if (category === 'AI & LLMs') return 'text-[#00F0FF] bg-[#00F0FF]/12';
  if (category === 'Cybersecurity & Networking') return 'text-[#C4B5FD] bg-[#7C3AED]/20';
  return 'text-[#7DD3FC] bg-[#38BDF8]/15';
}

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
        <div className="flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs font-medium tracking-wider text-[#00F0FF]">
              03. Projects Showcase
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Selected engineering systems & research
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#AEB9CF] sm:text-base">
              Click any card to inspect the architecture, engineering highlights, and stack.
            </p>
          </motion.div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#0D0F1B]/90 p-1.5 sm:flex-nowrap"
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
                  className={`relative shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] ${
                    isActive
                      ? 'bg-gradient-to-r from-[#00F0FF]/20 to-[#7C3AED]/28 text-white shadow-[inset_0_0_0_1px_rgba(0,240,255,0.4)]'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  <span>{category}</span>
                  <span className="ml-1.5 font-mono text-[11px] tabular-nums text-[#7E8AA3]">
                    {counts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filterable Bento / 3D-Tilt Project Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const Icon = getCategoryIcon(project.category);
              const accentClass = getCategoryAccent(project.category);
              const isWide =
                activeCategory === 'All' && project.featured && index === 0;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className={isWide ? 'md:col-span-2 lg:col-span-2' : ''}
                >
                  <TiltCard
                    asButton
                    maxTilt={4.5}
                    ariaLabel={`View details for ${project.title}`}
                    onClick={() => setSelectedProject(project)}
                    className="glass-panel glass-panel-hover group flex h-full flex-col justify-between rounded-2xl p-6"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <span
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${accentClass}`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="flex items-center gap-2 font-mono text-xs text-[#94A3B8]">
                          <span>{project.year}</span>
                          <ArrowUpRight className="h-4 w-4 text-[#64748B] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#00F0FF]" />
                        </div>
                      </div>

                      <p className="mt-5 font-mono text-[11px] font-medium text-[#7E8AA3]">
                        {project.category}
                      </p>

                      <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug text-white transition-colors group-hover:text-[#E6FCFF]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#A7B3CA]">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-white/8 pt-4 font-mono text-[11px] text-[#8FA0BE]">
                      {project.tech.map((techItem) => (
                        <span key={techItem} className="whitespace-nowrap">
                          {techItem}
                        </span>
                      ))}
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Accessible Project Detail Modal */}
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
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#00F0FF]/35 bg-[#0C0E19] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.85)] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#141728] text-[#CBD5E1] transition-colors hover:border-[#00F0FF]/55 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="pr-12">
                <p className="font-mono text-xs text-[#00F0FF]">
                  {selectedProject.category} · {selectedProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#C2CCE0] sm:text-base">
                {selectedProject.fullDescription}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-medium text-[#94A3B8]">
                  Key Engineering Highlights
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#DCE4F3]">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00F0FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <h4 className="font-mono text-xs font-medium text-[#94A3B8]">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#E2E8F0]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl border border-white/15 bg-[#15192B] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#00F0FF]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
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
