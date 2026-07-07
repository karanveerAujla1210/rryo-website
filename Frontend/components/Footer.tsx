'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const footerLinks = [
  {
    title: 'Products',
    links: [
      { label: 'Loan Origination (LOS)', href: '/#products' },
      { label: 'Loan Management (LMS)', href: '/#products' },
      { label: 'Collections Platform',  href: '/#products' },
      { label: 'Customer Portal',       href: '/#products' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'For Banks',         href: '/#solutions' },
      { label: 'For NBFCs',         href: '/#solutions' },
      { label: 'For FinTechs',      href: '/#solutions' },
      { label: 'For Microfinance',  href: '/#solutions' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers',  href: '#' },
      { label: 'Blog',     href: '#' },
      { label: 'Contact',  href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy',   href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy',    href: '#' },
      { label: 'Security',         href: '#' },
    ],
  },
];

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const fade    = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-dark-bg/50 relative overflow-hidden">
      {/* Subtle orb */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="container-max px-4 pt-14 pb-6 relative z-10">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12"
          variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
        >
          {/* Brand */}
          <motion.div variants={fade} className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <motion.div whileHover={{ scale: 1.05 }}>
                <Image src="/logo.png" alt="RRYO Technologies" width={110} height={36} className="h-9 w-auto object-contain" />
              </motion.div>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
              AI-powered lending platform for Banks, NBFCs and FinTechs. Approve loans in under 5 minutes.
            </p>
            <div className="flex gap-2">
              {['in', 'tw', 'gh'].map((s) => (
                <motion.a key={s} href="#" whileHover={{ scale: 1.15, y: -2 }}
                  className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-xs font-bold hover:bg-primary hover:text-white transition-colors">
                  {s}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {footerLinks.map((col) => (
            <motion.div key={col.title} variants={fade}>
              <h4 className="font-semibold text-sm mb-4 text-secondary dark:text-white">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}
                      className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors animated-underline inline-flex items-center gap-1 group">
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact row */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 py-8 border-t border-gray-200 dark:border-gray-800 mb-6"
          variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
        >
          <motion.div variants={fade} className="flex gap-3 items-start">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-4 h-4 text-primary" />
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              A-17/D, 3rd Floor, Naraina Industrial Area Phase 2,<br />
              New Delhi - 110028<br />
              <span className="text-xs">Near: Shadipur (Blue Line), Naraina Vihar (Pink Line)</span>
            </p>
          </motion.div>
          <motion.div variants={fade} className="flex gap-3 items-start">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Mail className="w-4 h-4 text-primary" />
            </div>
            <a href="mailto:info@rryo.com" className="text-sm text-primary hover:text-accent transition-colors animated-underline">
              info@rryo.com
            </a>
          </motion.div>
          <motion.div variants={fade} className="flex gap-3 items-start">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Phone className="w-4 h-4 text-primary" />
            </div>
            <a href="tel:+917827610061" className="text-sm text-primary hover:text-accent transition-colors animated-underline">
              +91-7827610061
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-center text-xs text-gray-400 border-t border-gray-200 dark:border-gray-800 pt-5 flex flex-col md:flex-row items-center justify-between gap-2"
        >
          <span>&copy; {new Date().getFullYear()} RRYO Technologies Pvt. Ltd. All rights reserved.</span>
          <span className="text-primary font-medium">Technology. Solutions. Future.</span>
        </motion.div>
      </div>
    </footer>
  );
}
