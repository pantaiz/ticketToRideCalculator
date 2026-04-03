import { computePlayerBreakdown } from '../domain/playerTotal'
import {
  comparePlayersTieBreak,
  getWinners,
  needsTieBreakHint,
  type PlayerComputed,
} from '../domain/tieBreak'
import type { PlayerState } from '../types/player'

type Props = {
  players: PlayerState[]
}

function toComputed(p: PlayerState): PlayerComputed {
  const b = computePlayerBreakdown(p)
  return {
    id: p.id,
    name: p.name.trim() || 'Без имени',
    unusedStations: p.unusedStations,
    europeanExpress: p.europeanExpress,
    ...b,
  }
}

export function ScoreSummary({ players }: Props) {
  const computed = players.map(toComputed)
  const sorted = [...computed].sort(comparePlayersTieBreak)
  const winners = getWinners(computed)
  const tiedOnPoints = needsTieBreakHint(computed)
  const maxTotal =
    computed.length > 0 ? Math.max(...computed.map((c) => c.total)) : 0

  return (
    <section className="score-summary" aria-labelledby="summary-heading">
      <h2 id="summary-heading" className="summary-title">
        Итог
      </h2>
      <div className="summary-table-wrap">
        <table className="summary-table">
          <thead>
            <tr>
              <th scope="col">Игрок</th>
              <th scope="col">Пути</th>
              <th scope="col">Билеты</th>
              <th scope="col">Станции</th>
              <th scope="col">Экспресс</th>
              <th scope="col">Всего</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => (
              <tr key={row.id}>
                <th scope="row">{row.name}</th>
                <td>{row.routePoints}</td>
                <td>
                  {row.ticketPoints >= 0 ? '+' : ''}
                  {row.ticketPoints}{' '}
                  <span className="muted small">
                    ({row.completedTicketsCount} вып.)
                  </span>
                </td>
                <td>+{row.stationBonus}</td>
                <td>{row.expressBonus ? `+${row.expressBonus}` : '—'}</td>
                <td className="summary-total">{row.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="winner-box">
        {winners.length === 1 ? (
          <p>
            <strong>Победитель:</strong> {winners[0].name} —{' '}
            <strong>{winners[0].total}</strong> очков
          </p>
        ) : (
          <p>
            <strong>Победители (ничья по правилам тай-брейка):</strong>{' '}
            {winners.map((w) => w.name).join(', ')} — по{' '}
            <strong>{winners[0]?.total}</strong> очков
          </p>
        )}
      </div>

      {tiedOnPoints && (
        <p className="tie-hint" role="note">
          Несколько игроков набрали одинаковую сумму очков ({maxTotal}). По правилам затем сравнивают: кто выполнил больше карт маршрутов;
          при равенстве — у кого больше неиспользованных станций; если всё ещё
          ничья — победитель с картой «Европейский экспресс». Калькулятор уже
          учёл эту цепочку при выборе победителя выше.
        </p>
      )}
    </section>
  )
}
