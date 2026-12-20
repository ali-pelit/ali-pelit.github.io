import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Users } from 'lucide-react';
import { EDUCATION, EXPERIENCE, VOLUNTEERING } from '../data/portfolio';

export function ExperienceEducation() {
  return (
    <section id="experience" className="border-b border-border-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
        >
          <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
            02 // Background
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
            Experience &amp; Education
          </h2>
          <p className="mt-2 max-w-xl text-sm text-text-secondary">
            Production software engineering across defense microservices, real-time tooling, e-commerce automation, and graduate AI/ML research.
          </p>
        </motion.div>

        {/* Work Experience Timeline */}
        <div className="mt-12">
          <div className="mb-6 flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-text-secondary uppercase">
            <Briefcase className="h-3.5 w-3.5 text-accent" />
            <span>Work Experience</span>
          </div>

          <div className="relative space-y-5 border-l border-border-subtle pl-6 sm:pl-8">
            {EXPERIENCE.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.2) }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[29px] h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg-primary sm:-left-[37px]"
                />

                <div className="rounded-xl border border-gray-200 bg-surface p-6 transition-colors hover:border-sky-600/50 dark:border-gray-800 dark:hover:border-sky-400/50">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-base font-semibold tracking-tight text-text-primary sm:text-lg">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-accent">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end sm:gap-1">
                      <span className="rounded-md border border-border-subtle bg-bg-primary px-2.5 py-0.5 font-mono text-[11px] text-text-primary">
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-text-secondary">
                        <MapPin className="h-3 w-3" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-text-secondary">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-text-secondary/70"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {item.techStack && item.techStack.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border-subtle pt-4">
                      {item.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border-subtle bg-bg-primary px-2 py-0.5 font-mono text-[11px] text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-14">
          <div className="mb-6 flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-text-secondary uppercase">
            <GraduationCap className="h-3.5 w-3.5 text-accent" />
            <span>Education</span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {EDUCATION.map((edu, index) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="flex flex-col justify-between rounded-xl border border-gray-200 bg-surface p-6 transition-colors hover:border-sky-600/50 dark:border-gray-800 dark:hover:border-sky-400/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-md border border-border-subtle bg-bg-primary px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                      {edu.year}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-text-secondary">
                      <MapPin className="h-3 w-3" />
                      {edu.location}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold tracking-tight text-text-primary">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary">{edu.institution}</p>
                </div>

                <div className="mt-5 border-t border-border-subtle pt-4">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-accent-secondary">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-secondary" />
                    {edu.details}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Volunteering */}
        {VOLUNTEERING.length > 0 && (
          <div className="mt-14">
            <div className="mb-6 flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-text-secondary uppercase">
              <Users className="h-3.5 w-3.5 text-accent" />
              <span>Community &amp; Volunteering</span>
            </div>

            <div className="space-y-4">
              {VOLUNTEERING.map((vol) => (
                <motion.div
                  key={vol.organization}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35 }}
                  className="rounded-xl border border-gray-200 bg-surface p-6 transition-colors hover:border-sky-600/50 dark:border-gray-800 dark:hover:border-sky-400/50"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-base font-semibold tracking-tight text-text-primary">
                        {vol.role}
                        <span className="font-normal text-text-secondary"> · </span>
                        <span className="text-accent">{vol.organization}</span>
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-border-subtle bg-bg-primary px-2.5 py-0.5 font-mono text-[11px] text-text-primary">
                        {vol.period}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-text-secondary">
                        <MapPin className="h-3 w-3" />
                        {vol.location}
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {vol.details}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
