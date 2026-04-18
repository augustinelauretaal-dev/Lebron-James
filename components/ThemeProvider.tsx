'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type TeamTheme = 'cavaliers' | 'heat' | 'lakers';

export interface ThemeColors {
  primary: string;
  primaryRGB: string;
  secondary: string;
  secondaryRGB: string;
  accent: string;
  background: string;
  text: string;
  card: string;
  border: string;
  selection: string;
}

const teamThemes: Record<TeamTheme, ThemeColors> = {
  cavaliers: {
    primary: '#6F263D', // Wine
    primaryRGB: '111, 38, 61',
    secondary: '#FFB612', // Gold
    secondaryRGB: '255, 182, 18',
    accent: '#041E42', // Navy
    background: '#0a0a0a',
    text: '#ffffff',
    card: 'rgba(111, 38, 61, 0.1)',
    border: 'rgba(255, 182, 18, 0.2)',
    selection: '#FFB612',
  },
  heat: {
    primary: '#98002E', // Red
    primaryRGB: '152, 0, 46',
    secondary: '#F9A01B', // Orange
    secondaryRGB: '249, 160, 27',
    accent: '#000000', // Black
    background: '#0a0a0a',
    text: '#ffffff',
    card: 'rgba(152, 0, 46, 0.1)',
    border: 'rgba(249, 160, 27, 0.2)',
    selection: '#F9A01B',
  },
  lakers: {
    primary: '#552583', // Purple
    primaryRGB: '85, 37, 131',
    secondary: '#FDB927', // Gold
    secondaryRGB: '253, 185, 39',
    accent: '#000000', // Black
    background: '#0a0a0a',
    text: '#ffffff',
    card: 'rgba(85, 37, 131, 0.1)',
    border: 'rgba(253, 185, 39, 0.2)',
    selection: '#FDB927',
  },
};

interface ThemeContextType {
  currentTeam: TeamTheme;
  colors: ThemeColors;
  setTeam: (team: TeamTheme) => void;
  isDark: boolean;
  setIsDark: (isDark: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [currentTeam, setCurrentTeam] = useState<TeamTheme>('lakers');
  const [isDark, setIsDark] = useState<boolean>(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTeam = localStorage.getItem('lebron-team') as TeamTheme;
    if (savedTeam && Object.keys(teamThemes).includes(savedTeam)) {
      setCurrentTeam(savedTeam);
    }
    const savedDark = localStorage.getItem('lebron-dark');
    if (savedDark !== null) {
      setIsDark(savedDark === 'true');
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const colors = teamThemes[currentTeam];
    const root = document.documentElement;

    root.style.setProperty('--primary', colors.primary);
    root.style.setProperty('--primary-rgb', colors.primaryRGB);
    root.style.setProperty('--secondary', colors.secondary);
    root.style.setProperty('--secondary-rgb', colors.secondaryRGB);
    root.style.setProperty('--accent', colors.accent);
    root.style.setProperty('--background', colors.background);
    root.style.setProperty('--foreground', colors.text);
    root.style.setProperty('--card', colors.card);
    root.style.setProperty('--border', colors.border);
    root.style.setProperty('--selection', colors.selection);

    localStorage.setItem('lebron-team', currentTeam);
  }, [currentTeam, mounted]);

  const setTeam = (team: TeamTheme) => {
    setCurrentTeam(team);
  };

  const colors = teamThemes[currentTeam];

  const value = {
    currentTeam,
    colors,
    setTeam,
    isDark,
    setIsDark: (dark: boolean) => {
      setIsDark(dark);
      localStorage.setItem('lebron-dark', dark.toString());
    },
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}