import type { Booth, Tag } from '../types/booth';

export function createTestBooth(overrides: Partial<Booth> = {}): Booth {
  return {
    id: 'test-id',
    hall: 3,
    space: '01',
    boothNumber: '01',
    memo: '',
    xAccount: '',
    tags: [],
    visitedAt: null,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

export function createTestTag(overrides: Partial<Tag> = {}): Tag {
  return {
    id: 'test-tag-id',
    name: 'テストタグ',
    color: '#F44336',
    ...overrides,
  };
}
