import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import { portfolio } from '../../data/content';

export default function FeaturedProjects() {
  const featured = portfolio.slice(0, 3);
  return (
    <section className="relative py-24 sm:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title="Products we've shipped, and the metrics behind them."
          />
          <Reveal delay={0.1}>
            <Link
              to="/portfolio"
              className="hidden shrink-0 items-center gap-1.5 rounded-full border border-ink-900/15 px-5 py-2.5 text-sm font-semibold text-ink-900 transition-all hover:border-primary/50 hover:text-primary dark:border-white/20 dark:text-white dark:hover:text-accent sm:inline-flex"
            >
              Full portfolio <ArrowUpRight size={15} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <Link to="/portfolio" className="group block h-full overflow-hidden rounded-2xl border border-ink-900/8 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-surface-darkCard">
                <div className={`relative flex h-44 items-end overflow-hidden bg-gradient-to-br ${p.color} p-6`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_60%)]" />
                  <div className="relative">
                    <div className="font-display text-3xl font-bold text-white">{p.metric.value}</div>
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
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <Link
            to="/portfolio"
            className="mt-10 inline-flex items-center gap-1.5 rounded-full border border-ink-900/15 px-5 py-2.5 text-sm font-semibold text-ink-900 transition-all hover:border-primary/50 hover:text-primary dark:border-white/20 dark:text-white dark:hover:text-accent sm:hidden"
          >
            Full portfolio <ArrowUpRight size={15} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
