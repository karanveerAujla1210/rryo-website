import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import CTA from '../components/CTA';
import { portfolio } from '../data/content';

const categories = ['All', ...new Set(portfolio.map((p) => p.category.split(' \u00b7 ')[0]))];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(
    () => (filter === 'All' ? portfolio : portfolio.filter((p) => p.category.startsWith(filter))),
    [filter]
  );

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Platform modules and lending capabilities built for modern credit operations."
        description="Explore the key solution areas we use to help lenders manage origination, servicing, decisioning, integrations, and borrower experiences."
      />

      <section className="relative py-8 sm:py-12">
        <div className="container-px mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  filter === c
                    ? 'bg-primary text-white shadow-glow'
                    : 'border border-ink-900/10 text-ink-600 hover:border-primary/40 hover:text-primary dark:border-white/15 dark:text-slate-300 dark:hover:text-accent'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-8 sm:py-12">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.08}>
                <div className="group h-full overflow-hidden rounded-2xl border border-ink-900/8 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-surface-darkCard">
                  <div className={`relative flex h-48 items-end overflow-hidden bg-gradient-to-br ${p.color} p-6`}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_60%)] transition-transform duration-500 group-hover:scale-110" />
                    <div className="relative">
                      <div className="font-display text-4xl font-bold text-white">{p.metric.value}</div>
                      <div className="text-xs font-medium text-white/80">{p.metric.label}</div>
                    </div>
                    <ArrowUpRight className="absolute right-5 top-5 text-white/80 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={20} />
                  </div>
                  <div className="p-6">
                    <span className="font-mono text-xs uppercase tracking-wider text-primary dark:text-accent">{p.category}</span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-ink-900 dark:text-white">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-400 dark:text-slate-400">{p.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-full bg-ink-900/5 px-3 py-1 font-mono text-[11px] text-ink-600 dark:bg-white/10 dark:text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        eyebrow="Your project, next"
        title="Want to see how we'd approach your product?"
        description="Send us a brief and we'll walk you through a similar engagement from our portfolio during the first call."
      />
    </>
  );
}
