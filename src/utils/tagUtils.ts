import type { Booth } from '../types/booth';

export function parseTagsInput(text: string): string[] {
  const seen = new Set<string>();
  return text
    .split(',')
    .map((t) => t.trim())
    .filter((t) => t.length > 0)
    .filter((t) => (seen.has(t) ? false : (seen.add(t), true)));
}

export function collectAllTags(booths: Booth[]): string[] {
  const freq = new Map<string, number>();
  for (const b of booths) {
    for (const tag of b.tags) {
      freq.set(tag, (freq.get(tag) ?? 0) + 1);
    }
  }
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tag]) => tag);
}
