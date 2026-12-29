import { Experience, Platform } from '../../content/content.model';

export interface Span {
  company: string;
  /** Offset and length as percentages of the whole career. */
  left: number;
  width: number;
}

export interface Timeline {
  first: number;
  lanes: { id: Platform; label: string; spans: Span[] }[];
}

const LANES = [
  { id: 'ibmi', label: 'IBM i' },
  { id: 'web', label: 'Web' },
] as const;

/** Dates are free text in both languages ("Enero 2019"), so only the year is read. */
function year(date: string): number {
  return Number(/\d{4}/.exec(date)?.[0]);
}

export function buildTimeline(jobs: Experience[], currentYear: number): Timeline {
  const first = Math.min(...jobs.map((job) => year(job.start)));
  const total = currentYear - first || 1;
  const span = (job: Experience): Span => {
    const start = year(job.start);
    const end = job.end ? year(job.end) : currentYear;
    return {
      company: job.company,
      left: ((start - first) / total) * 100,
      // A job inside a single year still needs a visible mark.
      width: (Math.max(end - start, 0.4) / total) * 100,
    };
  };

  return {
    first,
    lanes: LANES.map((lane) => ({
      ...lane,
      spans: jobs.filter((job) => job.platforms.includes(lane.id)).map(span),
    })),
  };
}
