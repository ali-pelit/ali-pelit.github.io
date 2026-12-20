import { motion } from 'framer-motion';
import { Cloud, Code2, Cpu, Sparkles, type LucideIcon } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Languages: Code2,
  'Cloud & Web': Cloud,
  'Systems & Embedded': Cpu,
  'AI, Vision & Tooling': Sparkles,
};

export function Skills() {
  return (
    <section id="skills" className="border-b border-border-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
        >
          <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
            03 // Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
            Skills Matrix
          </h2>
          <p className="mt-2 max-w-xl text-sm text-text-secondary">
            Core languages, cloud platforms, low-level systems protocols, and applied AI tooling used in production and research.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = CATEGORY_ICONS[group.category] ?? Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="flex flex-col rounded-xl border border-gray-200 bg-surface p-6 transition-colors hover:border-sky-600/50 dark:border-gray-800 dark:hover:border-sky-400/50"
              >
                <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-subtle bg-bg-primary text-accent">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <h3 className="text-sm font-semibold tracking-tight text-text-primary">
                      {group.category}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-text-secondary">
                    {String(group.skills.length).padStart(2, '0')}
                  </span>
                </div>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-border-subtle bg-bg-primary px-2.5 py-1 font-mono text-xs text-text-secondary transition-colors hover:border-accent/40 hover:text-text-primary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
