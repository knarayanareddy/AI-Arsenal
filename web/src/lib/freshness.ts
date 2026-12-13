/**
 * Per-entry freshness ("last verified N days ago") — review P1: make trust
 * visible on every card. The repo's staleness threshold is 90 days, which
 * is where the buckets flip to `stale`.
 */
export interface Freshness {
  days: number | null;
  /** e.g. "verified 12d ago" — empty string when no date is present. */
  label: string;
  tone: 'fresh' | 'aging' | 'stale' | null;
}

export function freshness(lastReviewed?: string): Freshness {
  if (!lastReviewed) return { days: null, label: '', tone: null };
  const time = Date.parse(lastReviewed);
  if (Number.isNaN(time)) return { days: null, label: '', tone: null };
  const days = Math.max(0, Math.floor((Date.now() - time) / 86_400_000));
  const tone = days <= 30 ? 'fresh' : days <= 90 ? 'aging' : 'stale';
  const label =
    days === 0 ? 'verified today' : days === 1 ? 'verified yesterday' : `verified ${days}d ago`;
  return { days, label, tone };
}

/** Tailwind classes for the freshness text. */
export const TONE_TEXT: Record<string, string> = {
  fresh: 'text-emerald-700 dark:text-emerald-400',
  aging: 'text-amber-700 dark:text-amber-400',
  stale: 'text-rose-700 dark:text-rose-400',
};

/** Tailwind classes for the freshness dot. */
export const TONE_DOT: Record<string, string> = {
  fresh: 'bg-emerald-500',
  aging: 'bg-amber-500',
  stale: 'bg-rose-500',
};
