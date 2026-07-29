'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Clock, Calendar } from 'lucide-react';
import { blogPosts } from '@/data/siteData';

export default function BlogPreview() {
  // Assuming blogPosts is an array and we only want the first 3
  const posts = Array.isArray(blogPosts) ? blogPosts.slice(0, 3) : [];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const }
    }
  };

  return (
    <section id="blog" className="py-24 bg-[#1E2432]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-4 bg-gradient-to-r from-[#D4AF37] via-[#C9A84C] to-[#E8D48B] text-transparent bg-clip-text"
          >
            From Our Blog
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#B8BCC8] text-lg"
          >
            Tips, trends, and embroidery inspiration
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {posts.map((post, index) => (
            <motion.article 
              key={post.id || index}
              variants={cardVariants}
              className="bg-[#252B3B] rounded-2xl overflow-hidden border border-[rgba(201,168,76,0.1)] group hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_0_15px_rgba(201,168,76,0.2)] hover:border-[rgba(201,168,76,0.3)]"
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <Image
                  src={post.image || "/images/placeholder-blog.jpg"}
                  alt={post.title || "Blog post image"}
                  width={600}
                  height={340}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-4 left-4">
                  <span className="bg-gradient-to-r from-[#D4AF37] to-[#C9A84C] text-[#0D1117] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                    {post.category || "Inspiration"}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-heading text-white mb-3 leading-snug group-hover:text-[#D4AF37] transition-colors relative inline-block">
                  {post.title}
                  <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-[#C9A84C] transition-all duration-300 group-hover:w-full"></span>
                </h3>
                
                <p className="text-[#B8BCC8] text-sm mb-6 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-xs text-[#6B7280] border-t border-[rgba(201,168,76,0.1)] pt-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date || "Oct 15, 2024"}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    <span>{post.readTime || "5 min read"}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="/blog"
            className="inline-block border-2 border-[#C9A84C] text-[#D4AF37] px-8 py-3 rounded-full font-medium hover:bg-[#C9A84C] hover:text-[#0D1117] transition-colors duration-300"
          >
            View All Articles
          </a>
        </motion.div>
      </div>
    </section>
  );
}
