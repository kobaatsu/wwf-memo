import type { Tag } from '../types/booth';
import { TAG_STORAGE_KEY } from '../constants/booth';

export function loadTags(): Tag[] {
  const raw = localStorage.getItem(TAG_STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Tag[]) : [];
  } catch {
    return [];
  }
}

export function saveTags(tags: Tag[]): void {
  localStorage.setItem(TAG_STORAGE_KEY, JSON.stringify(tags));
}

export function isDuplicateTagName(tags: Tag[], name: string, excludeId?: string): boolean {
  return tags.some((t) => t.id !== excludeId && t.name === name);
}
