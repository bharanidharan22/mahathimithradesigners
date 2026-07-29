'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Consultation',
    desc: 'Share your vision, fabric, occasion, and reference images with us via WhatsApp or our form.',
  },
  {
    num: '02',
    title: 'Design Sketch',
    desc: 'Our designers create a detailed sketch or digital mock-up for your approval before stitching begins.',
  },
  {
    num: '03',
    title: 'Expert Crafting',
    desc: 'Your design is executed with precision — machine or hand Aari — with quality checks at every stage.',
  },
  {
    num: '04',
    title: 'Delivery',
    desc: 'Finished pieces are carefully packaged and delivered to your door or available for in-store pickup.',
  },
];

export default function WorkProcess() {
  return (
    <section id="process" className="section-pad bg-[#16181D]">
      <div className="container-luxury">

        {/* Header */}
        <div className="mb-16">
          <p className="section-label">How It Works</p>
          <h2 className="text-display text-4xl md:text-5xl lg:text-6xl text-white">
            From Idea to<br />
            <em className="gold-text not-italic">Masterpiece</em>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.05] rounded-[20px] overflow-hidden">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-[#16181D] hover:bg-[#1E2027] p-8 md:p-10 transition-colors duration-400 flex flex-col gap-6"
            >
              <span className="text-4xl md:text-5xl font-serif font-bold gold-text select-none">
                {step.num}
              </span>
              <div>
                <h3 className="text-lg md:text-xl font-serif font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm font-sans text-[#A8A8A8] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col sm:flex-row gap-4">
          <a
            href="https://wa.me/917845088080"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Start Your Order
          </a>
          <a href="#contact" className="btn-ghost">
            Learn More
          </a>
        </div>

      </div>
    </section>
  );
}
