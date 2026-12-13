import { describe, it, expect } from 'vitest';
import { freshness, TONE_TEXT, TONE_DOT } from './freshness';

const daysAgo = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
};

describe('freshness', () => {
  it('buckets ≤30d as fresh with a human label', () => {
    const f = freshness(daysAgo(10));
    expect(f.tone).toBe('fresh');
    expect(f.days).toBe(10);
    expect(f.label).toBe('verified 10d ago');
  });

  it('buckets 31–90d as aging (repo staleness threshold is 90d)', () => {
    const f = freshness(daysAgo(60));
    expect(f.tone).toBe('aging');
    expect(f.days).toBe(60);
  });

  it('buckets >90d as stale', () => {
    const f = freshness(daysAgo(200));
    expect(f.tone).toBe('stale');
    expect(f.days).toBe(200);
  });

  it('labels same-day reviews specially', () => {
    expect(freshness(daysAgo(0)).label).toBe('verified today');
  });

  it('returns a null tone for missing or invalid dates', () => {
    expect(freshness(undefined)).toEqual({ days: null, label: '', tone: null });
    expect(freshness('not-a-date')).toEqual({ days: null, label: '', tone: null });
  });

  it('every tone has text and dot classes', () => {
    for (const tone of ['fresh', 'aging', 'stale']) {
      expect(TONE_TEXT[tone]).toBeTruthy();
      expect(TONE_DOT[tone]).toBeTruthy();
    }
  });
});
