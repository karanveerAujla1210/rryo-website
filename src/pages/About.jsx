import { Cpu, Eye, Layers, Target } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import Counter from '../components/Counter';
import CTA from '../components/CTA';
import { values, process } from '../data/content';

const iconMap = { Cpu, Eye, Layers, Target };

const timeline = [
  { year: '2016', title: 'Founded in Gurugram', text: 'Started as a three-person engineering studio building web platforms for early-stage startups.' },
  { year: '2018', title: 'First enterprise engagement', text: 'Delivered a core banking-adjacent platform, establishing our fintech and compliance practice.' },
  { year: '2020', title: 'AI practice launched', text: 'Built our first production machine-learning systems for forecasting and document automation.' },
  { year: '2023', title: 'Cloud & DevOps expansion', text: 'Grew a dedicated cloud infrastructure team supporting multi-region, high-availability workloads.' },
  { year: '2026', title: '120+ products shipped', text: 'Today, RRYO partners with startups and enterprises across 14+ countries on software, AI, and cloud.' },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About RRYO"
        title="We build the technology teams that outgrow their own tooling."
        description="RRYO Technologies is an engineering and design studio based in New Delhi, India, working with founders and enterprise teams who need software that holds up under real usage — not just a demo."
      />

      <section className="relative py-24 sm:py-28">
        <div className="container-px mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary dark:text-accent">Our story</span>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
                Started by engineers who were tired of throwaway software.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-400 dark:text-slate-400">
                RRYO was founded on a simple belief: most software fails not because of bad ideas, but because of
                rushed architecture and design bolted on as an afterthought. We built RRYO to be the partner we
                wished we'd had — one that treats engineering rigor and design clarity as inseparable.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-400 dark:text-slate-400">
                Today we're a team of engineers, product designers, and cloud architects helping lending businesses
                build systems meant to run for years, not just to launch.
              </p>
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-ink-900/10 pt-8 dark:border-white/10">
                <div>
                  <div className="font-display text-3xl font-semibold text-ink-900 dark:text-white"><Counter to={9} suffix="+" /></div>
                  <div className="mt-1 text-xs text-ink-400 dark:text-slate-500">Years in business</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-semibold text-ink-900 dark:text-white"><Counter to={60} suffix="+" /></div>
                  <div className="mt-1 text-xs text-ink-400 dark:text-slate-500">Team members</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-semibold text-ink-900 dark:text-white"><Counter to={14} suffix="+" /></div>
                  <div className="mt-1 text-xs text-ink-400 dark:text-slate-500">Countries served</div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative rounded-2xl border border-ink-900/8 bg-white p-2 shadow-card dark:border-white/10 dark:bg-surface-darkCard">
              <div className="space-y-1">
                {timeline.map((t) => (
                  <div key={t.year} className="flex gap-5 rounded-xl p-5 transition-colors hover:bg-ink-900/[0.03] dark:hover:bg-white/[0.04]">
                    <div className="w-14 shrink-0 font-mono text-sm font-semibold text-primary dark:text-accent">{t.year}</div>
                    <div>
                      <div className="font-display text-sm font-semibold text-ink-900 dark:text-white">{t.title}</div>
                      <div className="mt-1 text-sm leading-relaxed text-ink-400 dark:text-slate-400">{t.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative bg-surface-dim py-24 dark:bg-surface-dark/60 sm:py-28">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our values"
            title="Principles that shape how we operate."
            align="center"
          />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Ico = iconMap[v.icon] || Cpu;
              return (
                <Reveal key={v.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-ink-900/8 bg-white p-7 shadow-card dark:border-white/10 dark:bg-surface-darkCard">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent">
                      <Ico size={20} />
                    </div>
                    <h3 className="mt-5 font-display text-base font-semibold text-ink-900 dark:text-white">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-400 dark:text-slate-400">{v.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative py-24 sm:py-28">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading eyebrow="How we work" title="The process behind every engagement." align="center" />
          <div className="relative mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.08}>
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink-900 font-mono text-sm font-semibold text-accent dark:bg-primary dark:text-white">
                    {p.step}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink-900 dark:text-white">{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-400 dark:text-slate-400">{p.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        eyebrow="Join the team"
        title="Curious what it's like to build here?"
        description="We're always looking for engineers and designers who care about craft. Take a look at our open roles."
        primaryLabel="View open roles"
        primaryTo="/careers"
        secondaryLabel="Get in touch"
        secondaryTo="/contact"
      />
    </>
  );
}
