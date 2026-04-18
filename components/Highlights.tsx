'use client';

import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useState } from 'react';
import { highlights } from '../data/highlights';
import Image from 'next/image';

export function Highlights() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
    },
  };

  const getEmbedUrl = (url: string) => {
    if (url.includes('youtube.com/watch?v=')) {
      const id = url.split('v=')[1];
      const ampersandPosition = id.indexOf('&');
      if (ampersandPosition !== -1) {
        return `https://www.youtube.com/embed/${id.substring(0, ampersandPosition)}`;
      }
      return `https://www.youtube.com/embed/${id}`;
    }
    return url;
  };

  return (
    <div className="relative">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '100px 100px' }} />
      </div>

      <div className="relative z-10">
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
            <span className="text-secondary text-[10px] font-black uppercase tracking-[0.4em]">Visual Archive</span>
          </div>
          <h2 className="text-6xl md:text-9xl font-black mb-6 tracking-tighter uppercase text-white leading-none">
            HIGHLIGHT <span className="text-secondary">REELS</span>
          </h2>
          <p className="text-white/40 text-lg uppercase tracking-[0.2em] max-w-2xl mx-auto">
            Witness the greatest moments in basketball history.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.id}
              className="relative rounded-[2.5rem] overflow-hidden cursor-pointer group bg-white/[0.02] border border-white/5 hover:border-secondary/40 transition-all duration-500"
              variants={itemVariants}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setSelectedVideo(highlight.videoUrl)}
            >
              {/* Video Thumbnail Container */}
              <div className="aspect-video relative overflow-hidden">
                <Image
                  src={highlight.thumbnail}
                  alt={highlight.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <motion.div
                    className="w-20 h-20 rounded-full flex items-center justify-center backdrop-blur-md bg-white/10 border border-white/20 group-hover:bg-secondary group-hover:border-secondary transition-all duration-500"
                    animate={{ scale: hoveredIndex === index ? 1.1 : 1 }}
                  >
                    <svg
                      className="w-8 h-8 ml-1 text-white group-hover:text-black transition-colors"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </motion.div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-6 left-6 z-20">
                  <span className="px-4 py-1.5 text-[10px] font-black rounded-full uppercase tracking-widest bg-secondary text-black shadow-2xl">
                    {highlight.category}
                  </span>
                </div>
              </div>

              {/* Content Info */}
              <div className="p-8 md:p-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-px bg-secondary/30" />
                  <span className="text-secondary text-[10px] font-black uppercase tracking-[0.3em]">Official Footage</span>
                </div>
                <h3 className="text-2xl font-black mb-4 text-white group-hover:text-secondary transition-colors uppercase tracking-tight leading-tight">
                  {highlight.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed font-medium group-hover:text-white/60 transition-colors">
                  {highlight.description}
                </p>
              </div>

              {/* Shine Sweep Effect */}
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/5 opacity-0 group-hover:animate-[shine_1.5s_ease-in-out] pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Video Modal Player */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              className="relative w-full max-w-6xl aspect-video rounded-[2rem] overflow-hidden shadow-[0_0_100px_rgba(var(--secondary-rgb),0.2)] border border-white/10"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center bg-black/50 text-white hover:bg-secondary hover:text-black transition-all border border-white/10 group/close"
                onClick={() => setSelectedVideo(null)}
                aria-label="Close video"
              >
                <svg 
                  className="w-6 h-6 transition-transform duration-300 group-hover/close:rotate-90" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <iframe
                src={`${getEmbedUrl(selectedVideo)}?autoplay=1&rel=0&modestbranding=1`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}