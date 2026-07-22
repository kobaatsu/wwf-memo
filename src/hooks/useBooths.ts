import { useCallback, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { AddBoothInput, Booth, BoothMutationResult } from '../types/booth';
import { isDuplicateBooth, loadBooths, saveBooths } from '../utils/boothStorage';

const DUPLICATE_ERROR = 'このホール・スペース・ブースの組み合わせは既に登録されています';

export interface MergeResult {
  addedCount: number;
  skippedCount: number;
}

export interface UseBoothsResult {
  booths: Booth[];
  addBooth: (input: AddBoothInput) => BoothMutationResult;
  updateBooth: (id: string, input: AddBoothInput) => BoothMutationResult;
  deleteBooth: (id: string) => void;
  toggleVisited: (id: string) => void;
  replaceAll: (booths: Booth[]) => void;
  mergeBooths: (imported: Booth[]) => MergeResult;
  removeTagFromAllBooths: (tagId: string) => void;
}

export function useBooths(): UseBoothsResult {
  const [booths, setBooths] = useState<Booth[]>(() => loadBooths());

  useEffect(() => {
    saveBooths(booths);
  }, [booths]);

  const addBooth = useCallback(
    (input: AddBoothInput): BoothMutationResult => {
      if (isDuplicateBooth(booths, input.hall, input.space, input.boothNumber)) {
        return { ok: false, error: DUPLICATE_ERROR };
      }
      const now = new Date().toISOString();
      const { visited, ...rest } = input;
      const newBooth: Booth = {
        ...rest,
        id: uuidv4(),
        visitedAt: visited ? now : null,
        createdAt: now,
        updatedAt: now,
      };
      setBooths([...booths, newBooth]);
      return { ok: true };
    },
    [booths],
  );

  const updateBooth = useCallback(
    (id: string, input: AddBoothInput): BoothMutationResult => {
      if (isDuplicateBooth(booths, input.hall, input.space, input.boothNumber, id)) {
        return { ok: false, error: DUPLICATE_ERROR };
      }
      const now = new Date().toISOString();
      const { visited, ...rest } = input;
      setBooths(
        booths.map((b) => {
          if (b.id !== id) return b;
          const wasVisited = b.visitedAt !== null;
          const visitedAt = visited === wasVisited ? b.visitedAt : visited ? now : null;
          return { ...b, ...rest, visitedAt, updatedAt: now };
        }),
      );
      return { ok: true };
    },
    [booths],
  );

  const deleteBooth = useCallback((id: string) => {
    setBooths((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const toggleVisited = useCallback((id: string) => {
    setBooths((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        const now = new Date().toISOString();
        const visitedAt = b.visitedAt !== null ? null : now;
        return { ...b, visitedAt, updatedAt: now };
      }),
    );
  }, []);

  const replaceAll = useCallback((next: Booth[]) => {
    setBooths(next);
  }, []);

  const mergeBooths = useCallback(
    (imported: Booth[]): MergeResult => {
      const next = [...booths];
      let addedCount = 0;
      let skippedCount = 0;
      for (const booth of imported) {
        if (isDuplicateBooth(next, booth.hall, booth.space, booth.boothNumber)) {
          skippedCount += 1;
          continue;
        }
        next.push(booth);
        addedCount += 1;
      }
      setBooths(next);
      return { addedCount, skippedCount };
    },
    [booths],
  );

  const removeTagFromAllBooths = useCallback((tagId: string) => {
    setBooths((prev) =>
      prev.map((b) =>
        b.tags.includes(tagId) ? { ...b, tags: b.tags.filter((t) => t !== tagId) } : b,
      ),
    );
  }, []);

  return {
    booths,
    addBooth,
    updateBooth,
    deleteBooth,
    toggleVisited,
    replaceAll,
    mergeBooths,
    removeTagFromAllBooths,
  };
}
