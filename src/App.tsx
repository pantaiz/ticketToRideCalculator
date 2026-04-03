import { AppLayout } from './components/AppLayout'
import { PlayerPanel } from './components/PlayerPanel'
import { ScoreSummary } from './components/ScoreSummary'
import { usePlayersState } from './hooks/usePlayersState'
import './App.css'

export default function App() {
  const { players, updatePlayer, addPlayer, removePlayer, resetAll } =
    usePlayersState()

  return (
    <AppLayout>
      <div className="toolbar">
        <button
          type="button"
          className="btn"
          onClick={addPlayer}
          disabled={players.length >= 5}
        >
          Добавить игрока
        </button>
        <button type="button" className="btn btn--ghost" onClick={resetAll}>
          Сбросить всё
        </button>
      </div>

      <div className="player-grid">
        {players.map((p) => (
          <PlayerPanel
            key={p.id}
            player={p}
            canRemove={players.length > 2}
            onUpdate={(patch) => updatePlayer(p.id, patch)}
            onRemove={() => removePlayer(p.id)}
          />
        ))}
      </div>

      <ScoreSummary players={players} />
    </AppLayout>
  )
}
