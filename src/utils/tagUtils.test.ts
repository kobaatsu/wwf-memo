import { describe, expect, it } from 'vitest';
import { collectAllTags, parseTagsInput } from './tagUtils';
import { createTestBooth } from './testHelpers';

describe('parseTagsInput', () => {
  it('カンマ区切りをトリムして配列にする', () => {
    expect(parseTagsInput(' 鎧,  ロボ ,SF ')).toEqual(['鎧', 'ロボ', 'SF']);
  });

  it('空文字要素を除去する', () => {
    expect(parseTagsInput('鎧,,ロボ,')).toEqual(['鎧', 'ロボ']);
  });

  it('重複を除去する', () => {
    expect(parseTagsInput('鎧,鎧,ロボ')).toEqual(['鎧', 'ロボ']);
  });

  it('空文字列の場合は空配列を返す', () => {
    expect(parseTagsInput('')).toEqual([]);
  });
});

describe('collectAllTags', () => {
  it('出現頻度の降順で返す', () => {
    const booths = [
      createTestBooth({ tags: ['鎧', 'ロボ'] }),
      createTestBooth({ tags: ['鎧'] }),
      createTestBooth({ tags: ['SF'] }),
    ];
    expect(collectAllTags(booths)).toEqual(['鎧', 'SF', 'ロボ']);
  });

  it('同頻度の場合はアルファベット順で返す', () => {
    const booths = [createTestBooth({ tags: ['b', 'a'] })];
    expect(collectAllTags(booths)).toEqual(['a', 'b']);
  });

  it('ブースが空の場合は空配列を返す', () => {
    expect(collectAllTags([])).toEqual([]);
  });
});
