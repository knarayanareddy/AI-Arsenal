/**
 * The 13 content collections (one data/*.json each) and the mapping between
 * an entry's `entry_type` and its collection. Shared by the browser router
 * (web/src/router.ts) and the build-time SSG generator (vite.config.ts) so
 * the URL scheme can never drift between the two.
 */
export const COLLECTIONS = [
  'projects',
  'tools',
  'papers',
  'architectures',
  'tips',
  'guides',
  'benchmarks',
  'people',
  'community',
  'observability',
  'trending',
  'digests',
  'build-examples',
] as const;

export type Collection = (typeof COLLECTIONS)[number];

export const COLLECTION_SET: ReadonlySet<string> = new Set(COLLECTIONS);

/** entry_type (singular, as stored on every item) → collection (URL segment). */
export const ENTRY_TYPE_TO_COLLECTION: Record<string, Collection> = {
  project: 'projects',
  tool: 'tools',
  paper: 'papers',
  architecture: 'architectures',
  tip: 'tips',
  guide: 'guides',
  benchmark: 'benchmarks',
  person: 'people',
  community: 'community',
  observability: 'observability',
  trend: 'trending',
  digest: 'digests',
  'build-example': 'build-examples',
};
