import type { Booth } from '../types/booth';

export type BoothSortKey = 'location' | 'visited';

export function sortBooths(booths: Booth[], key: BoothSortKey): Booth[] {
  const sorted = [...booths];
  if (key === 'location') {
    sorted.sort(
      (a, b) =>
        a.hall - b.hall ||
        Number(a.space) - Number(b.space) ||
        Number(a.boothNumber) - Number(b.boothNumber),
    );
  } else {
    sorted.sort((a, b) => Number(a.visitedAt !== null) - Number(b.visitedAt !== null));
  }
  return sorted;
}
