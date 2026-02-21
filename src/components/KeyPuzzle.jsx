import { KEY_PUZZLE } from '../data/puzzles'

export default function KeyPuzzle({ playerNum, keyUsed, onUseKey }) {
  const isPlayer1 = playerNum === 1
  const title = isPlayer1 ? KEY_PUZZLE.player1Title : KEY_PUZZLE.player2Title
  const clue = isPlayer1 ? KEY_PUZZLE.player1Clue : KEY_PUZZLE.player2Clue

  if (keyUsed) {
    return (
      <div className="card">
        <h2>Box opened</h2>
        <p>You used the key together. Check your shared inventory — you now have both halves of the photo.</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h2>Puzzle 2 — Split rooms</h2>
      <p className="text-muted">
        {isPlayer1
          ? "You see a locked box. Only your partner can use the key. Ask them to use it when you're both ready."
          : "You have the key. Your partner sees a locked box. When they ask, press the button below to use the key."}
      </p>
      <div className="card" style={{ background: 'var(--bg)', borderColor: 'var(--border)' }}>
        <h3 style={{ fontSize: '1rem', marginTop: 0 }}>{title}</h3>
        <p style={{ marginBottom: 0 }}>{clue}</p>
      </div>
      {!isPlayer1 && (
        <button
          className="btn-primary"
          onClick={onUseKey}
          disabled={!onUseKey}
          style={{ marginTop: '1rem' }}
        >
          Use the key
        </button>
      )}
    </div>
  )
}
