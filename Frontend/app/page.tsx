'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight, Zap, Shield, TrendingUp, Building2, Lightbulb, Rocket,
  CheckCircle, FileText, CreditCard, Users, BarChart3, Globe, Lock,
  ChevronRight, Star, Sparkles,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnimatedCounter from '../components/AnimatedCounter';

/* ── Variants ─────────────────────────────────────────────── */
const fade = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};
const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const fadeLeft  = { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7 } } };
const fadeRight = { hidden: { opacity: 0, x:  40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7 } } };
const scaleIn   = { hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1, transition: { duration: 0.6 } } };

/* ── Data ─────────────────────────────────────────────────── */
const stats = [
  { num: 15,  suffix: '+',  label: 'Financial Institutions', icon: Building2 },
  { num: 10,  suffix: 'M+', label: 'Loans Originated',       icon: TrendingUp },
  { num: 99,  suffix: '.9%',label: 'Platform Uptime',         icon: Rocket },
];

const features = [
  { icon: Zap,          title: 'Lightning Approvals',   desc: 'AI decision engine approves loans in under 5 minutes end-to-end.' },
  { icon: Shield,       title: 'Enterprise Security',   desc: 'Bank-grade encryption, OWASP compliance, and full audit trails.' },
  { icon: Lightbulb,    title: 'AI Underwriting',       desc: 'ML models assess risk with bureau and alternate data sources.' },
  { icon: CheckCircle,  title: 'Full Compliance',       desc: 'Automated KYC, AML, and real-time regulatory reporting.' },
  { icon: BarChart3,    title: 'Real-Time Analytics',   desc: 'Live dashboards with predictive insights and portfolio health.' },
  { icon: Globe,        title: 'API-First Platform',    desc: 'REST and GraphQL APIs for seamless core system integration.' },
  { icon: Lock,         title: 'Data Privacy',          desc: 'End-to-end encrypted data with role-based access control.' },
  { icon: Users,        title: 'Multi-Tenant Ready',    desc: 'Serve multiple business units from a single platform.' },
];

const products = [
  { icon: FileText,  title: 'Loan Origination System (LOS)', desc: 'End-to-end digital loan application management from lead capture to disbursement.', tags: ['Digital Onboarding', 'OCR', 'Credit Scoring', 'Auto-Decisioning'], color: 'from-blue-500/20 to-cyan-500/10' },
  { icon: CreditCard,title: 'Loan Management System (LMS)',  desc: 'Complete loan lifecycle management including repayments, restructuring, and closures.', tags: ['EMI Scheduling', 'Prepayment', 'NPA Management', 'Statements'], color: 'from-indigo-500/20 to-blue-500/10' },
  { icon: Users,     title: 'Digital KYC & Onboarding',      desc: 'AI-powered identity verification with Aadhaar, PAN, video KYC, and liveness detection.', tags: ['Aadhaar eKYC', 'Video KYC', 'Face Match', 'Document OCR'], color: 'from-cyan-500/20 to-teal-500/10' },
  { icon: TrendingUp,title: 'Collections Platform',          desc: 'Smart collections with automated reminders, field agent management, and settlement workflows.', tags: ['Auto Reminders', 'Field App', 'Settlement', 'Analytics'], color: 'from-violet-500/20 to-indigo-500/10' },
];

const solutions = [
  { title: 'Banks & Cooperative Banks', desc: 'Modernize retail and MSME lending with a fully digital, compliant platform.' },
  { title: 'NBFCs',                     desc: 'Scale your loan book faster with automated underwriting and collections.' },
  { title: 'FinTechs',                  desc: 'Launch lending products in weeks with our API-first, white-label platform.' },
  { title: 'Microfinance Institutions', desc: 'Digitize group lending, JLG management, and field operations.' },
];

const testimonials = [
  { quote: 'RRYO cut our loan processing time from 3 days to under 5 minutes. Remarkable.', author: 'Head of Retail Lending', org: 'Leading NBFC, India' },
  { quote: 'The AI underwriting engine reduced our NPA by 40% in the first quarter.', author: 'Chief Risk Officer', org: 'Regional FinTech' },
  { quote: 'Seamless API integration with our core banking system. Best-in-class support.', author: 'CTO', org: 'Digital Lending Startup' },
];

const process = [
  { step: '01', title: 'Apply Online',    desc: 'Customer submits application via web or mobile in minutes.' },
  { step: '02', title: 'Instant KYC',     desc: 'AI verifies identity, documents, and bureau data automatically.' },
  { step: '03', title: 'AI Underwriting', desc: 'Credit decision engine evaluates risk and generates offer.' },
  { step: '04', title: 'Disburse',        desc: 'Approved loan disbursed directly to customer account.' },
];

const ticker = ['Loan Origination', 'Digital KYC', 'AI Underwriting', 'Collections', 'Credit Scoring', 'Bank Statement Analysis', 'Video KYC', 'Auto Decisioning', 'NPA Management', 'Real-Time Analytics'];

/* ── Component ────────────────────────────────────────────── */
export default function Home() {
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <main className="min-h-screen bg-white dark:bg-dark-bg overflow-x-hidden">
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-primary via-accent to-primary z-[100]"
        style={{ width: progressWidth }}
      />

      <Navbar />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center section-padding pt-28 grid-bg overflow-hidden">
        {/* Orbs */}
        <div className="orb orb-blue  w-[500px] h-[500px] -top-32 -left-32 opacity-60" />
        <div className="orb orb-cyan  w-[400px] h-[400px] top-1/2 -right-32 opacity-40" style={{ animationDelay: '3s' }} />
        <div className="orb orb-indigo w-[300px] h-[300px] bottom-0 left-1/3 opacity-30" style={{ animationDelay: '6s' }} />

        {/* Floating shapes */}
        <motion.div animate={{ y: [0,-20,0], rotate: [0,5,0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-32 right-[10%] w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/20 backdrop-blur-sm border border-white/20 hidden lg:block" />
        <motion.div animate={{ y: [0,15,0], rotate: [0,-8,0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-40 right-[20%] w-10 h-10 rounded-full bg-accent/30 backdrop-blur-sm border border-white/20 hidden lg:block" />
        <motion.div animate={{ y: [0,-12,0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-1/2 left-[8%] w-8 h-8 rounded-lg bg-primary/20 backdrop-blur-sm hidden lg:block" />

        <motion.div className="container-max text-center relative z-10" variants={stagger} initial="hidden" animate="show">
          <motion.div variants={fade} className="mb-6 inline-flex items-center gap-2">
            <span className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold flex items-center gap-2">
              <Sparkles size={14} className="animate-pulse" />
              Next-Gen Lending Technology
            </span>
          </motion.div>

          <motion.h1 variants={fade} className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
            Approve Loans in
            <span className="gradient-text block mt-1">Under 5 Minutes</span>
          </motion.h1>

          <motion.p variants={fade} className="text-lg md:text-xl text-gray-500 dark:text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            RRYO Technologies delivers AI-powered lending infrastructure for financial institutions.
            Automate onboarding, KYC, underwriting, and disbursement from one intelligent platform.
          </motion.p>

          <motion.div variants={fade} className="flex gap-4 justify-center flex-wrap mb-16">
            <Link href="/contact" className="btn-primary flex items-center gap-2 text-base px-8 py-4">
              Book Live Demo <ArrowRight size={18} />
            </Link>
            <Link href="/#products" className="btn-secondary text-base px-8 py-4">Explore Products</Link>
          </motion.div>

          {/* Stats */}
          <motion.div variants={stagger} className="grid grid-cols-3 gap-6 md:gap-12 pt-10 border-t border-gray-200/60 dark:border-gray-800">
            {stats.map((s, i) => (
              <motion.div key={i} variants={scaleIn} whileHover={{ scale: 1.08 }} className="text-center group cursor-default">
                <motion.div
                  className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors"
                  whileHover={{ rotate: 10 }}
                >
                  <s.icon className="w-6 h-6 text-primary" />
                </motion.div>
                <div className="number-counter text-3xl md:text-4xl">
                  <AnimatedCounter end={s.num} suffix={s.suffix} />
                </div>
                <div className="text-gray-500 dark:text-gray-400 text-sm mt-1">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── TICKER ───────────────────────────────────────── */}
      <div className="py-4 bg-primary overflow-hidden">
        <div className="flex whitespace-nowrap marquee-track">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="inline-flex items-center gap-3 px-6 text-white/90 text-sm font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ── HOW IT WORKS ─────────────────────────────────── */}
      <section className="section-padding bg-gray-50 dark:bg-dark-bg/50 relative overflow-hidden">
        <div className="orb orb-blue w-96 h-96 -right-48 top-0 opacity-20" />
        <motion.div className="container-max relative z-10" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.div variants={fade} className="text-center mb-14">
            <span className="tag-pill mb-4 inline-block">Simple Process</span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">How It Works</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">From application to disbursement - fully automated in 4 simple steps.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

            {process.map((p, i) => (
              <motion.div
                key={i} variants={fade}
                whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(0,87,255,0.15)' }}
                className="relative p-6 rounded-2xl glass glow-ring text-center shimmer-card"
              >
                <motion.div
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/30"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <span className="text-white font-black text-lg">{p.step}</span>
                </motion.div>
                <h3 className="font-bold mb-2">{p.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{p.desc}</p>
                {i < process.length - 1 && (
                  <ChevronRight className="hidden md:block absolute -right-3 top-10 w-6 h-6 text-primary/40 z-10" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── PRODUCTS ─────────────────────────────────────── */}
      <section id="products" className="section-padding relative overflow-hidden">
        <div className="orb orb-cyan w-96 h-96 -left-48 top-1/2 opacity-20" />
        <motion.div className="container-max relative z-10" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.div variants={fade} className="text-center mb-14">
            <span className="tag-pill mb-4 inline-block">Our Products</span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Complete Lending Suite</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">A complete suite of lending technology products built for modern financial institutions.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.map((p, i) => (
              <motion.div
                key={i} variants={i % 2 === 0 ? fadeLeft : fadeRight}
                whileHover={{ y: -8 }}
                className="gradient-card shimmer-card group cursor-pointer"
              >
                <div className="gradient-card-inner">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <p.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-5 text-sm leading-relaxed">{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span key={tag} className="tag-pill">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────── */}
      <section className="section-padding bg-gray-50 dark:bg-dark-bg/50 relative overflow-hidden">
        <div className="orb orb-indigo w-80 h-80 right-0 bottom-0 opacity-20" />
        <motion.div className="container-max relative z-10" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.div variants={fade} className="text-center mb-14">
            <span className="tag-pill mb-4 inline-block">Platform Capabilities</span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Everything You Need</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Everything you need to run a modern, compliant, and scalable lending operation.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={i} variants={fade}
                whileHover={{ y: -10, boxShadow: '0 20px 60px rgba(0,87,255,0.15)' }}
                className="p-6 rounded-2xl glass glow-ring shimmer-card group"
              >
                <motion.div
                  className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
                  whileHover={{ rotate: -8, scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <f.icon className="w-6 h-6 text-primary" />
                </motion.div>
                <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">{f.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── SOLUTIONS ────────────────────────────────────── */}
      <section id="solutions" className="section-padding relative overflow-hidden">
        <div className="orb orb-blue w-96 h-96 -right-32 top-0 opacity-15" />
        <motion.div className="container-max relative z-10" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.div variants={fade} className="text-center mb-14">
            <span className="tag-pill mb-4 inline-block">Solutions</span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Built for Every Lender</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Tailored solutions for every type of financial institution.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {solutions.map((s, i) => (
              <motion.div
                key={i} variants={fade}
                whileHover={{ x: 6, boxShadow: '0 10px 40px rgba(0,87,255,0.12)' }}
                className="p-7 rounded-2xl glass glow-ring flex gap-4 group"
              >
                <motion.div
                  className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:scale-110 transition-all duration-300"
                  whileHover={{ rotate: 10 }}
                >
                  <CheckCircle className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                </motion.div>
                <div>
                  <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{s.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────── */}
      <section className="section-padding bg-gray-50 dark:bg-dark-bg/50 relative overflow-hidden">
        <div className="orb orb-cyan w-80 h-80 left-0 top-0 opacity-20" />
        <motion.div className="container-max relative z-10" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.div variants={fade} className="text-center mb-14">
            <span className="tag-pill mb-4 inline-block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">What Our Clients Say</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i} variants={scaleIn}
                whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(0,87,255,0.15)' }}
                className="p-7 rounded-2xl glass glow-ring shimmer-card relative overflow-hidden"
              >
                {/* Quote mark */}
                <div className="absolute top-4 right-5 text-6xl font-black text-primary/10 leading-none select-none">&ldquo;</div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <motion.div key={j} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: j * 0.08 }} viewport={{ once: true }}>
                      <Star className="w-4 h-4 fill-primary text-primary" />
                    </motion.div>
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 italic mb-5 text-sm leading-relaxed">&quot;{t.quote}&quot;</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold">
                    {t.author[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{t.author}</div>
                    <div className="text-xs text-gray-400">{t.org}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="section-padding relative overflow-hidden">
        <div className="orb orb-blue  w-96 h-96 -top-32 -left-32 opacity-30" />
        <div className="orb orb-cyan  w-80 h-80 -bottom-20 -right-20 opacity-20" />
        <motion.div
          className="container-max relative z-10"
          variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
        >
          <motion.div
            variants={scaleIn}
            className="text-center glass glow-ring rounded-3xl p-12 md:p-16 relative overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 rounded-3xl"
              animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div variants={fade} className="relative z-10">
              <span className="tag-pill mb-6 inline-block">Get Started Today</span>
              <h2 className="text-4xl md:text-5xl font-black mb-4">Ready to Transform Your Lending?</h2>
              <p className="text-xl text-gray-500 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
                Join leading financial institutions using RRYO to reduce approval time from days to minutes.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <Link href="/contact" className="btn-primary flex items-center gap-2 text-base px-8 py-4">
                  Schedule a Demo <ArrowRight size={18} />
                </Link>
                <Link href="/about" className="btn-secondary text-base px-8 py-4">Learn More</Link>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
