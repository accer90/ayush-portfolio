import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Film, Globe, Layers, Palette, X } from 'lucide-react';
import { projectCategories, projects } from '../data/portfolioData';
import { Reveal, SectionHeader } from './MotionPrimitives';

function ProjectThumbnail({ variant, title }) {
  if (variant === 'portfolio') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#141926] via-[#101114] to-[#1A1D26] p-6">
        <div className="w-full max-w-[260px] rounded-xl border border-white/15 bg-[#101114]/90 p-3.5 shadow-2xl transition-transform duration-500 group-hover:scale-[1.04]">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/30" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </div>
            <span className="text-[9px] tracking-widest uppercase text-[#648CFF]">ASP · 2026</span>
          </div>
          <div className="mt-3 grid grid-cols-12 gap-2.5 items-center">
            <div className="col-span-7 space-y-1.5">
              <div className="h-1.5 w-12 rounded-full bg-[#C6A878]/80" />
              <div className="h-3 w-full rounded bg-[#F5F3EF]/90" />
              <div className="h-3 w-4/5 rounded bg-[#F5F3EF]/60" />
              <div className="mt-2 flex gap-1.5 pt-1">
                <span className="h-4 w-12 rounded-full bg-[#648CFF]" />
                <span className="h-4 w-12 rounded-full border border-white/20" />
              </div>
            </div>
            <div className="col-span-5 aspect-[4/5] rounded-lg border border-white/15 bg-gradient-to-b from-[#648CFF]/25 to-[#191C22]" />
          </div>
        </div>
        <Globe className="pointer-events-none absolute right-4 bottom-4 h-12 w-12 text-white/[0.04]" />
      </div>
    );
  }

  if (variant === 'uiux-cafe') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1F1A15] via-[#141418] to-[#191C22] p-6">
        <div className="flex items-center gap-3 transition-transform duration-500 group-hover:scale-[1.04]">
          <div className="w-28 rounded-2xl border border-[#C6A878]/30 bg-[#121318] p-3 shadow-xl">
            <div className="h-14 rounded-xl bg-gradient-to-tr from-[#C6A878]/30 to-[#648CFF]/20 p-2 flex items-end">
              <span className="text-[9px] font-medium text-[#F5F3EF]">Artisan Brew</span>
            </div>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-2 w-16 rounded bg-white/75" />
              <div className="h-1.5 w-full rounded bg-white/20" />
              <div className="mt-2 flex justify-between items-center">
                <span className="h-2 w-8 rounded bg-[#C6A878]/80" />
                <span className="h-4 w-4 rounded-full bg-[#C6A878]" />
              </div>
            </div>
          </div>
          <div className="w-24 translate-y-3 rounded-2xl border border-white/12 bg-[#191C22]/90 p-2.5 shadow-xl">
            <div className="h-1.5 w-10 rounded bg-[#648CFF]" />
            <div className="mt-2 space-y-1.5">
              <div className="h-6 rounded-lg bg-white/[0.06]" />
              <div className="h-6 rounded-lg bg-white/[0.06]" />
              <div className="h-5 rounded-full bg-[#648CFF]/80 mt-2" />
            </div>
          </div>
        </div>
        <Palette className="pointer-events-none absolute right-4 bottom-4 h-12 w-12 text-white/[0.04]" />
      </div>
    );
  }

  if (variant === 'uiux-event') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#191C22] via-[#13151B] to-[#211C17] p-6">
        <div className="w-full max-w-[240px] rounded-2xl border border-[#C6A878]/30 bg-[#101114]/85 p-4 text-center shadow-2xl transition-transform duration-500 group-hover:scale-[1.04]">
          <span className="inline-block text-[9px] tracking-[0.28em] uppercase text-[#C6A878]">
            Celebration Studio
          </span>
          <div className="mx-auto mt-2 h-[1px] w-12 bg-[#C6A878]/50" />
          <p className="mt-2.5 font-[family-name:var(--font-display)] text-xs font-medium text-[#F5F3EF]">
            Timeless Gatherings &amp; Curated Moments
          </p>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            <div className="h-9 rounded-lg border border-white/10 bg-[#C6A878]/10" />
            <div className="h-9 rounded-lg border border-white/10 bg-[#648CFF]/15" />
            <div className="h-9 rounded-lg border border-white/10 bg-white/[0.05]" />
          </div>
        </div>
        <Layers className="pointer-events-none absolute right-4 bottom-4 h-12 w-12 text-white/[0.04]" />
      </div>
    );
  }

  if (variant === 'video') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#121622] via-[#101114] to-[#1A1822] p-6">
        <div className="w-full max-w-[255px] rounded-2xl border border-white/12 bg-[#14171E] p-3.5 shadow-2xl transition-transform duration-500 group-hover:scale-[1.04]">
          <div className="flex items-center justify-between text-[9px] text-[#A5A7AE] mb-2">
            <span>00:14:08</span>
            <span className="text-[#648CFF]">9:16 REEL TIMELINE</span>
          </div>
          <div className="h-14 rounded-lg border border-white/10 bg-gradient-to-r from-[#648CFF]/25 via-[#191C22] to-[#C6A878]/25 flex items-center justify-center">
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-white/10">
              <div className="ml-0.5 h-0 w-0 border-y-[4px] border-y-transparent border-l-[7px] border-l-white" />
            </div>
          </div>
          {/* Timeline Tracks */}
          <div className="mt-3 space-y-1.5">
            <div className="flex gap-1">
              <div className="h-2.5 w-1/3 rounded bg-[#648CFF]/75" />
              <div className="h-2.5 w-1/2 rounded bg-[#648CFF]/45" />
              <div className="h-2.5 w-1/6 rounded bg-[#648CFF]/65" />
            </div>
            <div className="flex gap-1">
              <div className="h-2 w-2/5 rounded bg-[#C6A878]/65" />
              <div className="h-2 w-3/5 rounded bg-[#C6A878]/35" />
            </div>
          </div>
        </div>
        <Film className="pointer-events-none absolute right-4 bottom-4 h-12 w-12 text-white/[0.04]" />
      </div>
    );
  }

  // Digital Content Creation
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#171A24] via-[#101114] to-[#1D1A16] p-6">
      <div className="grid grid-cols-2 gap-2.5 w-full max-w-[240px] transition-transform duration-500 group-hover:scale-[1.04]">
        <div className="aspect-square rounded-xl border border-[#C6A878]/35 bg-[#191C22] p-2.5 flex flex-col justify-between">
          <span className="h-1.5 w-8 rounded-full bg-[#C6A878]" />
          <div>
            <div className="h-2 w-14 rounded bg-[#F5F3EF]/85 mb-1" />
            <div className="h-1.5 w-10 rounded bg-white/30" />
          </div>
        </div>
        <div className="aspect-square rounded-xl border border-[#648CFF]/35 bg-[#141926] p-2.5 flex flex-col justify-between">
          <span className="h-4 w-4 rounded-md bg-[#648CFF]/40 border border-[#648CFF]/50" />
          <div>
            <div className="h-2 w-12 rounded bg-[#F5F3EF]/85 mb-1" />
            <div className="h-1.5 w-14 rounded bg-white/30" />
          </div>
        </div>
      </div>
      <span className="sr-only">{title}</span>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="relative py-24 sm:py-28 lg:py-32">
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-[#C6A878]/8 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow="Portfolio Showcase"
          title="Projects & Creative Work"
          subtitle="A curated collection of personal projects and conceptual designs—explicitly labeled to reflect authentic hands-on exploration."
        />

        {/* Category Filter Tabs */}
        <Reveal className="mb-10 flex flex-wrap gap-2">
          {projectCategories.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                  isSelected
                    ? 'bg-[#F5F3EF] text-[#101114] shadow-lg'
                    : 'border border-white/10 bg-[#191C22]/70 text-[#A5A7AE] hover:border-white/25 hover:text-[#F5F3EF]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </Reveal>

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="glass-panel glass-panel-hover group flex cursor-pointer flex-col overflow-hidden rounded-3xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#648CFF]"
              >
                {/* Visual Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08]">
                  <ProjectThumbnail variant={project.visualVariant} title={project.title} />

                  {/* Honest Label Badge */}
                  <span
                    className={`absolute top-4 left-4 rounded-full border px-3 py-1 font-[family-name:var(--font-accent)] text-[11px] font-medium backdrop-blur-md ${
                      project.badge === 'Personal Project'
                        ? 'border-[#648CFF]/40 bg-[#101114]/75 text-[#AFC3FF]'
                        : 'border-[#C6A878]/40 bg-[#101114]/75 text-[#E5CFA8]'
                    }`}
                  >
                    {project.badge}
                  </span>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="font-[family-name:var(--font-accent)] text-xs font-medium tracking-wider uppercase text-[#A5A7AE]">
                      {project.category}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug text-[#F5F3EF] transition-colors group-hover:text-[#9BB5FF]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A5A7AE]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md bg-white/[0.05] px-2 py-1 text-[11px] text-[#D8D8DC]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#F5F3EF] transition-all group-hover:border-[#648CFF]/60 group-hover:bg-[#648CFF] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/12 bg-[#16191F] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#101114]/80 text-[#F5F3EF] transition-colors hover:border-white/30"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/8] w-full overflow-hidden border-b border-white/10">
                <ProjectThumbnail
                  variant={selectedProject.visualVariant}
                  title={selectedProject.title}
                />
              </div>

              <div className="p-7 sm:p-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${
                      selectedProject.badge === 'Personal Project'
                        ? 'border-[#648CFF]/40 bg-[#648CFF]/15 text-[#AFC3FF]'
                        : 'border-[#C6A878]/40 bg-[#C6A878]/15 text-[#E5CFA8]'
                    }`}
                  >
                    {selectedProject.badge}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-[#A5A7AE]">
                    {selectedProject.category}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#F5F3EF]"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#D8D8DC]">
                  {selectedProject.summary}
                </p>

                <div className="mt-6">
                  <h4 className="font-[family-name:var(--font-accent)] text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A878]">
                    Focus &amp; Key Elements
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#A5A7AE]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#648CFF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <h4 className="font-[family-name:var(--font-accent)] text-xs font-semibold uppercase tracking-[0.18em] text-[#A5A7AE] mb-3">
                    Tools &amp; Skills Explored
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-white/10 bg-[#101114] px-3 py-1.5 text-xs text-[#F5F3EF]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
