import { beforeEach, describe, expect, it } from 'vitest';
import { isDuplicateBooth, loadBooths, saveBooths } from './boothStorage';
import { STORAGE_KEY } from '../constants/booth';
import { createTestBooth } from './testHelpers';

describe('loadBooths', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('未保存の場合は空配列を返す', () => {
    expect(loadBooths()).toEqual([]);
  });

  it('壊れたJSONの場合は空配列にフォールバックする', () => {
    localStorage.setItem(STORAGE_KEY, '{not valid json');
    expect(loadBooths()).toEqual([]);
  });

  it('配列でないJSONの場合は空配列にフォールバックする', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ foo: 'bar' }));
    expect(loadBooths()).toEqual([]);
  });

  it('保存したデータをそのまま読み出せる', () => {
    const booth = createTestBooth();
    saveBooths([booth]);
    expect(loadBooths()).toEqual([booth]);
  });
});

describe('isDuplicateBooth', () => {
  it('同一のhall/space/boothNumberは重複と判定する', () => {
    const booths = [createTestBooth({ hall: 3, space: '01', boothNumber: '05' })];
    expect(isDuplicateBooth(booths, 3, '01', '05')).toBe(true);
  });

  it('"01"と"1"は正規化して同一と判定する', () => {
    const booths = [createTestBooth({ hall: 3, space: '01', boothNumber: '05' })];
    expect(isDuplicateBooth(booths, 3, '1', '5')).toBe(true);
  });

  it('hallが異なる場合は重複と判定しない', () => {
    const booths = [createTestBooth({ hall: 3, space: '01', boothNumber: '05' })];
    expect(isDuplicateBooth(booths, 4, '01', '05')).toBe(false);
  });

  it('excludeIdで自分自身を除外できる', () => {
    const booths = [createTestBooth({ id: 'self', hall: 3, space: '01', boothNumber: '05' })];
    expect(isDuplicateBooth(booths, 3, '01', '05', 'self')).toBe(false);
  });
});
