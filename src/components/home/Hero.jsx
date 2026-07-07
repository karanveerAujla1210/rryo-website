import { motion } from 'framer-motion';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import NetworkMesh from '../NetworkMesh';

const words = ['Build.', 'Automate.', 'Lend.', 'Scale.'];

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-surface pt-28 dark:bg-surface-dark">
      <div className="absolute inset-0 bg-grid-light dark:bg-grid-dark [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className="absolute inset-0 bg-radial-fade" />
      <motion.div
        className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl dark:bg-primary/25"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -left-16 bottom-10 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
        animate={{ y: [0, 18, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container-px relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-primary dark:border-accent/25 dark:bg-accent/5 dark:text-accent"
          >
            <span className="h-1.5 w-1.5 animate-pulseGlow rounded-full bg-primary dark:bg-accent" />
            RRYO Technologies
          </motion.div>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink-900 dark:text-white sm:text-5xl lg:text-6xl">
            {words.map((word, i) => (
              <motion.span
                key={word}
                className={`mr-3 inline-block ${i === 2 ? 'text-gradient' : ''}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            ))}
            <br />
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            >
              AI-powered lending technology for modern financial institutions.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-400 dark:text-slate-400"
          >
            Empowering banks, NBFCs, fintechs, and digital lenders with enterprise-grade
            lending software that helps enable loan approvals in under five minutes while
            supporting robust risk management and regulatory compliance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:bg-primary-600"
            >
              Request a live demo
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full border border-ink-900/15 px-7 py-3.5 text-sm font-semibold text-ink-900 transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary dark:border-white/20 dark:text-white dark:hover:text-accent"
            >
              <PlayCircle size={17} />
              Talk to our experts
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-ink-900/10 pt-8 dark:border-white/10"
          >
            {[
              ['< 5 min', 'Target approval experience'],
              ['End-to-end', 'Lending lifecycle coverage'],
              ['API-first', 'Integrations with your stack'],
            ].map(([value, label]) => (
              <div key={label}>
                <div className="font-display text-2xl font-semibold text-ink-900 dark:text-white">{value}</div>
                <div className="text-xs text-ink-400 dark:text-slate-500">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto hidden w-full max-w-lg lg:block"
        >
          <div className="glass relative aspect-square w-full rounded-[2rem] p-6 shadow-card">
            <NetworkMesh className="h-full w-full" />
            <div className="absolute left-6 top-6 rounded-xl bg-white/90 px-3 py-2 text-xs font-mono text-ink-600 shadow-sm dark:bg-surface-darkCard/90 dark:text-slate-300">
              approval.time <span className="text-emerald-500">&lt; 5 min</span>
            </div>
            <div className="absolute bottom-6 right-6 rounded-xl bg-white/90 px-3 py-2 text-xs font-mono text-ink-600 shadow-sm dark:bg-surface-darkCard/90 dark:text-slate-300">
              kyc.bureau.risk: synced
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
