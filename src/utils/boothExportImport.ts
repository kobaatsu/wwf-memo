import type { Booth, BoothExportData } from '../types/booth';

export function buildExportData(booths: Booth[]): BoothExportData {
  return { schemaVersion: 1, exportedAt: new Date().toISOString(), booths };
}

export function downloadBoothsAsJson(booths: Booth[], filename = 'wf-todo-booths.json'): void {
  const data = buildExportData(booths);
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function isValidBooth(value: unknown): value is Booth {
  if (typeof value !== 'object' || value === null) return false;
  const b = value as Record<string, unknown>;
  return (
    typeof b.id === 'string' &&
    typeof b.hall === 'number' &&
    typeof b.space === 'string' &&
    typeof b.boothNumber === 'string' &&
    typeof b.memo === 'string' &&
    typeof b.xAccount === 'string' &&
    Array.isArray(b.tags) &&
    typeof b.visited === 'boolean' &&
    typeof b.createdAt === 'string' &&
    typeof b.updatedAt === 'string'
  );
}

export type ParseImportedJsonResult = { ok: true; booths: Booth[] } | { ok: false; error: string };

export function parseImportedJson(text: string): ParseImportedJsonResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, error: 'JSONの解析に失敗しました' };
  }

  if (typeof parsed !== 'object' || parsed === null || !('booths' in parsed)) {
    return { ok: false, error: 'ファイル形式が不正です' };
  }

  const booths: unknown = (parsed as Record<string, unknown>).booths;
  if (!Array.isArray(booths)) {
    return { ok: false, error: 'ファイル形式が不正です' };
  }

  if (!booths.every(isValidBooth)) {
    return { ok: false, error: 'ブースデータの一部が不正です' };
  }

  return { ok: true, booths };
}

export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('ファイルの読み込みに失敗しました'));
    reader.readAsText(file);
  });
}
