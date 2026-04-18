'use client';

import { useTheme } from './ThemeProvider';
import { motion } from 'framer-motion';

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  background?: string;
  id?: string;
}

export function SectionWrapper({
  children,
  className = '',
  id
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      className={`py-16 md:py-24 relative overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Subtle background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent opacity-50" />
      
      {children}
    </motion.section>
  );
}