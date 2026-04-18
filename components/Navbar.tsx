'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useTheme } from './ThemeProvider';
import Image from 'next/image';

const menuItems = [
  { href: '#home', label: 'Home' },
  { href: '#career', label: 'Career' },
  { href: '#stats', label: 'Stats' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#highlights', label: 'Highlights' },
  { href: '#gallery', label: 'Gallery' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { currentTeam } = useTheme();

  const getTeamLogo = (team: string) => {
    const map: Record<string, string> = { 
      cavaliers: 'https://raw.githubusercontent.com/gtkacz/nba-logo-api/main/icons/cle.svg', 
      heat: 'https://upload.wikimedia.org/wikipedia/en/f/fb/Miami_Heat_logo.svg', 
      lakers: 'https://raw.githubusercontent.com/gtkacz/nba-logo-api/main/icons/lal.svg' 
    };
    return map[team] || map.lakers;
  };

  const activeTeamLogo = getTeamLogo(currentTeam);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Scroll Spy Logic
      const sections = menuItems.map(item => item.href.replace('#', ''));
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const sectionId = href.replace('#', '');
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
    setIsOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`relative flex justify-between items-center transition-all duration-500 rounded-2xl px-6 ${
          scrolled ? 'glass py-3' : 'bg-transparent py-0'
        }`}>
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => scrollToSection('#home')}
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-10 h-10 relative flex items-center justify-center transition-all duration-500">
              <Image 
                src={activeTeamLogo}
                alt={currentTeam}
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
            <span className="font-black text-2xl tracking-tighter hidden sm:block">
              KING<span className="text-secondary">JAMES</span>
            </span>
          </motion.div>

          {/* Desktop menu */}
          <div className="hidden md:block">
            <div className="flex items-center gap-2">
              {menuItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <motion.button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className={`px-4 py-2 text-sm font-bold uppercase tracking-widest transition-all relative group ${
                      isActive ? 'text-secondary' : 'text-white/60 hover:text-white'
                    }`}
                    whileHover={{ y: -2 }}
                  >
                    {item.label}
                    {/* Active/Hover underline */}
                    <motion.span 
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-secondary transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                      initial={false}
                    />
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl glass hover:text-secondary transition-colors"
              whileTap={{ scale: 0.9 }}
            >
              <div className="w-6 h-6 flex flex-col justify-center gap-1.5">
                <motion.span 
                  className="w-full h-0.5 bg-current" 
                  animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 7 : 0 }}
                />
                <motion.span 
                  className="w-full h-0.5 bg-current" 
                  animate={{ opacity: isOpen ? 0 : 1 }}
                />
                <motion.span 
                  className="w-full h-0.5 bg-current" 
                  animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -7 : 0 }}
                />
              </div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 mt-2 px-4 md:hidden"
          >
            <div className="glass rounded-2xl p-4 space-y-2">
              {menuItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className={`block w-full text-left px-4 py-3 text-lg font-bold uppercase tracking-widest transition-colors border-b border-white/5 last:border-none ${
                      isActive ? 'text-secondary' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary origin-left z-[101]"
        style={{ scaleX }}
      />
    </nav>
  );
}

import { AnimatePresence } from 'framer-motion';