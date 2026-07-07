import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import Card from '../Card';
import Icon from '../Icon';
import { services } from '../../data/services';

export default function ServicesPreview() {
  return (
    <section className="relative bg-surface-dim py-24 dark:bg-surface-dark/60 sm:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Core solutions"
            title="A complete lending technology stack, tailored to your model."
            description="From CRM and origination to servicing, AI decisioning, and mobile apps, our solutions are designed to help financial institutions launch, automate, and scale lending operations with confidence."
          />
          <Reveal delay={0.1}>
            <Link
              to="/services"
              className="hidden shrink-0 items-center gap-1.5 rounded-full border border-ink-900/15 px-5 py-2.5 text-sm font-semibold text-ink-900 transition-all hover:border-primary/50 hover:text-primary dark:border-white/20 dark:text-white dark:hover:text-accent sm:inline-flex"
            >
              View all solutions <ArrowUpRight size={15} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08}>
              <Link to={`/services#${s.slug}`} className="block h-full">
                <Card className="group h-full p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white dark:bg-accent/10 dark:text-accent dark:group-hover:bg-accent dark:group-hover:text-ink-900">
                    <Icon name={s.icon} size={22} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-ink-900 dark:text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-400 dark:text-slate-400">{s.short}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100 dark:text-accent">
                    Learn more <ArrowUpRight size={14} />
                  </span>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <Link
            to="/services"
            className="mt-10 inline-flex items-center gap-1.5 rounded-full border border-ink-900/15 px-5 py-2.5 text-sm font-semibold text-ink-900 transition-all hover:border-primary/50 hover:text-primary dark:border-white/20 dark:text-white dark:hover:text-accent sm:hidden"
          >
            View all solutions <ArrowUpRight size={15} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
