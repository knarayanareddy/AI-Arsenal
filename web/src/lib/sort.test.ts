import { describe, it, expect } from 'vitest';
import { sortItems, SORT_OPTIONS, SortMode } from './sort';
import { EntryItem } from '../types';

const item = (over: Partial<EntryItem> & { id: string }): EntryItem => over as EntryItem;

describe('sortItems — recommended (default)', () => {
  const fixture: EntryItem[] = [
    item({ id: 'no-verdict', name: 'Zebra', github_stars: 99999, last_reviewed: '2026-12-01' }),
    item({ id: 'deprecated', name: 'Old', verdict: 'deprecated', last_reviewed: '2026-12-01' }),
    item({ id: 'caution', name: 'Careful', verdict: 'use-with-caution', last_reviewed: '2026-12-01' }),
    item({ id: 'best', name: 'Alpha', verdict: 'best-in-class', last_reviewed: '2026-11-01', github_stars: 10 }),
    item({ id: 'rec-old', name: 'Steady', verdict: 'recommended', last_reviewed: '2026-01-01', github_stars: 5000 }),
    item({ id: 'rec-new', name: 'Fresh', verdict: 'recommended', last_reviewed: '2026-12-01', github_stars: 100 }),
  ];

  it('orders by verdict, then freshness, then stars', () => {
    const ids = sortItems(fixture, 'recommended').map((i) => i.id);
    expect(ids).toEqual(['best', 'rec-new', 'rec-old', 'caution', 'deprecated', 'no-verdict']);
  });

  it('breaks freshness ties by stars, then name', () => {
    const ids = sortItems(
      [
        item({ id: 'b', name: 'Bee', verdict: 'recommended', last_reviewed: '2026-12-01', github_stars: 5 }),
        item({ id: 'a', name: 'Aye', verdict: 'recommended', last_reviewed: '2026-12-01', github_stars: 9 }),
        item({ id: 'c', name: 'Cee', verdict: 'recommended', last_reviewed: '2026-12-01', github_stars: 9 }),
      ],
      'recommended'
    ).map((i) => i.id);
    expect(ids).toEqual(['a', 'c', 'b']);
  });

  it('never invents a date: unreviewed entries sort after reviewed ones', () => {
    const ids = sortItems(
      [
        item({ id: 'undated', name: 'Undated', verdict: 'recommended' }),
        item({ id: 'dated', name: 'Dated', verdict: 'recommended', last_reviewed: '2020-01-01' }),
      ],
      'recommended'
    ).map((i) => i.id);
    expect(ids).toEqual(['dated', 'undated']);
  });
});

describe('sortItems — other modes', () => {
  it('newest uses added_date descending', () => {
    const ids = sortItems(
      [
        item({ id: 'old', name: 'Old', added_date: '2025-01-01' }),
        item({ id: 'new', name: 'New', added_date: '2026-11-01' }),
        item({ id: 'mid', name: 'Mid', added_date: '2026-01-01' }),
      ],
      'newest'
    ).map((i) => i.id);
    expect(ids).toEqual(['new', 'mid', 'old']);
  });

  it('name is alphabetical', () => {
    const ids = sortItems(
      [item({ id: 'c', name: 'Charlie' }), item({ id: 'a', name: 'alpha' }), item({ id: 'b', name: 'Bravo' })],
      'name'
    ).map((i) => i.id);
    expect(ids).toEqual(['a', 'b', 'c']);
  });

  it('stars puts missing stars last, not first', () => {
    const ids = sortItems(
      [
        item({ id: 'none', name: 'None' }),
        item({ id: 'few', name: 'Few', github_stars: 3 }),
        item({ id: 'many', name: 'Many', github_stars: 3000 }),
      ],
      'stars'
    ).map((i) => i.id);
    expect(ids).toEqual(['many', 'few', 'none']);
  });

  it('does not mutate the input array', () => {
    const input = [item({ id: 'b' }), item({ id: 'a' })];
    sortItems(input, 'name');
    expect(input.map((i) => i.id)).toEqual(['b', 'a']);
  });
});

describe('SORT_OPTIONS', () => {
  it('offers exactly the four documented modes with the default first', () => {
    expect(SORT_OPTIONS.map((o) => o.value)).toEqual<SortMode[]>([
      'recommended',
      'newest',
      'name',
      'stars',
    ]);
    expect(SORT_OPTIONS[0].label).toBe('Recommended');
  });
});
