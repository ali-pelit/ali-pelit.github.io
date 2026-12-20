import { motion } from 'framer-motion';
import { ArrowDownRight, Github, Linkedin, Mail } from 'lucide-react';
import { HERO } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border-subtle py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />

      <div className="relative mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-surface px-3.5 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-secondary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-secondary" />
            </span>
            <span className="font-mono text-xs text-text-secondary">{HERO.status}</span>
          </div>

          <p className="mb-3 font-mono text-xs font-medium tracking-widest text-accent uppercase">
            {HERO.name}
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-text-primary sm:text-5xl sm:leading-[1.12]">
            {HERO.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {HERO.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:text-[#0B0F17]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent/50"
            >
              <Mail className="h-4 w-4 text-text-secondary" />
              <span>Get in Touch</span>
            </a>

            <div className="mx-1 hidden h-5 w-px bg-border-subtle sm:block" aria-hidden="true" />

            <div className="flex items-center gap-2">
              <a
                href={HERO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-secondary transition-colors hover:border-accent/50 hover:text-text-primary"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={HERO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-secondary transition-colors hover:border-accent/50 hover:text-text-primary"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
