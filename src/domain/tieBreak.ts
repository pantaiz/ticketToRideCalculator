import type { ScoreBreakdown } from './playerTotal'

export type PlayerComputed = {
  id: string
  name: string
  unusedStations: number
  europeanExpress: boolean
} & ScoreBreakdown

/** Лексикографическое сравнение по убыванию: кто «сильнее» для тай-брейка. */
function sortKey(p: PlayerComputed): [number, number, number, number] {
  return [
    p.total,
    p.completedTicketsCount,
    p.unusedStations,
    p.europeanExpress ? 1 : 0,
  ]
}

export function comparePlayersTieBreak(a: PlayerComputed, b: PlayerComputed): number {
  const ka = sortKey(a)
  const kb = sortKey(b)
  for (let i = 0; i < ka.length; i++) {
    if (ka[i] !== kb[i]) return kb[i] - ka[i]
  }
  return 0
}

export function getWinners(players: PlayerComputed[]): PlayerComputed[] {
  if (players.length === 0) return []
  const best = [...players].sort(comparePlayersTieBreak)[0]
  return players.filter((p) => comparePlayersTieBreak(p, best) === 0)
}

/** Игроки с максимальной суммой очков (до тай-брейка по правилам). */
export function leadersByTotalOnly(players: PlayerComputed[]): PlayerComputed[] {
  if (players.length === 0) return []
  const max = Math.max(...players.map((p) => p.total))
  return players.filter((p) => p.total === max)
}

export function needsTieBreakHint(players: PlayerComputed[]): boolean {
  return leadersByTotalOnly(players).length > 1
}
