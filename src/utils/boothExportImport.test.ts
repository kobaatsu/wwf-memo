import { describe, expect, it } from 'vitest';
import { buildExportData, parseImportedJson } from './boothExportImport';
import { createTestBooth, createTestTag } from './testHelpers';

describe('buildExportData', () => {
  it('schemaVersionとexportedAt、booths、tagsを含むデータを構築する', () => {
    const booths = [createTestBooth()];
    const tags = [createTestTag()];
    const result = buildExportData(booths, tags);
    expect(result.schemaVersion).toBe(2);
    expect(result.booths).toEqual(booths);
    expect(result.tags).toEqual(tags);
    expect(typeof result.exportedAt).toBe('string');
  });
});

describe('parseImportedJson', () => {
  it('正常なJSONを解析できる', () => {
    const booths = [createTestBooth()];
    const tags = [createTestTag()];
    const json = JSON.stringify(buildExportData(booths, tags));
    const result = parseImportedJson(json);
    expect(result).toEqual({ ok: true, booths, tags });
  });

  it('tagsフィールドがない旧形式のJSONも解析できる', () => {
    const booths = [createTestBooth()];
    const json = JSON.stringify({ schemaVersion: 1, exportedAt: '2026-01-01', booths });
    const result = parseImportedJson(json);
    expect(result).toEqual({ ok: true, booths, tags: [] });
  });

  it('壊れたJSONの場合はエラーを返す', () => {
    const result = parseImportedJson('{invalid');
    expect(result).toEqual({ ok: false, error: 'JSONの解析に失敗しました' });
  });

  it('boothsフィールドがないJSONの場合はエラーを返す', () => {
    const result = parseImportedJson(JSON.stringify({ foo: 'bar' }));
    expect(result.ok).toBe(false);
  });

  it('boothsが配列でない場合はエラーを返す', () => {
    const result = parseImportedJson(JSON.stringify({ booths: 'not-array' }));
    expect(result.ok).toBe(false);
  });

  it('ディーラー情報に要素の必須フィールドが不足している場合はエラーを返す', () => {
    const json = JSON.stringify({ booths: [{ id: '1', hall: 3 }] });
    const result = parseImportedJson(json);
    expect(result).toEqual({ ok: false, error: 'ディーラー情報の一部が不正です' });
  });

  it('タグ要素の必須フィールドが不足している場合はエラーを返す', () => {
    const booths = [createTestBooth()];
    const json = JSON.stringify({ booths, tags: [{ id: '1' }] });
    const result = parseImportedJson(json);
    expect(result).toEqual({ ok: false, error: 'タグデータの一部が不正です' });
  });
});
