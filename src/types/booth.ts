export interface Booth {
  id: string;
  hall: number;
  space: string;
  boothNumber: string;
  memo: string;
  xAccount: string;
  tags: string[];
  visitedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export type AddBoothInput = Omit<Booth, 'id' | 'visitedAt' | 'createdAt' | 'updatedAt'> & {
  visited: boolean;
};

export interface BoothFormInput {
  hall: number | '';
  space: string;
  boothNumber: string;
  memo: string;
  xAccount: string;
  tags: string[];
  visited: boolean;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export type AddTagInput = Omit<Tag, 'id'>;

export type TagMutationResult = { ok: true } | { ok: false; error: string };

export interface BoothExportData {
  schemaVersion: 2;
  exportedAt: string;
  booths: Booth[];
  tags: Tag[];
}

export type BoothMutationResult = { ok: true } | { ok: false; error: string };
