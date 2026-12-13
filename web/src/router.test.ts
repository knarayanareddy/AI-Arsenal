import { describe, it, expect, beforeEach } from 'vitest';
import { parsePath, entryPath, itemMatchesCollection } from './router';

describe('parsePath', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/');
  });

  it('routes entry pages to collection + id', () => {
    expect(parsePath('/tools/vllm/')).toEqual({
      base: '/',
      route: { collection: 'tools', id: 'vllm' },
    });
  });

  it('honours a GitHub Pages base path', () => {
    expect(parsePath('/AI-Arsenal/tools/vllm/')).toEqual({
      base: '/AI-Arsenal/',
      route: { collection: 'tools', id: 'vllm' },
    });
  });

  it('prefers the innermost collection segment', () => {
    // Regression: when two collection names appear in one path, the
    // right-most pair wins — /tools/projects/vllm/ routes to the projects
    // entry, not to a tools entry with id "projects/vllm".
    expect(parsePath('/tools/projects/vllm/')).toEqual({
      base: '/tools/',
      route: { collection: 'projects', id: 'vllm' },
    });
  });

  it('returns a null route for collection roots but keeps the base', () => {
    expect(parsePath('/AI-Arsenal/tools/')).toEqual({
      base: '/AI-Arsenal/',
      route: null,
    });
  });

  it('treats non-collection paths as base-only', () => {
    expect(parsePath('/radar/')).toEqual({ base: '/radar/', route: null });
    expect(parsePath('/')).toEqual({ base: '/', route: null });
  });

  it('ignores file-like segments (ids with dots)', () => {
    expect(parsePath('/tools/sitemap.xml')).toEqual({
      base: '/tools/sitemap.xml/',
      route: null,
    });
  });

  it('decodes percent-encoded ids', () => {
    expect(parsePath('/tools/my%20tool/').route).toEqual({
      collection: 'tools',
      id: 'my tool',
    });
  });
});

describe('entryPath', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/');
  });

  it('maps entry types to their collection URL', () => {
    expect(entryPath('tool', 'vllm')).toBe('/tools/vllm/');
    expect(entryPath('paper', 'attention')).toBe('/papers/attention/');
  });

  it('returns null for unknown or missing entry types', () => {
    expect(entryPath('banana', 'x')).toBeNull();
    expect(entryPath(undefined, 'x')).toBeNull();
  });
});

describe('itemMatchesCollection', () => {
  it('matches on entry_type mapping only', () => {
    expect(itemMatchesCollection({ entry_type: 'tool' }, 'tools')).toBe(true);
    expect(itemMatchesCollection({ entry_type: 'tool' }, 'projects')).toBe(false);
    expect(itemMatchesCollection({}, 'tools')).toBe(false);
  });
});
