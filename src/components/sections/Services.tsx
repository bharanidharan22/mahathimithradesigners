'use client';

import { motion } from 'framer-motion';

const services = [
  {
    id: 1,
    index: '01',
    title: 'Machine Embroidery',
    description: 'High-precision digital machine embroidery on sarees, blouses, and fabrics with intricate thread detailing.',
  },
  {
    id: 2,
    index: '02',
    title: 'Designer Aari Work',
    description: 'Traditional Aari needle work elevated with contemporary motifs — peacocks, florals, and geometric patterns.',
  },
  {
    id: 3,
    index: '03',
    title: 'Bridal Collections',
    description: 'Bespoke bridal blouse embroidery with heavy Zardosi, stone work, and couture-level hand finishing.',
  },
  {
    id: 4,
    index: '04',
    title: 'Custom Blouse Design',
    description: 'Your vision brought to fabric — from pencil sketch to final stitch, fully customised for your occasion.',
  },
  {
    id: 5,
    index: '05',
    title: 'Logo & Name Embroidery',
    description: 'Corporate logos, brand names, and personalised monograms rendered in premium thread or metallic floss.',
  },
  {
    id: 6,
    index: '06',
    title: 'Bulk & Boutique Orders',
    description: 'Reliable bulk production for boutiques, wedding orders, and uniform embroidery at consistent quality.',
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Services() {
  return (
    <section id="services" className="section-pad bg-[#0B0B0D]">
      <div className="container-luxury">

        {/* Header */}
        <div className="mb-16 md:mb-20">
          <p className="section-label">What We Do</p>
          <h2 className="text-display text-4xl md:text-5xl lg:text-6xl text-white max-w-xl">
            Crafted for<br />
            <em className="gold-text not-italic">Perfection</em>
          </h2>
        </div>

        {/* 6-card grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] rounded-[20px] overflow-hidden"
        >
          {services.map((svc) => (
            <motion.div
              key={svc.id}
              variants={item}
              className="group relative bg-[#0B0B0D] hover:bg-[#16181D] p-8 md:p-10 transition-colors duration-500 flex flex-col gap-6"
            >
              {/* Index */}
              <span className="text-[11px] font-sans font-semibold tracking-[0.18em] text-[#5C5C5C]">
                {svc.index}
              </span>

              {/* Gold dot accent */}
              <div className="w-2 h-2 rounded-full bg-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Title */}
              <h3 className="text-heading text-xl md:text-2xl text-white group-hover:text-[#E8D48B] transition-colors duration-300">
                {svc.title}
              </h3>

              {/* Description */}
              <p className="text-sm md:text-base font-sans text-[#A8A8A8] leading-relaxed flex-1">
                {svc.description}
              </p>

              {/* Hover underline */}
              <div className="h-px w-0 group-hover:w-full bg-[#D4AF37] transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
