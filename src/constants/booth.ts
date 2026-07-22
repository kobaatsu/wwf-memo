export const STORAGE_KEY = 'wf-todo:booths:v1';
export const TAG_STORAGE_KEY = 'wf-todo:tags:v1';
export const TERMS_AGREED_STORAGE_KEY = 'wf-todo:terms-agreed:v1';

export const HALL_OPTIONS = [2, 3, 4, 5, 6] as const;

export const SPACE_MIN = 1;
export const SPACE_MAX = 40;
export const BOOTH_MIN = 1;
export const BOOTH_MAX = 20;

export function getHallLabel(hall: number): string {
  return `${hall}ホール`;
}
