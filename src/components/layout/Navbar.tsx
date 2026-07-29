'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Services',   href: '#services' },
  { label: 'Gallery',    href: '#gallery' },
  { label: 'Process',    href: '#process' },
  { label: 'Reviews',    href: '#testimonials' },
  { label: 'Contact',    href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [open, setOpen]           = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0B0B0D]/90 backdrop-blur-xl border-b border-white/[0.06]'
            : 'bg-transparent'
        }`}
      >
        <div className="container-luxury">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Logo */}
            <Link
              href="/"
              className="flex flex-col leading-none select-none"
              onClick={closeMenu}
              aria-label="Mahathi Mithra Arts home"
            >
              <span
                className="text-base md:text-lg font-serif font-bold tracking-[0.08em] text-white uppercase"
              >
                Mahathi Mithra
              </span>
              <span className="text-[10px] tracking-[0.22em] uppercase font-sans text-[#D4AF37]">
                Arts &amp; Crafts
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
              {links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  className="text-[13px] font-sans font-medium text-[#A8A8A8] hover:text-white transition-colors duration-300 tracking-wide"
                >
                  {label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <a
              href="https://wa.me/917845088080"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex btn-primary text-sm py-2.5 px-6"
            >
              Book Now
            </a>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setOpen(o => !o)}
              className="md:hidden flex items-center justify-center w-10 h-10 text-white"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-[#0B0B0D] pt-24 pb-12 px-8"
          >
            <nav className="flex flex-col gap-8 flex-1" aria-label="Mobile">
              {links.map(({ label, href }, i) => (
                <motion.a
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="text-3xl font-serif font-semibold text-white hover:text-[#D4AF37] transition-colors"
                >
                  {label}
                </motion.a>
              ))}
            </nav>

            <motion.a
              href="https://wa.me/917845088080"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.3 }}
              className="btn-primary w-full text-center py-4 text-base"
            >
              Book a Consultation
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
