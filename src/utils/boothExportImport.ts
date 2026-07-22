import type { Booth, BoothExportData, Tag } from '../types/booth';

export function buildExportData(booths: Booth[], tags: Tag[]): BoothExportData {
  return { schemaVersion: 2, exportedAt: new Date().toISOString(), booths, tags };
}

export function downloadBoothsAsJson(
  booths: Booth[],
  tags: Tag[],
  filename = 'wf-todo-booths.json',
): void {
  const data = buildExportData(booths, tags);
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
    (b.visitedAt === null || typeof b.visitedAt === 'string') &&
    typeof b.createdAt === 'string' &&
    typeof b.updatedAt === 'string'
  );
}

function isValidTag(value: unknown): value is Tag {
  if (typeof value !== 'object' || value === null) return false;
  const t = value as Record<string, unknown>;
  return typeof t.id === 'string' && typeof t.name === 'string' && typeof t.color === 'string';
}

export type ParseImportedJsonResult =
  { ok: true; booths: Booth[]; tags: Tag[] } | { ok: false; error: string };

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

  const tagsRaw: unknown = (parsed as Record<string, unknown>).tags;
  const tags: unknown[] = Array.isArray(tagsRaw) ? tagsRaw : [];
  if (!tags.every(isValidTag)) {
    return { ok: false, error: 'タグデータの一部が不正です' };
  }

  return { ok: true, booths, tags: tags as Tag[] };
}

export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('ファイルの読み込みに失敗しました'));
    reader.readAsText(file);
  });
}
