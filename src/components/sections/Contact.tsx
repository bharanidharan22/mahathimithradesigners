'use client';

import { motion } from 'framer-motion';
import { MessageCircle, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-pad bg-[#0B0B0D]">
      <div className="container-luxury">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="section-label">Get in Touch</p>
            <h2 className="text-display text-4xl md:text-5xl lg:text-6xl text-white mb-8">
              Begin Your<br />
              <em className="gold-text not-italic">Journey</em>
            </h2>

            <p className="text-[#A8A8A8] font-sans text-base leading-relaxed mb-12 max-w-md">
              Share your design vision with us. Whether it&apos;s a bridal masterpiece or a boutique order — we are here to bring your ideas to life.
            </p>

            <div className="flex flex-col gap-6">
              <a
                href="https://wa.me/917845088080"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-[#16181D] flex items-center justify-center group-hover:bg-[#D4AF37] transition-colors duration-300">
                  <MessageCircle size={20} className="text-[#D4AF37] group-hover:text-[#0B0B0D] transition-colors duration-300" />
                </div>
                <div>
                  <p className="text-xs font-sans text-[#5C5C5C] tracking-wide uppercase mb-0.5">Phone / WhatsApp</p>
                  <p className="text-sm font-sans text-white">+91 78450 88080</p>
                </div>
              </a>

              <a
                href="mailto:mahathimithraarts@gmail.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-[#16181D] flex items-center justify-center group-hover:bg-[#D4AF37] transition-colors duration-300">
                  <Phone size={20} className="text-[#D4AF37] group-hover:text-[#0B0B0D] transition-colors duration-300" />
                </div>
                <div>
                  <p className="text-xs font-sans text-[#5C5C5C] tracking-wide uppercase mb-0.5">Email</p>
                  <p className="text-sm font-sans text-white">mahathimithraarts@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#16181D] flex items-center justify-center">
                  <MapPin size={20} className="text-[#D4AF37]" />
                </div>
                <div>
                  <p className="text-xs font-sans text-[#5C5C5C] tracking-wide uppercase mb-0.5">Address / Location</p>
                  <p className="text-sm font-sans text-white">Perunthotam, Mayiladuthurai, Tamil Nadu</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#16181D] rounded-[20px] p-8 md:p-10"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const name    = formData.get('name');
                const message = formData.get('message');
                const waUrl   = `https://wa.me/917845088080?text=${encodeURIComponent(
                  `Hi Mahathi Mithra Arts, I am ${name}. ${message}`
                )}`;
                window.open(waUrl, '_blank');
              }}
              className="flex flex-col gap-5"
            >
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-xs font-sans text-[#5C5C5C] tracking-wide uppercase">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="e.g. Priya Sundaram"
                  className="w-full bg-[#0B0B0D] text-white font-sans text-sm rounded-[12px] px-5 py-4 border border-white/[0.08] focus:border-[#D4AF37] outline-none transition-colors placeholder:text-[#3C3C3C]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="text-xs font-sans text-[#5C5C5C] tracking-wide uppercase">
                  Phone / WhatsApp
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#0B0B0D] text-white font-sans text-sm rounded-[12px] px-5 py-4 border border-white/[0.08] focus:border-[#D4AF37] outline-none transition-colors placeholder:text-[#3C3C3C]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-sans text-[#5C5C5C] tracking-wide uppercase">
                  Your Requirements
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Describe your design, occasion, fabric, and any reference images..."
                  className="w-full bg-[#0B0B0D] text-white font-sans text-sm rounded-[12px] px-5 py-4 border border-white/[0.08] focus:border-[#D4AF37] outline-none transition-colors placeholder:text-[#3C3C3C] resize-none"
                />
              </div>

              <button type="submit" className="btn-primary w-full mt-2 py-4 text-base">
                Send via WhatsApp
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
