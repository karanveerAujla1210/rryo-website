import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-surface pt-24 dark:bg-surface-dark">
      <div className="absolute inset-0 bg-grid-light dark:bg-grid-dark [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,black,transparent)]" />
      <div className="container-px relative mx-auto max-w-lg text-center">
        <span className="font-display text-7xl font-bold text-gradient">404</span>
        <h1 className="mt-4 font-display text-2xl font-semibold text-ink-900 dark:text-white">
          This page doesn't exist yet.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-400 dark:text-slate-400">
          The page you're looking for may have moved or never existed. Let's get you back on track.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:bg-primary-600"
        >
          Back to home <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
