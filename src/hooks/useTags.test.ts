import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useTags } from './useTags';
import type { AddTagInput } from '../types/booth';

function createInput(overrides: Partial<AddTagInput> = {}): AddTagInput {
  return {
    name: 'テストタグ',
    color: '#F44336',
    ...overrides,
  };
}

describe('useTags', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('初期状態は空配列', () => {
    const { result } = renderHook(() => useTags());
    expect(result.current.tags).toEqual([]);
  });

  it('addTagでタグを追加できる', () => {
    const { result } = renderHook(() => useTags());
    act(() => {
      const res = result.current.addTag(createInput());
      expect(res.ok).toBe(true);
    });
    expect(result.current.tags).toHaveLength(1);
    expect(result.current.tags[0]).toMatchObject({ name: 'テストタグ', color: '#F44336' });
  });

  it('重複するタグ名の追加はエラーになる', () => {
    const { result } = renderHook(() => useTags());
    act(() => {
      result.current.addTag(createInput());
    });
    act(() => {
      const res = result.current.addTag(createInput());
      expect(res).toEqual({ ok: false, error: 'このタグ名は既に使用されています' });
    });
    expect(result.current.tags).toHaveLength(1);
  });

  it('updateTagで名前と色を更新できる', () => {
    const { result } = renderHook(() => useTags());
    act(() => {
      result.current.addTag(createInput());
    });
    const id = result.current.tags[0].id;
    act(() => {
      const res = result.current.updateTag(id, createInput({ name: '更新後', color: '#2196F3' }));
      expect(res.ok).toBe(true);
    });
    expect(result.current.tags[0]).toMatchObject({ name: '更新後', color: '#2196F3' });
  });

  it('updateTagで自分自身は重複チェックから除外される', () => {
    const { result } = renderHook(() => useTags());
    act(() => {
      result.current.addTag(createInput());
    });
    const id = result.current.tags[0].id;
    act(() => {
      const res = result.current.updateTag(id, createInput({ color: '#2196F3' }));
      expect(res.ok).toBe(true);
    });
  });

  it('deleteTagでタグを削除しコールバックを呼ぶ', () => {
    const onDeleteTag = vi.fn();
    const { result } = renderHook(() => useTags(onDeleteTag));
    act(() => {
      result.current.addTag(createInput());
    });
    const id = result.current.tags[0].id;
    act(() => {
      result.current.deleteTag(id);
    });
    expect(result.current.tags).toEqual([]);
    expect(onDeleteTag).toHaveBeenCalledWith(id);
  });

  it('mergeTagsで重複しないIDのタグのみ追加する', () => {
    const { result } = renderHook(() => useTags());
    act(() => {
      result.current.addTag(createInput());
    });
    const existingId = result.current.tags[0].id;
    const imported = [
      { id: existingId, name: 'インポート済み同ID', color: '#000000' },
      { id: 'new-id', name: '新規タグ', color: '#111111' },
    ];
    act(() => {
      result.current.mergeTags(imported);
    });
    expect(result.current.tags).toHaveLength(2);
    expect(result.current.tags.find((t) => t.id === existingId)?.name).toBe('テストタグ');
    expect(result.current.tags.some((t) => t.id === 'new-id')).toBe(true);
  });
});
