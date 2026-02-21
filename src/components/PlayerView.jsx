import { useEffect } from 'react'
import { ref, update } from 'firebase/database'
import { db } from '../firebase'
import CipherPuzzle from './CipherPuzzle'
import KeyPuzzle from './KeyPuzzle'
import SyncPuzzle from './SyncPuzzle'
import { STORY } from '../data/puzzles'

export default function PlayerView({ playerNum, state, game }) {
  const phase = state?.phase || 'lobby'

  // When both players connected, advance to first puzzle
  useEffect(() => {
    if (phase !== 'lobby' || !state?.player1Connected || !state?.player2Connected) return
    const roomRef = ref(db, `rooms/${game.roomId}`)
    update(roomRef, { phase: 'cipher' })
  }, [phase, state?.player1Connected, state?.player2Connected, game.roomId])

  if (phase === 'end') {
    return (
      <div className="card">
        <h2>You made it</h2>
        <p>{STORY.ending}</p>
      </div>
    )
  }

  if (phase === 'cipher') {
    return (
      <CipherPuzzle
        playerNum={playerNum}
        solved={state.cipherSolved}
        onSolve={game.solveCipher}
      />
    )
  }

  if (phase === 'key_puzzle') {
    return (
      <KeyPuzzle
        playerNum={playerNum}
        keyUsed={state.keyUsed}
        onUseKey={game.useKey}
      />
    )
  }

  if (phase === 'sync') {
    return (
      <SyncPuzzle
        playerNum={playerNum}
        syncSolved={state.syncSolved}
        player1ReadyAt={state.syncPlayer1ReadyAt}
        player2ReadyAt={state.syncPlayer2ReadyAt}
        onPressSync={game.pressSync}
        onResetSync={game.resetSyncTimers}
      />
    )
  }

  const player2Link = typeof window !== 'undefined'
    ? `${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(game.roomId)}&player=2`
    : ''

  return (
    <div className="card">
      <h2>Your room</h2>
      <p className="text-muted">
        {state.player1Connected && state.player2Connected
          ? 'Both of you are here. The first puzzle will appear in a moment…'
          : 'Share the room code or link with your partner. When you\'re both here, the first puzzle will appear.'}
      </p>
      <div className="card" style={{ background: 'var(--bg)', marginTop: '1rem' }}>
        <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.95rem' }}>
          <strong>Room code:</strong> <span className="mono">{game.roomId}</span>
        </p>
        <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.95rem' }}>
          <strong>Player 2 link:</strong>
        </p>
        <input
          readOnly
          value={player2Link}
          style={{ width: '100%', fontSize: '0.85rem', marginBottom: '0.5rem' }}
        />
        <button
          type="button"
          className="btn-ghost"
          onClick={() => {
            navigator.clipboard?.writeText(player2Link)
          }}
        >
          Copy link
        </button>
      </div>
    </div>
  )
}
