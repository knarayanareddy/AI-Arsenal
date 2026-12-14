import { describe, it, expect } from 'vitest';
import { buildCollectionSearch, searchItems, matchingIds } from './search';
import { EntryItem } from '../types';

const item = (over: Partial<EntryItem> & { id: string }): EntryItem => over as EntryItem;

const fixture: EntryItem[] = [
  item({
    id: 'vectordb',
    name: 'VectorDB Pro',
    description: 'A fast vector database for embeddings.',
    tags: ['rag', 'retrieval'],
  }),
  item({
    id: 'inferno',
    name: 'Inferno',
    description: 'High-throughput inference engine with continuous batching.',
    tags: ['inference'],
  }),
  item({
    id: 'paper-thing',
    title: 'Attention Is All You Need',
    description: 'The transformer architecture paper.',
    tags: ['transformers'],
  }),
  item({ id: 'mystery', name: 'Mystery', description: 'Nothing relevant here.', tags: [] }),
];

describe('searchItems — one engine for the list filter', () => {
  const cs = buildCollectionSearch(fixture);

  it('matches a name prefix (forward tokenizer, like the palette)', () => {
    expect(searchItems(cs, fixture, 'vect').map((i) => i.id)).toEqual(['vectordb']);
    expect(searchItems(cs, fixture, 'infer').map((i) => i.id)).toEqual(['inferno']);
  });

  it('matches whole words in description and tags (strict tokenizer)', () => {
    expect(searchItems(cs, fixture, 'inference').map((i) => i.id)).toEqual(['inferno']);
    expect(searchItems(cs, fixture, 'retrieval').map((i) => i.id)).toEqual(['vectordb']);
  });

  it('falls back to title for entries without a name (papers)', () => {
    expect(searchItems(cs, fixture, 'attention').map((i) => i.id)).toEqual(['paper-thing']);
  });

  it('requires every query term to match (AND)', () => {
    expect(searchItems(cs, fixture, 'vector embeddings').map((i) => i.id)).toEqual(['vectordb']);
    expect(searchItems(cs, fixture, 'vector batching').map((i) => i.id)).toEqual([]);
  });

  it('returns an empty list for nonsense', () => {
    expect(searchItems(cs, fixture, 'zzzzqqq')).toEqual([]);
  });

  it('preserves the input order of the subset, not FlexSearch rank order', () => {
    const subset = [fixture[1], fixture[0]]; // inferno first, vectordb second
    // empty-ish query keeps everything, in input order:
    expect(searchItems(cs, subset, '   ').map((i) => i.id)).toEqual(['inferno', 'vectordb']);
    // a term only one matches still leaves input order untouched:
    expect(searchItems(cs, subset, 'engine').map((i) => i.id)).toEqual(['inferno']);
    expect(searchItems(cs, fixture, 'pro').map((i) => i.id)).toEqual(['vectordb']);
  });

  it('empty query keeps everything', () => {
    expect(matchingIds(cs, '   ').size).toBe(fixture.length);
  });
});

describe('buildCollectionSearch', () => {
  it('indexes ids for membership tests independent of search', () => {
    const cs = buildCollectionSearch(fixture);
    expect(cs.ids.has('mystery')).toBe(true);
    expect(cs.ids.has('nope')).toBe(false);
  });
});
