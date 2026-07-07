'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Users, TrendingUp, Shield, Zap, Target, Award, Globe } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AnimatedCounter from '../../components/AnimatedCounter';

const fade   = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
const scaleIn = { hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1, transition: { duration: 0.6 } } };
const fadeLeft  = { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7 } } };
const fadeRight = { hidden: { opacity: 0, x:  40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7 } } };

const values = [
  { icon: Zap,       title: 'Speed',       desc: 'Loan approval in under 5 minutes through intelligent automation.' },
  { icon: Shield,    title: 'Security',    desc: 'Bank-grade security, OWASP compliance, and encrypted data.' },
  { icon: TrendingUp,title: 'Innovation',  desc: 'Cutting-edge AI and ML for smarter credit decisions.' },
  { icon: Users,     title: 'Trust',       desc: 'Transparent, reliable, and auditable platform for all stakeholders.' },
  { icon: Target,    title: 'Precision',   desc: 'Accurate risk models that reduce NPAs and improve portfolio quality.' },
  { icon: Globe,     title: 'Scalability', desc: 'Cloud-native architecture that scales with your business growth.' },
];

const stats = [
  { num: 15,   suffix: '+',  label: 'Financial Institutions' },
  { num: 10,   suffix: 'M+', label: 'Loans Originated' },
  { num: 99,   suffix: '.9%',label: 'Platform Uptime' },
  { num: 4,    suffix: 'm',  label: 'Avg Approval Time' },
];

const milestones = [
  { year: '2020', event: 'RRYO Technologies founded with a vision to digitize lending in India.', color: 'from-blue-500 to-cyan-500' },
  { year: '2021', event: 'Launched LOS v1.0 - first client onboarded within 3 months.', color: 'from-indigo-500 to-blue-500' },
  { year: '2022', event: 'Crossed 1 million loans processed; launched Digital KYC module.', color: 'from-cyan-500 to-teal-500' },
  { year: '2023', event: 'AI underwriting engine deployed; NPA reduction of 40% for clients.', color: 'from-violet-500 to-indigo-500' },
  { year: '2024', event: 'Expanded to 15+ institutions; launched Collections Platform and LMS v3.', color: 'from-blue-600 to-cyan-400' },
];

const team = [
  { name: 'Founder & CEO',          role: 'Visionary leader driving RRYO mission to transform lending.' },
  { name: 'Chief Technology Officer',role: 'Architect of RRYO AI-first, cloud-native platform.' },
  { name: 'Chief Product Officer',   role: 'Designing intuitive lending experiences for institutions and borrowers.' },
];

const whyPoints = [
  'Purpose-built for Indian lending regulations and workflows',
  'AI models trained on millions of real loan data points',
  'White-label ready - deploy under your own brand',
  'Dedicated implementation and support team',
  'Continuous product updates with zero downtime',
  'Transparent pricing with no hidden costs',
];

export default function About() {
  return (
    <main className="min-h-screen bg-white dark:bg-dark-bg overflow-x-hidden">
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="section-padding pt-32 relative overflow-hidden grid-bg">
        <div className="orb orb-blue w-[500px] h-[500px] -top-32 -right-32 opacity-40" />
        <div className="orb orb-cyan w-80 h-80 bottom-0 left-0 opacity-20" style={{ animationDelay: '4s' }} />

        <motion.div className="container-max relative z-10" variants={stagger} initial="hidden" animate="show">
          <motion.span variants={fade} className="tag-pill mb-6 inline-block">About RRYO Technologies</motion.span>
          <motion.h1 variants={fade} className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            Technology.<br />Solutions.<br /><span className="gradient-text">Future.</span>
          </motion.h1>
          <motion.p variants={fade} className="text-xl text-gray-500 dark:text-gray-300 max-w-2xl mb-8 leading-relaxed">
            RRYO Technologies is on a mission to make lending instant, intelligent, and inclusive. We build AI-powered infrastructure that helps financial institutions approve loans in under 5 minutes.
          </motion.p>
          <motion.div variants={fade} className="flex gap-4 flex-wrap">
            <Link href="/contact" className="btn-primary flex items-center gap-2">
              Get in Touch <ArrowRight size={18} />
            </Link>
            <Link href="/#products" className="btn-secondary">Our Products</Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ── MISSION & VISION ─────────────────────────────── */}
      <section className="section-padding bg-gray-50 dark:bg-dark-bg/50 relative overflow-hidden">
        <motion.div className="container-max grid md:grid-cols-2 gap-8 relative z-10" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.div variants={fadeLeft} whileHover={{ y: -6 }} className="p-8 rounded-2xl glass glow-ring shimmer-card relative overflow-hidden group">
            <motion.div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-5 shadow-lg shadow-primary/30">
              <span className="text-2xl">🎯</span>
            </div>
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Help financial institutions approve customer loans within 5 minutes through AI-powered automation, intelligent decisioning, and seamless digital experiences.
            </p>
          </motion.div>

          <motion.div variants={fadeRight} whileHover={{ y: -6 }} className="p-8 rounded-2xl glass glow-ring shimmer-card relative overflow-hidden group">
            <motion.div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-5 shadow-lg shadow-accent/30">
              <span className="text-2xl">🚀</span>
            </div>
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Build the most trusted lending platform - enabling financial inclusion through technology, transparency, and innovation across every segment of lending.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* ── STATS ────────────────────────────────────────── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-[#0040CC] to-accent" />
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{ background: 'linear-gradient(135deg, #0057FF, #00D4FF, #0057FF)', backgroundSize: '300%' }}
        />
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div key={i}
            className="absolute w-2 h-2 rounded-full bg-white/30"
            style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 30}%` }}
            animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
        <motion.div className="container-max grid md:grid-cols-4 gap-8 text-white relative z-10" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
          {stats.map((s, i) => (
            <motion.div key={i} variants={scaleIn} whileHover={{ scale: 1.08 }} className="text-center">
              <div className="text-5xl font-black mb-2 tabular-nums">
                <AnimatedCounter end={s.num} suffix={s.suffix} />
              </div>
              <div className="text-white/80 text-sm font-medium">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── VALUES ───────────────────────────────────────── */}
      <section className="section-padding relative overflow-hidden">
        <div className="orb orb-indigo w-80 h-80 -left-32 top-0 opacity-20" />
        <motion.div className="container-max relative z-10" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.div variants={fade} className="text-center mb-14">
            <span className="tag-pill mb-4 inline-block">What We Stand For</span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Our Core Values</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div key={i} variants={fade} whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(0,87,255,0.15)' }}
                className="p-6 rounded-2xl glass glow-ring shimmer-card group">
                <motion.div
                  className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300"
                  whileHover={{ rotate: -8 }}
                >
                  <v.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </motion.div>
                <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">{v.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── JOURNEY / TIMELINE ───────────────────────────── */}
      <section className="section-padding bg-gray-50 dark:bg-dark-bg/50 relative overflow-hidden">
        <div className="orb orb-blue w-80 h-80 -right-32 bottom-0 opacity-20" />
        <motion.div className="container-max relative z-10" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.div variants={fade} className="text-center mb-14">
            <span className="tag-pill mb-4 inline-block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Our Journey</h2>
          </motion.div>
          <div className="max-w-2xl mx-auto relative">
            {/* Vertical line */}
            <div className="absolute left-[72px] top-4 bottom-4 w-px bg-gradient-to-b from-primary/60 via-accent/40 to-transparent hidden sm:block" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <motion.div key={i} variants={fadeLeft} className="flex gap-6 items-start group">
                  <div className="flex-shrink-0 text-right w-14">
                    <span className="font-black text-primary text-sm">{m.year}</span>
                  </div>
                  <motion.div
                    className={`flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br ${m.color} flex items-center justify-center shadow-lg z-10`}
                    whileHover={{ scale: 1.3 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </motion.div>
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="flex-1 p-4 rounded-xl glass glow-ring group-hover:shadow-lg transition-all"
                  >
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{m.event}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── LEADERSHIP ───────────────────────────────────── */}
      <section className="section-padding relative overflow-hidden">
        <div className="orb orb-cyan w-80 h-80 left-0 top-0 opacity-15" />
        <motion.div className="container-max relative z-10" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.div variants={fade} className="text-center mb-14">
            <span className="tag-pill mb-4 inline-block">The Team</span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Leadership Team</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((t, i) => (
              <motion.div key={i} variants={scaleIn} whileHover={{ y: -10 }}
                className="p-8 rounded-2xl glass glow-ring shimmer-card text-center group">
                <motion.div
                  className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-5 shadow-xl shadow-primary/30"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Award className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{t.name}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{t.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── WHY RRYO ─────────────────────────────────────── */}
      <section className="section-padding bg-gray-50 dark:bg-dark-bg/50 relative overflow-hidden">
        <motion.div className="container-max relative z-10" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.div variants={fade} className="text-center mb-14">
            <span className="tag-pill mb-4 inline-block">Why Us</span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Why Choose RRYO?</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {whyPoints.map((point, i) => (
              <motion.div key={i} variants={fade} whileHover={{ x: 6 }}
                className="flex gap-3 items-start p-5 rounded-xl glass glow-ring group">
                <motion.div whileHover={{ scale: 1.2, rotate: 10 }} className="flex-shrink-0 mt-0.5">
                  <CheckCircle className="w-5 h-5 text-primary" />
                </motion.div>
                <span className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-primary transition-colors">{point}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="section-padding relative overflow-hidden">
        <div className="orb orb-blue w-96 h-96 -top-32 -left-32 opacity-25" />
        <div className="orb orb-cyan w-80 h-80 -bottom-20 -right-20 opacity-20" />
        <motion.div className="container-max relative z-10" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <motion.div variants={scaleIn} className="text-center glass glow-ring rounded-3xl p-12 md:p-16 relative overflow-hidden">
            <motion.div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 rounded-3xl"
              animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 4, repeat: Infinity }} />
            <div className="relative z-10">
              <motion.h2 variants={fade} className="text-4xl md:text-5xl font-black mb-4">Join Us in Transforming Lending</motion.h2>
              <motion.p variants={fade} className="text-xl text-gray-500 dark:text-gray-300 mb-10">
                Experience the future of lending with RRYO Technologies.
              </motion.p>
              <Link href="/contact">
                <motion.div variants={fade} whileHover={{ scale: 1.05 }} className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
                  Schedule a Demo <ArrowRight size={18} />
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
