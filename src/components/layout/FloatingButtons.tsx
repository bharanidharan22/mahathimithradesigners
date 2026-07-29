'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Phone, ArrowUp } from 'lucide-react';

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const btnBase =
    'w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 active:scale-90';

  return (
    <div className="fixed bottom-6 right-4 md:right-6 z-40 flex flex-col items-center gap-3">

      {/* WhatsApp */}
      <motion.a
        href="https://wa.me/917845088080"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 300, damping: 20 }}
        className={`${btnBase} bg-[#25D366] hover:bg-[#20bc5c] text-white`}
      >
        <MessageCircle size={22} />
      </motion.a>

      {/* Call */}
      <motion.a
        href="tel:+917845088080"
        aria-label="Call us"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.35, type: 'spring', stiffness: 300, damping: 20 }}
        className={`${btnBase} bg-[#D4AF37] hover:bg-[#E8D48B] text-[#0B0B0D]`}
      >
        <Phone size={20} />
      </motion.a>

      {/* Scroll to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            key="scroll-top"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`${btnBase} bg-[#16181D] border border-white/10 hover:border-[#D4AF37] text-[#A8A8A8] hover:text-[#D4AF37]`}
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
