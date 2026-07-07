'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, Phone, MapPin, ArrowRight, CheckCircle, ChevronDown } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const fade   = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } };
const scaleIn = { hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1, transition: { duration: 0.6 } } };
const fadeLeft  = { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7 } } };
const fadeRight = { hidden: { opacity: 0, x:  40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7 } } };

const faqs = [
  { q: 'How quickly can we go live?', a: 'Most clients go live within 4-6 weeks with our dedicated implementation team.' },
  { q: 'Do you offer a free trial or demo?', a: 'Yes - we offer a live product demo and a 14-day sandbox environment for evaluation.' },
  { q: 'Is the platform white-label ready?', a: 'Absolutely. RRYO can be deployed under your brand with custom domain and UI.' },
  { q: 'What integrations do you support?', a: 'We integrate with all major credit bureaus, payment gateways, core banking systems, and government APIs (Aadhaar, PAN, GST).' },
  { q: 'What support do you provide?', a: 'Dedicated account manager, 24/7 technical support via email, phone, and live chat.' },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div variants={fade} className="rounded-2xl glass glow-ring overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left group"
      >
        <span className="font-semibold text-sm group-hover:text-primary transition-colors">{q}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown className="w-5 h-5 text-primary flex-shrink-0" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="px-6 pb-6 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', type: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = (field: string) =>
    `px-4 py-3 rounded-xl bg-white/50 dark:bg-white/5 border transition-all duration-300 focus:outline-none w-full text-sm ${
      focused === field
        ? 'border-primary shadow-[0_0_0_3px_rgba(0,87,255,0.15)]'
        : 'border-gray-200 dark:border-gray-700 hover:border-primary/50'
    }`;

  return (
    <main className="min-h-screen bg-white dark:bg-dark-bg overflow-x-hidden">
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="section-padding pt-32 relative overflow-hidden grid-bg">
        <div className="orb orb-blue w-[400px] h-[400px] -top-20 -right-20 opacity-40" />
        <div className="orb orb-cyan w-80 h-80 bottom-0 -left-20 opacity-20" style={{ animationDelay: '3s' }} />

        <motion.div className="container-max text-center relative z-10" variants={stagger} initial="hidden" animate="show">
          <motion.span variants={fade} className="tag-pill mb-6 inline-block">Get in Touch</motion.span>
          <motion.h1 variants={fade} className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            Let&apos;s <span className="gradient-text">Talk Lending</span>
          </motion.h1>
          <motion.p variants={fade} className="text-xl text-gray-500 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Whether you are exploring RRYO for the first time or ready to go live - our team is here to help.
          </motion.p>
        </motion.div>
      </section>

      {/* ── CONTACT SECTION ──────────────────────────────── */}
      <section className="section-padding relative overflow-hidden">
        <div className="orb orb-indigo w-80 h-80 -left-32 top-1/2 opacity-15" />
        <motion.div className="container-max grid md:grid-cols-3 gap-12 relative z-10" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>

          {/* Info panel */}
          <motion.div variants={fadeLeft} className="space-y-6">
            <h3 className="font-bold text-xl mb-6">Contact Information</h3>

            {[
              { icon: Mail,  label: 'Email',  value: 'info@rryo.com', href: 'mailto:info@rryo.com' },
              { icon: Phone, label: 'Phone',  value: '+91-7827610061', href: 'tel:+917827610061' },
            ].map((c, i) => (
              <motion.a key={i} href={c.href} whileHover={{ x: 6 }}
                className="flex gap-4 items-start p-4 rounded-xl glass glow-ring group">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                  <c.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">{c.label}</div>
                  <div className="font-medium text-sm group-hover:text-primary transition-colors">{c.value}</div>
                </div>
              </motion.a>
            ))}

            <motion.div whileHover={{ x: 6 }} className="flex gap-4 items-start p-4 rounded-xl glass glow-ring">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-xs text-gray-400 mb-0.5">Office</div>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  A-17/D, 3rd Floor,<br />
                  Naraina Industrial Area Phase 2,<br />
                  New Delhi - 110028<br />
                  <span className="text-xs text-gray-400">Near: Shadipur (Blue Line), Naraina Vihar (Pink Line)</span>
                </p>
              </div>
            </motion.div>

            {/* Demo card */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-2xl relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #0057FF, #00D4FF)' }}
            >
              <motion.div className="absolute inset-0 opacity-30"
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{ background: 'linear-gradient(135deg, #0057FF, #00D4FF, #0057FF)', backgroundSize: '300%' }}
              />
              <div className="relative z-10 text-white">
                <h4 className="font-bold mb-2">Book a Live Demo</h4>
                <p className="text-sm text-white/80 mb-3">30-minute walkthrough tailored to your use case.</p>
                <div className="text-sm font-medium">Mon-Fri, 10 AM - 6 PM IST</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div variants={fadeRight} className="md:col-span-2">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="p-12 rounded-2xl glass glow-ring text-center h-full flex flex-col items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary/30"
                  >
                    <CheckCircle className="w-10 h-10 text-white" />
                  </motion.div>
                  <motion.h3 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                    className="text-2xl font-bold mb-2">Message Sent!</motion.h3>
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                    className="text-gray-500 dark:text-gray-400 mb-6">Our team will get back to you within 24 hours.</motion.p>
                  <button onClick={() => setSubmitted(false)} className="btn-secondary text-sm">Send Another</button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="space-y-5 p-8 rounded-2xl glass glow-ring shimmer-card"
                >
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1.5 block">Your Name *</label>
                      <input type="text" required placeholder="John Doe" value={formData.name}
                        onFocus={() => setFocused('name')} onBlur={() => setFocused('')}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={inputClass('name')} />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1.5 block">Work Email *</label>
                      <input type="email" required placeholder="you@company.com" value={formData.email}
                        onFocus={() => setFocused('email')} onBlur={() => setFocused('')}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={inputClass('email')} />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1.5 block">Phone Number</label>
                      <input type="tel" placeholder="+91 98765 43210" value={formData.phone}
                        onFocus={() => setFocused('phone')} onBlur={() => setFocused('')}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={inputClass('phone')} />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1.5 block">Company Name</label>
                      <input type="text" placeholder="Your Company" value={formData.company}
                        onFocus={() => setFocused('company')} onBlur={() => setFocused('')}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className={inputClass('company')} />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 mb-1.5 block">Institution Type</label>
                    <select value={formData.type}
                      onFocus={() => setFocused('type')} onBlur={() => setFocused('')}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className={inputClass('type')}>
                      <option value="">Select type...</option>
                      <option>Bank</option>
                      <option>NBFC</option>
                      <option>FinTech</option>
                      <option>Microfinance Institution</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 mb-1.5 block">Message</label>
                    <textarea placeholder="Tell us about your requirements..." rows={4} value={formData.message}
                      onFocus={() => setFocused('message')} onBlur={() => setFocused('')}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={inputClass('message')} />
                  </div>
                  <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="btn-primary w-full flex items-center justify-center gap-2 py-4">
                    Send Message <Send size={18} />
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section className="section-padding bg-gray-50 dark:bg-dark-bg/50 relative overflow-hidden">
        <div className="orb orb-cyan w-80 h-80 -right-32 top-0 opacity-20" />
        <motion.div className="container-max relative z-10" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
          <motion.div variants={fade} className="text-center mb-14">
            <span className="tag-pill mb-4 inline-block">FAQ</span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Frequently Asked Questions</h2>
          </motion.div>
          <div className="max-w-2xl mx-auto space-y-3">
            {faqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
          </div>
        </motion.div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="section-padding relative overflow-hidden">
        <div className="orb orb-blue w-96 h-96 -top-32 -left-32 opacity-25" />
        <motion.div className="container-max relative z-10" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <motion.div variants={scaleIn} className="text-center glass glow-ring rounded-3xl p-12 md:p-16 relative overflow-hidden">
            <motion.div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 rounded-3xl"
              animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 4, repeat: Infinity }} />
            <div className="relative z-10">
              <motion.h2 variants={fade} className="text-4xl md:text-5xl font-black mb-4">Ready to Get Started?</motion.h2>
              <motion.p variants={fade} className="text-gray-500 dark:text-gray-300 mb-10 text-lg">
                Join RRYO and transform your lending operations today.
              </motion.p>
              <Link href="/contact">
                <motion.div variants={fade} whileHover={{ scale: 1.05 }} className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
                  Schedule Your Demo <ArrowRight size={18} />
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
