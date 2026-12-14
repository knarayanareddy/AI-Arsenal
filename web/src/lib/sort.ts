import { EntryItem } from '../types';

/**
 * Default list ordering (end-to-end review P1: "alphabetical default shows
 * the least useful items first — default to Recommended: verdict, then
 * freshness, then stars, with a visible sort control").
 */
export type SortMode = 'recommended' | 'newest' | 'name' | 'stars';

export const SORT_OPTIONS: { value: SortMode; label: string }[] = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'newest', label: 'Newest first' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'stars', label: 'Most stars' },
];

/** Editorial verdict precedence — mirrors tool.schema.json's enum order,
 *  with `watching` (early interest, no endorsement yet) above the
 *  reservations and `deprecated` last. Entries without a verdict rank
 *  below every verdicted entry (they are unassessed, not recommended). */
const VERDICT_RANK: Record<string, number> = {
  'best-in-class': 0,
  recommended: 1,
  'solid-choice': 2,
  watching: 3,
  'use-with-caution': 4,
  deprecated: 5,
};

const verdictRank = (item: EntryItem): number =>
  item.verdict != null && VERDICT_RANK[item.verdict] != null
    ? VERDICT_RANK[item.verdict]
    : 6;

/** Missing dates sort last (never pretend an unreviewed entry is fresh). */
const reviewTime = (item: EntryItem): number => {
  const t = item.last_reviewed ? Date.parse(item.last_reviewed) : NaN;
  return Number.isNaN(t) ? 0 : t;
};

const starsOf = (item: EntryItem): number => item.github_stars ?? -1;

export function sortItems(items: readonly EntryItem[], mode: SortMode): EntryItem[] {
  const out = [...items];
  switch (mode) {
    case 'name':
      return out.sort((a, b) =>
        (a.name || a.title || a.id || '').localeCompare(b.name || b.title || b.id || '')
      );
    case 'stars':
      return out.sort((a, b) => starsOf(b) - starsOf(a) || (a.name || a.id || '').localeCompare(b.name || b.id || ''));
    case 'newest':
      return out.sort((a, b) => {
        const at = a.added_date ? Date.parse(a.added_date) : 0;
        const bt = b.added_date ? Date.parse(b.added_date) : 0;
        return bt - at || (a.name || a.id || '').localeCompare(b.name || b.id || '');
      });
    case 'recommended':
    default:
      return out.sort(
        (a, b) =>
          verdictRank(a) - verdictRank(b) ||
          reviewTime(b) - reviewTime(a) ||
          starsOf(b) - starsOf(a) ||
          (a.name || a.id || '').localeCompare(b.name || b.id || '')
      );
  }
}
