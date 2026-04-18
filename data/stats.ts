export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  description: string;
}

export const stats: StatItem[] = [
  {
    label: "Career Points",
    value: 40000,
    description: "All-time leading scorer in NBA history",
  },
  {
    label: "Championships",
    value: 4,
    description: "NBA championships won",
  },
  {
    label: "MVPs",
    value: 4,
    description: "Most Valuable Player awards",
  },
  {
    label: "All-Star Appearances",
    value: 20,
    description: "Consecutive All-Star selections",
  },
  {
    label: "Finals MVPs",
    value: 4,
    description: "Finals Most Valuable Player awards",
  },
  {
    label: "Career Assists",
    value: 11000,
    description: "Total career assists",
  },
  {
    label: "Career Rebounds",
    value: 12000,
    description: "Total career rebounds",
  },
  {
    label: "Triple-Doubles",
    value: 142,
    description: "All-time record for triple-doubles",
  },
];