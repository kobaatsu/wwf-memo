import type { Booth } from '../types/booth';

export interface BoothFilterCondition {
  hall: number | 'all';
  tag: string | 'all';
  hideVisited: boolean;
}

export function filterBooths(booths: Booth[], cond: BoothFilterCondition): Booth[] {
  return booths.filter((b) => {
    if (cond.hall !== 'all' && b.hall !== cond.hall) return false;
    if (cond.tag !== 'all' && !b.tags.includes(cond.tag)) return false;
    if (cond.hideVisited && b.visitedAt !== null) return false;
    return true;
  });
}
