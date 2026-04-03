import type { TicketRow } from '../types/player'

const TICKET_POINTS_MAX = 99

type Props = {
  playerId: string
  tickets: TicketRow[]
  onAdd: () => void
  onRemove: (ticketId: string) => void
  onChangeTicket: (
    ticketId: string,
    patch: Partial<Pick<TicketRow, 'points' | 'completed'>>,
  ) => void
}

export function TicketRows({
  playerId,
  tickets,
  onAdd,
  onRemove,
  onChangeTicket,
}: Props) {
  return (
    <section className="panel-section" aria-labelledby={`tickets-${playerId}`}>
      <div className="panel-section-head">
        <h3 id={`tickets-${playerId}`} className="panel-section-title">
          Карты маршрутов
        </h3>
        <button type="button" className="btn btn--small" onClick={onAdd}>
          + Билет
        </button>
      </div>
      {tickets.length === 0 ? (
        <p className="muted">Нет билетов — добавьте строку.</p>
      ) : (
        <ul className="ticket-list">
          {tickets.map((t) => (
            <li key={t.id} className="ticket-row">
              <label className="ticket-row__points">
                <span className="ticket-row__points-label">Очки с карты</span>
                <input
                  type="number"
                  inputMode="numeric"
                  enterKeyHint="done"
                  className="input-text ticket-row__points-input"
                  min={0}
                  max={TICKET_POINTS_MAX}
                  value={t.points || ''}
                  onChange={(e) => {
                    const raw = e.target.value
                    if (raw === '') {
                      onChangeTicket(t.id, { points: 0 })
                      return
                    }
                    const n = Number.parseInt(raw, 10)
                    if (!Number.isFinite(n)) return
                    onChangeTicket(t.id, {
                      points: Math.min(
                        TICKET_POINTS_MAX,
                        Math.max(0, n),
                      ),
                    })
                  }}
                  aria-label="Очки на карте маршрута"
                />
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={(e) =>
                    onChangeTicket(t.id, { completed: e.target.checked })
                  }
                />
                Выполнен
              </label>
              <button
                type="button"
                className="btn btn--ghost btn--small"
                onClick={() => onRemove(t.id)}
                aria-label="Удалить билет"
              >
                Удалить
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
