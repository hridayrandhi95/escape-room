import { useEffect } from 'react'
import { useGameRoom } from '../hooks/useGameRoom'
import { STORY } from '../data/puzzles'
import Inventory from './Inventory'
import PlayerView from './PlayerView'

export default function Game({ roomId, playerNum, onLeave }) {
  const game = useGameRoom(roomId, playerNum)
  const { state, loading, error, markConnected } = game

  useEffect(() => {
    markConnected()
  }, [markConnected])

  if (loading && !state) {
    return (
      <div className="app">
        <div className="card">
          <p className="text-muted">Connecting to room…</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="app">
        <div className="card">
          <p style={{ color: 'var(--danger)' }}>{error}</p>
          <button className="btn-ghost" onClick={onLeave}>Back to lobby</button>
        </div>
      </div>
    )
  }

  if (!state) {
    return (
      <div className="app">
        <div className="card">
          <p className="text-muted">Room not found.</p>
          <button className="btn-ghost" onClick={onLeave}>Back to lobby</button>
        </div>
      </div>
    )
  }

  const bothConnected = state.player1Connected && state.player2Connected

  return (
    <div className="app">
      <header className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.25rem' }}>{STORY.title}</h1>
          <p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
            You are Player {playerNum}
            {bothConnected ? ' · Partner connected' : ' · Waiting for partner…'}
          </p>
        </div>
        <button className="btn-ghost" onClick={onLeave} style={{ fontSize: '0.9rem' }}>
          Leave room
        </button>
      </header>

      <Inventory
        sharedItems={state.sharedInventory || []}
        personalItems={state[`player${playerNum}Inventory`] || []}
        playerNum={playerNum}
      />

      <PlayerView
        playerNum={playerNum}
        state={state}
        game={game}
      />
    </div>
  )
}
