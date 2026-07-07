import { Check, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import Faq from '../components/Faq';
import CTA from '../components/CTA';
import { services } from '../data/services';

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Lending technology solutions built for operational scale."
        description="Explore the core modules and delivery capabilities we use to help banks, NBFCs, fintechs, and digital lenders automate origination, servicing, collections, analytics, and customer experiences."
      />

      <section className="relative py-8 sm:py-12">
        <div className="container-px mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-2">
            {services.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="rounded-full border border-ink-900/10 px-4 py-2 text-xs font-medium text-ink-600 transition-colors hover:border-primary/40 hover:text-primary dark:border-white/15 dark:text-slate-300 dark:hover:text-accent"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-12 sm:py-16">
        <div className="container-px mx-auto max-w-7xl space-y-6">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={0.02 * i}>
              <div
                id={s.slug}
                className="scroll-mt-32 grid grid-cols-1 gap-10 rounded-3xl border border-ink-900/8 bg-white p-8 shadow-card dark:border-white/10 dark:bg-surface-darkCard sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"
              >
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent">
                    <Icon name={s.icon} size={26} />
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-ink-900 dark:text-white sm:text-3xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-ink-400 dark:text-slate-400">{s.description}</p>
                  <Link
                    to="/contact"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary dark:text-accent"
                  >
                    Discuss this service <ArrowUpRight size={14} />
                  </Link>
                </div>
                <div className="rounded-2xl bg-surface-dim p-6 dark:bg-surface-dark/60 sm:p-8">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400 dark:text-slate-500">
                    What's included
                  </span>
                  <ul className="mt-4 space-y-3">
                    {s.capabilities.map((c) => (
                      <li key={c} className="flex items-start gap-3 text-sm text-ink-600 dark:text-slate-300">
                        <Check size={16} className="mt-0.5 shrink-0 text-primary dark:text-accent" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Faq />
      <CTA />
    </>
  );
}
