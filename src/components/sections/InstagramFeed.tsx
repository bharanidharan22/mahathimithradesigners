'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/mahathi_mithra_artscrafts/';

// Replace src values with actual Instagram post images when available
const posts = [
  { id: 1, src: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=85', alt: 'Bridal Aari blouse' },
  { id: 2, src: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=85', alt: 'Peacock embroidery detail' },
  { id: 3, src: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=85', alt: 'Silk saree border work' },
  { id: 4, src: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=85', alt: 'Floral machine work' },
  { id: 5, src: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=600&q=85', alt: 'Wedding collection' },
  { id: 6, src: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=85', alt: 'Heavy Zardosi work' },
];

export default function InstagramFeed() {
  return (
    <section id="instagram" className="section-pad bg-[#0B0B0D]">
      <div className="container-luxury">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <p className="section-label">@mahathi_mithra_artscrafts</p>
            <h2 className="text-display text-4xl md:text-5xl lg:text-6xl text-white">
              Follow the<br />
              <em className="gold-text not-italic">Journey</em>
            </h2>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary self-start md:self-auto inline-flex items-center gap-2"
          >
            Follow on Instagram
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* 6-square grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {posts.map((post, i) => (
            <motion.a
              key={post.id}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-square rounded-[20px] overflow-hidden bg-[#16181D] block"
              aria-label={post.alt}
            >
              <Image
                src={post.src}
                alt={post.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              {/* Dark overlay on hover */}
              <div className="absolute inset-0 bg-[#0B0B0D]/0 group-hover:bg-[#0B0B0D]/40 transition-all duration-400 flex items-center justify-center">
                <ArrowUpRight
                  size={28}
                  className="text-white opacity-0 group-hover:opacity-100 transition-all duration-300 scale-50 group-hover:scale-100"
                />
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
