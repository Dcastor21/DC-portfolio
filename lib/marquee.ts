/** Tiles in half the track. Enough to run past the edge of a wide monitor. */
const MIN_TILES = 16;

/**
 * Repeats items until they fill half of a looping row. The row renders this
 * list twice and slides by exactly half, so the loop has no visible jump.
 */
export function fillRow<T>(items: T[]): T[] {
  if (items.length === 0) return [];
  const copies = Math.ceil(MIN_TILES / items.length);
  return Array.from({ length: copies }, () => items).flat();
}
