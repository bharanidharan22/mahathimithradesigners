'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

// ─── GALLERY DATA ─────────────────────────────────────────────────────────────
// To add / remove / reorder images: edit this array only.
// Use uploaded local images (place files in /public/images/gallery/).
// External URLs from Unsplash are used as placeholders until real images are provided.

const GALLERY_ITEMS = [
  {
    id: 'g1',
    src: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=85',
    alt: 'Royal Bridal Aari Blouse',
    category: 'Bridal',
    aspect: 'tall',   // tall | wide | square
  },
  {
    id: 'g2',
    src: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=85',
    alt: 'Peacock Machine Embroidery',
    category: 'Peacock',
    aspect: 'square',
  },
  {
    id: 'g3',
    src: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=85',
    alt: 'Silk Saree Border Work',
    category: 'Border',
    aspect: 'tall',
  },
  {
    id: 'g4',
    src: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=85',
    alt: 'Floral Pattern Sleeve',
    category: 'Floral',
    aspect: 'square',
  },
  {
    id: 'g5',
    src: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=85',
    alt: 'Zardosi Neckline',
    category: 'Bridal',
    aspect: 'wide',
  },
  {
    id: 'g6',
    src: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85',
    alt: 'Traditional Motif Saree',
    category: 'Traditional',
    aspect: 'tall',
  },
  {
    id: 'g7',
    src: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=85',
    alt: 'Wedding Collection Design',
    category: 'Bridal',
    aspect: 'square',
  },
  {
    id: 'g8',
    src: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=85',
    alt: 'Gold Thread Logo Work',
    category: 'Logo',
    aspect: 'square',
  },
  {
    id: 'g9',
    src: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=800&q=85',
    alt: 'Bulk Boutique Order',
    category: 'Boutique',
    aspect: 'tall',
  },
  {
    id: 'g10',
    src: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=85',
    alt: 'Geometric Aari Pattern',
    category: 'Aari',
    aspect: 'square',
  },
  {
    id: 'g11',
    src: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=85',
    alt: 'Pastel Floral Blouse',
    category: 'Floral',
    aspect: 'wide',
  },
  {
    id: 'g12',
    src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85',
    alt: 'Bridal Full Work Detail',
    category: 'Bridal',
    aspect: 'tall',
  },
];

const FILTERS = ['All', 'Bridal', 'Floral', 'Traditional', 'Aari', 'Logo'];

const aspectMap: Record<string, string> = {
  tall:   'aspect-[3/4]',
  wide:   'aspect-[4/3]',
  square: 'aspect-square',
};

export default function DesignGallery() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(i => i.category === active);

  return (
    <section id="gallery" className="section-pad bg-[#16181D]">
      <div className="container-luxury">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <p className="section-label">Our Work</p>
            <h2 className="text-display text-4xl md:text-5xl lg:text-6xl text-white">
              Design<br />
              <em className="gold-text not-italic">Gallery</em>
            </h2>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setActive(f)}
                aria-pressed={active === f}
                className={`px-5 py-2 rounded-full text-[13px] font-sans font-medium transition-all duration-300 ${
                  active === f
                    ? 'bg-[#D4AF37] text-[#0B0B0D]'
                    : 'bg-transparent text-[#A8A8A8] border border-white/10 hover:border-[#D4AF37]/40 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry */}
        <motion.div layout className="masonry-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="masonry-item group relative overflow-hidden rounded-[20px] cursor-pointer img-overlay-group"
              >
                <div className={`relative w-full ${aspectMap[item.aspect] ?? 'aspect-square'} bg-[#16181D]`}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                    quality={85}
                  />
                  {/* Overlay */}
                  <div className="img-overlay" aria-hidden="true" />
                  {/* Caption */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 ease-out z-10">
                    <p className="text-xs font-sans font-medium text-[#D4AF37] tracking-wide uppercase mb-1">
                      {item.category}
                    </p>
                    <p className="text-sm font-sans text-white font-medium leading-snug">
                      {item.alt}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="https://wa.me/917845088080?text=Hi%20Mahathi%20Mithra%20Arts%2C%20I%20would%20like%20to%20enquire%20about%20custom%20embroidery."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost inline-flex"
          >
            Enquire for Custom Work
          </a>
        </div>

      </div>
    </section>
  );
}
