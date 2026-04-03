import { ROUTE_LENGTHS, type RouteLength } from '../types/player'

/** Очки за одну связь данной длины (памятка TTR / Европа, включая 8 вагонов) */
export const POINTS_BY_LENGTH: Record<RouteLength, number> = {
  1: 1,
  2: 2,
  3: 4,
  4: 7,
  5: 10,
  6: 15,
  8: 21,
}

export function sumRoutePointsFromCounts(
  counts: Partial<Record<RouteLength, number>>,
): number {
  let total = 0
  for (const len of ROUTE_LENGTHS) {
    const n = Math.max(0, Math.floor(Number(counts[len] ?? 0)))
    total += n * POINTS_BY_LENGTH[len]
  }
  return total
}
