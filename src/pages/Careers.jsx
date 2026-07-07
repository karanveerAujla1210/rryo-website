import { MapPin, Briefcase, ArrowUpRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import Icon from '../components/Icon';
import CTA from '../components/CTA';
import { careers, perks } from '../data/content';

export default function Careers() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build things that matter, with people who care about the craft."
        description="We're a small, senior team that values ownership over process. If you want your work to ship and be used, not sit in a backlog, we'd like to meet you."
      />

      <section className="relative py-24 sm:py-28">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading eyebrow="Life at RRYO" title="What you get, beyond the paycheck." align="center" />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.08}>
                <div className="h-full rounded-2xl border border-ink-900/8 bg-white p-7 shadow-card dark:border-white/10 dark:bg-surface-darkCard">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent">
                    <Icon name={p.icon} size={20} />
                  </div>
                  <h3 className="mt-5 font-display text-base font-semibold text-ink-900 dark:text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-400 dark:text-slate-400">{p.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-surface-dim py-24 dark:bg-surface-dark/60 sm:py-28">
        <div className="container-px mx-auto max-w-5xl">
          <SectionHeading eyebrow="Open roles" title="Current openings across the team." />
          <div className="mt-12 space-y-4">
            {careers.map((role, i) => (
              <Reveal key={role.title} delay={i * 0.05}>
                <a
                  href="mailto:hello@rryo.in"
                  className="group flex flex-col gap-4 rounded-2xl border border-ink-900/8 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-lg dark:border-white/10 dark:bg-surface-darkCard dark:hover:border-accent/25 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-white">{role.title}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ink-400 dark:text-slate-400">
                      <span className="flex items-center gap-1.5"><Briefcase size={14} /> {role.department}</span>
                      <span className="flex items-center gap-1.5"><MapPin size={14} /> {role.location}</span>
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary dark:bg-accent/10 dark:text-accent">
                        {role.type}
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink-900/15 px-5 py-2.5 text-sm font-semibold text-ink-900 transition-colors group-hover:border-primary/50 group-hover:text-primary dark:border-white/20 dark:text-white dark:group-hover:text-accent">
                    Apply <ArrowUpRight size={15} />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        eyebrow="Don't see your role?"
        title="We're always open to meeting strong engineers and designers."
        description="Send your resume and a note about what you'd want to work on — we review every submission."
        primaryLabel="Email hello@rryo.in"
        primaryTo="/contact"
        secondaryLabel="Learn about us"
        secondaryTo="/about"
      />
    </>
  );
}
