'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'How do I place a custom embroidery order?',
    a: 'Simply message us on WhatsApp with your fabric, occasion, and any reference images. Our team will respond within a few hours to discuss your requirements and provide a quote.',
  },
  {
    q: 'What is the typical turnaround time?',
    a: 'Turnaround depends on complexity. Simple machine embroidery takes 3–5 days, designer Aari work 7–12 days, and bridal/heavy work 15–25 days. Rush orders can be accommodated.',
  },
  {
    q: 'Do you work on fabrics I provide?',
    a: 'Yes, we can embroider on fabrics you supply — silk, georgette, net, cotton, and most blouse fabrics. Please ensure the fabric is pre-washed and ironed before sending.',
  },
  {
    q: 'What are your pricing options?',
    a: 'Pricing starts from ₹800 for simple name embroidery and goes up to ₹25,000+ for heavy bridal work. We offer transparent, itemised quotes with no hidden charges.',
  },
  {
    q: 'Can I see a design mock-up before you begin?',
    a: 'Absolutely. For custom orders, we provide a digital sketch or sample for your approval before commencing. Changes can be made at this stage at no extra cost.',
  },
  {
    q: 'Do you accept bulk and boutique orders?',
    a: 'Yes. We have a dedicated bulk production team for boutiques, wedding parties, corporate uniforms, and large orders. Special pricing applies for 20+ pieces.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="section-pad bg-[#16181D]">
      <div className="container-luxury">

        {/* Header */}
        <div className="mb-14">
          <p className="section-label">FAQ</p>
          <h2 className="text-display text-4xl md:text-5xl lg:text-6xl text-white">
            Common<br />
            <em className="gold-text not-italic">Questions</em>
          </h2>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-white/[0.07]">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 py-6 md:py-7 text-left group"
                >
                  <span className={`text-base md:text-lg font-sans font-medium transition-colors duration-300 ${
                    isOpen ? 'text-[#D4AF37]' : 'text-white group-hover:text-[#D4AF37]'
                  }`}>
                    {faq.q}
                  </span>
                  <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center border transition-all duration-300 ${
                    isOpen
                      ? 'bg-[#D4AF37] border-[#D4AF37] text-[#0B0B0D]'
                      : 'bg-transparent border-white/20 text-[#A8A8A8] group-hover:border-[#D4AF37] group-hover:text-[#D4AF37]'
                  }`}>
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 text-[#A8A8A8] font-sans text-sm md:text-base leading-relaxed max-w-3xl">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom link */}
        <div className="mt-12">
          <p className="text-sm font-sans text-[#A8A8A8]">
            Have more questions?{' '}
            <a
              href="https://wa.me/917845088080"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4AF37] underline underline-offset-4 hover:no-underline transition-all"
            >
              Chat with us on WhatsApp
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
