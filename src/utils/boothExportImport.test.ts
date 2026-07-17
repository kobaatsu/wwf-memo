import { describe, expect, it } from 'vitest';
import { buildExportData, parseImportedJson } from './boothExportImport';
import { createTestBooth } from './testHelpers';

describe('buildExportData', () => {
  it('schemaVersionとexportedAt、boothsを含むデータを構築する', () => {
    const booths = [createTestBooth()];
    const result = buildExportData(booths);
    expect(result.schemaVersion).toBe(1);
    expect(result.booths).toEqual(booths);
    expect(typeof result.exportedAt).toBe('string');
  });
});

describe('parseImportedJson', () => {
  it('正常なJSONを解析できる', () => {
    const booths = [createTestBooth()];
    const json = JSON.stringify(buildExportData(booths));
    const result = parseImportedJson(json);
    expect(result).toEqual({ ok: true, booths });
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

  it('ブース要素の必須フィールドが不足している場合はエラーを返す', () => {
    const json = JSON.stringify({ booths: [{ id: '1', hall: 3 }] });
    const result = parseImportedJson(json);
    expect(result).toEqual({ ok: false, error: 'ブースデータの一部が不正です' });
  });
});
