'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const TAGLINE = 'Bringing Your Fabric to Life with Premium Machine Embroidery & Designer Aari Works';

const stats = [
  { value: '500+', label: 'Designs Created' },
  { value: '1200+', label: 'Happy Clients' },
  { value: '12',    label: 'Years of Mastery' },
];

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.6;
    }
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden"
      aria-label="Hero"
    >
      {/* Background: real embroidery image with luxury dark overlay */}
      <div className="absolute inset-0">
        {/* Base embroidery photo */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        />
        {/* Dark vignette overlay — keeps text legible while showing embroidery */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0D]/80 via-[#0B0B0D]/60 to-[#0B0B0D]" />
        {/* Subtle gold tint at top-center */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70vw] h-[50vh] bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.1)_0%,transparent_70%)] pointer-events-none" />
      </div>

      {/* Main content — centered vertically */}
      <div className="relative z-10 flex flex-col flex-1 items-center justify-center text-center container-luxury pt-28 pb-16">

        {/* Eyebrow label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="section-label mb-6"
          aria-label="Category"
        >
          Premium Embroidery Studio
        </motion.p>

        {/* Tamil name — ultra-thin, spaced */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-[11px] md:text-xs tracking-[0.28em] font-sans text-[#A8A8A8] uppercase mb-4"
        >
          மஹதி மித்ரா ஆர்ட்ஸ் &amp; கிராஃப்ட்ஸ்
        </motion.p>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-display text-5xl md:text-7xl lg:text-8xl xl:text-[96px] text-white max-w-5xl"
        >
          Mahathi{' '}
          <em className="gold-text not-italic">Mithra</em>
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="divider divider-center"
          style={{ transformOrigin: 'center' }}
          aria-hidden="true"
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl text-base md:text-lg font-sans text-[#A8A8A8] leading-relaxed mb-12"
        >
          {TAGLINE}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-sm sm:max-w-none"
        >
          <a href="#gallery" className="btn-primary w-full sm:w-auto">
            Explore Gallery
          </a>
          <a
            href="https://wa.me/917845088080"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost w-full sm:w-auto"
          >
            WhatsApp Us
          </a>
        </motion.div>

      </div>

      {/* Stats ribbon at bottom */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.9 }}
        className="relative z-10 border-t border-white/[0.07] bg-[#16181D]/50 backdrop-blur-md"
      >
        <div className="container-luxury">
          <div className="grid grid-cols-3 divide-x divide-white/[0.07] py-6 md:py-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col items-center gap-1 px-4">
                <span className="text-xl md:text-3xl font-serif font-bold gold-text">
                  {value}
                </span>
                <span className="text-[10px] md:text-xs text-[#A8A8A8] tracking-wide font-sans text-center">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
