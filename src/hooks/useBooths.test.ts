import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { createTestBooth } from '../utils/testHelpers';
import { useBooths } from './useBooths';

import type { AddBoothInput } from '../types/booth';

function createInput(overrides: Partial<AddBoothInput> = {}): AddBoothInput {
  return {
    hall: 3,
    space: '01',
    boothNumber: '01',
    memo: '',
    xAccount: '',
    tags: [],
    visited: false,
    ...overrides,
  };
}

describe('useBooths', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('初期状態は空配列', () => {
    const { result } = renderHook(() => useBooths());
    expect(result.current.booths).toEqual([]);
  });

  it('addBoothでディーラー情報を追加できる', () => {
    const { result } = renderHook(() => useBooths());
    act(() => {
      const res = result.current.addBooth(createInput());
      expect(res.ok).toBe(true);
    });
    expect(result.current.booths).toHaveLength(1);
    expect(result.current.booths[0]).toMatchObject({ hall: 3, space: '01', boothNumber: '01' });
  });

  it('重複するディーラー情報の追加はエラーになる', () => {
    const { result } = renderHook(() => useBooths());
    act(() => {
      result.current.addBooth(createInput());
    });
    act(() => {
      const res = result.current.addBooth(createInput());
      expect(res).toEqual({
        ok: false,
        error: 'このホール・島番号・卓番号の組み合わせは既に登録されています',
      });
    });
    expect(result.current.booths).toHaveLength(1);
  });

  it('updateBoothでディーラー情報の内容を更新できる', () => {
    const { result } = renderHook(() => useBooths());
    act(() => {
      result.current.addBooth(createInput());
    });
    const id = result.current.booths[0].id;
    act(() => {
      const res = result.current.updateBooth(id, createInput({ memo: '更新後メモ' }));
      expect(res.ok).toBe(true);
    });
    expect(result.current.booths[0].memo).toBe('更新後メモ');
  });

  it('updateBoothで自分自身は重複チェックから除外される', () => {
    const { result } = renderHook(() => useBooths());
    act(() => {
      result.current.addBooth(createInput());
    });
    const id = result.current.booths[0].id;
    act(() => {
      const res = result.current.updateBooth(id, createInput({ memo: '同じ場所のまま更新' }));
      expect(res.ok).toBe(true);
    });
  });

  it('updateBoothで他のディーラー情報と重複する場合はエラーになる', () => {
    const { result } = renderHook(() => useBooths());
    act(() => {
      result.current.addBooth(createInput({ boothNumber: '01' }));
    });
    act(() => {
      result.current.addBooth(createInput({ boothNumber: '02' }));
    });
    const targetId = result.current.booths[1].id;
    act(() => {
      const res = result.current.updateBooth(targetId, createInput({ boothNumber: '01' }));
      expect(res.ok).toBe(false);
    });
    expect(result.current.booths[1].boothNumber).toBe('02');
  });

  it('deleteBoothでディーラー情報を削除できる', () => {
    const { result } = renderHook(() => useBooths());
    act(() => {
      result.current.addBooth(createInput());
    });
    const id = result.current.booths[0].id;
    act(() => {
      result.current.deleteBooth(id);
    });
    expect(result.current.booths).toEqual([]);
  });

  it('toggleVisitedで訪問済みにするとvisitedAtが記録され、解除するとnullに戻る', () => {
    const { result } = renderHook(() => useBooths());
    act(() => {
      result.current.addBooth(createInput({ visited: false }));
    });
    const id = result.current.booths[0].id;
    expect(result.current.booths[0].visitedAt).toBeNull();
    act(() => {
      result.current.toggleVisited(id);
    });
    expect(result.current.booths[0].visitedAt).not.toBeNull();
    act(() => {
      result.current.toggleVisited(id);
    });
    expect(result.current.booths[0].visitedAt).toBeNull();
  });

  it('replaceAllで全データを置き換える', () => {
    const { result } = renderHook(() => useBooths());
    act(() => {
      result.current.addBooth(createInput());
    });
    const replacement = [createTestBooth({ id: 'new-1' })];
    act(() => {
      result.current.replaceAll(replacement);
    });
    expect(result.current.booths).toEqual(replacement);
  });

  it('removeTagFromAllBoothsで該当タグIDを全ディーラー情報から取り除く', () => {
    const { result } = renderHook(() => useBooths());
    act(() => {
      result.current.addBooth(createInput({ tags: ['tag-a', 'tag-b'] }));
    });
    act(() => {
      result.current.addBooth(createInput({ boothNumber: '02', tags: ['tag-b'] }));
    });
    act(() => {
      result.current.removeTagFromAllBooths('tag-b');
    });
    expect(result.current.booths[0].tags).toEqual(['tag-a']);
    expect(result.current.booths[1].tags).toEqual([]);
  });

  it('mergeBoothsで重複しないディーラー情報のみ追加し、件数を返す', () => {
    const { result } = renderHook(() => useBooths());
    act(() => {
      result.current.addBooth(createInput({ hall: 3, space: '01', boothNumber: '01' }));
    });
    const imported = [
      createTestBooth({ id: 'dup', hall: 3, space: '01', boothNumber: '01' }),
      createTestBooth({ id: 'new', hall: 4, space: '02', boothNumber: '02' }),
    ];
    act(() => {
      const res = result.current.mergeBooths(imported);
      expect(res).toEqual({ addedCount: 1, skippedCount: 1 });
    });
    expect(result.current.booths).toHaveLength(2);
    expect(result.current.booths.some((b) => b.id === 'new')).toBe(true);
  });
});
