'use client';

import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { stats } from '../data/stats';

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString());
  const displayValue = useTransform(rounded, (latest) => `${latest}${suffix}`);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 2.5,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // Custom cubic-bezier for smooth finish
      });
      return controls.stop;
    }
  }, [count, value, isInView]);

  return <motion.span ref={nodeRef}>{displayValue}</motion.span>;
}

export function StatsDashboard() {
  return (
    <div className="relative">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-secondary/5 to-transparent pointer-events-none" />

      <div className="relative z-10">
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-4 text-white">
              CAREER <span className="text-secondary">ELITE</span>
            </h2>
            <p className="text-white/40 text-lg uppercase tracking-[0.3em] font-medium">Statistical Superiority</p>
          </div>
          <div className="hidden md:block h-px flex-1 bg-white/10 mx-12 mb-4" />
          <div className="text-right">
            <span className="text-secondary font-black text-2xl">21+ SEASONS</span>
            <p className="text-white/30 text-xs uppercase tracking-widest">Active Legacy</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Featured Stat: Points */}
          <motion.div 
            className="md:col-span-7 p-10 rounded-[2.5rem] bg-white/[0.03] border border-white/10 relative overflow-hidden group"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute top-0 right-0 p-8 text-white/5 font-black text-9xl select-none group-hover:text-secondary/10 transition-colors duration-500">
              PTS
            </div>
            <div className="relative z-10">
              <span className="text-secondary text-xs font-black uppercase tracking-[0.3em] mb-4 block">All-Time Scoring King</span>
              <h3 className="text-white text-2xl font-bold mb-8">{stats[0].label}</h3>
              <div className="text-7xl md:text-9xl font-black text-white tracking-tighter mb-6">
                <AnimatedCounter value={stats[0].value} suffix={stats[0].suffix} />
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-secondary"
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ duration: 2, ease: "easeOut" }}
                />
              </div>
              <p className="mt-6 text-white/40 text-sm max-w-md leading-relaxed">
                Surpassed Kareem Abdul-Jabbar to become the NBA's all-time leading scorer, setting a record that may never be broken.
              </p>
            </div>
          </motion.div>

          {/* Secondary Stats Grid */}
          <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.slice(1).map((stat, index) => (
              <motion.div
                key={stat.label}
                className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-secondary/30 transition-all duration-500 relative group overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-secondary/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <h4 className="text-white/40 text-xs font-black uppercase tracking-[0.2em] mb-6">{stat.label}</h4>
                  <div className="text-4xl font-black text-white mb-2 tracking-tight">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="w-12 h-0.5 bg-secondary/30 group-hover:w-full transition-all duration-500 mb-4" />
                  <p className="text-white/30 text-[10px] uppercase tracking-wider leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Banner */}
        <motion.div 
          className="mt-6 p-6 rounded-[1.5rem] bg-gradient-to-r from-secondary/10 to-transparent border border-secondary/20 flex flex-wrap items-center justify-center gap-x-12 gap-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em]">Efficiency King</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em]">Iron Man Longevity</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em]">Playoff Dominance</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}