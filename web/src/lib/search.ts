import FlexSearch from 'flexsearch';
import { EntryItem } from '../types';

/**
 * One search engine everywhere (end-to-end review P1: "the in-list filter
 * is a substring match while the ⌘K palette uses FlexSearch — results
 * differ"). The list filter now runs the same FlexSearch engine with the
 * same per-field tokenizers as data/search-index.json (name: forward,
 * description/tags: strict), built in memory over the already-loaded
 * collection — no extra download.
 */
export interface CollectionSearch {
  index: FlexSearch.Document<string>;
  ids: Set<string>;
}

export function buildCollectionSearch(items: readonly EntryItem[]): CollectionSearch {
  const index = new FlexSearch.Document<string>({
    document: {
      id: 'id',
      index: [
        { field: 'name', tokenize: 'forward', resolution: 9 },
        { field: 'description', tokenize: 'strict', resolution: 5 },
        { field: 'tags', tokenize: 'strict', resolution: 7 },
      ],
    },
  });
  const ids = new Set<string>();
  for (const item of items) {
    index.add({
      id: item.id,
      name: String(item.name || item.title || item.id),
      description: String(
        item.description || item.summary || item.decision_summary || item.problem || ''
      ),
      tags: Array.isArray(item.tags) ? item.tags.join(' ') : '',
    } as never);
    ids.add(item.id);
  }
  return { index, ids };
}

function idsForTerm(cs: CollectionSearch, term: string): Set<string> {
  const raw = cs.index.search(term, { limit: cs.ids.size || 1 }) as {
    field: string;
    result: Array<string | { id: string }>;
  }[];
  const hits = new Set<string>();
  for (const field of raw || []) {
    for (const hit of field.result || []) {
      const id = typeof hit === 'string' ? hit : hit?.id;
      if (id) hits.add(id);
    }
  }
  return hits;
}

/**
 * Ids matching EVERY whitespace-separated term (AND). The old substring
 * filter required the whole phrase to appear; term-wise AND keeps that
 * "all words must be relevant" feel while sharing the palette's engine.
 */
export function matchingIds(cs: CollectionSearch, query: string): Set<string> {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return new Set(cs.ids);
  let result: Set<string> | null = null;
  for (const term of terms) {
    const hits = idsForTerm(cs, term);
    if (!result) {
      result = hits;
    } else {
      for (const id of [...result]) if (!hits.has(id)) result.delete(id);
    }
    if (result.size === 0) break;
  }
  return result ?? new Set<string>();
}

/** Filter `items` (a subset of the indexed collection) preserving order. */
export function searchItems(
  cs: CollectionSearch,
  items: readonly EntryItem[],
  query: string
): EntryItem[] {
  const hits = matchingIds(cs, query);
  return items.filter((i) => hits.has(i.id));
}
