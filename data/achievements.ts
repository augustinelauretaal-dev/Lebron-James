export interface Achievement {
  title: string;
  year: number;
  description: string;
  icon: string;
}

export const achievements: Achievement[] = [
  {
    title: "4× NBA Champion",
    year: 2020,
    description: "Won championships in 2012, 2013, 2016, and 2020",
    icon: "🏆",
  },
  {
    title: "4× MVP",
    year: 2020,
    description: "NBA Most Valuable Player in 2009, 2010, 2012, and 2013",
    icon: "⭐",
  },
  {
    title: "All-Time Leading Scorer",
    year: 2023,
    description: "Surpassed Kareem Abdul-Jabbar as NBA's all-time scoring leader",
    icon: "📊",
  },
  {
    title: "20× All-Star",
    year: 2023,
    description: "Selected to All-Star game every year of his career",
    icon: "🌟",
  },
  {
    title: "4× Finals MVP",
    year: 2020,
    description: "Finals Most Valuable Player in 2012, 2013, 2016, and 2020",
    icon: "👑",
  },
  {
    title: "Olympic Gold Medalist",
    year: 2008,
    description: "Won gold medal with Team USA at 2008 Beijing Olympics",
    icon: "🥇",
  },
  {
    title: "Rookie of the Year",
    year: 2004,
    description: "NBA Rookie of the Year in 2003-04 season",
    icon: "🎖️",
  },
  {
    title: "Scoring Champion",
    year: 2008,
    description: "Led the league in scoring in 2007-08 season",
    icon: "🔥",
  },
];