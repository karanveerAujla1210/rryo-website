import {
  Cpu, Eye, Layers, Target, ShieldCheck, Plug,
} from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';

const iconMap = {
  Cpu, Eye, Layers, Target, ShieldCheck, Plug,
};

import { values } from '../../data/content';

export default function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-ink-900 py-24 sm:py-28">
      <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_60%_60%_at_50%_20%,black,transparent)]" />
      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="container-px relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why RRYO"
          title="Why lenders choose our platform."
          description="We combine automation, risk controls, scalability, and integration readiness to help modern lending teams move faster without losing operational discipline."
          light
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => {
            const Ico = iconMap[v.icon] || Cpu;
            return (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm transition-colors hover:border-accent/30 hover:bg-white/[0.06]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Ico size={20} />
                  </div>
                  <h3 className="mt-5 font-display text-base font-semibold text-white">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{v.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
