import type { Booth } from '../types/booth';

export interface BoothFilterCondition {
  hall: number | 'all';
  tag: string | 'all';
  visited: 'all' | 'visited' | 'unvisited';
}

export function filterBooths(booths: Booth[], cond: BoothFilterCondition): Booth[] {
  return booths.filter((b) => {
    if (cond.hall !== 'all' && b.hall !== cond.hall) return false;
    if (cond.tag !== 'all' && !b.tags.includes(cond.tag)) return false;
    if (cond.visited === 'visited' && b.visitedAt === null) return false;
    if (cond.visited === 'unvisited' && b.visitedAt !== null) return false;
    return true;
  });
}
