import Reveal from './Reveal';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}) {
  const isCenter = align === 'center';
  return (
    <div className={`max-w-2xl ${isCenter ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <Reveal>
          <span
            className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] ${
              light ? 'text-accent-300' : 'text-primary dark:text-accent'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-accent-300' : 'bg-primary dark:bg-accent'}`} />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2
          className={`mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl ${
            light ? 'text-white' : 'text-ink-900 dark:text-white'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className={`mt-4 text-base leading-relaxed ${light ? 'text-slate-300' : 'text-ink-400 dark:text-slate-400'}`}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
