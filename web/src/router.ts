/**
 * Pathname routing for per-entry URLs.
 *
 * Scheme: /{collection}/{id}/ — e.g. /tools/vllm/, /projects/aim/.
 * The build pre-renders one dist/{collection}/{id}/index.html per entry
 * (SSG), so every entry has a stable, shareable, crawlable URL.
 *
 * The base path (site mount point: "/" locally, "/AI-Arsenal/" on GitHub
 * Pages) is derived from the pathname itself — the segment right before a
 * collection name — rather than from document.baseURI, so routing keeps
 * working after pushState and in dev where no <base> tag exists.
 */
import { COLLECTION_SET, ENTRY_TYPE_TO_COLLECTION, Collection } from './collections';

export interface EntryRoute {
  collection: string;
  id: string;
}

export interface ParsedPath {
  /** Site mount point, always ends with "/" (e.g. "/", "/AI-Arsenal/"). */
  base: string;
  route: EntryRoute | null;
}

export function parsePath(pathname: string): ParsedPath {
  const segs = pathname.split('/').filter(Boolean);
  // Innermost (right-most) collection segment wins: /{base}/{collection}/{id}
  for (let i = segs.length - 2; i >= 0; i--) {
    const collection = segs[i];
    const id = segs[i + 1];
    if (COLLECTION_SET.has(collection) && id && !id.includes('.')) {
      const baseSegs = segs.slice(0, i);
      return {
        base: baseSegs.length ? `/${baseSegs.join('/')}/` : '/',
        route: { collection, id: decodeURIComponent(id) },
      };
    }
  }
  // Collection root: /{base}/{collection}/ — the last segment is the
  // collection, everything before it is the mount point. Without this,
  // getBase() would return e.g. "/papers/" on a collection root and data
  // fetches would 404 (both locally and on GitHub Pages).
  if (segs.length && COLLECTION_SET.has(segs[segs.length - 1])) {
    const baseSegs = segs.slice(0, -1);
    return {
      base: baseSegs.length ? `/${baseSegs.join('/')}/` : '/',
      route: null,
    };
  }
  return {
    base: segs.length ? `/${segs.join('/')}/` : '/',
    route: null,
  };
}

/** Current site mount point ("/" or "/AI-Arsenal/"). */
export function getBase(): string {
  return parsePath(window.location.pathname).base;
}

/** Pathname (including base) for an entry, or null if entry_type is unknown. */
export function entryPath(entryType: string | undefined, id: string): string | null {
  if (!entryType) return null;
  const collection = ENTRY_TYPE_TO_COLLECTION[entryType];
  if (!collection) return null;
  return `${getBase()}${collection}/${encodeURIComponent(id)}/`;
}

/** Does this item belong to the given collection? */
export function itemMatchesCollection(
  item: { entry_type?: string },
  collection: string
): boolean {
  return !!item.entry_type && ENTRY_TYPE_TO_COLLECTION[item.entry_type] === collection;
}

export type { Collection };
