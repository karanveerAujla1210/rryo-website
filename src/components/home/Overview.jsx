import { Cpu, ShieldCheck, Gauge, Layers } from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';

const points = [
  { icon: Gauge, title: 'Faster approvals', text: 'Digitize and automate the lending journey to reduce turnaround time and deliver a better borrower experience.' },
  { icon: Cpu, title: 'Intelligent automation', text: 'Use configurable workflows, AI-assisted underwriting, OCR, and rules engines to reduce manual intervention.' },
  { icon: ShieldCheck, title: 'Risk and compliance focus', text: 'Build stronger controls around KYC, bureau checks, document handling, auditability, and operational governance.' },
  { icon: Layers, title: 'One integrated platform', text: 'Manage onboarding, origination, disbursement, servicing, collections, and reporting from a connected system.' },
];

export default function Overview() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="container-px mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Trusted lending technology"
            title="Built for banks, NBFCs, fintechs, and digital lenders."
            description="RRYO Technologies develops enterprise-grade lending software that transforms traditional loan processing into a faster, automated, and intelligent digital experience. From customer onboarding to disbursement and collections, our platform helps financial institutions scale with more control."
          />
          <Reveal delay={0.2}>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-ink-900/10 pt-8 dark:border-white/10">
              <div>
                <div className="font-display text-3xl font-semibold text-ink-900 dark:text-white">LOS</div>
                <div className="mt-1 text-xs text-ink-400 dark:text-slate-500">Origination and approval workflows</div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-ink-900 dark:text-white">LMS</div>
                <div className="mt-1 text-xs text-ink-400 dark:text-slate-500">Servicing, repayment, and collections</div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-ink-900 dark:text-white">AI</div>
                <div className="mt-1 text-xs text-ink-400 dark:text-slate-500">Scoring, fraud checks, and decisioning</div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="glass h-full rounded-2xl p-6 shadow-card">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent">
                  <p.icon size={20} />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-ink-900 dark:text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400 dark:text-slate-400">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
