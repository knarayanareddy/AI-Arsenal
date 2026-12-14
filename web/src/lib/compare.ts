import { EntryItem } from '../types';

/** Max entries in one comparison (review: "pick 2–4"). */
export const COMPARE_CAP = 4;

/**
 * Toggle `id` in the selection. Returns the same array when the cap would
 * be exceeded (the 5th pick is a no-op — the UI surfaces the limit).
 */
export function addCompareSelection(
  prev: readonly string[],
  id: string,
  cap: number = COMPARE_CAP
): string[] {
  if (prev.includes(id)) return prev.filter((x) => x !== id);
  if (prev.length >= cap) return [...prev];
  return [...prev, id];
}

/**
 * SSG pair-page filename — mirrors web/ssg/site-pages.js `pairFile`
 * exactly (sorted ids, each URI-encoded) so links from the tray resolve
 * to the generated /compare/<file>/ pages.
 */
export function pairFile(a: string, b: string): string {
  return [a, b].sort().map(encodeURIComponent).join('-vs-');
}

/**
 * Pair pages are generated from alternatives relations
 * (web/ssg/alternatives.js: [row.id, alt.id] per edge), so a page exists
 * for (a, b) when either lists the other.
 */
export function hasComparePage(a: EntryItem, b: EntryItem): boolean {
  const ab = Array.isArray(a.alternatives) && a.alternatives.includes(b.id);
  const ba = Array.isArray(b.alternatives) && b.alternatives.includes(a.id);
  return Boolean(ab || ba);
}
