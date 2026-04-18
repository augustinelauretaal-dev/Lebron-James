'use client';

import { motion } from 'framer-motion';
import { useTheme } from './ThemeProvider';
import Image from 'next/image';

export function Footer() {
  const { currentTeam } = useTheme();
  const currentYear = new Date().getFullYear();

  const getTeamLogo = (team: string) => {
    const map: Record<string, string> = { 
      cavaliers: 'https://raw.githubusercontent.com/gtkacz/nba-logo-api/main/icons/cle.svg', 
      heat: 'https://upload.wikimedia.org/wikipedia/en/f/fb/Miami_Heat_logo.svg', 
      lakers: 'https://raw.githubusercontent.com/gtkacz/nba-logo-api/main/icons/lal.svg' 
    };
    return map[team] || map.lakers;
  };

  const activeTeamLogo = getTeamLogo(currentTeam);

  return (
    <footer className="py-20 relative overflow-hidden bg-black/40 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          {/* Logo & Info */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
              <div className="w-10 h-10 relative flex items-center justify-center transition-all duration-500">
                <Image 
                  src={activeTeamLogo}
                  alt={currentTeam}
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <span className="font-black text-xl tracking-tighter uppercase">
                King<span className="text-secondary">James</span>
              </span>
            </div>
            <p className="text-white/40 text-sm max-w-xs mx-auto md:mx-0 leading-relaxed">
              A tribute to the legendary career of LeBron James. 
              The kid from Akron who changed the game forever.
            </p>
          </div>

          {/* Center Decoration */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-24 h-24 mb-4">
              <div className="absolute inset-0 bg-secondary/20 blur-3xl rounded-full" />
              <div className="relative w-full h-full animate-[spin_15s_linear_infinite]">
                <Image
                  src={activeTeamLogo}
                  alt={currentTeam}
                  fill
                  className="object-contain opacity-20"
                />
              </div>
            </div>
            <div className="flex gap-4">
              {['cavaliers', 'heat', 'lakers'].map((team) => (
                <div 
                  key={team} 
                  className={`w-8 h-8 relative transition-all duration-500 cursor-pointer ${
                    currentTeam === team 
                      ? 'grayscale-0 opacity-100 scale-110' 
                      : 'grayscale opacity-30 hover:opacity-60'
                  }`}
                >
                  <Image 
                    src={getTeamLogo(team)} 
                    alt={team} 
                    fill 
                    className="object-contain" 
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Links & Socials */}
          <div className="text-center md:text-right">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Connect</h4>
            <div className="flex items-center justify-center md:justify-end gap-6">
              <a
                href="https://www.facebook.com/augustine.laureta_27"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-secondary transition-all duration-300 transform hover:scale-110"
                aria-label="Facebook"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href="https://github.com/augustinelauretaal-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-secondary transition-all duration-300 transform hover:scale-110"
                aria-label="Github"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.163 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91 1.033.092-.646.355-1.087.644-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.011 10.011 0 0022 12c0-5.523-4.478-10-10-10z" clipRule="evenodd" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/augustine-laureta-a40057250/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-secondary transition-all duration-300 transform hover:scale-110"
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
            <div className="mt-8 text-white/20 text-xs font-medium">
              © {currentYear} King James Portfolio. All rights reserved.
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorative Text */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[15vw] font-black text-white/[0.02] whitespace-nowrap select-none pointer-events-none uppercase tracking-tighter">
        Strive For Greatness
      </div>
    </footer>
  );
}