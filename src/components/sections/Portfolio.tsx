'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import Image from 'next/image';

const stats = [
  { label: 'Designs Created', value: 500, suffix: '+' },
  { label: 'Happy Customers', value: 1000, suffix: '+' },
  { label: 'Years Experience', value: 10, suffix: '+' },
  { label: 'Cities Served', value: 50, suffix: '+' },
];

const beforeAfterPairs = [
  { id: 1, before: '/images/gallery/gallery-1.jpg', after: '/images/gallery/gallery-2.jpg', title: 'Bridal Blouse' },
  { id: 2, before: '/images/gallery/gallery-3.jpg', after: '/images/gallery/gallery-4.jpg', title: 'Aari Work' },
  { id: 3, before: '/images/gallery/gallery-5.jpg', after: '/images/gallery/gallery-6.jpg', title: 'Machine Embroidery' },
];

const featuredWorks = [
  { id: 1, image: '/images/gallery/gallery-7.jpg', title: 'Royal Wedding Collection', category: 'Bridal' },
  { id: 2, image: '/images/gallery/gallery-8.jpg', title: 'Traditional Motif', category: 'Aari Work' },
  { id: 3, image: '/images/gallery/gallery-9.jpg', title: 'Peacock Design', category: 'Machine Embroidery' },
  { id: 4, image: '/images/gallery/gallery-10.jpg', title: 'Custom Saree Fall', category: 'Saree' },
];

const Counter = ({ end, suffix }: { end: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number;
      const duration = 2000;
      
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      
      window.requestAnimationFrame(step);
    }
  }, [isInView, end]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-heading font-bold text-[#D4AF37] mb-2 drop-shadow-md">
      {count}{suffix}
    </div>
  );
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-[#1E2432] relative overflow-hidden">
      {/* Pattern background overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#C9A84C_1px,transparent_1px)] [background-size:20px_20px]" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-[#C9A84C] to-[#D4AF37] mb-4">
            Our Portfolio
          </h2>
          <p className="text-[#B8BCC8] text-lg max-w-2xl mx-auto">
            See the artistry in every stitch
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#252B3B]/80 backdrop-blur-md border border-[rgba(201,168,76,0.3)] rounded-2xl p-8 mb-24 shadow-2xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center">
                <Counter end={stat.value} suffix={stat.suffix} />
                <div className="text-[#FFFFFF] text-sm md:text-base font-medium tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Before/After Showcase */}
        <div className="mb-24">
          <motion.h3 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-heading text-[#FFFFFF] mb-10 text-center md:text-left border-l-4 border-[#C9A84C] pl-4"
          >
            Transformation Showcase
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {beforeAfterPairs.map((pair, index) => (
              <motion.div
                key={pair.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-[#0D1117] rounded-xl overflow-hidden border border-[rgba(201,168,76,0.3)] group"
              >
                <div className="flex relative h-64 w-full">
                  <div className="w-1/2 relative h-full border-r border-[rgba(201,168,76,0.5)]">
                    <Image src={pair.before} alt={`${pair.title} Before`} fill className="object-cover" />
                    <div className="absolute top-2 left-2 bg-[#1E2432]/80 text-[#B8BCC8] text-xs px-2 py-1 rounded backdrop-blur-sm uppercase tracking-wider font-semibold">
                      Before
                    </div>
                  </div>
                  <div className="w-1/2 relative h-full">
                    <Image src={pair.after} alt={`${pair.title} After`} fill className="object-cover" />
                    <div className="absolute top-2 right-2 bg-[#D4AF37]/90 text-[#0D1117] text-xs px-2 py-1 rounded backdrop-blur-sm uppercase tracking-wider font-semibold">
                      After
                    </div>
                  </div>
                </div>
                <div className="p-4 text-center">
                  <h4 className="text-[#FFFFFF] font-heading text-lg">{pair.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Featured Works Grid */}
        <div>
          <motion.h3 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-heading text-[#FFFFFF] mb-10 text-center md:text-left border-l-4 border-[#C9A84C] pl-4"
          >
            Featured Masterpieces
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {featuredWorks.map((work, index) => (
              <motion.div
                key={work.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative h-80 rounded-xl overflow-hidden group cursor-pointer"
              >
                <Image 
                  src={work.image} 
                  alt={work.title} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="inline-block px-3 py-1 bg-[rgba(201,168,76,0.2)] border border-[#C9A84C] text-[#E8D48B] text-xs font-semibold uppercase tracking-wider rounded-full mb-3">
                      {work.category}
                    </span>
                    <h4 className="text-2xl font-heading text-[#FFFFFF] mb-2">{work.title}</h4>
                    <p className="text-[#B8BCC8] text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      Exquisite detailing and premium craftsmanship that brings this design to life.
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
