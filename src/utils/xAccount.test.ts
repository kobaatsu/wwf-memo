import { describe, expect, it } from 'vitest';
import { parseXAccount } from './xAccount';

describe('parseXAccount', () => {
  it('素のユーザー名はそのまま返す', () => {
    expect(parseXAccount('example_user')).toBe('example_user');
  });

  it('先頭の@を除去する', () => {
    expect(parseXAccount('@example_user')).toBe('example_user');
  });

  it('x.comのプロフィールURLからユーザー名を抽出する', () => {
    expect(parseXAccount('https://x.com/example_user')).toBe('example_user');
  });

  it('twitter.comのプロフィールURLからユーザー名を抽出する', () => {
    expect(parseXAccount('https://twitter.com/example_user')).toBe('example_user');
  });

  it('wwwありのURLからも抽出する', () => {
    expect(parseXAccount('https://www.x.com/example_user')).toBe('example_user');
  });

  it('httpのURLからも抽出する', () => {
    expect(parseXAccount('http://x.com/example_user')).toBe('example_user');
  });

  it('クエリパラメータ付きURLからも抽出する', () => {
    expect(parseXAccount('https://x.com/example_user?s=20')).toBe('example_user');
  });

  it('末尾スラッシュ付きURLからも抽出する', () => {
    expect(parseXAccount('https://x.com/example_user/')).toBe('example_user');
  });

  it('前後の空白を除去する', () => {
    expect(parseXAccount('  example_user  ')).toBe('example_user');
  });

  it('空文字は空文字のまま', () => {
    expect(parseXAccount('')).toBe('');
  });
});
