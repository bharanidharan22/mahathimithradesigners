'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Play } from 'lucide-react';

export default function VideoGallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [toastMessage, setToastMessage] = useState('');

  const filters = ['All', 'Bridal', 'Machine', 'Aari', 'Tutorial'];

  const videos = [
    {
      id: 1,
      title: 'Bridal Zardosi Process',
      category: 'Bridal',
      thumbnail: '/images/gallery/1.jpg',
      duration: '2:30'
    },
    {
      id: 2,
      title: 'Machine Embroidery Demo',
      category: 'Machine',
      thumbnail: '/images/gallery/2.jpg',
      duration: '1:45'
    },
    {
      id: 3,
      title: 'Aari Work Technique',
      category: 'Aari',
      thumbnail: '/images/gallery/3.jpg',
      duration: '3:15'
    },
    {
      id: 4,
      title: 'Peacock Design Creation',
      category: 'Tutorial',
      thumbnail: '/images/gallery/4.jpg',
      duration: '4:20'
    },
    {
      id: 5,
      title: 'Logo Embroidery Process',
      category: 'Machine',
      thumbnail: '/images/gallery/5.jpg',
      duration: '1:10'
    },
    {
      id: 6,
      title: 'Thread Color Selection',
      category: 'Tutorial',
      thumbnail: '/images/gallery/6.jpg',
      duration: '2:05'
    }
  ];

  const filteredVideos = activeFilter === 'All' 
    ? videos 
    : videos.filter(v => v.category === activeFilter);

  const handlePlayClick = () => {
    setToastMessage('Video coming soon!');
    setTimeout(() => setToastMessage(''), 3000);
  };

  return (
    <section id="videos" className="py-24 bg-[#1E2432] relative">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-10 left-1/2 z-50 bg-[#252B3B] border border-[#C9A84C] text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2"
          >
            <Play className="h-4 w-4 text-[#D4AF37] fill-current" />
            <span className="font-medium text-sm">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-4 bg-gradient-to-r from-[#D4AF37] via-[#C9A84C] to-[#E8D48B] text-transparent bg-clip-text"
          >
            Watch Our Work
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#B8BCC8] text-lg"
          >
            See our embroidery machines in action
          </motion.p>
        </div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#C9A84C] text-[#0D1117] shadow-[0_0_15px_rgba(201,168,76,0.3)]'
                  : 'bg-[#252B3B] text-[#B8BCC8] hover:text-white border border-[rgba(201,168,76,0.1)] hover:border-[rgba(201,168,76,0.3)]'
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Video Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence>
            {filteredVideos.map((video) => (
              <motion.div
                key={video.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer"
                onClick={handlePlayClick}
              >
                <div className="relative aspect-video rounded-xl overflow-hidden bg-[#252B3B] mb-4 border border-[rgba(201,168,76,0.1)] group-hover:border-[rgba(201,168,76,0.4)] transition-colors">
                  {/* We use a colored placeholder if the image doesn't exist */}
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    width={600}
                    height={338}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                    onError={(e) => {
                      // Fallback for missing images
                      const target = e.target as HTMLImageElement;
                      target.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22600%22%20height%3D%22338%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20338%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3Cstyle%20type%3D%22text%2Fcss%22%3E%23holder_18e1d51a61a%20text%20%7B%20fill%3A%236B7280%3Bfont-weight%3Abold%3Bfont-family%3AArial%2C%20Helvetica%2C%20Open%20Sans%2C%20sans-serif%2C%20monospace%3Bfont-size%3A30pt%20%7D%20%3C%2Fstyle%3E%3C%2Fdefs%3E%3Cg%20id%3D%22holder_18e1d51a61a%22%3E%3Crect%20width%3D%22600%22%20height%3D%22338%22%20fill%3D%22%23252B3B%22%3E%3C%2Frect%3E%3Cg%3E%3Ctext%20x%3D%22220%22%20y%3D%22180%22%3EImage%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E';
                    }}
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-transparent to-transparent opacity-60"></div>
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C9A84C] flex items-center justify-center shadow-[0_0_20px_rgba(201,168,76,0.4)] group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(201,168,76,0.6)] transition-all duration-300">
                      <Play className="h-6 w-6 text-[#0D1117] fill-current ml-1" />
                    </div>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute bottom-3 right-3 bg-[#0D1117]/80 backdrop-blur-sm text-white text-xs font-medium px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                
                <h3 className="text-white font-heading text-lg group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                  {video.title}
                </h3>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
