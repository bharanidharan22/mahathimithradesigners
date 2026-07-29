'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sundaram',
    location: 'Mayiladuthurai, Tamil Nadu',
    rating: 5,
    text: 'My bridal blouse was absolutely stunning. Every stitch was perfect — the Zardosi work looked like jewellery on fabric. I received so many compliments on my wedding day.',
  },
  {
    id: 2,
    name: 'Kavitha Rajan',
    location: 'Coimbatore',
    rating: 5,
    text: 'Ordered custom machine embroidery for my daughter\'s silk saree. The peacock motif was intricate and the delivery was ahead of schedule. Exceptional quality.',
  },
  {
    id: 3,
    name: 'Meena Krishnamurthy',
    location: 'Madurai',
    rating: 5,
    text: 'From a simple sketch, they created the most beautiful Aari work on my lehenga blouse. The team is professional, responsive, and incredibly talented.',
  },
  {
    id: 4,
    name: 'Saranya Pillai',
    location: 'Trichy',
    rating: 5,
    text: 'The bulk boutique order for my store came out better than expected. Consistent quality across all 50 pieces. Will order again without hesitation.',
  },
  {
    id: 5,
    name: 'Deepika Nair',
    location: 'Bangalore',
    rating: 5,
    text: 'I was amazed at how they translated my inspiration image into real Aari embroidery. Premium quality that justified every rupee spent.',
  },
];

const VISIBLE = 1; // cards visible at a time on mobile

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const prev = useCallback(() => {
    setDir(-1);
    setIndex(i => (i - 1 + testimonials.length) % testimonials.length);
  }, []);

  const next = useCallback(() => {
    setDir(1);
    setIndex(i => (i + 1) % testimonials.length);
  }, []);

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 80 : -80 }),
    center: { opacity: 1, x: 0 },
    exit:  (d: number) => ({ opacity: 0, x: d > 0 ? -80 : 80 }),
  };

  const t = testimonials[index];

  return (
    <section id="testimonials" className="section-pad bg-[#0B0B0D]">
      <div className="container-luxury">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <p className="section-label">Testimonials</p>
            <h2 className="text-display text-4xl md:text-5xl lg:text-6xl text-white">
              What Clients<br />
              <em className="gold-text not-italic">Say</em>
            </h2>
          </div>
          {/* Arrow controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-[#A8A8A8] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-300"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-[#A8A8A8] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-300"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Card carousel */}
        <div className="relative overflow-hidden min-h-[280px] md:min-h-[260px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={t.id}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#16181D] rounded-[20px] p-8 md:p-12"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-lg md:text-2xl font-serif font-medium text-white leading-relaxed mb-8 max-w-3xl">
                &ldquo;{t.text}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] font-serif font-bold text-sm select-none">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-sans font-semibold text-white">{t.name}</p>
                  <p className="text-xs font-sans text-[#5C5C5C]">{t.location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot indicators */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDir(i > index ? 1 : -1); setIndex(i); }}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === index ? 'w-8 h-1.5 bg-[#D4AF37]' : 'w-1.5 h-1.5 bg-white/20'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
