export type ScheduledShow = {
  title: string;
  host: string;
  category: string;
  startsAt: string;
  url?: string;
  sample?: boolean;
};

export const schedule: ScheduledShow[] = [
  {
    title: "Friday Night Rips",
    host: "Riya",
    category: "Trading cards",
    startsAt: "2026-12-12T20:30:00+05:30",
    sample: true,
  },
];
