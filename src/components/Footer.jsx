import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { LinkedinIcon, TwitterIcon, GithubIcon, InstagramIcon } from './SocialIcons';

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Careers', to: '/careers' },
      { label: 'Portfolio', to: '/portfolio' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Custom Software', to: '/services#custom-software-development' },
      { label: 'Web Development', to: '/services#web-development' },
      { label: 'AI Solutions', to: '/services#ai-solutions' },
      { label: 'Cloud Solutions', to: '/services#cloud-solutions' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Fintech', to: '/solutions' },
      { label: 'Healthcare', to: '/solutions' },
      { label: 'Retail & E-commerce', to: '/solutions' },
      { label: 'B2B SaaS', to: '/solutions' },
    ],
  },
];

const socials = [
  { icon: LinkedinIcon, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: TwitterIcon, href: 'https://twitter.com', label: 'Twitter / X' },
  { icon: GithubIcon, href: 'https://github.com', label: 'GitHub' },
  { icon: InstagramIcon, href: 'https://instagram.com', label: 'Instagram' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-ink-950 via-ink-900 to-slate-950 text-slate-300">
      <div className="absolute inset-0 bg-grid-dark opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="relative container-px mx-auto max-w-7xl py-16">
        <div className="mb-12 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-accent/80">Ready to transform lending?</p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Let’s build your next digital lending experience.</h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:bg-primary-600"
            >
              Schedule a call
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <img
                src="/Logo.png"
                alt="RRYO logo"
                className="h-9 w-9 rounded-xl object-cover"
              />
              <span className="font-display text-lg font-semibold text-white">RRYO<span className="text-accent">.</span></span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Powering digital lending with intelligent technology for banks, NBFCs, fintechs, and modern lending teams.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/80">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="text-sm text-slate-400 transition-colors hover:text-accent">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 pt-10 sm:grid-cols-3">
          <div className="flex items-start gap-3 text-sm text-slate-400">
            <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
            <span>
              A -17/D, 3rd floor, Naraina industrial area, Phase - 2, New Delhi -110028
            </span>
          </div>
          <div className="flex items-start gap-3 text-sm text-slate-400">
            <Mail size={18} className="mt-0.5 shrink-0 text-accent" />
            <div className="flex flex-col">
              <a href="mailto:info@loanontip.com" className="hover:text-accent">info@loanontip.com</a>
              <a href="mailto:hello@rryo.in" className="hover:text-accent">hello@rryo.in</a>
            </div>
          </div>
          <div className="flex items-start gap-3 text-sm text-slate-400">
            <Phone size={18} className="mt-0.5 shrink-0 text-accent" />
            <a href="tel:+917827610061" className="hover:text-accent">+91-7827610061</a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} RRYO Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6 text-xs text-slate-500">
            <Link to="/contact" className="inline-flex items-center gap-1 hover:text-accent">
              Privacy Policy
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-1 hover:text-accent">
              Terms of Service
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-1 text-accent hover:text-accent-300">
              Get in touch <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
