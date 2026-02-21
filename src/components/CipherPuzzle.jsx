import { useState } from 'react'
import { CIPHER } from '../data/puzzles'

export default function CipherPuzzle({ playerNum, solved, onSolve }) {
  const [input, setInput] = useState('')

  const isPlayer1 = playerNum === 1
  const title = isPlayer1 ? CIPHER.player1Title : CIPHER.player2Title
  const clue = isPlayer1 ? CIPHER.player1Clue : CIPHER.player2Clue

  const handleSubmit = (e) => {
    e.preventDefault()
    const normalized = input.trim().toUpperCase()
    if (normalized === CIPHER.solution && onSolve) onSolve()
  }

  if (solved) {
    return (
      <div className="card">
        <h2>Puzzle solved</h2>
        <p>You decoded the message together. The first code is in your shared inventory.</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h2>Puzzle 1 — Asymmetric clue</h2>
      <p className="text-muted">
        {isPlayer1
          ? "You have the cipher key. Your partner has the encoded message. Tell them how to decode it, or decode it together."
          : "You have the encoded message. Your partner has the key. Work together to decode it."}
      </p>
      <div className="card" style={{ background: 'var(--bg)', borderColor: 'var(--border)' }}>
        <h3 style={{ fontSize: '1rem', marginTop: 0 }}>{title}</h3>
        <p className="mono" style={{ whiteSpace: 'pre-wrap', marginBottom: '1rem' }}>{clue}</p>
      </div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="cipher-answer" style={{ display: 'block', marginBottom: '0.5rem' }}>
          Enter the decoded message (both can enter once you know it):
        </label>
        <input
          id="cipher-answer"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. COME TOGETHER"
          style={{ width: '100%', maxWidth: '20rem', marginRight: '0.5rem', marginBottom: '0.5rem' }}
        />
        <button type="submit" className="btn-primary" disabled={!input.trim() || !onSolve}>
          Submit
        </button>
      </form>
    </div>
  )
}
