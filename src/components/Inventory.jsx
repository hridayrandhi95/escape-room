import { ITEMS } from '../data/puzzles'

export default function Inventory({ sharedItems, personalItems, playerNum }) {
  const shared = [...new Set(sharedItems)].filter(Boolean)
  const personal = [...new Set(personalItems)].filter(Boolean)

  return (
    <div className="card" style={{ marginBottom: '1rem' }}>
      <h2>Inventory</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div>
          <h3 style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
            Shared (both see)
          </h3>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            {shared.length === 0 ? (
              <li className="text-muted">Nothing yet</li>
            ) : (
              shared.map((id) => {
                const item = ITEMS[id] || { name: id, description: '' }
                return (
                  <li key={id}>
                    <strong>{item.name}</strong>
                    {item.description && <span className="text-muted"> — {item.description}</span>}
                  </li>
                )
              })
            )}
          </ul>
        </div>
        <div>
          <h3 style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
            Your pocket (Player {playerNum} only)
          </h3>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            {personal.length === 0 ? (
              <li className="text-muted">Nothing yet</li>
            ) : (
              personal.map((id) => {
                const item = ITEMS[id] || { name: id, description: '' }
                return (
                  <li key={id}>
                    <strong>{item.name}</strong>
                    {item.description && <span className="text-muted"> — {item.description}</span>}
                  </li>
                )
              })
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}
