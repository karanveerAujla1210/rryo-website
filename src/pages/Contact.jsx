import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail, Phone, MapPin, Clock, Send, CheckCircle2,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { LinkedinIcon, TwitterIcon, GithubIcon, InstagramIcon } from '../components/SocialIcons';

const socials = [
  { icon: LinkedinIcon, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: TwitterIcon, href: 'https://twitter.com', label: 'Twitter / X' },
  { icon: GithubIcon, href: 'https://github.com', label: 'GitHub' },
  { icon: InstagramIcon, href: 'https://instagram.com', label: 'Instagram' },
];

const budgets = ['Under $10k', '$10k \u2013 $50k', '$50k \u2013 $150k', '$150k+'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', budget: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Please enter a valid email.';
    if (!form.message.trim()) nextErrors.message = 'Please tell us a bit about your project.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us about your project."
        description="Share a few details below and a member of our team will respond within two business days with next steps."
      />

      <section className="relative pb-24 sm:pb-28">
        <div className="container-px mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="rounded-3xl border border-ink-900/8 bg-white p-8 shadow-card dark:border-white/10 dark:bg-surface-darkCard sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex min-h-[360px] flex-col items-center justify-center text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-accent/10 dark:text-accent">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-ink-900 dark:text-white">Message sent</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-400 dark:text-slate-400">
                    Thanks, {form.name.split(' ')[0]}. We've received your project details and will reply at{' '}
                    {form.email} within two business days.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', company: '', budget: '', message: '' });
                    }}
                    className="mt-8 rounded-full border border-ink-900/15 px-6 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:border-primary/50 hover:text-primary dark:border-white/20 dark:text-white dark:hover:text-accent"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="text-sm font-medium text-ink-900 dark:text-white">
                        Full name
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={form.name}
                        onChange={update('name')}
                        placeholder="Ananya Rao"
                        className="mt-2 w-full rounded-xl border border-ink-900/15 bg-transparent px-4 py-3 text-sm text-ink-900 outline-none transition-colors focus:border-primary dark:border-white/15 dark:text-white dark:focus:border-accent"
                      />
                      {errors.name && <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="text-sm font-medium text-ink-900 dark:text-white">
                        Email address
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={update('email')}
                        placeholder="you@company.com"
                        className="mt-2 w-full rounded-xl border border-ink-900/15 bg-transparent px-4 py-3 text-sm text-ink-900 outline-none transition-colors focus:border-primary dark:border-white/15 dark:text-white dark:focus:border-accent"
                      />
                      {errors.email && <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="text-sm font-medium text-ink-900 dark:text-white">
                      Company <span className="text-ink-400 dark:text-slate-500">(optional)</span>
                    </label>
                    <input
                      id="company"
                      type="text"
                      value={form.company}
                      onChange={update('company')}
                      placeholder="Company name"
                      className="mt-2 w-full rounded-xl border border-ink-900/15 bg-transparent px-4 py-3 text-sm text-ink-900 outline-none transition-colors focus:border-primary dark:border-white/15 dark:text-white dark:focus:border-accent"
                    />
                  </div>

                  <div>
                    <span className="text-sm font-medium text-ink-900 dark:text-white">Estimated budget</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {budgets.map((b) => (
                        <button
                          type="button"
                          key={b}
                          onClick={() => setForm((f) => ({ ...f, budget: b }))}
                          className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                            form.budget === b
                              ? 'bg-primary text-white'
                              : 'border border-ink-900/15 text-ink-600 hover:border-primary/40 dark:border-white/15 dark:text-slate-300'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="text-sm font-medium text-ink-900 dark:text-white">
                      Project details
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={update('message')}
                      placeholder="What are you looking to build, and what timeline are you working with?"
                      className="mt-2 w-full resize-none rounded-xl border border-ink-900/15 bg-transparent px-4 py-3 text-sm text-ink-900 outline-none transition-colors focus:border-primary dark:border-white/15 dark:text-white dark:focus:border-accent"
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-red-500">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:bg-primary-600 sm:w-auto"
                  >
                    Send message
                    <Send size={15} className="transition-transform group-hover:translate-x-0.5" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-ink-900/8 bg-white p-8 shadow-card dark:border-white/10 dark:bg-surface-darkCard">
                <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-white">Company details</h3>
                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-primary dark:text-accent" />
                    <span className="text-sm leading-relaxed text-ink-600 dark:text-slate-300">
                      A -17/D, 3rd floor, Naraina industrial area, Phase - 2, New Delhi -110028
                      <br />
                      Near Metro: Shadipur (Blue Line), Naraina Vihar (Pink Line)
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail size={18} className="mt-0.5 shrink-0 text-primary dark:text-accent" />
                    <div className="flex flex-col text-sm text-ink-600 dark:text-slate-300">
                      <a href="mailto:info@loanontip.com" className="hover:text-primary dark:hover:text-accent">
                        info@loanontip.com
                      </a>
                      <a href="mailto:hello@rryo.in" className="hover:text-primary dark:hover:text-accent">
                        hello@rryo.in
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone size={18} className="mt-0.5 shrink-0 text-primary dark:text-accent" />
                    <a href="tel:+917827610061" className="text-sm text-ink-600 hover:text-primary dark:text-slate-300 dark:hover:text-accent">
                      +91-7827610061
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={18} className="mt-0.5 shrink-0 text-primary dark:text-accent" />
                    <span className="text-sm leading-relaxed text-ink-600 dark:text-slate-300">
                      Mon \u2013 Fri, 9:30 AM \u2013 6:30 PM IST
                    </span>
                  </div>
                </div>
                <div className="mt-7 flex gap-3 border-t border-ink-900/10 pt-6 dark:border-white/10">
                  {socials.map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/10 text-ink-600 transition-colors hover:border-primary/50 hover:text-primary dark:border-white/15 dark:text-slate-300 dark:hover:text-accent"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-ink-900/8 shadow-card dark:border-white/10">
                <iframe
                  title="RRYO Technologies location — Naraina Industrial Area, Phase 2, New Delhi"
                  className="h-full w-full grayscale-[20%]"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=A-17%2FD%2C+3rd+floor%2C+Naraina+Industrial+Area%2C+Phase+2%2C+New+Delhi+110028&output=embed"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
