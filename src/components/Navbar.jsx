import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Moon, Sun, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 shadow-card/40' : 'py-4'
      }`}
    >
      <div className="container-px mx-auto max-w-7xl">
        <div
          className={`glass flex items-center justify-between rounded-[2rem] px-4 py-2.5 transition-all duration-300 backdrop-blur-xl sm:px-5 ${
            scrolled ? 'bg-white/85 dark:bg-surface-darkCard/85' : 'bg-white/70 dark:bg-surface-darkCard/70'
          }`}
        >
          <NavLink to="/" className="flex items-center gap-2.5" aria-label="RRYO Technologies home">
            <img
              src="/Logo.png"
              alt="RRYO logo"
              className="h-9 w-9 rounded-xl object-cover"
            />
            <span className="font-display text-lg font-semibold tracking-tight text-ink-900 dark:text-white">
              RRYO<span className="text-primary dark:text-accent">.</span>
            </span>
          </NavLink>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-primary dark:text-accent'
                      : 'text-ink-600 hover:text-ink-900 dark:text-slate-300 dark:hover:text-white'
                  } hover:bg-primary/10 dark:hover:bg-accent/10`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/10 text-ink-600 transition-colors hover:border-primary/50 hover:text-primary dark:border-white/15 dark:text-slate-300 dark:hover:text-accent"
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <Link
              to="/contact"
              className="hidden items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:bg-primary-600 sm:inline-flex"
            >
              Start a project <ArrowUpRight size={15} />
            </Link>
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/10 text-ink-900 dark:border-white/15 dark:text-white lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="container-px mx-auto max-w-7xl overflow-hidden lg:hidden"
          >
            <div className="glass mt-2 rounded-2xl p-4 shadow-card">
              <nav className="flex flex-col gap-1" aria-label="Mobile">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-primary/10 text-primary dark:text-accent'
                          : 'text-ink-600 hover:bg-ink-900/5 dark:text-slate-300 dark:hover:bg-white/5'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <NavLink
                  to="/contact"
                  className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white"
                >
                  Start a project <ArrowUpRight size={15} />
                </NavLink>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
