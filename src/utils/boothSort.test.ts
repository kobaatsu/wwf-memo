import { describe, expect, it } from 'vitest';
import { sortBooths } from './boothSort';
import { createTestBooth } from './testHelpers';

describe('sortBooths', () => {
  it('locationキーでhall→space→boothNumberの順に並べ替える', () => {
    const booths = [
      createTestBooth({ id: 'a', hall: 3, space: '02', boothNumber: '01' }),
      createTestBooth({ id: 'b', hall: 2, space: '10', boothNumber: '01' }),
      createTestBooth({ id: 'c', hall: 3, space: '01', boothNumber: '05' }),
      createTestBooth({ id: 'd', hall: 3, space: '01', boothNumber: '02' }),
    ];
    const result = sortBooths(booths, 'location');
    expect(result.map((b) => b.id)).toEqual(['b', 'd', 'c', 'a']);
  });

  it('locationキーでspace/boothNumberの数値比較を行う（"2" < "10"）', () => {
    const booths = [
      createTestBooth({ id: 'a', hall: 2, space: '10', boothNumber: '01' }),
      createTestBooth({ id: 'b', hall: 2, space: '2', boothNumber: '01' }),
    ];
    const result = sortBooths(booths, 'location');
    expect(result.map((b) => b.id)).toEqual(['b', 'a']);
  });

  it('visitedキーで未訪問を先に並べる', () => {
    const booths = [
      createTestBooth({ id: 'a', visitedAt: '2026-01-01T00:00:00.000Z' }),
      createTestBooth({ id: 'b', visitedAt: null }),
    ];
    const result = sortBooths(booths, 'visited');
    expect(result.map((b) => b.id)).toEqual(['b', 'a']);
  });

  it('元の配列を変更しない', () => {
    const booths = [createTestBooth({ id: 'a', hall: 3 }), createTestBooth({ id: 'b', hall: 2 })];
    sortBooths(booths, 'location');
    expect(booths.map((b) => b.id)).toEqual(['a', 'b']);
  });
});
