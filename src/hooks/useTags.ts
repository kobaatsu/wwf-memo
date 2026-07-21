import { useCallback, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { AddTagInput, Tag, TagMutationResult } from '../types/booth';
import { isDuplicateTagName, loadTags, saveTags } from '../utils/tagStorage';

const DUPLICATE_NAME_ERROR = 'このタグ名は既に使用されています';

export interface UseTagsResult {
  tags: Tag[];
  addTag: (input: AddTagInput) => TagMutationResult;
  updateTag: (id: string, input: AddTagInput) => TagMutationResult;
  deleteTag: (id: string) => void;
  replaceAllTags: (tags: Tag[]) => void;
  mergeTags: (imported: Tag[]) => void;
}

export function useTags(onDeleteTag?: (id: string) => void): UseTagsResult {
  const [tags, setTags] = useState<Tag[]>(() => loadTags());

  useEffect(() => {
    saveTags(tags);
  }, [tags]);

  const addTag = useCallback(
    (input: AddTagInput): TagMutationResult => {
      if (isDuplicateTagName(tags, input.name)) {
        return { ok: false, error: DUPLICATE_NAME_ERROR };
      }
      const newTag: Tag = { ...input, id: uuidv4() };
      setTags([...tags, newTag]);
      return { ok: true };
    },
    [tags],
  );

  const updateTag = useCallback(
    (id: string, input: AddTagInput): TagMutationResult => {
      if (isDuplicateTagName(tags, input.name, id)) {
        return { ok: false, error: DUPLICATE_NAME_ERROR };
      }
      setTags(tags.map((t) => (t.id === id ? { ...t, ...input } : t)));
      return { ok: true };
    },
    [tags],
  );

  const deleteTag = useCallback(
    (id: string) => {
      setTags((prev) => prev.filter((t) => t.id !== id));
      onDeleteTag?.(id);
    },
    [onDeleteTag],
  );

  const replaceAllTags = useCallback((next: Tag[]) => {
    setTags(next);
  }, []);

  const mergeTags = useCallback((imported: Tag[]) => {
    setTags((prev) => {
      const existingIds = new Set(prev.map((t) => t.id));
      const additions = imported.filter((t) => !existingIds.has(t.id));
      return [...prev, ...additions];
    });
  }, []);

  return { tags, addTag, updateTag, deleteTag, replaceAllTags, mergeTags };
}
