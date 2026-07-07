import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import Icon from '../Icon';
import { process } from '../../data/content';

export default function Process() {
  return (
    <section className="relative bg-surface-dim py-24 dark:bg-surface-dark/60 sm:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How the platform works"
          title="A digital lending journey designed for speed and control."
          description="Automate each stage of the loan lifecycle, from borrower application through disbursement, using configurable workflows and intelligent decisioning."
        />

        <div className="relative mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-ink-900/10 to-transparent dark:via-white/10 lg:block" />
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.08}>
              <div className="relative">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink-900 font-mono text-sm font-semibold text-accent dark:bg-primary dark:text-white">
                    {p.step}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent">
                    <Icon name={p.icon} size={18} />
                  </div>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink-900 dark:text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400 dark:text-slate-400">{p.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
