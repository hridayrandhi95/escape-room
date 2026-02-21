import { useState } from 'react'
import { useGameRoom } from '../hooks/useGameRoom'
import { STORY } from '../data/puzzles'

export default function Lobby({ initialRoomFromUrl, onJoin }) {
  const [mode, setMode] = useState(null) // 'create' | 'join' | null
  const [joinCode, setJoinCode] = useState(initialRoomFromUrl || '')
  const [joinError, setJoinError] = useState('')
  const [creating, setCreating] = useState(false)
  const [joining, setJoining] = useState(false)

  const p1 = useGameRoom(null, 1)
  const p2 = useGameRoom(null, 2)

  const handleCreate = async () => {
    setCreating(true)
    setJoinError('')
    try {
      const id = await p1.createRoom()
      onJoin(id, 1)
    } catch (e) {
      setJoinError(e.message || 'Could not create room')
    } finally {
      setCreating(false)
    }
  }

  const joinAsPlayer2 = async () => {
    const code = joinCode.trim().toLowerCase().replace(/\s/g, '')
    if (!code) {
      setJoinError('Enter a room code')
      return
    }
    setJoinError('')
    setJoining(true)
    try {
      const result = await p2.joinRoom(code)
      if (result?.error) {
        setJoinError(result.error)
        return
      }
      if (result?.roomId) onJoin(result.roomId, 2)
    } catch (e) {
      setJoinError(e.message || 'Could not join room')
    } finally {
      setJoining(false)
    }
  }

  return (
    <div className="app">
      <header className="card" style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem' }}>{STORY.title}</h1>
        <p className="text-muted">{STORY.intro}</p>
      </header>

      {!mode ? (
        <div className="card">
          <h2>Choose your role</h2>
          <p className="text-muted">Player 1 creates the room and gets one link. Player 2 joins with the code.</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
            <button className="btn-primary" onClick={() => setMode('create')}>
              Create game (Player 1)
            </button>
            <button className="btn-ghost" onClick={() => setMode('join')}>
              Join game (Player 2)
            </button>
          </div>
        </div>
      ) : mode === 'create' ? (
        <div className="card">
          <h2>Create a new room</h2>
          <p className="text-muted">You'll get a room code to share with your partner. Send them the code or the join link.</p>
          <button
            className="btn-primary"
            onClick={handleCreate}
            disabled={creating}
            style={{ marginTop: '1rem' }}
          >
            {creating ? 'Creating…' : 'Create room'}
          </button>
        </div>
      ) : (
        <div className="card">
          <h2>Join as Player 2</h2>
          <p className="text-muted">Enter the room code Player 1 shared with you.</p>
          <input
            type="text"
            placeholder="Room code (e.g. room_abc123)"
            value={joinCode}
            onChange={(e) => setJoinCode(e.target.value)}
            style={{ width: '100%', marginTop: '0.5rem', marginBottom: '0.5rem' }}
          />
          {joinError && <p style={{ color: 'var(--danger)', fontSize: '0.9rem' }}>{joinError}</p>}
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button className="btn-primary" onClick={joinAsPlayer2} disabled={joining}>
              {joining ? 'Joining…' : 'Join as Player 2'}
            </button>
            <button className="btn-ghost" onClick={() => { setMode(null); setJoinError(''); setJoinCode(''); }}>
              Back
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
