import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS, type Project, type ProjectCategory } from '../data/portfolio';
import { ProjectModal } from './ProjectModal';

type FilterOption = 'All' | ProjectCategory;

const FILTERS: FilterOption[] = [
  'All',
  'Cloud / AI',
  'Full-Stack',
  'Systems & Embedded',
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const counts = useMemo(() => {
    const map: Record<FilterOption, number> = {
      All: PROJECTS.length,
      'Cloud / AI': 0,
      'Full-Stack': 0,
      'Systems & Embedded': 0,
    };
    for (const p of PROJECTS) {
      map[p.category] += 1;
    }
    return map;
  }, []);

  return (
    <section id="projects" className="border-b border-border-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
              01 // Selected Work
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
              Projects
            </h2>
            <p className="mt-2 max-w-xl text-sm text-text-secondary">
              Engineering systems spanning cloud APIs, edge computer vision, and bare-metal hardware. Select any project to read the case study.
            </p>
          </div>
        </motion.div>

        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                  isActive
                    ? 'border-accent bg-accent/10 font-medium text-accent'
                    : 'border-border-subtle bg-surface text-text-secondary hover:border-accent/40 hover:text-text-primary'
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`text-[10px] ${
                    isActive ? 'text-accent' : 'text-text-secondary/70'
                  }`}
                >
                  {counts[filter]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.2) }}
              onClick={() => setSelectedProject(project)}
              className="group flex cursor-pointer flex-col justify-between rounded-xl border border-gray-200 bg-surface p-6 transition-colors hover:border-sky-600/50 dark:border-gray-800 dark:hover:border-sky-400/50"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-md border border-border-subtle bg-bg-primary px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wide text-accent uppercase">
                    {project.category}
                  </span>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-subtle bg-bg-primary text-text-secondary transition-colors hover:border-accent/50 hover:text-text-primary"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedProject(project);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs text-text-secondary transition-colors group-hover:text-accent"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>

                <h3 className="mt-4 text-lg font-semibold tracking-tight text-text-primary transition-colors group-hover:text-accent">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                  {project.shortDescription}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border-subtle pt-4">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border-subtle bg-bg-primary px-2 py-0.5 font-mono text-[11px] text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
