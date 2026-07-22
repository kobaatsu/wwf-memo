import { describe, expect, it } from 'vitest';
import { buildBoothCodeDisplay, formatBoothCodeInput, parseBoothCode } from './boothCode';

describe('formatBoothCodeInput', () => {
  it('5桁の数字をホール-スペース-ブース番号の形式に整形する', () => {
    expect(formatBoothCodeInput('30511')).toBe('3-05-11');
  });

  it('入力途中の桁数でも整形できる', () => {
    expect(formatBoothCodeInput('3')).toBe('3');
    expect(formatBoothCodeInput('30')).toBe('3-0');
    expect(formatBoothCodeInput('305')).toBe('3-05');
    expect(formatBoothCodeInput('3051')).toBe('3-05-1');
  });

  it('数字以外の文字を除去する', () => {
    expect(formatBoothCodeInput('あ3-05-11a')).toBe('3-05-11');
  });

  it('全角数字を半角に変換してから整形する', () => {
    expect(formatBoothCodeInput('３０５１１')).toBe('3-05-11');
  });

  it('6桁目以降は無視する', () => {
    expect(formatBoothCodeInput('305119999')).toBe('3-05-11');
  });

  it('空文字は空文字のまま', () => {
    expect(formatBoothCodeInput('')).toBe('');
  });
});

describe('parseBoothCode', () => {
  it('整形済み文字列をホール・スペース・ブース番号に分解する', () => {
    expect(parseBoothCode('3-05-11')).toEqual({ hall: 3, space: '05', boothNumber: '11' });
  });

  it('ハイフンなしの5桁数字も分解できる', () => {
    expect(parseBoothCode('30511')).toEqual({ hall: 3, space: '05', boothNumber: '11' });
  });

  it('全角数字が含まれていても半角換算で分解する', () => {
    expect(parseBoothCode('３-０５-１１')).toEqual({ hall: 3, space: '05', boothNumber: '11' });
  });

  it('桁数が不足している場合は null を返す', () => {
    expect(parseBoothCode('3-05-1')).toBeNull();
    expect(parseBoothCode('')).toBeNull();
  });

  it('ホールが定義された範囲外の場合は null を返す', () => {
    expect(parseBoothCode('1-05-11')).toBeNull();
    expect(parseBoothCode('7-05-11')).toBeNull();
    expect(parseBoothCode('0-05-11')).toBeNull();
  });
});

describe('buildBoothCodeDisplay', () => {
  it('hall/space/boothNumberから表示用文字列を組み立てる', () => {
    expect(buildBoothCodeDisplay(3, '05', '11')).toBe('3-05-11');
  });

  it('space/boothNumberが1桁の場合は0埋めする', () => {
    expect(buildBoothCodeDisplay(3, '5', '1')).toBe('3-05-01');
  });

  it('hallが空文字の場合は空文字を返す', () => {
    expect(buildBoothCodeDisplay('', '05', '11')).toBe('');
  });
});
