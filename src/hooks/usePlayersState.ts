import { useCallback, useState } from 'react'
import type { PlayerState } from '../types/player'
import { emptyRouteCounts } from '../types/player'

function newId(): string {
  return globalThis.crypto?.randomUUID?.() ??
    `id-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export function createPlayer(displayName: string): PlayerState {
  return {
    id: newId(),
    name: displayName,
    routePointsMode: 'byLength',
    routeCounts: emptyRouteCounts(),
    manualRoutePoints: 0,
    tickets: [],
    unusedStations: 0,
    europeanExpress: false,
  }
}

export function usePlayersState() {
  const [players, setPlayers] = useState<PlayerState[]>([
    createPlayer('Игрок 1'),
    createPlayer('Игрок 2'),
  ])

  const updatePlayer = useCallback(
    (
      id: string,
      patch: Partial<PlayerState> | ((p: PlayerState) => PlayerState),
    ) => {
      setPlayers((prev) =>
        prev.map((p) => {
          if (p.id !== id) return p
          return typeof patch === 'function' ? patch(p) : { ...p, ...patch }
        }),
      )
    },
    [],
  )

  const addPlayer = useCallback(() => {
    setPlayers((prev) => {
      if (prev.length >= 5) return prev
      return [...prev, createPlayer(`Игрок ${prev.length + 1}`)]
    })
  }, [])

  const removePlayer = useCallback((id: string) => {
    setPlayers((prev) => {
      if (prev.length <= 2) return prev
      return prev.filter((p) => p.id !== id)
    })
  }, [])

  const resetAll = useCallback(() => {
    setPlayers([createPlayer('Игрок 1'), createPlayer('Игрок 2')])
  }, [])

  return { players, updatePlayer, addPlayer, removePlayer, resetAll }
}
