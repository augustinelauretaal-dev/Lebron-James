export interface TimelineItem {
  year: number;
  title: string;
  description: string;
  team: 'cavaliers' | 'heat' | 'lakers';
  achievement?: string;
}

export const timeline: TimelineItem[] = [
  {
    year: 2003,
    title: "Drafted by Cleveland Cavaliers",
    description: "Selected as the 1st overall pick in the 2003 NBA Draft",
    team: 'cavaliers',
  },
  {
    year: 2010,
    title: "Joins Miami Heat",
    description: "Becomes a member of the Big Three alongside Dwyane Wade and Chris Bosh",
    team: 'heat',
  },
  {
    year: 2012,
    title: "First Championship",
    description: "Wins first NBA championship with the Miami Heat",
    team: 'heat',
    achievement: "Champion",
  },
  {
    year: 2013,
    title: "Back-to-Back Champion",
    description: "Wins second consecutive NBA championship with the Miami Heat",
    team: 'heat',
    achievement: "Champion",
  },
  {
    year: 2014,
    title: "Returns to Cavaliers",
    description: "Returns to Cleveland Cavaliers to bring a championship home",
    team: 'cavaliers',
  },
  {
    year: 2016,
    title: "Historic Comeback",
    description: "Leads Cavaliers to 3-1 comeback from 3-1 deficit against 73-9 Warriors",
    team: 'cavaliers',
    achievement: "Champion",
  },
  {
    year: 2018,
    title: "Joins Los Angeles Lakers",
    description: "Signs with the Los Angeles Lakers to continue legacy",
    team: 'lakers',
  },
  {
    year: 2020,
    title: "Fourth Championship",
    description: "Wins fourth NBA championship with the Los Angeles Lakers",
    team: 'lakers',
    achievement: "Champion",
  },
];