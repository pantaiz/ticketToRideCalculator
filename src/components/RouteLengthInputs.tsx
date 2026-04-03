import type { PlayerState, RouteLength, RoutePointsMode } from '../types/player'
import { POINTS_BY_LENGTH } from '../domain/routePoints'
import { ROUTE_LENGTHS } from '../types/player'
import { Stepper } from './Stepper'

const ROUTE_COUNT_MAX = 30
const MANUAL_ROUTE_MAX = 999

type Props = {
  player: PlayerState
  onChangeMode: (mode: RoutePointsMode) => void
  onChangeManualPoints: (value: number) => void
  onChangeCount: (length: RouteLength, value: number) => void
}

export function RouteLengthInputs({
  player,
  onChangeMode,
  onChangeManualPoints,
  onChangeCount,
}: Props) {
  return (
    <section className="panel-section" aria-labelledby="route-points-heading">
      <h3 id="route-points-heading" className="panel-section-title">
        Очки за проложенные пути
      </h3>
      <div className="route-mode">
        <label className="radio-label">
          <input
            type="radio"
            name={`route-mode-${player.id}`}
            checked={player.routePointsMode === 'byLength'}
            onChange={() => onChangeMode('byLength')}
          />
          По длине связей
        </label>
        <label className="radio-label">
          <input
            type="radio"
            name={`route-mode-${player.id}`}
            checked={player.routePointsMode === 'manual'}
            onChange={() => onChangeMode('manual')}
          />
          С дорожного счётчика
        </label>
      </div>

      {player.routePointsMode === 'manual' ? (
        <div className="field-label">
          <span>Очки за пути (уже на счётчике)</span>
          <Stepper
            value={player.manualRoutePoints}
            min={0}
            max={MANUAL_ROUTE_MAX}
            onChange={onChangeManualPoints}
            ariaLabel="Очки за пути с дорожного счётчика"
            quickStep={10}
          />
        </div>
      ) : (
        <div className="route-grid">
          {ROUTE_LENGTHS.map((len) => (
            <div key={len} className="route-cell">
              <span className="route-cell-label">
                {len} ваг.
                <small className="route-cell-pts">
                  ×{POINTS_BY_LENGTH[len]} очк.
                </small>
              </span>
              <Stepper
                value={player.routeCounts[len]}
                min={0}
                max={ROUTE_COUNT_MAX}
                onChange={(n) => onChangeCount(len, n)}
                ariaLabel={`Связей длиной ${len} вагонов`}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
