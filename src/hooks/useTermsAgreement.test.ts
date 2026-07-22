import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useTermsAgreement } from './useTermsAgreement';

describe('useTermsAgreement', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('初期状態は未同意', () => {
    const { result } = renderHook(() => useTermsAgreement());
    expect(result.current.isAgreed).toBe(false);
  });

  it('agreeを呼ぶと同意済みになる', () => {
    const { result } = renderHook(() => useTermsAgreement());
    act(() => {
      result.current.agree();
    });
    expect(result.current.isAgreed).toBe(true);
  });

  it('同意済みの状態はlocalStorageに永続化される', () => {
    const { result, unmount } = renderHook(() => useTermsAgreement());
    act(() => {
      result.current.agree();
    });
    unmount();

    const { result: result2 } = renderHook(() => useTermsAgreement());
    expect(result2.current.isAgreed).toBe(true);
  });
});
