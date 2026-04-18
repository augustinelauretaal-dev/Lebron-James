'use client';

import { motion } from 'framer-motion';
import { useTheme } from './ThemeProvider';
import { timeline } from '../data/timeline';
import Image from 'next/image';

// Helper to get team logo
const getTeamLogo = (team: string) => {
  const map: Record<string, string> = { 
    cavaliers: 'https://raw.githubusercontent.com/gtkacz/nba-logo-api/main/icons/cle.svg', 
    heat: 'https://upload.wikimedia.org/wikipedia/en/f/fb/Miami_Heat_logo.svg', 
    lakers: 'https://raw.githubusercontent.com/gtkacz/nba-logo-api/main/icons/lal.svg' 
  };
  return map[team] || map.lakers;
};

export function CareerTimeline() {
  const { setTeam } = useTheme();

  return (
    <div className="relative">
      {/* Background Decorative Text */}
      <div className="absolute top-1/2 left-0 w-full text-center -translate-y-1/2 pointer-events-none select-none opacity-[0.02]">
        <span className="text-[30vw] font-black uppercase tracking-tighter">LEGACY</span>
      </div>

      <div className="relative z-10">
        <motion.div
          className="text-center mb-32"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
            <span className="text-secondary text-[10px] font-black uppercase tracking-[0.4em]">Historical Path</span>
          </div>
          <h2 className="text-6xl md:text-9xl font-black mb-6 tracking-tighter uppercase text-white leading-none">
            CAREER <span className="text-secondary">JOURNEY</span>
          </h2>
          <p className="text-white/40 text-lg uppercase tracking-[0.2em] max-w-2xl mx-auto">
            Decades of dominance across three historic franchises.
          </p>
        </motion.div>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent md:-translate-x-1/2" />

          {timeline.map((item, index) => (
            <div key={item.year} className={`relative flex items-center mb-24 md:mb-40 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              {/* Dot */}
              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-20">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  onClick={() => setTeam(item.team)}
                  className="w-5 h-5 rounded-full bg-secondary shadow-[0_0_20px_rgba(234,179,8,0.6)] border-4 border-black transition-all hover:bg-white cursor-pointer"
                />
              </div>

              {/* Card */}
              <div className={`w-full md:w-[45%] ml-16 md:ml-0 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  whileHover={{ y: -5 }}
                  className="group relative p-8 md:p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-secondary/30 backdrop-blur-md cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-secondary/5"
                  onClick={() => setTeam(item.team)}
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex flex-col">
                        <span className="text-secondary text-sm font-black uppercase tracking-[0.3em] mb-1">{item.team}</span>
                        <span className="text-5xl font-black text-white tracking-tighter">{item.year}</span>
                      </div>
                      <div className="w-16 h-16 relative opacity-30 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110">
                        <Image
                          src={getTeamLogo(item.team)}
                          alt={item.team}
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-secondary transition-colors uppercase tracking-tight">
                      {item.title}
                    </h3>
                    
                    {item.achievement && (
                      <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary border border-secondary/20 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
                        {item.achievement}
                      </div>
                    )}

                    <p className="text-white/40 leading-relaxed text-sm md:text-base group-hover:text-white/70 transition-colors font-medium">
                      {item.description}
                    </p>
                  </div>

                  {/* Year watermark */}
                  <div className="absolute -bottom-4 -right-4 text-9xl font-black text-white/[0.02] group-hover:text-secondary/[0.04] transition-colors pointer-events-none select-none">
                    {item.year.toString().slice(-2)}
                  </div>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}