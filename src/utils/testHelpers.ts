import type { Booth } from '../types/booth';

export function createTestBooth(overrides: Partial<Booth> = {}): Booth {
  return {
    id: 'test-id',
    hall: 3,
    space: '01',
    boothNumber: '01',
    memo: '',
    xAccount: '',
    tags: [],
    visited: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}
