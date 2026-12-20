import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Layers, Target, X } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-border-subtle bg-surface"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border-subtle bg-surface/95 px-6 py-5 backdrop-blur-sm">
              <div>
                <span className="inline-block rounded-md border border-border-subtle bg-bg-primary px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wide text-accent uppercase">
                  {project.category}
                </span>
                <h3
                  id="case-study-title"
                  className="mt-2.5 text-xl font-bold tracking-tight text-text-primary sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border-subtle bg-bg-primary text-text-secondary transition-colors hover:border-accent/50 hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <p className="text-sm leading-relaxed text-text-secondary">
                {project.shortDescription}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border-subtle bg-bg-primary px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="space-y-4 border-t border-border-subtle pt-6">
                <div className="rounded-lg border border-border-subtle bg-bg-primary p-4">
                  <div className="mb-2 flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-text-primary uppercase">
                    <Target className="h-3.5 w-3.5 text-accent" />
                    <span>01 / Problem</span>
                  </div>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {project.caseStudy.problem}
                  </p>
                </div>

                <div className="rounded-lg border border-border-subtle bg-bg-primary p-4">
                  <div className="mb-2.5 flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-text-primary uppercase">
                    <Layers className="h-3.5 w-3.5 text-accent" />
                    <span>02 / Architecture &amp; Execution</span>
                  </div>
                  <ul className="space-y-2 text-sm leading-relaxed text-text-secondary">
                    {project.caseStudy.architecture.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-border-subtle bg-bg-primary p-4">
                  <div className="mb-2 flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-text-primary uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5 text-accent-secondary" />
                    <span>03 / Outcome</span>
                  </div>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {project.caseStudy.outcome}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle bg-bg-primary/60 px-6 py-4">
              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-xs font-medium text-text-primary transition-colors hover:border-accent/50"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>View on GitHub</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 dark:text-[#0B0F17]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer font-mono text-xs text-text-secondary transition-colors hover:text-text-primary"
              >
                ESC to close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
