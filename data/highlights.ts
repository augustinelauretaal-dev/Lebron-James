export interface Highlight {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  category: 'dunk' | 'play' | 'finals' | 'moment';
}

export const highlights: Highlight[] = [
  {
    id: "1",
    title: "The Block vs. Andre Iguodala",
    description: "LeBron James' Historic Block on Andre Iguodala From All Angles",
    thumbnail: "https://img.youtube.com/vi/-zd62MxKXp8/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=-zd62MxKXp8",
    category: "finals",
  },
  {
    id: "2",
    title: "Top 10 Windmill Dunks",
    description: "Witness the most powerful windmill dunks in NBA history by the King.",
    thumbnail: "https://img.youtube.com/vi/WUSRPv6ChzU/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=WUSRPv6ChzU",
    category: "dunk",
  },
  {
    id: "3",
    title: "ICONIC Chase-Down Blocks",
    description: "LeBron's signature defensive move that redefined the fast break.",
    thumbnail: "https://img.youtube.com/vi/MA-Ze5k4JR4/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=MA-Ze5k4JR4",
    category: "finals",
  },
  {
    id: "4",
    title: "Clutchest Career Moments",
    description: "Defining buzzer-beaters and game-winning plays from 20+ seasons.",
    thumbnail: "https://img.youtube.com/vi/E8I-znR3NRw/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=E8I-znR3NRw",
    category: "finals",
  },
  {
    id: "5",
    title: "Triple-Double Masterclass",
    description: "Dominating every aspect of the game with a historic triple-double.",
    thumbnail: "https://img.youtube.com/vi/-Y1P5VULFKI/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=-Y1P5VULFKI",
    category: "play",
  },
  {
    id: "6",
    title: "Best Dunks Since Turning 40",
    description: "The King continues to defy gravity well into his 40s.",
    thumbnail: "https://img.youtube.com/vi/hpeZOd1C-us/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=hpeZOd1C-us",
    category: "dunk",
  },
];