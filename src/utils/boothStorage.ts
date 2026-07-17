import type { Booth } from '../types/booth';
import { STORAGE_KEY } from '../constants/booth';

export function loadBooths(): Booth[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Booth[]) : [];
  } catch {
    return [];
  }
}

export function saveBooths(booths: Booth[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(booths));
}

function normalizeNumberString(value: string): string {
  return value.trim().padStart(2, '0');
}

export function isDuplicateBooth(
  booths: Booth[],
  hall: number,
  space: string,
  boothNumber: string,
  excludeId?: string,
): boolean {
  return booths.some(
    (b) =>
      b.id !== excludeId &&
      b.hall === hall &&
      normalizeNumberString(b.space) === normalizeNumberString(space) &&
      normalizeNumberString(b.boothNumber) === normalizeNumberString(boothNumber),
  );
}
