'use client';

import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useState } from 'react';
import { gallery } from '../data/gallery';
import Image from 'next/image';

interface LightboxModalProps {
  image: typeof gallery[0] | null;
  onClose: () => void;
}

function LightboxModal({ image, onClose }: LightboxModalProps) {
  if (!image) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="absolute inset-0 bg-black/98 backdrop-blur-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        <motion.div
          className="relative max-w-6xl w-full max-h-[90vh] overflow-hidden rounded-[2.5rem] bg-white/[0.02] border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.5)]"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-8 right-8 z-50 w-12 h-12 rounded-full flex items-center justify-center bg-white/10 text-white hover:bg-secondary hover:text-black transition-all border border-white/10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="flex flex-col lg:flex-row h-full">
            <div className="relative flex-1 bg-black/40 min-h-[40vh] lg:min-h-0">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-contain p-8 lg:p-12"
                priority
              />
            </div>

            <div className="w-full lg:w-[400px] p-10 lg:p-12 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10 bg-gradient-to-br from-white/[0.02] to-transparent">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-4 py-1.5 rounded-full bg-secondary text-black text-[10px] font-black uppercase tracking-widest">
                  {image.category}
                </span>
                <span className="text-white/20 text-[10px] font-black uppercase tracking-widest">HD Visual</span>
              </div>
              <h3 className="text-3xl font-black mb-6 text-white tracking-tighter uppercase leading-none">{image.alt}</h3>
              <p className="text-white/40 text-sm leading-relaxed font-medium">
                High-definition photography capturing the essence of the King's journey. Part of the official visual archive.
              </p>
              
              <div className="mt-12 pt-12 border-t border-white/5">
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em] text-white/20">
                  <span>Resolution</span>
                  <span className="text-white/40">{image.width} x {image.height}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<typeof gallery[0] | null>(null);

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

  return (
    <section className="py-32 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
            <span className="text-secondary text-[10px] font-black uppercase tracking-[0.4em]">Photo Archive</span>
          </div>
          <h2 className="text-6xl md:text-9xl font-black mb-6 tracking-tighter uppercase text-white leading-none">
            PHOTO <span className="text-secondary">GALLERY</span>
          </h2>
          <p className="text-white/40 text-lg uppercase tracking-[0.2em] max-w-2xl mx-auto">
            A visual timeline of the greatest career in basketball.
          </p>
        </motion.div>

        <motion.div
          className="columns-1 sm:columns-2 lg:columns-3 gap-10 space-y-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {gallery.map((image) => (
            <motion.div
              key={image.id}
              className="break-inside-avoid relative rounded-[2rem] overflow-hidden cursor-pointer group bg-white/[0.02] border border-white/5 hover:border-secondary/40 transition-all duration-500"
              variants={itemVariants}
              onClick={() => setSelectedImage(image)}
            >
              <div
                className="relative bg-black overflow-hidden"
                style={{ aspectRatio: `${image.width} / ${image.height}` }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-90 group-hover:scale-100">
                  <div className="w-16 h-16 rounded-full bg-secondary text-black flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>

                <div className="absolute bottom-8 left-8 right-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-secondary text-[10px] font-black uppercase tracking-widest mb-2 block">{image.category}</span>
                  <p className="text-white font-black uppercase tracking-tight text-lg">{image.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <LightboxModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </section>
  );
}