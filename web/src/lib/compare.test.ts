import { describe, it, expect } from 'vitest';
import { addCompareSelection, pairFile, hasComparePage, COMPARE_CAP } from './compare';
import { EntryItem } from '../types';

const item = (over: Partial<EntryItem> & { id: string }): EntryItem => over as EntryItem;

describe('addCompareSelection', () => {
  it('adds, removes, and caps at COMPARE_CAP', () => {
    let sel: string[] = [];
    sel = addCompareSelection(sel, 'a');
    sel = addCompareSelection(sel, 'b');
    sel = addCompareSelection(sel, 'c');
    sel = addCompareSelection(sel, 'd');
    expect(sel).toEqual(['a', 'b', 'c', 'd']);
    sel = addCompareSelection(sel, 'e'); // 5th → no-op
    expect(sel).toHaveLength(COMPARE_CAP);
    sel = addCompareSelection(sel, 'b'); // toggle off
    expect(sel).toEqual(['a', 'c', 'd']);
    sel = addCompareSelection(sel, 'b'); // re-add after freeing a slot
    expect(sel).toEqual(['a', 'c', 'd', 'b']);
  });
});

describe('pairFile', () => {
  it('matches the SSG generator: sorted ids, URI-encoded', () => {
    expect(pairFile('vllm', 'tgi')).toBe('tgi-vs-vllm');
    expect(pairFile('tgi', 'vllm')).toBe('tgi-vs-vllm'); // direction-free
    expect(pairFile('a b', 'c')).toBe('a%20b-vs-c');
  });
});

describe('hasComparePage', () => {
  const a = item({ id: 'alpha', alternatives: ['beta'] });
  const b = item({ id: 'beta' });
  const c = item({ id: 'gamma', alternatives: ['delta'] });
  const d = item({ id: 'delta', alternatives: ['gamma'] });

  it('true when either side lists the other as an alternative', () => {
    expect(hasComparePage(a, b)).toBe(true);
    expect(hasComparePage(b, a)).toBe(true);
    expect(hasComparePage(d, c)).toBe(true); // reverse edge
  });

  it('false when no alternatives edge connects them', () => {
    expect(hasComparePage(a, c)).toBe(false);
    expect(hasComparePage(item({ id: 'x' }), item({ id: 'y' }))).toBe(false);
  });
});
