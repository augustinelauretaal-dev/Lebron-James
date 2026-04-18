'use client';

import { useTheme } from './ThemeProvider';

interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: string;
}

export function SectionContainer({
  children,
  className = '',
  maxWidth = 'max-w-7xl'
}: SectionContainerProps) {
  return (
    <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${maxWidth} ${className}`}>
      {children}
    </div>
  );
}