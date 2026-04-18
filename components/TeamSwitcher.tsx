'use client';

import { motion } from 'framer-motion';
import { useTheme, TeamTheme } from './ThemeProvider';
import Image from 'next/image';

interface TeamSwitcherProps {
  className?: string;
}

const teams = [
  { id: 'cavaliers' as TeamTheme, name: 'Cavaliers', logo: 'https://raw.githubusercontent.com/gtkacz/nba-logo-api/main/icons/cle.svg' },
  { id: 'heat' as TeamTheme, name: 'Heat', logo: 'https://upload.wikimedia.org/wikipedia/en/f/fb/Miami_Heat_logo.svg' },
  { id: 'lakers' as TeamTheme, name: 'Lakers', logo: 'https://raw.githubusercontent.com/gtkacz/nba-logo-api/main/icons/lal.svg' },
];

export function TeamSwitcher({ className = '' }: TeamSwitcherProps) {
  const { currentTeam, setTeam } = useTheme();

  return (
    <div className={`flex flex-wrap justify-center gap-4 ${className}`}>
      {teams.map((team) => (
        <motion.button
          key={team.id}
          onClick={() => setTeam(team.id)}
          className={`relative group px-6 py-3 rounded-xl transition-all duration-500 glass overflow-hidden ${
            currentTeam === team.id
              ? 'ring-2 ring-secondary ring-offset-2 ring-offset-background bg-secondary/10'
              : 'hover:bg-white/5'
          }`}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Background glow on active */}
          {currentTeam === team.id && (
            <motion.div
              layoutId="activeGlow"
              className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          )}

          <div className="relative z-10 flex items-center gap-3">
            <div className="relative w-8 h-8 flex items-center justify-center">
              <Image
                src={team.logo}
                alt={team.name}
                width={32}
                height={32}
                className={`transition-all duration-500 ${
                  currentTeam === team.id ? 'scale-110' : 'grayscale group-hover:grayscale-0'
                }`}
              />
            </div>
            <span className={`font-bold tracking-wider transition-colors duration-500 ${
              currentTeam === team.id ? 'text-secondary' : 'text-white/60 group-hover:text-white'
            }`}>
              {team.name}
            </span>
          </div>
        </motion.button>
      ))}
    </div>
  );
}