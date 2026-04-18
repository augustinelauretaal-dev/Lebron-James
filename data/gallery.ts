export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: 'action' | 'portrait' | 'team' | 'celebration';
  width: number;
  height: number;
}

export const gallery: GalleryItem[] = [
  {
    id: "1",
    src: "/gallery/LeBron James performing a powerful dunk.jpg",
    alt: "LeBron James performing a powerful dunk",
    category: "action",
    width: 800,
    height: 600,
  },
  {
    id: "2",
    src: "/gallery/LeBron James portrait with championship trophy.jpg",
    alt: "LeBron James portrait with championship trophy",
    category: "portrait",
    width: 600,
    height: 800,
  },
  {
    id: "3",
    src: "/gallery/LeBron James with Miami Heat teammates.jpg",
    alt: "LeBron James with Miami Heat teammates",
    category: "team",
    width: 800,
    height: 600,
  },
  {
    id: "4",
    src: "/gallery/LeBron James celebrating championship victory.jpg",
    alt: "LeBron James celebrating championship victory",
    category: "celebration",
    width: 600,
    height: 800,
  },
  {
    id: "5",
    src: "/gallery/LeBron James in Lakers uniform.jpg",
    alt: "LeBron James in Lakers uniform",
    category: "team",
    width: 800,
    height: 600,
  },
  {
    id: "6",
    src: "/gallery/LeBron James in Finals action.jpg",
    alt: "LeBron James in Finals action",
    category: "action",
    width: 600,
    height: 800,
  },
  {
    id: "7",
    src: "/gallery/LeBron James with family and foundation work.jpg",
    alt: "LeBron James with family and foundation work",
    category: "portrait",
    width: 800,
    height: 600,
  },
  {
    id: "8",
    src: "/gallery/LeBron James receiving MVP award.jpg",
    alt: "LeBron James receiving MVP award",
    category: "celebration",
    width: 600,
    height: 800,
  },
];