import { describe, expect, it } from 'vitest';
import { filterBooths } from './boothFilter';
import { createTestBooth } from './testHelpers';

describe('filterBooths', () => {
  const booths = [
    createTestBooth({ id: '1', hall: 2, tags: ['鎧'], visitedAt: '2026-01-01T00:00:00.000Z' }),
    createTestBooth({ id: '2', hall: 3, tags: ['ロボ'], visitedAt: null }),
    createTestBooth({
      id: '3',
      hall: 3,
      tags: ['鎧', 'ロボ'],
      visitedAt: '2026-01-01T00:00:00.000Z',
    }),
  ];

  it('条件が全てallの場合は全件返す', () => {
    expect(filterBooths(booths, { hall: 'all', tag: 'all', visited: 'all' })).toHaveLength(3);
  });

  it('hallで絞り込める', () => {
    const result = filterBooths(booths, { hall: 3, tag: 'all', visited: 'all' });
    expect(result.map((b) => b.id)).toEqual(['2', '3']);
  });

  it('tagで絞り込める', () => {
    const result = filterBooths(booths, { hall: 'all', tag: 'ロボ', visited: 'all' });
    expect(result.map((b) => b.id)).toEqual(['2', '3']);
  });

  it('visitedで絞り込める', () => {
    const result = filterBooths(booths, { hall: 'all', tag: 'all', visited: 'visited' });
    expect(result.map((b) => b.id)).toEqual(['1', '3']);
  });

  it('unvisitedで絞り込める', () => {
    const result = filterBooths(booths, { hall: 'all', tag: 'all', visited: 'unvisited' });
    expect(result.map((b) => b.id)).toEqual(['2']);
  });

  it('複数条件を組み合わせて絞り込める', () => {
    const result = filterBooths(booths, { hall: 3, tag: '鎧', visited: 'visited' });
    expect(result.map((b) => b.id)).toEqual(['3']);
  });
});
