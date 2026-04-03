import type { PlayerState } from '../types/player'
import { sumRoutePointsFromCounts } from './routePoints'

export type ScoreBreakdown = {
  routePoints: number
  ticketPoints: number
  stationBonus: number
  expressBonus: number
  total: number
  completedTicketsCount: number
}

function clampStations(n: number): number {
  return Math.min(3, Math.max(0, Math.floor(n)))
}

export function computeRoutePoints(player: PlayerState): number {
  if (player.routePointsMode === 'manual') {
    const v = Number(player.manualRoutePoints)
    return Number.isFinite(v) ? Math.max(0, Math.round(v)) : 0
  }
  return sumRoutePointsFromCounts(player.routeCounts)
}

export function computeTicketPoints(player: PlayerState): number {
  return player.tickets.reduce((sum, t) => {
    const p = Math.max(0, Math.round(Number(t.points)) || 0)
    return sum + (t.completed ? p : -p)
  }, 0)
}

export function computeStationBonus(unusedStations: number): number {
  return clampStations(unusedStations) * 4
}

export function countCompletedTickets(player: PlayerState): number {
  return player.tickets.filter((t) => t.completed).length
}

export function computePlayerBreakdown(player: PlayerState): ScoreBreakdown {
  const routePoints = computeRoutePoints(player)
  const ticketPoints = computeTicketPoints(player)
  const stationBonus = computeStationBonus(player.unusedStations)
  const expressBonus = player.europeanExpress ? 10 : 0
  const completedTicketsCount = countCompletedTickets(player)
  return {
    routePoints,
    ticketPoints,
    stationBonus,
    expressBonus,
    total: routePoints + ticketPoints + stationBonus + expressBonus,
    completedTicketsCount,
  }
}
