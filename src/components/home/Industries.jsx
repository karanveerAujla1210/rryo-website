import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import Icon from '../Icon';
import { industries } from '../../data/content';

export default function Industries() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Industries we serve"
          title="Lending segments we support."
          description="Our solutions are designed for regulated financial institutions, fast-moving digital lenders, and specialized credit businesses."
          align="center"
        />

        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} delay={(i % 4) * 0.06}>
              <div className="group flex flex-col items-center gap-3 rounded-2xl border border-ink-900/8 bg-white p-7 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-lg dark:border-white/10 dark:bg-surface-darkCard dark:hover:border-accent/25">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white dark:bg-accent/10 dark:text-accent dark:group-hover:bg-accent dark:group-hover:text-ink-900">
                  <Icon name={ind.icon} size={22} />
                </div>
                <span className="text-sm font-semibold text-ink-900 dark:text-white">{ind.name}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
