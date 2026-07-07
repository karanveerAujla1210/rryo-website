import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeading from '../SectionHeading';
import { testimonials } from '../../data/content';

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => setIndex((i) => (i + 1) % testimonials.length), []);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next]);

  const t = testimonials[index];

  return (
    <section className="relative py-24 sm:py-28">
      <div className="container-px mx-auto max-w-4xl">
        <SectionHeading eyebrow="Client voices" title="What partners say after we ship." align="center" />

        <div className="relative mt-14">
          <Quote className="mx-auto text-primary/20 dark:text-accent/20" size={48} />
          <div className="relative mt-6 min-h-[180px] text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                <p className="mx-auto max-w-2xl font-display text-xl font-medium leading-relaxed text-ink-900 dark:text-white sm:text-2xl">
                  "{t.quote}"
                </p>
                <div className="mt-6">
                  <div className="font-semibold text-ink-900 dark:text-white">{t.name}</div>
                  <div className="text-sm text-ink-400 dark:text-slate-500">{t.role}</div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 text-ink-600 transition-colors hover:border-primary/50 hover:text-primary dark:border-white/15 dark:text-slate-300 dark:hover:text-accent"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((item, i) => (
                <button
                  key={item.name}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-6 bg-primary dark:bg-accent' : 'w-1.5 bg-ink-900/15 dark:bg-white/15'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 text-ink-600 transition-colors hover:border-primary/50 hover:text-primary dark:border-white/15 dark:text-slate-300 dark:hover:text-accent"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
