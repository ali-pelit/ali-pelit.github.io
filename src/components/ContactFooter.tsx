import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { HERO } from '../data/portfolio';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(HERO.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; fall back silently
    }
  };

  return (
    <footer id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="rounded-xl border border-gray-200 bg-surface p-6 sm:p-10 dark:border-gray-800"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
                04 // Contact
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                Let&apos;s connect
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-text-secondary">
                Interested in backend, cloud, systems, or applied AI engineering roles in Toronto or remote. Reach out directly via email or LinkedIn.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border-subtle bg-bg-primary px-3 py-1.5 font-mono text-xs text-accent-secondary">
              <span className="h-2 w-2 rounded-full bg-accent-secondary" />
              <span>Open to opportunities</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-bg-primary px-4 py-3.5 transition-colors hover:border-accent/50">
              <a
                href={`mailto:${HERO.links.email}`}
                className="flex min-w-0 items-center gap-3 text-sm text-text-primary hover:text-accent"
              >
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <span className="truncate font-mono text-xs sm:text-sm">
                  {HERO.links.email}
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-2.5 py-1 font-mono text-[11px] text-text-secondary transition-colors hover:border-accent/50 hover:text-text-primary"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-accent-secondary" />
                    <span className="text-accent-secondary">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={`tel:${HERO.links.phone.replace(/[^+\d]/g, '')}`}
              className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-bg-primary px-4 py-3.5 text-sm text-text-primary transition-colors hover:border-accent/50 hover:text-accent"
            >
              <span className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <span className="font-mono text-xs sm:text-sm">{HERO.links.phone}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-text-secondary" />
            </a>

            <a
              href={HERO.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-bg-primary px-4 py-3.5 text-sm text-text-primary transition-colors hover:border-accent/50 hover:text-accent"
            >
              <span className="flex items-center gap-3">
                <Linkedin className="h-4 w-4 shrink-0 text-accent" />
                <span className="font-mono text-xs sm:text-sm">linkedin.com/in/ali-pelit</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-text-secondary" />
            </a>

            <a
              href={HERO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-bg-primary px-4 py-3.5 text-sm text-text-primary transition-colors hover:border-accent/50 hover:text-accent"
            >
              <span className="flex items-center gap-3">
                <Github className="h-4 w-4 shrink-0 text-accent" />
                <span className="font-mono text-xs sm:text-sm">github.com/malipelit</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-text-secondary" />
            </a>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-8 text-xs text-text-secondary sm:flex-row">
          <p className="font-mono">
            © {new Date().getFullYear()} {HERO.name} · Toronto, ON
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary transition-colors hover:text-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
