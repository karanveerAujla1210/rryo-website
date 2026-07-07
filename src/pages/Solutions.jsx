import { Landmark, HeartPulse, Truck, ShoppingBag, LayoutGrid, Check, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import CTA from '../components/CTA';

const solutions = [
  {
    icon: Landmark,
    industry: 'Fintech & NBFC',
    title: 'Lending, payments, and compliance platforms built for regulated environments.',
    description:
      'We build credit appraisal engines, collections dashboards, loan origination systems, and payment infrastructure designed to hold up to audit and scale with transaction volume.',
    outcomes: ['Loan origination & underwriting systems', 'Real-time fraud & risk scoring', 'Regulatory reporting automation', 'Collections & recovery analytics'],
  },
  {
    icon: HeartPulse,
    industry: 'Healthcare',
    title: 'Patient-first platforms that respect data sensitivity by design.',
    description:
      'From appointment scheduling to secure messaging and records management, we build healthtech systems with privacy and interoperability as core requirements.',
    outcomes: ['Patient engagement apps', 'EHR-integrated scheduling', 'Secure messaging & telehealth', 'HL7 / FHIR interoperability'],
  },
  {
    icon: Truck,
    industry: 'Logistics & Supply Chain',
    title: 'Dispatch, tracking, and billing systems that unify fragmented operations.',
    description:
      'We connect fleet tracking, order management, and billing into a single operational view — replacing spreadsheets and disconnected tools with one system of record.',
    outcomes: ['Fleet tracking & dispatch', 'Route optimization', 'Unified billing & invoicing', 'Real-time shipment visibility'],
  },
  {
    icon: ShoppingBag,
    industry: 'Retail & E-commerce',
    title: 'Storefronts and back-office systems that hold up at peak traffic.',
    description:
      'We build and modernize commerce platforms — from headless storefronts to inventory and fulfillment systems — engineered to survive traffic spikes, not just handle average load.',
    outcomes: ['Headless commerce builds', 'Inventory & fulfillment systems', 'Cloud migration for peak scale', 'Personalization & recommendations'],
  },
  {
    icon: LayoutGrid,
    industry: 'B2B SaaS',
    title: 'Multi-tenant platforms built to onboard your next thousand customers.',
    description:
      'We architect SaaS products for multi-tenancy, billing, and role-based access from day one — so scaling the customer base doesn\u2019t mean rebuilding the foundation.',
    outcomes: ['Multi-tenant architecture', 'Subscription & usage billing', 'Role-based access control', 'Self-serve onboarding flows'],
  },
];

export default function Solutions() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Industry-specific solutions, built on proven foundations."
        description="Every sector has its own constraints — compliance, latency, data sensitivity, seasonality. Our solutions start from patterns we've already validated in that domain."
      />

      <section className="relative py-12 sm:py-16">
        <div className="container-px mx-auto max-w-6xl space-y-6">
          {solutions.map((s, i) => (
            <Reveal key={s.industry} delay={0.05 * i}>
              <div className="grid grid-cols-1 gap-10 rounded-3xl border border-ink-900/8 bg-white p-8 shadow-card dark:border-white/10 dark:bg-surface-darkCard sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent">
                    <s.icon size={26} />
                  </div>
                  <span className="mt-5 block font-mono text-xs uppercase tracking-[0.2em] text-primary dark:text-accent">
                    {s.industry}
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink-900 dark:text-white sm:text-3xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-ink-400 dark:text-slate-400">{s.description}</p>
                  <Link to="/contact" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary dark:text-accent">
                    Talk to our team <ArrowUpRight size={14} />
                  </Link>
                </div>
                <div className="rounded-2xl bg-surface-dim p-6 dark:bg-surface-dark/60 sm:p-8">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400 dark:text-slate-500">
                    What we typically build
                  </span>
                  <ul className="mt-4 space-y-3">
                    {s.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-3 text-sm text-ink-600 dark:text-slate-300">
                        <Check size={16} className="mt-0.5 shrink-0 text-primary dark:text-accent" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA
        title="Don't see your industry? We still want to hear from you."
        description="These are the sectors we specialize in — but our engineering and design practices translate well beyond them."
      />
    </>
  );
}
