export type RoutePointsMode = 'byLength' | 'manual'

export type TicketRow = {
  id: string
  points: number
  completed: boolean
}

export type PlayerState = {
  id: string
  name: string
  routePointsMode: RoutePointsMode
  /** Количество построенных связей для каждой длины (1–6 и 8) */
  routeCounts: Record<1 | 2 | 3 | 4 | 5 | 6 | 8, number>
  /** Очки за пути с дорожного счётчика (если режим manual) */
  manualRoutePoints: number
  tickets: TicketRow[]
  /** Неиспользованные станции, 0–3 */
  unusedStations: number
  europeanExpress: boolean
}

export const ROUTE_LENGTHS = [1, 2, 3, 4, 5, 6, 8] as const
export type RouteLength = (typeof ROUTE_LENGTHS)[number]

export function emptyRouteCounts(): Record<RouteLength, number> {
  return { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 8: 0 }
}
