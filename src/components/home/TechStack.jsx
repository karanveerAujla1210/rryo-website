import SectionHeading from '../SectionHeading';
import { technologies } from '../../data/content';

export default function TechStack() {
  const loop = [...technologies, ...technologies];
  return (
    <section className="relative overflow-hidden bg-surface-dim py-24 dark:bg-surface-dark/60 sm:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Technology we work with"
          title="Modern architecture for scalable lending products."
          description="We use proven frontend, backend, cloud, mobile, and AI technologies to build secure lending platforms, white-label products, and internal operation systems."
          align="center"
        />
      </div>

      <div className="relative mt-14 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-4">
          {loop.map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="flex items-center gap-2 whitespace-nowrap rounded-full border border-ink-900/10 bg-white px-5 py-2.5 font-mono text-sm text-ink-600 shadow-card dark:border-white/10 dark:bg-surface-darkCard dark:text-slate-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary dark:bg-accent" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
