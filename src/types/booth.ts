export interface Booth {
  id: string;
  hall: number;
  space: string;
  boothNumber: string;
  memo: string;
  xAccount: string;
  tags: string[];
  visited: boolean;
  createdAt: string;
  updatedAt: string;
}

export type AddBoothInput = Omit<Booth, 'id' | 'createdAt' | 'updatedAt'>;

export interface BoothFormInput {
  hall: number | '';
  space: string;
  boothNumber: string;
  memo: string;
  xAccount: string;
  tags: string[];
  visited: boolean;
}

export interface BoothExportData {
  schemaVersion: 1;
  exportedAt: string;
  booths: Booth[];
}

export type BoothMutationResult = { ok: true } | { ok: false; error: string };
