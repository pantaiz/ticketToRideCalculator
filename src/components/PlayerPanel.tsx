import type { PlayerState, RouteLength, RoutePointsMode } from '../types/player'
import { RouteLengthInputs } from './RouteLengthInputs'
import { TicketRows } from './TicketRows'
import { Stepper } from './Stepper'

function newTicketId(): string {
  return globalThis.crypto?.randomUUID?.() ??
    `t-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

type Props = {
  player: PlayerState
  canRemove: boolean
  onUpdate: (patch: Partial<PlayerState> | ((p: PlayerState) => PlayerState)) => void
  onRemove: () => void
}

export function PlayerPanel({ player, canRemove, onUpdate, onRemove }: Props) {
  const setName = (name: string) => onUpdate({ name })

  const setMode = (routePointsMode: RoutePointsMode) =>
    onUpdate({ routePointsMode })

  const setManual = (manualRoutePoints: number) =>
    onUpdate({ manualRoutePoints })

  const setCount = (length: RouteLength, value: number) =>
    onUpdate((p) => ({
      ...p,
      routeCounts: { ...p.routeCounts, [length]: Math.max(0, value) },
    }))

  const addTicket = () =>
    onUpdate((p) => ({
      ...p,
      tickets: [
        ...p.tickets,
        { id: newTicketId(), points: 0, completed: true },
      ],
    }))

  const removeTicket = (ticketId: string) =>
    onUpdate((p) => ({
      ...p,
      tickets: p.tickets.filter((t) => t.id !== ticketId),
    }))

  const changeTicket = (
    ticketId: string,
    patch: Partial<{ points: number; completed: boolean }>,
  ) =>
    onUpdate((p) => ({
      ...p,
      tickets: p.tickets.map((t) =>
        t.id === ticketId ? { ...t, ...patch } : t,
      ),
    }))

  return (
    <article className="player-panel">
      <header className="player-panel-header">
        <label className="field-label field-label--grow">
          <span className="sr-only">Имя</span>
          <input
            type="text"
            className="input-text"
            value={player.name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Имя игрока"
          />
        </label>
        {canRemove && (
          <button
            type="button"
            className="btn btn--ghost"
            onClick={onRemove}
          >
            Убрать
          </button>
        )}
      </header>

      <RouteLengthInputs
        player={player}
        onChangeMode={setMode}
        onChangeManualPoints={setManual}
        onChangeCount={setCount}
      />

      <TicketRows
        playerId={player.id}
        tickets={player.tickets}
        onAdd={addTicket}
        onRemove={removeTicket}
        onChangeTicket={changeTicket}
      />

      <section className="panel-section">
        <h3 className="panel-section-title">Станции и бонусы</h3>
        <div className="field-label">
          <span>Неиспользованные станции (0–3), +4 очка за каждую</span>
          <Stepper
            value={player.unusedStations}
            min={0}
            max={3}
            onChange={(n) => onUpdate({ unusedStations: n })}
            ariaLabel="Неиспользованные станции"
          />
        </div>
        <label className="checkbox-label checkbox-label--block">
          <input
            type="checkbox"
            checked={player.europeanExpress}
            onChange={(e) =>
              onUpdate({ europeanExpress: e.target.checked })
            }
          />
          Европейский экспресс (+10 за самый длинный непрерывный маршрут)
        </label>
      </section>
    </article>
  )
}
