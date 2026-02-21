import { SYNC_PUZZLE } from '../data/puzzles'

export default function SyncPuzzle({
  playerNum,
  syncSolved,
  player1ReadyAt,
  player2ReadyAt,
  onPressSync,
  onResetSync,
}) {
  const myReadyAt = playerNum === 1 ? player1ReadyAt : player2ReadyAt
  const otherReadyAt = playerNum === 1 ? player2ReadyAt : player1ReadyAt
  const windowMs = SYNC_PUZZLE.windowSeconds * 1000
  const needToReset = otherReadyAt != null && myReadyAt == null && (Date.now() - otherReadyAt > windowMs)

  if (syncSolved) {
    return (
      <div className="card">
        <h2>You did it together</h2>
        <p>{SYNC_PUZZLE.reward} — you escaped. The final code was: <strong>together</strong>.</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h2>Puzzle 3 — Synchronized action</h2>
      <p className="text-muted">{SYNC_PUZZLE.instruction}</p>
      {needToReset && (
        <p className="text-muted" style={{ color: 'var(--accent)' }}>
          Your partner pressed too long ago. They can try again — or you both press within 5 seconds.
        </p>
      )}
      {otherReadyAt != null && !syncSolved && !needToReset && (
        <p style={{ color: 'var(--success)' }}>Partner pressed! Press your button now (within 5 seconds).</p>
      )}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
        <button
          className="btn-primary"
          onClick={onPressSync}
          disabled={!onPressSync || syncSolved}
        >
          {myReadyAt != null ? 'Pressed — waiting for partner' : 'Press when ready'}
        </button>
        {needToReset && (
          <button className="btn-ghost" onClick={onResetSync}>
            Reset (try again)
          </button>
        )}
      </div>
    </div>
  )
}
