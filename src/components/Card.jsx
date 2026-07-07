export default function Card({ className = '', children, hover = true }) {
  return (
    <div
      className={`rounded-2xl border border-ink-900/8 bg-white shadow-card transition-all duration-300 dark:border-white/10 dark:bg-surface-darkCard ${
        hover ? 'hover:-translate-y-1 hover:shadow-lg hover:border-primary/25 dark:hover:border-accent/25' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
