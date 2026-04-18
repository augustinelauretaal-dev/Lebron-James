'use client';

import { motion, Variants } from 'framer-motion';
import { achievements } from '../data/achievements';

export function Achievements() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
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
    <section className="py-24 relative overflow-hidden bg-[#050505]">
      {/* Dynamic Background Light */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
            <span className="text-secondary text-[10px] font-black uppercase tracking-[0.4em]">Hall of Fame</span>
          </div>
          <h2 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter uppercase text-white leading-none">
            ACHIEVEMENTS <br />
            <span className="text-secondary">& HONORS</span>
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mt-8" />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {achievements.map((achievement) => (
            <motion.div
              key={achievement.title}
              className="group relative h-full p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-secondary/40 transition-all duration-500 flex flex-col items-center text-center overflow-hidden"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              {/* Card Interior Lighting */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-white/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10 w-full">
                <div className="mb-8 relative inline-block">
                  <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-4xl shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:border-secondary/50 group-hover:shadow-secondary/20">
                    {achievement.icon}
                  </div>
                  {/* Floating ring decoration */}
                  <div className="absolute -inset-2 border border-secondary/0 group-hover:border-secondary/20 rounded-2xl transition-all duration-500 animate-pulse" />
                </div>
                
                <div className="flex items-center justify-center gap-2 mb-4">
                  <span className="w-1 h-1 rounded-full bg-secondary" />
                  <span className="text-secondary text-[10px] font-black uppercase tracking-[0.3em]">
                    {achievement.year}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-secondary" />
                </div>

                <h3 className="text-xl font-black mb-4 text-white group-hover:text-secondary transition-colors leading-tight uppercase tracking-tight">
                  {achievement.title}
                </h3>
                
                <div className="w-8 h-px bg-white/10 mx-auto mb-6 group-hover:w-full group-hover:bg-secondary/20 transition-all duration-500" />
                
                <p className="text-white/40 text-xs leading-relaxed group-hover:text-white/70 transition-colors font-medium">
                  {achievement.description}
                </p>
              </div>

              {/* Shine effect on hover */}
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/5 opacity-0 group-hover:animate-[shine_1.5s_ease-in-out] pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
        
        {/* Decorative background text */}
        <div className="absolute -bottom-10 left-0 w-full text-center pointer-events-none select-none overflow-hidden">
          <span className="text-[20vw] font-black text-white/[0.02] uppercase leading-none block transform translate-y-1/2">
            Trophies
          </span>
        </div>
      </div>
    </section>
  );
}